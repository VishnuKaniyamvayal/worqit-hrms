"use client"
import { ThemeProvider } from "next-themes"
import React, { useState } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { Toaster } from "sonner"
import { SessionProvider } from "next-auth/react"
import SessionTimeout from "../sessionTimeout"

function AppProviders({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(() => new QueryClient())
    return (
        <QueryClientProvider client={queryClient}>
            <SessionProvider>
                <SessionTimeout />
                <ThemeProvider
                    attribute={"class"}
                    defaultTheme={"system"}
                    enableSystem >
                    <Toaster />
                    {children}
                </ThemeProvider>
            </SessionProvider>
            <ReactQueryDevtools />
        </QueryClientProvider>
    )
}

export default AppProviders