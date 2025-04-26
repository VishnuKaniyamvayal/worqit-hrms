


export async function POST(request: Request) {
    const data = await request.json()
    return new Response(JSON.stringify(data))
}