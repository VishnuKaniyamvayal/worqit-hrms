// src/app/page.tsx

"use client";

import React, { useState } from "react";
import { MultiSelect } from "@/components/multi-select";

function LeaveRequestOrder({ adminUsers }: { adminUsers: any[] }) {
    const [selectedApprovers, setSelectedApprovers] = useState<string[]>([]);
    // TODO CHANGE ONVALUECHANGE AND ALSO SET DEFAULT VALUE
    return (
        <div className=" max-w-xl">
            <MultiSelect
                options={adminUsers}
                onValueChange={(e) => { setSelectedApprovers(e); }}
                defaultValue={selectedApprovers}
                placeholder="Select Approvers in Order"
                variant="inverted"
                animation={2}
                maxCount={3}
            />
            <div className="mt-4">
                <h2 className="text-xl font-semibold">Approvers Order</h2>
                <ul className="list-disc list-inside">
                    {selectedApprovers.map((approver, index) => (
                        <li key={approver}>{index + 1}. {approver}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default LeaveRequestOrder;