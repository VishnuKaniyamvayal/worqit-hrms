import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { MailWarning } from "lucide-react"
import { LeaveREquestForm } from "./LeaveRequestForm"

export function LeaveRequestDialog() {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="default">Request Leave</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Fill the request form</AlertDialogTitle>
                    <AlertDialogDescription className="">
                        <Alert className="bg-yellow-950">
                            <MailWarning className="h-4 w-4 text-yellow-400" />
                            <AlertTitle className="text-yellow-400">Warning</AlertTitle>
                            <AlertDescription className="text-yellow-400">
                                Once leave accepted, the casual leave quota will be consumed and cannot be cancelled
                            </AlertDescription>
                        </Alert>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <LeaveREquestForm />
            </AlertDialogContent>
        </AlertDialog>
    )
}
