import {z} from "zod";

export const PLAYER_ROUTER_OBJ = z.object({
    uuid: z.uuid()
})

export type PLAYER_ROUTER = z.infer<typeof PLAYER_ROUTER_OBJ>