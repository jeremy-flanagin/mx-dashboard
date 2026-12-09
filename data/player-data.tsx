import 'server-only';
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL!, {
    ssl: false,
    user: process.env.DATABASE_USERNAME!,
    password: process.env.DATABASE_PASSWORD!,
});


export async function getUsername(uuid: string) {
    let result;
    try {
        result = await sql`SELECT name
                                 FROM Player
                                 WHERE playerid = ${uuid};`;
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