'use server'

import {getUsername, getViolations} from "@/data/player-data";
import {cache} from "react";
import {ZodUUID} from "zod";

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
