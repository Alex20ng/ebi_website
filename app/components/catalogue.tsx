"use client"

import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import { ReserverButton } from "./reserverButton";

type Car = {
    model: string,
    description: string,
    img: StaticImageData
}

export const Catalogue = ({model, description, img}: Car) => {
    return (
        <div className="w-[90%] relative mx-auto">
            <h2 className="absolute mt-[10%] lg:mt-[5%] inset-0 text-6xl lg:text-12xl text-secondary text-center font-bold font-serif">
                {model}
            </h2>
            <Image
                src={img}
                alt=""
                width={800}
                className="relative mx-auto"
            />
            <div className="block lg:flex lg:justify-between lg:items-center lg:-mt-19">
                <p className="text-secondary leading-tight font-courier text-2xs">
                <span className="font-bold">
                    {model}<br/>
                </span>
                {description}
            </p>
            <motion.button
                whileTap={{scale: 0.95}}
                whileHover={{scale: 1.05}}
                className="w-[40%] lg:w-[12%] mt-[5%] lg:mt-[2%] mb-[8%] lg:mb-0 p-1 flex gap-3 items-center justify-center bg-secondary text-white font-semibold rounded-3xl cursor-pointer"
            >
                Reservez 
                <ArrowRightIcon/>
            </motion.button>
            </div>
        </div>
    )
}