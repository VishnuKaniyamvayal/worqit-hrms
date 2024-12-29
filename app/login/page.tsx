'use client'

import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'

export default function Login() {
    const router = useRouter()
    const [error, setError] = useState('')

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const hostname = window.location.hostname
        const tenantId = hostname.split('.')[0]

        const result = await signIn('credentials', {
            email: formData.get('email'),
            password: formData.get('password'),
            tenantId: tenantId,
            redirect: false
        })

        if (result?.error) {
            setError('Invalid credentials')
        } else {
            router.push('/dashboard')
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            {error && <p className="text-red-500">{error}</p>}
            <input name="email" type="email" required />
            <input name="password" type="password" required />
            <button type="submit">Login</button>
        </form>
    )
}