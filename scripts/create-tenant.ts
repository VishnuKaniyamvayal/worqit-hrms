import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { execSync } from 'child_process';
import { PrismaClient, UserType, Weeks } from '@prisma/client';
import bcrypt from 'bcrypt';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get the directory name of the current file
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename)

// ANSI color helpers
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  underscore: '\x1b[4m',
  blink: '\x1b[5m',
  reverse: '\x1b[7m',
  hidden: '\x1b[8m',
  fg: {
    black: '\x1b[30m', red: '\x1b[31m', green: '\x1b[32m', yellow: '\x1b[33m', blue: '\x1b[34m', magenta: '\x1b[35m', cyan: '\x1b[36m', white: '\x1b[37m',
  },
  bg: {
    black: '\x1b[40m', red: '\x1b[41m', green: '\x1b[42m', yellow: '\x1b[43m', blue: '\x1b[44m', magenta: '\x1b[45m', cyan: '\x1b[46m', white: '\x1b[47m',
  }
};
function colorize(str: string, color: string): string {
  return color + str + colors.reset;
}

// Helper to prompt for input
function prompt(query: string): Promise<string> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => rl.question(query, ans => { rl.close(); resolve(ans); }));
}

// Helper to generate a random password
function randomPassword(length = 16) {
  return Array.from({ length }, () => Math.random().toString(36)[2]).join('');
}

