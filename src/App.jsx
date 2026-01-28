import { useState } from 'react'
import AbCoffee from './abCoffee'
import './App.css'
import Footer from './footer'
import NavBar from './navbar'
import CoffeeSection from './coffeeSection'
import { COFFEE } from './coffee.list'
import { SECTION } from './coffee.list'
import CoffeeCard from './coffeeCard'
import SectionCard from './coffee-wrap'
import CoffeeCardWrap from './coffee-wrap-text'
import TitleCoffee from './coffeeTitle'
import CoffeeCup from './coffeeCup'

  function App() {
    const [more,setMore] = useState(false)
    return (
      <>
      
        <div className='font-mons bg-white text-[#222] font-normal max-w-[1280px] my-12 mx-auto'>
          <NavBar />
          <AbCoffee more={more} setMore={setMore}/>
          <CoffeeSection />
          <div className='flex flex-wrap justify-between items-center gap-x-2 text-center md:flex-row md:justify-between md:gap-x-2'>
            {COFFEE.map(item => (
            <CoffeeCard 
              key={item.id}
              name={item.name}
              image={item.img}
              description={item.description}
              price={item.price}
            />
          ))}
          </div>
          <CoffeeCardWrap />
          <div className='flex flex-wrap justify-between items-center gap-x-2 text-center md:flex-row md:justify-between md:gap-x-2'>
            {SECTION.map(id => (
            <SectionCard
              key={id.id}
              img={id.img}
              title={id.title}
              description={id.description}
            />
          ))}
          </div>
          <TitleCoffee />
          <CoffeeCup />
        </div>
        <div className="w-full bg-[#442808] relative overflow-hidden text-white" style={{backgroundImage: 'url(/coffeeFooter.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
          <div className="absolute inset-0 bg-black/30 backdrop-blur-xs"></div>
          <div className="relative z-10 py-16">
            <Footer />
          </div>
        </div>

      </>
    )
  }

  export default App
