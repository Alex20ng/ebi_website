"use client"

import { motion,AnimatePresence } from "framer-motion";
import { useState } from "react";
import { XIcon } from "lucide-react";

const showRate = {
    hidden: {opacity: 0, y:-10},
    visible: {
        opacity: 1,
        y: 0,
        transition: {duration: 0.3}
    },
    exit: {
        opacity: 0,
        y: -10,
        transition: {duration: 0.2}
    }
}

export const PriceButton = () => {
    const [isClick, setIsClick] = useState(false);

    return (
        <>
            <motion.button
                onClick={() => setIsClick(true)}
                whileTap={{scale: 0.95}}
                whileHover={{scale: 1.05}}
                className="cursor-pointer w-full lg:w-xl h-12 flex items-center justify-center bg-secondary font-courier font-bold text-white rounded-3xl"
            >
                Voir le prix
            </motion.button>
                <AnimatePresence>
                    {isClick && 
                        <motion.div
                            variants={showRate}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="w-full p-6 mt-[10%] lg:w-xl h-90 bg-primary rounded-2xl"
                        >
                            <div className="flex justify-end">
                                <button 
                                    onClick={() => setIsClick(false)}
                                    className="cursor-pointer"
                                >
                                    <XIcon/>
                                </button>
                            </div>
                            
                        </motion.div>
                    }
                </AnimatePresence>
        </>
    )
}