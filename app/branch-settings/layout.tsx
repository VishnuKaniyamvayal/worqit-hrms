import { Metadata } from "next"
import { Separator } from "@/components/ui/separator"
import { SidebarNav } from "@/components/SettingsSidebar"
import { getServerSession } from "next-auth"
import { authOptions } from "@/utils/authOptions"
import Header from "./_components/Header"

export const metadata: Metadata = {
    title: "Settings",
    description: "settings for application",
}

const sidebarNavItems = [
    {
        title: "General",
        href: "/branch-settings",
    },
    {
        title: "Designations",
        href: "/branch-settings/designation",
    },
    {
        title: "Shifts",
        href: "/branch-settings/shift",
    },
    {
        title: "Salary Components",
        href: "/branch-settings/salary",
    },
]

interface SettingsLayoutProps {
    children: React.ReactNode
}

export default async function SettingsLayout({ children }: SettingsLayoutProps) {

    const user = await getServerSession(authOptions);

    return (
        <>
            <Header user={user} />
            <div className="space-y-6 m-5 border py-5 pb-16 rounded-md min-h-[87vh] pl-8">
                <div className="space-y-0.5 ">
                    <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
                    <p className="text-muted-foreground">
                        Manage your company and branch settings
                    </p>
                </div>
                <Separator className="my-6" />
                <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
                    <aside className="-mx-4 lg:w-1/5">
                        <SidebarNav items={sidebarNavItems} />
                    </aside>
                    <div className="flex-1 lg:max-w-2xl w-full">
                        {children}
                    </div>
                </div>
            </div>
        </>
    )
}