async function main() {
  // Banner
  console.log(colorize('\n========================================', colors.fg.cyan));
  console.log(colorize('   Worqit HRMS Tenant Creator 🚀', colors.fg.magenta) + colorize('ശ്രദ്ധയോടെ കൈകാര്യം ചെയ്യുക', colors.fg.yellow));
  console.log(colorize('========================================\n', colors.fg.cyan));

  // 1. Get tenant info from CLI or prompt
  let [,, tenantKey, tenantName, dbHost, dbPort] = process.argv;
  if (!tenantKey) tenantKey = await prompt(colorize('Tenant key (e.g. acme): ', colors.fg.green));
  if (!tenantName) tenantName = await prompt(colorize('Tenant name: ', colors.fg.green));
  if (!dbHost) dbHost = await prompt(colorize('MySQL Host (default localhost): ', colors.fg.green));
  if (!dbHost) dbHost = 'localhost';
  if (!dbPort) dbPort = await prompt(colorize('MySQL Port (default 3306): ', colors.fg.green));
  if (!dbPort) dbPort = '3306';

  // 2. Prepare DB/user names and password
  const dbName = `${tenantKey}_db`;
  const dbUser = `tenant_${tenantKey}`;
  const dbPass = randomPassword();

  // 3. Use root to create DB and user, grant privileges
  const rootUser = process.env.ROOT_USER;
  const rootPass = process.env.ROOT_PASS;
  if (!rootUser || rootPass == null) {
    console.log(colorize('ERROR: ROOT_USER and ROOT_PASS must be set in .env', colors.fg.red));
    throw new Error('ROOT_USER and ROOT_PASS must be set in .env');
  }
  // SQL commands (single-quoted for JS, newlines as \n, backticks as \\`)
  const sql =
    `CREATE DATABASE IF NOT EXISTS ${dbName}; ` +
    `CREATE USER IF NOT EXISTS '${dbUser}'@'localhost' IDENTIFIED BY '${dbPass}'; ` +
    `GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, INDEX, ALTER, REFERENCES, CREATE TEMPORARY TABLES, LOCK TABLES, EXECUTE, SHOW VIEW, CREATE VIEW, EVENT, TRIGGER ON ${dbName}.* TO '${dbUser}'@'localhost'; ` +
    `FLUSH PRIVILEGES;`;
  console.log(colorize('Setting up database and user...', colors.fg.cyan));
  execSync(`mysql --user=${rootUser} --password=${rootPass} --host=${dbHost} --port=${dbPort} -e "${sql}"`, { stdio: 'inherit' });

  // 4. Construct connection URL
  const dbUrl = `mysql://${dbUser}:${dbPass}@${dbHost}:${dbPort}/${dbName}`;

  // 5. Edit lib/tenants.ts
  const tenantsPath = path.resolve(__dirname, '../lib/tenants.ts');
  let tenantsSrc = fs.readFileSync(tenantsPath, 'utf-8');
  // Insert new tenant before closing }
  const insertIdx = tenantsSrc.lastIndexOf('}')
  if (insertIdx === -1) throw new Error('Could not find tenants object in tenants.ts');
  const newTenant = `  ${tenantKey}: {\n    name: \"${tenantName}\",\n    dbUrl: process.env.DATABASE_URL_${tenantKey.toUpperCase()}\n  },\n`;
  tenantsSrc = tenantsSrc.slice(0, insertIdx) + newTenant + tenantsSrc.slice(insertIdx);
  fs.writeFileSync(tenantsPath, tenantsSrc);
  console.log(colorize('Updated lib/tenants.ts', colors.fg.green));

  // 6. Add env var to .env if not present
  const envPath = path.resolve(__dirname, '../.env');
  let envSrc = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf-8') : '';
  const envVar = `DATABASE_URL_${tenantKey.toUpperCase()}`;
  if (!envSrc.includes(envVar)) {
    envSrc += `\n${envVar}='${dbUrl}'\n`;
    fs.writeFileSync(envPath, envSrc);
    console.log(colorize(`Added ${envVar} to .env`, colors.fg.green));
  } else {
    console.log(colorize(`${envVar} already exists in .env`, colors.fg.yellow));
  }

  // 7. Push Prisma schema
  process.env.DATABASE_URL = dbUrl;
  console.log(colorize('Pushing Prisma schema...', colors.fg.cyan));
  execSync('npx prisma db push', { stdio: 'inherit' });

  // 8. Insert essential DB entries
  const prisma = new PrismaClient();
  // Create branch
  const branch = await prisma.branch.create({ data: { branch_name: 'Main Branch' } });
  // Create designation
  const designation = await prisma.designation.create({ data: { designation: 'Admin', branch_id: branch.id } });
  // Create admin user
  const adminEmail = `admin@${tenantKey}.com`;
  const adminPassword = 'admin123';
  const hashed = await bcrypt.hash(adminPassword, 10);
  await prisma.user.create({
    data: {
      employee_id: 'admin1',
      user_type: UserType.ADMIN,
      employee_name: 'Admin User',
      email: adminEmail,
      password: hashed,
      dob: new Date('1990-01-01'),
      date_of_joining: new Date(),
      week_off: Weeks.SUNDAY,
      branch_id: branch.id,
      designation_id: designation.id,
      is_active: true,
      mobile_number: '9999999999',
      blood_group: 'O+',
    }
  });
  await prisma.$disconnect();

  // 9. Print admin login info and DB credentials
  console.log(colorize('\n========================================', colors.fg.cyan));
  console.log(colorize(`Tenant '${tenantName}' created!`, colors.fg.green));
  console.log(colorize('----------------------------------------', colors.fg.cyan));
  console.log(colorize('Admin Login:', colors.fg.yellow), colorize(`${adminEmail} / ${adminPassword}`, colors.fg.white));
  console.log(colorize('----------------------------------------', colors.fg.cyan));
  console.log(colorize('Database user: ', colors.fg.magenta) + colorize(dbUser, colors.fg.white));
  console.log(colorize('Database password: ', colors.fg.magenta) + colorize(dbPass, colors.fg.white));
  console.log(colorize('Database: ', colors.fg.magenta) + colorize(dbName, colors.fg.white));
  console.log(colorize('Connection URL: ', colors.fg.magenta) + colorize(dbUrl, colors.fg.white));
  console.log(colorize('========================================\n', colors.fg.cyan));
  console.log(colorize('🎉 All done! You can now log in as admin and start using your new tenant.', colors.fg.green));
}

main().catch(e => { console.error(e); process.exit(1); }); 