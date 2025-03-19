import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { UserType } from "@prisma/client"
import { CalendarEvent } from "@/components/ui/full-calendar"

export function ViewEventDialog(
    {
        isOpen,
        onOpenChange,
        selectedDate,
        events,
        user
    }:
        {
            isOpen: boolean,
            onOpenChange: (state: boolean) => void,
            selectedDate: Date,
            events: CalendarEvent[]
            user: { role: UserType, branch_id: string }
        }
) {
    return (
        <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Events</AlertDialogTitle>
                    <AlertDialogDescription className="">
                        {
                            events.map((event, index) => (
                                <p className="">{index + 1}. {event?.title}</p>
                            ))
                        }
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogAction>Close</AlertDialogAction>
            </AlertDialogContent>
        </AlertDialog>
    )
}
