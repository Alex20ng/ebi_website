"use client"

import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";


export const ReserverButton2 = () => {
    return (
        <motion.button
            whileTap={{scale: 0.95}}
            whileHover={{scale: 1.05}}
            className="w-[35%] lg:w-[12%] flex gap-3 p-1 lg:p-1.5 text-2xs justify-center items-center bg-secondary font-bold text-white rounded-3xl cursor-pointer"
        >
            Reservez 
            <ArrowRightIcon/>
        </motion.button>
    )
}