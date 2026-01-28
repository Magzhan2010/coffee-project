const CoffeeCup = () => {
  return (
    <section 
      // Используем style для фонового изображения, так надежнее
     
      className="bg-[url(/bgCoffee.jpg)] bg-cover bg-no-repeat bg-center p-8 md:p-20 mt-20 flex flex-col md:flex-row justify-between items-center gap-10"
    >
      <div className="max-w-[575px] flex flex-col gap-y-6">
        <h1 className="font-player text-4xl lg:text-6xl text-white ">	
          Get a chance to have an <span className="block">Amazing morning</span>
        </h1>
        <p className="font-player text-lg text-white/90 max-w-[409px]">
          We are giving you a one-time opportunity to
          experience a better life with coffee.
        </p>
        <div> 
            <button className="rounded-full bg-[#F9C06A] text-[#1E1E1E] px-8 py-3 font-bold hover:scale-105 transition-all active:scale-95">
                Order Now
            </button>
        </div>
      </div>

      <div className="w-[200px] lg:w-[300px] animate-float" >
        <img src="/cup.png" alt="Cup of fresh coffee" className="w-full h-auto drop-shadow-2xl"/>
      </div>
    </section>
  )
}

export default CoffeeCup;