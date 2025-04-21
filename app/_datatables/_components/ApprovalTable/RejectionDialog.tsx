import { rejectRequest } from "@/actions/attendance/leaveRequest"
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
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { toast } from "sonner"

export function RejectionDialog({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition();
    const router = useRouter()

    const rejectionMutation = useMutation({
        mutationFn: rejectRequest,
        onSuccess: () => {
            toast.success("Leave request reject", { id: "approve" })
            startTransition(() => {
                router.refresh()
            })
        },
        onError: () => {
            toast.error("Leave request rejection failed", { id: "approve" })
        }
    })

    const handleClick = () => {
        toast.loading("Rejecting leave request", { id: "approve" })
        rejectionMutation.mutate(id)
    }

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline">Reject</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        By rejecting this leave request, the user will not be granted leave on the selected dates.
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
