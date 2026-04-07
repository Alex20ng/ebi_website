import car1 from "@/public/car3.png";
import car2 from "@/public/car2.png";
import car3 from "@/public/car1.png";
import car4 from "@/public/car4.png";
import car5 from "@/public/car5.png";
import { Catalogue } from "./components/catalogue";
import { Carousel } from "antd";
import { CityCard } from "./components/cityCard";
import { MenuDeroulant } from "./components/menuDecoulant";
import { motion } from "framer-motion";
import { PriceButton } from "./components/priceButton";


export default function Home() {
  return (
    <div className="">
      <section className="min-h-screen p-8 lg:p-6 bg-primary">
        <h1 className="text-xl lg:text-4xl text-center font-mono font-bold text-secondary">
          Montrez à bord de l'exception
        </h1>
        <Carousel autoplay={true} autoplaySpeed={3000} className="mt-[25%] lg:mt-0">
          <Catalogue 
            model="KIA K7"
            description="Voyagez devient plus ageable quand le confort est au max." 
            img={car1}
          />
          <Catalogue 
            model="Mercedes"
            description="Voyagez devient plus ageable quand le confort est au max." 
            img={car2}
          />
          <Catalogue 
            model="Mercedes"
            description="Voyagez devient plus ageable quand le confort est au max." 
            img={car3}
          />
          <Catalogue 
            model="KIA K6"
            description="Voyagez devient plus ageable quand le confort est au max." 
            img={car4}
          />
          <Catalogue 
            model="KIA K7"
            description="Voyagez devient plus ageable quand le confort est au max." 
            img={car5}
          />
      </Carousel>
     </section>
     <section className="min-h-screen p-8 lg:p-6 bg-third">
        <h1 className="text-xl lg:text-4xl text-center font-mono font-bold text-primary lg:mb-[9%]">
          Explorez le Congo autrement
        </h1>
        <div className="flex flex-col lg:flex-row gap-4 mt-[10%]">
          <CityCard 
            name="Brazzaville" 
            description="Partez à la découverte d'une destination unique où chaque
                trajet devient une expérience inoubliable.
                Entre paysages magnifiques, culture locale et moments
                de détente, ce voyage vous promet des souvenirs mémorables
                dès les premiers kilomètres."
          />
          <CityCard 
            name="Pointe-Noire" 
            description="Partez à la découverte d'une destination unique où chaque
                trajet devient une expérience inoubliable.
                Entre paysages magnifiques, culture locale et moments
                de détente, ce voyage vous promet des souvenirs mémorables
                dès les premiers kilomètres."
          />
          <CityCard 
            name="Dolisie" 
            description="Partez à la découverte d'une destination unique où chaque
                trajet devient une expérience inoubliable.
                Entre paysages magnifiques, culture locale et moments
                de détente, ce voyage vous promet des souvenirs mémorables
                dès les premiers kilomètres."
          />
          <CityCard 
            name="Nkayi" 
            description="Partez à la découverte d'une destination unique où chaque
                trajet devient une expérience inoubliable.
                Entre paysages magnifiques, culture locale et moments
                de détente, ce voyage vous promet des souvenirs mémorables
                dès les premiers kilomètres."
          />

        </div>
     </section>
     <section className="min-h-screen p-8 lg:p-6 bg-third">
        <h1 className="text-3xs lg:text-4xl font-mono font-bold text-primary mb-[15%] lg:mb-[10%]">
          Choisissez votre trajet,<br/>
          découvrez votre prix instantanement
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <MenuDeroulant title="Départ" elements="Bruuhhh..."/>
            <MenuDeroulant title="Destination" elements="Bruuhhh..."/>
            <PriceButton/>
          </div>
          <MenuDeroulant title="Confort" elements="Bruuhhh..."/>
        </div>
     </section>
    </div>
  );
}
