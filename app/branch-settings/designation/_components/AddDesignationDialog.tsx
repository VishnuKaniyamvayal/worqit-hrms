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
import { DesignationForm } from "./DesignationForm"
import { getServerSession } from "next-auth"
import { authOptions } from "@/utils/authOptions"
import { getAllBranches } from "@/actions/settings/Branches"

export async function AddDesignationDialog() {

    const user = await getServerSession(authOptions)

    const branches = await getAllBranches()

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="default">Add</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Add Designation</AlertDialogTitle>
                    <AlertDialogDescription className="">
                        <Alert className="bg-yellow-950">
                            <MailWarning className="h-4 w-4 text-yellow-400" />
                            <AlertTitle className="text-yellow-400">Warning</AlertTitle>
                            <AlertDescription className="text-yellow-400">
                                Modifying these settings affects multiple branches and critical operations. Ensure proper authorization before proceeding. Changes may impact payroll, attendance, and other HR functions.
                            </AlertDescription>
                        </Alert>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <DesignationForm session={user} branches={branches} />
            </AlertDialogContent>
        </AlertDialog>
    )
}
