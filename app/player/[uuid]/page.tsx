import {permanentRedirect} from "next/navigation";

export const instant = false

export default async function Player({
   params
}: {
   params: Promise<{uuid: string}>
}) {
    const { uuid } = await params
    permanentRedirect(`${uuid}/overview`)
}
