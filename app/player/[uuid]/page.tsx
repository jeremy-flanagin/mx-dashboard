import ViolationStatistic from "@/app/ui/player/violation-statistic"
import { Suspense } from "react";
import { getPlayerViolations } from "@/app/lib/player-data";
import { timesSelection } from "@/app/lib/constants";
import { PLAYER_ROUTER_OBJ } from "@/app/lib/types";
import ViolationSkeleton from "@/app/ui/player/violation-skeleton";
import StatisticTable from "@/app/ui/player/statistic-table";

export const instant = false

export default async function Player({
   params
}: {
   params: Promise<{uuid: string}>
}) {
    const { uuid } = await params
    permanentRedirect(`${uuid}/overview`)
export default async function Player(props: PageProps<'/player/[uuid]'>) {
    const result = await props.params
    const { uuid } = PLAYER_ROUTER_OBJ.parse(result)

    const default_time = 24;
    const default_timeUnit = 1;

    return (
        <div className="pt-5 px-5 gap-5 grid grid-cols-2 md:grid-cols-3 text-center">
            <Suspense fallback={<ViolationSkeleton/>}>
              <ViolationStatistic uuid={uuid} d_time={default_time} d_timeUnit={default_timeUnit} d_violations={getPlayerViolations({
                  uuid: uuid,
                  timeAmount: default_time,
                  timeType: timesSelection[default_timeUnit][0] as string
              }).then(r => r)}/>
            </Suspense>
        </div>
    )
}