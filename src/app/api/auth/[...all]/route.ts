import { auth } from '@/lib/auth'

const handler = (request: Request) => auth ? auth.handler(request) : new Response('Sign-in is not configured', { status: 404 })
export { handler as GET, handler as POST }
