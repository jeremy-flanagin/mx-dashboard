import {randomBytes} from "node:crypto";

export function randomString(length: number) {
    return randomBytes(length).toString('hex');
}