import React from "react"

export type formFieldDetails = {
    name: string,
    placeholder?: string,
    label: string,
    description?: string,
    render?: React.ReactNode
}