'use client'

import { Open_Sans  } from "next/font/google"
import {Suspense, use, useState} from "react";
import { getPlayerViolations } from "@/app/lib/player-data";
import { timesSelection } from "@/app/lib/constants";

const sans = Open_Sans({
    weight: '800',
    subsets: ['latin'],
})

export default function ViolationStatistic({uuid, d_time, d_timeUnit, d_violations}: {
    uuid: string,
    d_time: number,
    d_timeUnit: number
    d_violations: Promise<number>
}) {
    const [timeUnit, setTimeUnit] = useState<number>(d_timeUnit)
    const [time, setTime] = useState<number>(d_time)
    const [violations, setViolations] = useState(use(d_violations))

    return (
        <div className="flex justify-center">
            <div className="flex flex-col justify-center rounded-xl md:rounded-2xl gap-2 md:gap-4 bg-[#32323B] w-50 h-35 md:h-40 shadow-2xl shadow-gray-800">
                <p className={`text-[#DEDEDE] ${sans.className} text-xl md:text-3xl `}>Violations</p>
                <p className="text-red-600 text-5xl">{violations}</p>
                <div className="flex flex-row justify-center gap-1">
                    <input
                        className="w-15 pr-1 text-center bg-[#1A1A1A] border-[#5E5E5E] border-1 hover:bg-[#1E1E1E] focus:bg-[#43434B]"
                        value={time}
                        min={1}
                        max={timesSelection[timeUnit][1]}
                        type="number"
                        onChange={async (e) => {
                            const valid = e.target.reportValidity()
                            if (!valid) return
                            const num = parseInt(e.currentTarget.value)
                            setTime(num)
                            if (num != null && !isNaN(num) && num > 0 && num < (timesSelection[timeUnit][1] as number)) {
                                console.log(num)
                                const newViolations = await getPlayerViolations({uuid: uuid, timeAmount: num, timeType: timesSelection[timeUnit][0] as string})
                                setViolations(newViolations)
                            }
                        }}
                    />
                    <p className="text-xl text-[#AAAAAA]">/</p>
                    <select
                        className="w-10 md:w-15 p-1 bg-[#1A1A1A] border-[#5E5E5E] border-1 hover:bg-[#1E1E1E] focus:bg-[#3E3E3E]"
                        value={timeUnit}
                        onChange={async (e) => {
                            const index = parseInt(e.target.value)
                            if (index == timeUnit) return
                            if (isNaN(time)) return
                            setTimeUnit(index)
                            const maxNum = timesSelection[index][1] as number
                            if (maxNum < time) {
                                setTime(maxNum)
                            } else if (time < 0) {
                                setTime(0)
                            }
                            const newViolations = await getPlayerViolations({uuid: uuid, timeAmount: time, timeType: timesSelection[timeUnit][0] as string})
                            setViolations(newViolations)
                        }}
                    >
                        {timesSelection.map((item, index) => {
                            return (
                                <option key={index} value={index}>
                                    {item[0]}
                                </option>
                            )}
                        )}
                    </select>
                </div>
            </div>
        </div>
    )
}