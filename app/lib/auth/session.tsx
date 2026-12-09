import { cookies } from "next/headers";
import {SignJWT, jwtVerify} from 'jose'
import {SessionPayload, UserSession} from '@/app/lib/definitions'
import {createUserSession, getUserSession, updateUserSession} from "@/app/lib/data/session";
import {cache} from "react";
import {redirect, RedirectType} from "next/navigation";
import {io} from "next/cache";
import {createKey} from "next/dist/shared/lib/router/router";
import {createSecretKey, generateKey, KeyObject, randomBytes} from "node:crypto";
import {randomString} from "@/app/lib/util";

const secretKey = process.env.SESSION_SECRET
const encodedKey = new TextEncoder().encode(secretKey)

export async function encrypt(payload: SessionPayload) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('1h')
        .sign(encodedKey)
}

export async function decrypt(session: string | undefined = '') {
    try {
        const { payload } = await jwtVerify(session, encodedKey, {
            algorithms: ['HS256'],
        })
        return payload
    } catch (error) {
        console.log('Failed to verify session')
    }
}

export const verifySession = cache(async () => {
    const cookieStore = await cookies();
    const cookie = cookieStore.get('session')?.value
    const session = await decrypt(cookie)

    if (!session?.userId) {
        redirect("/", RedirectType.replace)
    }

    return { isAuth: true, userId: session.userId }
})

export async function getSession(userUUID: string) : Promise<UserSession|undefined> {
    const session = await getUserSession(userUUID)
    if (!session) {
        console.debug('No user session')
        return undefined
    }

    if (!session.sessionId || !session.uuid || !session.expirationDate) {
        console.debug('Empty user session')
        return undefined
    }

    await io()

    if (!session.expirationDate || session.expirationDate < new Date()) {
        console.debug('Invalid session time, time: ' + session.expirationDate + " VS " + new Date() + ": " +session.uuid + ": " + session.sessionId)
        return undefined
    }
    return session
}

export async function createSession(userUUID: string): Promise<UserSession> {
    await io()

    const expiresAt = new Date(Date.now() + 60 * 60 * 1000)
    const session: UserSession = {uuid: userUUID, expirationDate: expiresAt, sessionId: randomString(16)}

    await createUserSession(session)

    return session
}

export async function refreshSession(userUUID: string, sessionId: string): Promise<boolean> {
    const session = await getSession(userUUID)
    if (!session || sessionId !== session.sessionId) {
        console.log('No session or invalid id')
        return false
    }
    await io()

    const expiresAt = new Date(Date.now() + 60 * 60 * 1000)
    const refreshedSession: UserSession = {uuid: session.uuid, expirationDate: expiresAt, sessionId: randomString(16)}

    await updateUserSession(refreshedSession)
    await setSessionCookies(refreshedSession)

    return true;
}

async function setSessionCookies(session: UserSession) {
    const encryptedSession = await encrypt({userId: session.uuid, expiresAt: session.expirationDate, sessionId: session.sessionId})

    const cookieStore = await cookies()
    cookieStore.set('session', encryptedSession, {
        httpOnly: true,
        secure: true,
        expires: session.expirationDate,
        sameSite: 'lax',
        path: '/',
    })
}