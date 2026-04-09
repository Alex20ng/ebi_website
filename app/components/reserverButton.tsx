"use client"

import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";


export const ReserverButton = () => {
    return (
        <motion.button
            whileTap={{scale: 0.95}}
            whileHover={{scale: 1.05}}
            className="w-[30%] lg:w-[80%] flex gap-3 p-1 text-xs justify-center items-center bg-secondary font-bold text-white rounded-3xl cursor-pointer"
        >
            Reservez 
            <ArrowRightIcon/>
        </motion.button>
    )
}