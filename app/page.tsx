import car1 from "@/public/car3.png";
import car2 from "@/public/car2.png";
import car3 from "@/public/car1.png";
import car4 from "@/public/car4.png";
import car5 from "@/public/car5.png";
import Image from "next/image";
import car from "@/public/car.png";
import logo from "@/public/logo.png";
import { Catalogue } from "./components/catalogue";
import { Carousel } from "antd";
import { CityCard } from "./components/cityCard";
import { MenuDeroulant } from "./components/menuDeroulant";
import { PriceButton } from "./components/priceButton";
import { RateCard } from "./components/rateCard";
import { ReserverButton } from "./components/reserverButton";
import { HamburgerMenu } from "./components/hamburgerMenu";
import { ContactButton } from "./components/contactButton";
import { ReserverButton2 } from "./components/reserverButton2";


export default function Home() {
  return (
    <div className="">
      <section className="min-h-screen">
        <div 
          className="relative bg-center bg-size-100 lg:bg-size-20 h-screen"
          style={{
            backgroundImage: "url('/bg.png')"
          }}
        >
          <div className="p-4 lg:p-0">
            <div className="flex h-10 lg:bg-black/70">
              <Image
                src={logo}
                alt="LOGO"
                width={80}
                height={80}
              />
              <HamburgerMenu/>
              <div className="hidden lg:flex justify-end gap-6 items-center text-white mr-4 w-[50%] text-2xs font-semibold ml-auto">
                <button className="cursor-pointer">Accueil</button>
                <button className="cursor-pointer">A propos</button>
                <button className="cursor-pointer">Catalogue</button>
                <ContactButton/>
              </div>
            </div>
            <div className="absolute top-8/10 lg:top-7/10 right-32/100 lg:right-48/100 transform rotate-348">
              <Image
                src={car}
                alt="Voiture"
                width={120}
                height={120}
              />
            </div>
            <h1 className="mt-[60%] mb-[5%] lg:ml-[4%] lg:mt-[12%] lg:mb-0 text-4xl lg:text-6xl text-white font-bold font-serif">
              Ne voyagez plus.<br/>
              Impréssionnez.
            </h1>
            <div className="lg:ml-[4%] mt-[3%]">
              <ReserverButton2/>
            </div>
          </div>
          
        </div>
      </section>
      <section className="lg:min-h-screen p-8 lg:p-6 bg-primary">
        <h1 className="text-xl lg:text-4xl text-center font-serif font-bold text-secondary">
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
        <h1 className="text-xl lg:text-4xl text-center font-serif font-bold text-primary lg:mb-[9%]">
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
     <section className="lg:min-h-screen p-8 lg:p-6 bg-third">
        <h1 className="text-3xs lg:text-4xl font-serif font-bold text-primary mb-[15%] lg:mb-[10%]">
          Choisissez votre trajet,<br/>
          découvrez votre prix instantanement
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <MenuDeroulant title="Départ" options={["Pointe-Noire", "Brazzaville","Nkayi","Dolisie","Ouesso"]}/>
            <MenuDeroulant title="Destination" options={["Pointe-Noire", "Brazzaville","Nkayi","Dolisie","Ouesso"]}/>
            <div className="hidden lg:block">
              <PriceButton/>
            </div>
          </div>
          <div className="mt-8 mb-8 lg:mt-0 lg:mb-0">
            <MenuDeroulant title="Formule" options={["Classique","Confort","Diamant","Saphir"]}/>
          </div>
          <div className="block lg:hidden">
            <PriceButton/>
          </div>
        </div>
     </section>
     <section className="min-h-screen p-5 lg:p-6 bg-primary">
        <h1 className="text-xl lg:text-4xl font-serif font-bold text-secondary">
          L'expérience vecue par nos clients
        </h1>
        <div className="flex flex-col gap-8 lg:flex-row mb-[5%] lg:mb-[1%]">
          <RateCard name="Alex Ngassaki" message="Service rapide et voyage très confortable."/>
          <RateCard name="Gloire Ngassaki" message="Service rapide et voyage très confortable."/>
          <RateCard name="Alex Ngassaki" message="Service rapide et voyage très confortable."/>
          <RateCard name="Gloire Ngassaki" message="Service rapide et voyage très confortable."/>
        </div>
        <hr/>
        <footer className="flex flex-col lg:flex-row gap-8 justify-between mt-[5%]">
          <div className="text-secondary text-xl w-xs">
            <h2 className="font-bold font-serif mb-[5%]">EBI Service</h2>
            <p className="text-xs font-serif">
              Partez à la découverte d'une destination unique où chaque
              trajet devient une expérience inoubliable.
              Entre paysages magnifiques, culture locale et moments
              de détente, ce voyage vous promet des souvenirs mémorables
              dès les premiers kilomètres.
            </p>
          </div>
          <div className="text-secondary">
            <h2 className="font-bold font-serif text-xl">Contactez nous</h2>
            <div className="flex flex-col mt-[3%]">
              <span>ebi@exemple.com</span>
              <span>Tel: +242 06 767 66 43</span>
              <span>Adresse: 7 rue eby, Massengo</span>
            </div>
          </div>
          <div className="text-secondary text-xl">
            <h2 className="font-bold font-serif">Nos réseaux</h2>
            <div className="flex gap-4 mt-[5%] mb-[1%]">
              <div className="w-6 aspect-square bg-secondary rounded-full"></div>
              <div className="w-6 aspect-square bg-secondary rounded-full"></div>
              <div className="w-6 aspect-square bg-secondary rounded-full"></div>
              <div className="w-6 aspect-square bg-secondary rounded-full"></div>
            </div>
            <div className="lg:mt-[10%] mt-[5%]">
              <ReserverButton/>
            </div>
          </div>
        </footer>
     </section>
    </div>
  );
}
