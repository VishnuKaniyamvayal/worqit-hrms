"use client"

import { ApproveLeaveRequest } from "@/actions/attendance/leaveRequest"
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

export function ApproveDialog({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition();
    const router = useRouter()

    const approvalMutation = useMutation({
        mutationFn: ApproveLeaveRequest,
        onSuccess: () => {
            toast.success("Leave request approved successfully", { id: "approve" })
            startTransition(() => {
                router.refresh()
            })
        },
        onError: () => {
            toast.error("Leave request approval failed", { id: "approve" })
        }
    })

    const handleApprove = () => {
        toast.loading("Approving leave request", { id: "approve" })
        approvalMutation.mutate(id)
    }

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="default" size={"sm"}>Approve</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        By approving this leave request, the user will be granted leave on the selected dates.
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleApprove}>Continue</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
