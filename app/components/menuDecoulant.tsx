import { ChevronDownIcon } from "lucide-react"


type Menu = {
    title: string,
    elements: string
}

export const MenuDeroulant = ({title, elements}: Menu) => {
    return (
        <div className="w-full lg:w-xl h-15 bg-primary rounded-xl p-5 flex justify-between items-center text-secondary font-semibold text-xl font-courier">
            <p>{title}</p>
            <ChevronDownIcon className="cursor-pointer"/>
        </div>
    )
}