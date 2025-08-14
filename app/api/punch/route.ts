import { NextRequest, NextResponse } from 'next/server';
import { getPrismaClient } from "@/lib/prisma";
import { tenantId as TenantIdType } from "@/lib/tenants";
import { PrismaClient } from "@prisma/client";

// This is the handler for your POST request.
// The API endpoint for this route will be /api/punch
export async function POST(request: NextRequest) {
    try {
        // Parse the JSON body from the incoming request
        //eslint-disable-next-line
        let body: any;

        try {
            body = await request.json(); // Attempt to parse JSON
            //eslint-disable-next-line
        } catch (err) {
            // JSON parsing failed (empty or invalid)
            return NextResponse.json({ message: 'Invalid or empty JSON body' }, { status: 400 });
        }
        //eslint-disable-next-line
        const { punches, branchId, tenantId }: { punches: any[], branchId: string, tenantId: TenantIdType } = body;

        // 1. Basic validation of the request body
        if (!punches || !Array.isArray(punches) || !branchId || !tenantId) {
            return NextResponse.json({ message: 'Invalid data format or missing identifiers' }, { status: 400 });
        }

        console.log(`Received ${punches.length} punches for branch: ${branchId} (tenant: ${tenantId})`);

        // 2. Use your getPrismaClient function to connect to the correct tenant's database
        const prisma: PrismaClient = getPrismaClient(tenantId);

        // 3. Process each incoming punch
        for (const rawPunch of punches) {
            // Find the user in the specific tenant's database using the employee_id
            const user = await prisma.user.findFirst({
                where: { employee_id: rawPunch.deviceUserId }
            });

            if (!user) {
                console.warn(`User with employee_id ${rawPunch.deviceUserId} not found in tenant ${tenantId}. Skipping punch.`);
                continue; // Skip to the next punch if the user doesn't exist
            }

            // 4. Create a new Punch record, linking it to the user and the specific branchId
            // This ensures all punches are scoped to the correct tenant and branch.
            await prisma.punch.create({
                data: {
                    user_id: user.id,
                    emp_id: rawPunch.deviceUserId,
                    branch_id: branchId, // The specific branch ID from the request
                    punch_time: new Date(rawPunch.recordTime),
                    device_id: rawPunch.sn,
                },
            });
        }

        // Return a successful response
        return NextResponse.json({ message: 'Punches ingested successfully' }, { status: 200 });

    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
