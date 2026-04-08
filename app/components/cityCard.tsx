

type City = {
    name: string,
    description: string
}

export const CityCard = ({name, description}: City) => {
    return (
        <div className="w-[90%] mx-auto  lg:w-[20%] h-90 flex flex-col gap-3 bg-primary text-secondary p-5 rounded-3xl items-center">
            <div className="w-15 aspect-square bg-secondary rounded-full"></div>
            <h2 className="font-serif font-bold">{name}</h2>
            <p className="mt-3 italic font-serif text-center text-xs">
                {description}
            </p>
        </div>
    )
}