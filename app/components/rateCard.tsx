import Image from "next/image";
import quote from "@/public/citation.png"

type Author = {
    name: string,
    message: string
}

export const RateCard = ({name, message}: Author) => {
    return (
        <div className="flex flex-col gap-8 w-[80%] mx-auto mt-[5%] lg:w-2xs h-80 p-6 rounded-2xl bg-[#D9D9D9]">
            <Image src={quote} alt="" width={25} height={25}/>
            <span className="text-secondary text-2xl font-courier font-semibold">{message}</span>
            <span className="text-secondary text-2xl mt-auto font-bold font-serif">{name}</span>
        </div>
    )
}