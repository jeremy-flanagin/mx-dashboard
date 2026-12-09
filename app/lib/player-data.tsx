'use server'

import {getCheckTableStatistics, getUsername, getViolations} from "@/app/lib/data/player-data";
import {cache} from "react";
import {StatisticData} from "@/app/lib/definitions";
// @ts-ignore
import {Data} from "@table-library/react-table-library";


export const getPlayerUsername = cache(async({uuid}: {uuid: string}): Promise<string|null> => {
    const name = await getUsername(uuid);
    if (name == null) {
        return "name_not_present"
    }
    return name;
})

export const getPlayerViolations = cache(async({uuid, timeType, timeAmount}: {uuid: string, timeType: string, timeAmount: number}): Promise<number> => {
    const val = await getViolations({uuid, timeType, timeAmount});
    return val;
})

export const getPlayerTableStatistics = cache(async({uuid, filter, page, limit}: {uuid: string, filter: string, page: number, limit: number}): Promise<Data<StatisticData>> => {
    const statistics = await getCheckTableStatistics(uuid, filter, page * limit, limit);
    return {pageInfo: page, nodes: statistics};
})