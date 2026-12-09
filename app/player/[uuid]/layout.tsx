import UserLogo from "@/app/ui/player/user-logo";
import TopNav from "@/app/ui/player/top-nav";
import React, { Suspense } from "react";
import {PLAYER_ROUTER_OBJ} from "@/app/lib/types";
import UserLogoSkeleton from "@/app/ui/player/user-logo-skeleton";

export default async function Layout({
    children,
    params,
}: {
    children: React.ReactNode
    params: Promise<{uuid: string}>
}) {
    const result = await params
    const { uuid } = PLAYER_ROUTER_OBJ.parse(result)

    return (
        <div>
            <div className="flex flex-col bg-[#23232B] justify-center items-center md:pt-2 border-b-5 border-blue-900">
                <Suspense fallback={<><UserLogoSkeleton/><p>Loading Player...</p></>}>
                    <UserLogo uuid={uuid}/>
                    <TopNav uuid={uuid}/>
                </Suspense>
            </div>
            <div>
                {children}
            </div>
        </div>
    );
}