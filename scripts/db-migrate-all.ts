import 'dotenv/config';
import { execSync } from 'child_process';
import { tenants } from '@/lib/tenants';

async function migrateTenantDatabases(command: string = String(new Date()) + "-AUTO_GENERATED"): Promise<void> {
    console.log(`Command: ${command}`);

    // no spaces should be there
    command = command.replace(/ /g, "_");
    // Verify env variables
    Object.entries(tenants).forEach(([id, tenant]) => {
        if (!tenant.dbUrl) {
            console.error(`Missing DATABASE_URL_${id.toUpperCase()} in .env`);
            process.exit(1);
        }
    });

    for (const [id, tenant] of Object.entries(tenants)) {
        try {
            process.env.DATABASE_URL = tenant.dbUrl;
            console.log(`Migrating ${tenant.name} (${tenant.dbUrl}) with command: ${command}`);
            execSync(`npx prisma migrate dev --name ${command}`, { stdio: 'inherit' });
        } catch (error) {
            console.error(`Migration failed for ${tenant.name}:`, error);
            process.exit(1);
        }
    }
}
const commandFromArgs = process.argv[2];
migrateTenantDatabases(commandFromArgs);