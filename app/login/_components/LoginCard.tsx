import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from 'next/link'
import { signIn } from "next-auth/react"
import { useRouter } from 'next/navigation'
const LoginCard = () => {
    const router = useRouter()
    const [credentials, setCredentials] = useState<{ email: string, password: string }>({
        email: "",
        password: ""
    })

    async function handleSubmit(e: any) {
        e.preventDefault()

        const hostname = window.location.hostname
        const tenantId = hostname.split('.')[0]

        const result = await signIn('credentials', {
            email: credentials.email,
            password: '1',
            tenantId: credentials.password,
            redirect: false
        })

        if (result?.error) {
            console.log('Invalid credentials')
        } else {
            router.push('/')
        }
    }

    return (
        <Card className="w-[350px]">
            <CardHeader>
                <CardTitle><h2 className='text-2xl'>Login</h2></CardTitle>
                <CardDescription>Enter your credentials</CardDescription>
            </CardHeader>
            <CardContent>
                <form>
                    <div className="grid w-full items-center gap-4">
                        <div className="flex flex-col space-y-1.5">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type='email' placeholder="Enter your email" onChange={(e) => {
                                setCredentials({ ...credentials, email: e.target.value })
                            }} />
                        </div>
                        <div className="flex flex-col space-y-1.5">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" type='password' placeholder="Enter your password"
                                onChange={(e) => {
                                    setCredentials({ ...credentials, password: e.target.value })
                                }}
                            />
                        </div>
                        <div className="flex flex-col space-y-1.5">
                            <Link href={"/forgot-password"}>
                                <p className='text-xs text-right text-muted-foreground hover:text-primary'>Forgot Password ?</p>
                            </Link>
                        </div>
                    </div>
                </form>
            </CardContent>
            <CardFooter className="flex justify-between flex-1">
                <div className='flex justify-end flex-1'>
                    <Button className='text-white'
                        // disabled={loginBtn}
                        onClick={handleSubmit}
                    >Login</Button>
                </div>
            </CardFooter>
        </Card>
    )
}

export default LoginCard
