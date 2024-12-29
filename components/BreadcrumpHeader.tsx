"use client"
import React from 'react'
import { Breadcrumb, BreadcrumbLink, BreadcrumbList } from "./ui/breadcrumb"
import { usePathname } from 'next/navigation'
const BreadcrumpHeader = () => {
    const pathName = usePathname();
    const paths = pathName == "/" ? [""] : pathName?.split("/");
    return (
        <div className='flex items-center flex-start'>
            <Breadcrumb>
                <BreadcrumbList>
                    {
                        paths.map((path, index) => (
                            <React.Fragment key={index}>
                                <BreadcrumbLink href={`/${path}`}>{path === "" ? "Home" : path}</BreadcrumbLink>
                                {index == paths.length - 1 && path != "" ? "" : "/"}
                            </React.Fragment>
                        ))
                    }
                </BreadcrumbList>
            </Breadcrumb>
        </div>
    )
}

export default BreadcrumpHeader