"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { buttonVariants } from "./ui/button"

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
    items: {
        href: string
        title: string
    }[]
}

export function SidebarNav({ className, items, ...props }: SidebarNavProps) {
    const pathName = usePathname()

    const isActiveRoute = (route: string) => {
        const endPoint = pathName.split("/").pop()
        const endPointRoute = route.split("/").pop()
        return endPoint == endPointRoute
    }

    return (
        <nav
            className={cn(
                "flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1",
                className
            )}
            {...props}
        >
            {items.map((item) => (
                <Link className={buttonVariants({
                    variant: isActiveRoute(item.href) ?
                        "sidebarActiveItem" :
                        "sidebarItem"
                })} key={item.href} href={item.href}>
                    {/* <route.icon size={20}></route.icon> */}
                    {item.title}
                </Link>
            ))}
        </nav>
    )
}