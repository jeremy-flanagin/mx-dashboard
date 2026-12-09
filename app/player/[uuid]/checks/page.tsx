export const instant = false

export default async function Player({
    params
}: {
    params: Promise<{uuid: string}>
}) {
    const { uuid } = await params

    return (
        <div>
            <p>Checks for {uuid}</p>
        </div>
    )
}