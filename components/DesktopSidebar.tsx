"use client"

import { Calendar, CalendarDays, CircleUserRound, ClipboardCheck, ContactRound, HomeIcon, MenuIcon, UserRoundPlus, UsersRound, Wallet, Workflow } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { buttonVariants } from "./ui/button"
import { usePathname } from "next/navigation"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Logo from "./Logo"
import { roleProtectedRoutes } from "@/lib/roles"
import { useSession } from "next-auth/react"
import { UserType } from "@prisma/client"


const routes = [
    {
        href: "/",
        label: "Home",
        icon: HomeIcon
    },
    {
        href: "/employees",
        label: "Employees",
        icon: UsersRound
    },
    {
        href: "/add-employee",
        label: "Add Employee",
        icon: UserRoundPlus
    },
    {
        href: "/holidays",
        label: "Holiday Calendar",
        icon: Calendar
    },
    {
        href: "/my-profile",
        label: "My Profile",
        icon: CircleUserRound
    },
    {
        href: "/my-attendance",
        label: "My Attendance",
        icon: ContactRound
    },
    {
        href: "/leave-request",
        label: "Leaves",
        icon: CalendarDays
    },
    {
        href: "/salary",
        label: "My Salary",
        icon: Wallet
    },
    {
        href: "/salaryprocess",
        label: "Payroll Process",
        icon: Workflow
    },
    {
        href: "/salaryassign",
        label: "Salary Assign",
        icon: ClipboardCheck
    },
]


const DesktopSidebar = () => {

    const pathName = usePathname()

    const { data: session } = useSession();

    const userType = session?.user?.role as UserType

    const isActiveRoute = (routeHref: string) => {
        // Handle the root route separately for an exact match.
        if (routeHref === "/") {
            return pathName === "/";
        }
        // Check for an exact match or if the current path is a sub-route.
        return pathName === routeHref || pathName.startsWith(`${routeHref}/`);
    };

    return (
        <div className="hidden max-w-[280px] min-w-[280px] overflow-hidden lg:block bg-primary/5 dark:bg-secondary/50 dark:text-foreground text-muted-foreground border-r-2 border-separate">
            {/* logo */}
            <Logo />
            <Separator />
            <div className="flex flex-col p-3 gap-1">
                {
                    routes.map((route) => (

                        roleProtectedRoutes[route.href].includes(userType) &&

                        <Link className={buttonVariants({
                            variant: isActiveRoute(route.href) ?
                                "sidebarActiveItem" :
                                "sidebarItem"
                        })} key={route.href} href={route.href}>
                            <route.icon size={20}></route.icon>
                            {route.label}
                        </Link>
                    ))
                }
            </div>
        </div>
    )
}

export function MobileSideBar() {
    const [isOpen, setIsOpen] = useState(false)
    const pathName = usePathname()
    const activeRoute = routes.find((route) => (
        route.href.length > 0 && pathName.includes(route.href) || routes[0]
    ))

    return (
        <div className={"lg:hidden bg-background border-separate"}>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button variant={"ghost"} size={"icon"}>
                        <MenuIcon />
                    </Button>
                </SheetTrigger>
                <SheetContent side={"left"}>
                    <Logo />
                    <Separator />
                    <div className="flex flex-col p-3 gap-y-3">
                        {
                            routes.map((route) => (
                                <Link className={buttonVariants({
                                    variant: activeRoute?.href === route.href ?
                                        "sidebarActiveItem" :
                                        "sidebarItem"
                                })}
                                    onClick={() => { setIsOpen(false) }}
                                    key={route.href} href={route.href}>
                                    <route.icon size={20}></route.icon>
                                    {route.label}
                                </Link>
                            ))
                        }
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    )
}

export default DesktopSidebar