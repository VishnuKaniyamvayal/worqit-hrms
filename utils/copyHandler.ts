import { toast } from "sonner";

export const handleCopy = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard")
};