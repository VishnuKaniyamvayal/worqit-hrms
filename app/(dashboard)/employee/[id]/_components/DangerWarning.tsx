import { AlertCircle } from "lucide-react"

import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert"

export function DangerWarning() {
    return (
        <Alert variant="default" className="bg-yellow-900">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Warning</AlertTitle>
            <AlertDescription>
                Changing shift may affect in employees attendance process. Be careful and re-check before clicking save
            </AlertDescription>
        </Alert>
    )
}
