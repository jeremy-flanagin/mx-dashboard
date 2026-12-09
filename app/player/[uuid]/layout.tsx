import UserLogo from "@/app/ui/player/user-logo";
import TopNav from "@/app/ui/player/top-nav";
import React, { Suspense } from "react";
import {PLAYER_ROUTER_OBJ} from "@/app/lib/types";
import UserLogoSkeleton from "@/app/ui/player/user-logo-skeleton";
import {ErrorMessage} from "next/dist/next-devtools/dev-overlay/components/errors/error-message/error-message";
import Error from "next/dist/client/components/builtin/app-error";

export default async function Layout({
    children,
    params,
}: {
    children: React.ReactNode
    params: Promise<{uuid: string}>
}) {
    const result = await params
    const {uuid} = PLAYER_ROUTER_OBJ.parse(result)

    return (
        <div>
            <div
                className="flex flex-col md:flex-row md:p-3">
                <Suspense fallback={<div><UserLogoSkeleton/><p>Loading Player...</p></div>}>
                    <UserLogo uuid={uuid}/>
                </Suspense>
            </div>
            <div>
                {children}
            </div>
        </div>
    );
}