import { tenant } from "@/lib/tenants";
import { evaluateFormula } from "@/utils/evaluateFormula";
import { Attendance, AttendanceStatus, Prisma, PrismaClient } from "@prisma/client";


type UserSalaryComponentWithDetails = Prisma.UserSalaryComponentGetPayload<{
    include: {
        salary_component: true
    }
}>;

export async function processSalary(tenant:tenant,fromDate:Date, toDate:Date, processorId:string,month:string,year:number,branchId?:string | null){
    // 💡 Set toDate to the end of the day to make the range inclusive
    const periodStartUTC = new Date(Date.UTC(
        fromDate.getUTCFullYear(),
        fromDate.getUTCMonth(),
        fromDate.getUTCDate(),
        0, 0, 0, 0 // Set to the beginning of the day in UTC
    ));

    const periodEndUTC = new Date(Date.UTC(
        toDate.getUTCFullYear(),
        toDate.getUTCMonth(),
        toDate.getUTCDate(),
        23, 59, 59, 999 // Set to the end of the day in UTC
    ));
    
    
    console.log("USER "+processorId+" IS STARTING SALARY PROCESS FOR " + branchId ? branchId : " All" + " Branch");
    console.log("CREATING PRISMA CLIENT");
    const prismaClient = new PrismaClient({
        datasources: {
            db: {
                url: tenant.dbUrl
            }
        }
    })
    console.log("PRISMA CLIENT CREATED");
    //eslint-disable-next-line
    let condition:any
    if(branchId == null){
        condition = {
        }
    }
    else{
        condition = {
            where:{
                branch_id:branchId
            }
        }
    }

    // get all users
    const usersToProcess = await prismaClient.user.findMany(condition);

    if (usersToProcess.length === 0) {
        console.log("No users found for the specified branch. Exiting process.");
        return;
    }
    const userIdsToProcess = usersToProcess.map(u => u.id);

    // 1. PRE-CHECK FOR OVERLAPPING RECORDS
    // Fetch all existing salary records for the selected users that overlap with the new period. also month
    console.log("Checking for existing overlapping salary records...");
    const existingOverlappingRecords = await prismaClient.salaryHistory.findMany({
        where: {
            user_id: { in: userIdsToProcess },
            OR: [
                { // Your existing physical date overlap check
                    period_start: { lte: periodEndUTC },
                    period_end: { gte: periodStartUTC },
                },
                { // The new month identifier uniqueness check
                    month: month,
                }
            ]
        },
        select: { user_id: true, month: true, period_start: true, period_end: true },
    });

    const usersToSkip = new Set(existingOverlappingRecords.map(r => r.user_id));
    if (usersToSkip.size > 0) {
        console.log(`Found ${usersToSkip.size} user(s) with overlapping records. They will be skipped.`);
    }


    const usersAttendance = await prismaClient.attendance.findMany({
        where:{
            date:{
                gte:periodStartUTC,
                lte:periodEndUTC
            }
        }
    })

    // Group attendance records by user_id for efficient lookup
    console.log("GROUPING ATTENDANCE BY USER");
    const attendanceByUser = new Map<string, Attendance[]>();

    for (const attendance of usersAttendance) {
        const userAttendances = attendanceByUser.get(attendance.user_id) || [];
        userAttendances.push(attendance);
        attendanceByUser.set(attendance.user_id, userAttendances);
    }
    console.log("ATTENDANCE GROUPED");

    // Fetch all active salary components and include their details
    console.log("FETCHING USER SALARY COMPONENTS");
    const activeUserSalaryComponents = await prismaClient.userSalaryComponent.findMany({
        where: {
            // effective_to: null ensures we only get the currently active components
            effective_to: null 
        },
        include: {
            // Include the base component details (name, type, formula)
            salary_component: true 
        }
    });

    // Group the fetched components by user_id
    console.log("GROUPING SALARY COMPONENTS BY USER");
    const salaryComponentsByUser = new Map<string, UserSalaryComponentWithDetails[]>();

    for (const component of activeUserSalaryComponents) {
        const userComponents = salaryComponentsByUser.get(component.user_id) || [];
        userComponents.push(component);
        salaryComponentsByUser.set(component.user_id, userComponents);
    }
    console.log("SALARY COMPONENTS GROUPED");

    console.log("STARTING SALARY CALCULATION FOR EACH USER...");

    // This will hold the final salary record for each user, ready for database insertion.
    const salaryHistoriesToCreate = [];

    for (const user of usersToProcess){

        console.log(`\n--- Processing User: ${user.employee_name} (ID: ${user.id}) ---`);

        // SKIP USER IF OVERLAP EXISTS
        if (usersToSkip.has(user.id)) {
            console.log(`\n--- SKIPPING User: ${user.employee_name} (ID: ${user.id}) due to an existing overlapping salary record. ---`);
            continue; // Move to the next user
        }

        // ## 1. Get the user's specific data from our Maps
        const userAttendances = attendanceByUser.get(user.id) || [];
        const userSalaryComponents = salaryComponentsByUser.get(user.id) || [];

        if (userAttendances.length === 0) {
            console.log(`Skipping user: No attendance data found.`);
            continue;
        }
        if (userSalaryComponents.length === 0) {
            console.log(`Skipping user: No salary components assigned.`);
            continue;
        }

        // ## 2. Initialize variables for calculation
        let payableDays = 0;
        let grossEarnings = 0;
        let totalDeductions = 0;
        const calculatedComponents = new Map<string, number>(); // Stores results, e.g., { 'BASIC': 20000 }
        const finalHistoryComponents = []; // Stores component breakdown for DB insert

        // ## 3. Calculate total payable days from attendance
        // TODO: This logic can be expanded based on specific rules for each status.
        for (const attendance of userAttendances){
            switch (attendance.status) {
                case AttendanceStatus.PRESENT:
                    payableDays += 1;
                    break;
                case AttendanceStatus.WEEK_OFF:
                    payableDays += 1
                    break;
                case AttendanceStatus.HOLIDAY:
                    payableDays += 1
                    break;
                case AttendanceStatus.CASUAL_LEAVE:
                    payableDays += 1
                    break;
                case AttendanceStatus.OFF_DAY_PRESENT:
                    payableDays += 1;
                    break
                case AttendanceStatus.HOLIDAY_PRESENT:
                    payableDays += 1;
                    break;
                case AttendanceStatus.HALF_DAY:
                    payableDays += 0.5;
                    break;
                case AttendanceStatus.CASUAL_LEAVE_HALF:
                    payableDays += 1;
                    break;
                case AttendanceStatus.OFF_DAY_HALF:
                    payableDays += 1;
                    break;
                case AttendanceStatus.HOLIDAY_HALF:
                    payableDays += 1;
                    break;
                case AttendanceStatus.ABSENT:
                    payableDays += 0;
                    break;
                case AttendanceStatus.PENDING:
                    payableDays += 0;
                    break;
                default:
                    payableDays += 0;
                    break;
            }
        }
        console.log(`Total Payable Days: ${payableDays}`);

        // ## 4. Process all salary components (Updated Logic)
        console.log("Calculating fixed-value components...");
        const fixedComponents = userSalaryComponents.filter(c => !c.isFormula);
        const daysInPeriod = (periodEndUTC.getTime() - periodStartUTC.getTime()) / (1000 * 3600 * 24) + 1;

        for (const component of fixedComponents) {
            const componentName = component.salary_component.short_name;
            // Prorate the monthly fixed amount based on payable days.
            // This assumes the amount in the DB is a monthly figure.
            const calculatedAmount = (Number(component.amount) / daysInPeriod) * payableDays;
            
            calculatedComponents.set(componentName, calculatedAmount);
            console.log(`Calculated Fixed Component -> ${componentName}: ${calculatedAmount.toFixed(2)}`);
        }
        // Separate formula-based components to be processed
        const formulaComponents = userSalaryComponents.filter(c => c.isFormula && c.salary_component.formula);
        let unresolvedComponents = [...formulaComponents];
        let wasProgressMade = true; // A flag to detect circular dependencies

        console.log(`Found ${unresolvedComponents.length} formula component(s) to resolve.`);
        
        // Keep looping as long as there are unresolved formulas and we are making progress
        while (unresolvedComponents.length > 0 && wasProgressMade) {
            wasProgressMade = false;
            // A temporary array to hold components that are still unresolved after this pass
            const stillUnresolved = []; 

            for (const component of unresolvedComponents) {
                const formula = component.salary_component.formula!;
                const componentName = component.salary_component.short_name;

                // Find all component names (variables) required by the formula
                // This regex finds all uppercase words, which are our component short_names
                const requiredVars = formula.match(/[A-Z_]+/g) || [];

                // Check if all required variables have been calculated already
                const canBeResolved = requiredVars.every(v => calculatedComponents.has(v));

                if (canBeResolved) {
                    // If all dependencies are met, evaluate the formula
                    console.log(`Dependencies met for ${componentName}. Calculating...`);
                    const evaluatedAmount = evaluateFormula(formula, calculatedComponents);

                    calculatedComponents.set(componentName, evaluatedAmount);
                    console.log(`Calculated Formula Component -> ${componentName}: ${evaluatedAmount.toFixed(2)}`);

                    // Mark that we made progress in this pass
                    wasProgressMade = true; 
                } else {
                    // If not, add it to the list to be re-evaluated in the next pass
                    stillUnresolved.push(component);
                }
            }
            // Update the list of unresolved components for the next iteration
            unresolvedComponents = stillUnresolved;
        }

        // After the loop, check if any components were left unresolved
        if (unresolvedComponents.length > 0) {
            console.error(`\n--- SKIPPING User: ${user.employee_name} due to unresolved salary formulas. ---`);
            unresolvedComponents.forEach(c => console.error(` - Failed to resolve: ${c.salary_component.short_name}`));
            continue; // Skip to the next user instead of creating a partial record
        }

        // This runs after all fixed and formula-based components have been calculated.

         // First, check if the user has a branch_id, as it's required for the SalaryHistory record.
        if (!user.branch_id) {
            console.error(`Skipping user ${user.employee_name} because they have no assigned branch.`);
            continue; // Skips to the next user in the main 'for' loop
        }

        // Loop through the original components list to aggregate the final calculated values
        for (const component of userSalaryComponents) {
            const componentName = component.salary_component.short_name;
            // Get the final calculated value from our map, defaulting to 0 if it failed.
            const finalAmount = calculatedComponents.get(componentName) || 0;

            // Aggregate into gross earnings or total deductions based on the component type
            if (component.salary_component.type === true) { // True => Addition/Earning
                grossEarnings += finalAmount;
            } else { // False => Deduction
                totalDeductions += finalAmount;
            }

            // Prepare the detailed breakdown for the database record
            finalHistoryComponents.push({
                salary_component_id: component.salary_component_id,
                amount: finalAmount
            });
        }

        const netPay = grossEarnings - totalDeductions;
        console.log(`Final Values -> Gross: ${grossEarnings.toFixed(2)}, Deductions: ${totalDeductions.toFixed(2)}, Net Pay: ${netPay.toFixed(2)}`);
        
        // Prepare the final SalaryHistory object to be created in the database.
        salaryHistoriesToCreate.push({
            user_id: user.id,
            branch_id: user.branch_id,
            period_start: periodStartUTC, // Use the correct UTC date
            period_end: periodEndUTC,     // Use the correct UTC date
            processed_by_id: processorId,
            gross_earnings: grossEarnings,
            total_deductions: totalDeductions,
            net_pay: netPay,
            month:month,
            year:year,
            components: { // This nested 'create' will insert all the component breakdown rows
                create: finalHistoryComponents
            }
        });
    }

    console.log(`\nFINALIZING: Attempting to create ${salaryHistoriesToCreate.length} new salary history records.`);

    // 4. USE A TRANSACTION FOR CREATING RECORDS
    // createMany does not support nested 'create'. A transaction ensures all or nothing.
    console.log(`\nFINALIZING: Attempting to create ${salaryHistoriesToCreate.length} new salary history records.`);
    if (salaryHistoriesToCreate.length > 0) {
        const createPromises = salaryHistoriesToCreate.map(recordData =>
            prismaClient.salaryHistory.create({
                data: recordData
            })
        );
    
        const result = await prismaClient.$transaction(createPromises);
        console.log(`✅ Successfully created ${result.length} salary history records.`);
    } else {
        console.log("No new salary history records to create.");
    }
}