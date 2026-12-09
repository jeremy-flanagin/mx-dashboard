import 'server-only'
import z from "zod"
import { JWTPayload } from "jose";
// @ts-ignore
import {TableNode} from "@table-library/react-table-library";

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

export interface StatisticData extends TableNode {
    id: string
    check: string,
    metric: string,
    dateTime: Date,
    value: number,
}