import React from 'react'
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import Link from 'next/link'

const LoginCard = () => {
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
                            <Input id="email" type='email' placeholder="Enter your email" />
                        </div>
                        <div className="flex flex-col space-y-1.5">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" type='password' placeholder="Enter your password" />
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
                    <Button className='text-white'>Login</Button>
                </div>
            </CardFooter>
        </Card>
    )
}

export default LoginCard
