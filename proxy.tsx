import { NextRequest, NextResponse } from 'next/server'
import {decrypt, refreshSession} from '@/app/lib/auth/session'
import { cookies } from 'next/headers'

export default async function proxy(req: NextRequest) {
    const cookie = (await cookies()).get('session')?.value
    const session = await decrypt(cookie)

    if (!session?.userId) {
        const uuid = req.nextUrl.searchParams.get("uuid")
        if (!uuid) {
            console.debug(`Param not found`)
            return redirectToUnauthPage(req)
        }
        const sessionId = req.nextUrl.searchParams.get("sid")
        if (!sessionId) {
            console.debug(`Session id not found for ${uuid}`)
            return redirectToUnauthPage(req)
        }
        const success = await refreshSession(uuid, sessionId)
        if (!success) {
            console.debug(`Session not valid for ${uuid} with id ${sessionId}`)
            return redirectToUnauthPage(req)
        }
    }

    return NextResponse.next()
}

function redirectToUnauthPage(req: NextRequest): NextResponse {
    return NextResponse.rewrite(new URL("/unauthorized", req.url))
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon|.*\\.png$|unauthorized).*)'],
}