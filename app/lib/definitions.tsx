import 'server-only'
import z from "zod"
import { JWTPayload } from "jose";

export const UserSession = z.object({
    uuid: z.uuid(),
    expirationDate: z.date(),
    sessionId: z.string(),
})

export type UserSession = z.infer<typeof UserSession>

export interface SessionPayload extends JWTPayload {
    userId: string,
    expiresAt: Date,
    sessionId: string
}