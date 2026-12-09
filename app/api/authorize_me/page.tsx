import Unauthorized from "next/dist/client/components/builtin/unauthorized";
import Error from "next/dist/client/components/builtin/app-error";
import {createSession} from "@/app/lib/auth/session";
import {PLAYER_ROUTER_OBJ} from "@/app/lib/types";
import {error} from "next/dist/build/output/log";
import {notFound} from "next/navigation";

export const instant = false

export default async function Page({
    searchParams
                             }: {
    searchParams: Promise<{uuid: string}>
}) {
    if (!(process.env.NODE_ENV === "development")) {
        return notFound()
    }

    const result = await searchParams
    const {uuid} = PLAYER_ROUTER_OBJ.parse(result)

    const session = await createSession(uuid)

    return <p>{session.uuid} has been authorized, session id is {session.sessionId}</p>
}