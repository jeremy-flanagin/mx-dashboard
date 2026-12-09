import Image from "next/image"
import {getPlayerUsername} from "@/app/lib/player-data";

export default async function UserLogo({userIconURL="/default_head.png", uuid}: {userIconURL?: string, uuid: string}) {
    const size: number = 70;
    const username = uuid != null ? await getPlayerUsername({uuid: uuid}) : "player not present";

    return (
        <div className="flex flex-col items-center justify-content">
            <Image
                src={userIconURL}
                alt="The head of the user"
                width={size}
                height={size}
                className="pixelated border-[#00D4FF] border-4"
                loading="eager"
            />
            <p className="text-center wrap-anywhere pb-3 text-xl md:text-3xl">{username}</p>
        </div>
    )
}