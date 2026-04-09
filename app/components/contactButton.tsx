"use client";

import { motion } from "framer-motion";

export const ContactButton = () => {
    return(
        <motion.button
            className="w-[15%] p-0.5 bg-secondary text-white font-bold rounded-3xl cursor-pointer"
            whileTap={{scale: 0.95}}
            whileHover={{scale: 1.05}}
        >
            Contacts
        </motion.button>
    )
}