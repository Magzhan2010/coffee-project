import { useState } from "react";
import { FaBars,FaTimes } from "react-icons/fa";
const NavBar = () => {
    const backgroundItem = '/coffee_image.jpg';
    const [mobileNav, setMobileNav] = useState(false)
    const links = [
        { id: 1, link: "Home" },
        { id: 2, link: "Menu" },
        { id: 3, link: "About us" },
        { id: 4, link: "Contact us" },
    ]
    return (
        <header className="w-full relative">
            <div className="py-6 px-6  flex justify-around md:justify-between items-center">
                <span className="font-semibold text-2xl flex items-center gap-2 cursor-pointer">

                    <a href="#!"><img src="/coffee-iconNav.png" alt="" className="w-8"/></a><img src="/coffee-iconNav.png" alt="" className="w-8"/>
                    Neo Arabic
                </span>

                <ul className="hidden md:flex items-center gap-x-20">
                    {links.map(({id, link}) => (
                        <li key={id} className="cursor-pointer hover:opacity-90 transition-opacity">{link}</li>
                    ))}
                </ul>
                <div className="hidden md:block">

                    <button className="px-6 py-2 bg-[#F9C06A] hover:scale-105 hover:bg-[#f6b85a]  transition-transform rounded-2xl text-[#1e1e1e]">Sign In</button>
                </div>
                <div onClick={() => setMobileNav(prev => !prev)} className="cursor-pointer pr-4 z-50 md:hidden text-2xl">
                    {mobileNav ? <FaTimes /> : <FaBars />}
                </div>
                {mobileNav && (
                    <ul className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-white z-40">
                        {links.map(({ id,link }) => (
                            <li className="px-4 cursor-pointer py-6 text-2xl">{link}</li>
                        ))}
                        <button className="px-6 py-2 bg-[#F9C06A] rounded-2xl text-[#1e1e1e]">Sign In</button>
                    </ul>
                    
                )}
            </div>
            <div style={{backgroundImage: `url(${backgroundItem})`}}  
                className="bg-cover bg-no-repeat bg-center relative min-h-[600px] 
                md:min-h[700px] flex items-center after:content-[''] after:absolute after:inset-0  after:bg-black/30">
                    
                <div className="py-[80px] px-6 md:px-[80px] relative z-10 text-white max-w-[900px]">
                    <span className="text-lg md:text-xl">We've got your morning covered with</span>
                    <p className="font-cliker text-[150px] md:text[210px] leading-tight my-2">Coffee</p>
                    <p className="text-lg md:text-xl max-w-md opacity-90">It is best to start your day with a cup of coffee. Discover the
                        best flavours coffee you will ever have. We provide the best
                        for our customers.
                    </p>
                    <button className="mt-10 p-3 bg-[#F9C06A] rounded-2xl text-[#1e1e1e] font-bold hover:scale-105 transition-transform">Order now</button>
                </div>
            </div>
        </header>
        
    )
}

export default NavBar;