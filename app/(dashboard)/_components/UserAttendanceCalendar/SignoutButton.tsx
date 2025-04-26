"use client"

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import React from 'react'
import { signOut } from 'next-auth/react'
import { LogOut } from 'lucide-react'

const SignoutButton = () => {

    const router = useRouter()

    return (
        <Button size={"icon"} variant={'outline'} onClick={() => { signOut({ redirect: false }).then(() => { router.push("/login") }) }}><LogOut /></Button>
    )
}

export default SignoutButton