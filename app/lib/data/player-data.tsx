import 'server-only';
import { sql } from "@/app/lib/data/db";
import {StatisticData} from "@/app/lib/definitions";

export async function getUsername(uuid: string) {
    let result;
    try {
        result = await sql`SELECT name
                           FROM player
                           WHERE player.playerid = ${uuid};`;
    } catch (error) {
        console.log(error);
        return null;
    }

    if (result == null || result[0] == null) {
        return null;
    }
    return result[0].name as string;
}

export async function getViolations({uuid, timeType, timeAmount}: {uuid: string, timeType: string, timeAmount: number}): Promise<number> {
    // vli = vl increase, vld = vl decrease
    switch (timeType) {
        case "m": {break}
        case "w": {break}
        case "d": {break}
        case "h": {break}
        case "y": {break}
        default:
            throw new Error("Invalid input");
    }

    const interval: string = `'${timeAmount} ${timeType}'`

    let result;
    try {
        result = await sql`
            SELECT (COALESCE((SELECT SUM(value)
                              FROM CheckValue
                              WHERE metric IN ('vla')
                                AND DateTime >= date_subtract(current_timestamp, CAST(${interval} as INTERVAL))), 0) - COALESCE((SELECT SUM(value)
                                                                                                                                 FROM CheckValue
                                                                                                                                 WHERE metric IN ('vlr')
                                                                                                                                   AND DateTime >= date_subtract(current_timestamp, CAST(${interval} as INTERVAL))), 0)) as vl
            FROM CheckValue
            WHERE (PlayerId = ${uuid.toString()}
                AND DateTime >= date_subtract(current_timestamp, CAST(${interval} as INTERVAL)))
        `;
    } catch (error) {
        console.log(error);
        return 0;
    }
    if (result == null || result[0] == null) {
        return 0;
    }
    const violations = result[0].vl as number;
    return violations
}

export async function getCheckTableStatistics(uuid: string, filter: string, offset: number, limit: number): Promise<StatisticData[] | null>{
    const result = await sql`
        SELECT ct.name as "check", metric, datetime, value
        FROM CheckValue as cv
         LEFT JOIN CheckType as ct on ct.checktype = cv.checktype
        WHERE cv.playerid = ${uuid}
        OFFSET ${offset}
        LIMIT ${limit}
    `;

    const statData: StatisticData[] = [];
    const resultLen = result.length;
    for (let i = 0; i < resultLen; ++i) {
        const row = result[i];
        statData[i] = {
            id: i.toString(),
            check: row.check,
            metric: row.metric,
            dateTime: row.datetime,
            value: row.value,
        }
    }

    return statData;
}