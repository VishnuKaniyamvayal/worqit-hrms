import { cancelRequest } from "@/actions/attendance/leaveRequest"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { LeaveRequestStatus } from "@prisma/client"
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { toast } from "sonner"

export function CancelDialog({ id, status }: { id: string, status: LeaveRequestStatus }) {
    const [isPending, startTransition] = useTransition();
    const router = useRouter()

    const cancel = useMutation({
        mutationFn: cancelRequest,
        onSuccess: () => {
            toast.success("Leave request cancelled", { id: "approve" })
            startTransition(() => {
                router.refresh()
            })
        },
        onError: () => {
            toast.error("Leave request cancellation failed", { id: "approve" })
        }
    })

    const handleClick = () => {
        toast.loading("Cancelling leave request", { id: "approve" })
        cancel.mutate(id)
    }

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="destructive" disabled={status !== LeaveRequestStatus.PENDING}>Cancel</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        You are cancelling this request
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleClick}>Continue</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
