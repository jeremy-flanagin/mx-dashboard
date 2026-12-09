import {sql} from "@/app/lib/data/db";
import {UserSession} from "@/app/lib/definitions";
import {cache} from "react";

export const getUserSession= cache(async (userUUID: string):Promise<UserSession | undefined> => {
    const data = await sql`
        SELECT UserId, SessionId, ExpirationDate
        FROM Session
        WHERE UserId = ${userUUID}
        FETCH FIRST 1 ROWS ONLY
        ;`
    const session = data[0]
    if (!session) {
        return undefined
    }
    return {uuid: session.userid, sessionId: session.sessionid, expirationDate: session.expirationdate}
})

export async function updateUserSession(UserSession: UserSession): Promise<void> {
    await sql`
        UPDATE SESSION 
        SET ExpirationDate = ${UserSession.expirationDate}, SESSIONId = ${UserSession.sessionId}
        WHERE UserId = ${UserSession.uuid}
 `
}

export async function createUserSession(UserSession: UserSession) {
    console.log(UserSession.sessionId)
    await sql`
        INSERT INTO Session(userid, sessionid, expirationdate) VALUES (${UserSession.uuid}, ${UserSession.sessionId}, ${UserSession.expirationDate.toISOString()})
        ON CONFLICT (userid) DO UPDATE SET sessionid = ${UserSession.sessionId}, expirationdate = ${UserSession.expirationDate}
    `
}