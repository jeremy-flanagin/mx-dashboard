import Image from "next/image"
import {getPlayerUsername} from "@/app/lib/player-data";

export default async function UserLogo({userIconURL="/default_head.png", uuid}: {userIconURL?: string, uuid: string}) {
    const size: number = 100;
    const username = uuid != null ? await getPlayerUsername({uuid: uuid}) : "skin not found";

    return (
        <div className="pt-1 md:p-3 border-[#2A2A2A] border-5 bg-[#1A1A1A] flex flex-col md:flex-row gap-1 md:gap-5 items-center justify-content">
            <Image
                src={userIconURL}
                alt="The head of the user"
                width={size}
                height={size}
                className="pixelated outline-[#223A3A] outline-4"
                loading="eager"
            />
            <p className="text-center wrap-anywhere pb-3 text-xl md:text-3xl">{username}</p>
        </div>
    )
}