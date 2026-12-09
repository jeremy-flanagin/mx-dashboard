import Link from "next/link";

export default async function TopNav({uuid}: {uuid: string}) {
    const routes = [
        ["Overview", "/overview"],
        ["Checks", "/checks"]
    ]

    return (
        <div className="flex flex-row items-end justify-center gap-20 pb-1">
            {routes.map((routeDetails) =>
                <Link className="bg-background text-center justify-center w-20 border-2 rounded-md border-blue-600 hover:bg-blue-600 focus:bg-fuchsia-800"
                      key={routeDetails[0]} href={`/player/${uuid}${routeDetails[1]}`}>
                    {routeDetails[0]}
                </Link>
            )}
        </div>
    )
}