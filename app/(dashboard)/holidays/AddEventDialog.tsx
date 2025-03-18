import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { MailWarning } from "lucide-react"
import { AddHolidayForm } from "./AddHolidayForm"
import { Branch, UserType } from "@prisma/client"

export function AddEventDialog(
    {
        isOpen,
        onOpenChange,
        selectedDate,
        branches,
        user
    }:
        {
            isOpen: boolean,
            onOpenChange: (state: boolean) => void,
            selectedDate: Date,
            branches: Branch[],
            user: { role: UserType, branch_id: string }
        }
) {
    return (
        <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Add Designation</AlertDialogTitle>
                    <AlertDialogDescription className="">
                        {selectedDate && (
                            <p className="mb-4">Date: {`${selectedDate.getDate()} / ${selectedDate.getMonth()} / ${selectedDate.getFullYear()}`}</p>
                        )}
                        <Alert className="bg-yellow-950">
                            <MailWarning className="h-4 w-4 text-yellow-400" />
                            <AlertTitle className="text-yellow-400">Warning</AlertTitle>
                            <AlertDescription className="text-yellow-400">
                                Are you sure to mark this as holiday. This affects the employee attendance
                            </AlertDescription>
                        </Alert>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AddHolidayForm user={user} branches={branches} selectedDate={selectedDate} />
            </AlertDialogContent>
        </AlertDialog>
    )
}
