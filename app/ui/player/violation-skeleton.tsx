'use client'

import { Open_Sans  } from "next/font/google"

const sans = Open_Sans({
    weight: '800',
    subsets: ['latin'],
})

export default function ViolationSkeleton() {

    return (
        <div className="flex justify-center">
            <div className="flex flex-col justify-center rounded-2xl bg-[#32323B] w-50 h-40 shadow-2xl shadow-gray-800">
                <p className={`text-white ${sans.className}`}>Fetching Violations...</p>
            </div>
        </div>
    )
}