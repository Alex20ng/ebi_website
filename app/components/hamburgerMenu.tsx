"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { XIcon, MenuIcon } from "lucide-react";



const menu = {
  hidden: {
    y: "-100%"
  },
  visible: {
    y: 0,
    transition: {
      duration: 0.45,
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  },
  exit: {
    y: "-100%",
    transition: {
      duration: 0.35
    }
  }
};

const menuItem = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0
  }
};

export const HamburgerMenu = () => {
    const [onClick, setOnClick] = useState(false);

    useEffect(()=> {
        if (onClick) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [onClick])

    return (
        <>
            <button 
                onClick={() => setOnClick(!onClick)} 
                className="block lg:hidden ml-auto cursor-pointer relative z-50"
            >
                {onClick ? <XIcon color="white"/> :<MenuIcon color="white"/>}
            </button>
            <AnimatePresence>
                {onClick && (
                    <motion.div
                        variants={menu}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed inset-0 z-20 h-screen bg-black/70 backdrop-blur-xl flex flex-col items-center justify-center gap-10 text-white text-2xl font-semibold"
                        >
                        <motion.button className="cursor-pointer" variants={menuItem}>
                            Accueil
                        </motion.button>

                        <motion.button  className="cursor-pointer" variants={menuItem}>
                            A propos
                        </motion.button>

                        <motion.button className="cursor-pointer" variants={menuItem}>
                            Catalogue
                        </motion.button>

                        <motion.button className="cursor-pointer" variants={menuItem}>
                            Contact
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}