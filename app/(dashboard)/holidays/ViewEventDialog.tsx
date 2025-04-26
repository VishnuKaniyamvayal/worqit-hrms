import {
    AlertDialog,
    AlertDialogAction,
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
        events,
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
                                <p key={index + 1} className="">{index + 1}. {event?.title}</p>
                            ))
                        }
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogAction>Close</AlertDialogAction>
            </AlertDialogContent>
        </AlertDialog>
    )
}
