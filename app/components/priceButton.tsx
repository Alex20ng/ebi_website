"use client"

import { motion } from "framer-motion";


export const PriceButton = () => {
    return (
        <motion.button
            whileTap={{scale: 0.95}}
            whileHover={{scale: 1.05}}
            className="cursor-pointer w-full lg:w-xl h-12 flex items-center justify-center bg-secondary font-courier font-bold text-white rounded-3xl"
          >
            Voir le prix
          </motion.button>
    )
}