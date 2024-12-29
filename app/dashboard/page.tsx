import { checkAuth } from '@/lib/auth'

export default async function Dashboard() {
    const session = await checkAuth()

    console.log(session)

    return (
        <div>
            Welcome {session.user.name}
            Your role: {session.user.role}
        </div>
    )
}