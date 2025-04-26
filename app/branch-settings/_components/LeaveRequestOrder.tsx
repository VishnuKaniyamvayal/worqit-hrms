"use client";

import React from "react";
import { MultiSelect } from "@/components/multi-select";
import { Control, useWatch } from "react-hook-form";

type Props = {
    // eslint-disable-next-line
    adminUsers: any[];
    name: string;
    // eslint-disable-next-line
    control: Control<any>;
    onChange: (value: string[]) => void;
    value: string[];
};

function LeaveRequestOrder({ adminUsers, name, control, value, onChange }: Props) {
    const selectedApprovers = useWatch({ control, name }) || [];
    const idToAdminMap = adminUsers.reduce((map, admin) => {
        map[admin.value] = admin.label;
        return map;
    }, {});
    return (
        <div className=" max-w-xl">
            <MultiSelect
                options={adminUsers}
                onValueChange={(e) => { onChange(e) }}
                defaultValue={value}
                value={selectedApprovers as string[]}
                placeholder="Select Approvers in Order"
                variant="inverted"
                animation={1}
                maxCount={3}
            />
            <div className="mt-4">
                <h2 className="text-xl font-semibold">Approvers Order</h2>
                <ul className="list-disc list-inside">
                    {(selectedApprovers as string[]).map((approverId: string, index: number) => (
                        <li key={approverId}>{index + 1}. {idToAdminMap[approverId]}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default LeaveRequestOrder;