import 'server-only'
import z from "zod"

export const UserSession = z.object({
    uuid: z.uuid(),
    expirationDate: z.date(),
    sessionId: z.string(),
})

export type UserSession = z.infer<typeof UserSession>