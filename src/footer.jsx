import NavFooter from "./NavFooter";
import Social from "./social";
import { FOOTERNAV } from './coffee.list'

const Footer = () => {
    return(
        <footer className="max-w-[1280px] mx-auto font-mons flex flex-col md:flex-row md:justify-between gap-10">
            <div className="max-w-[400px] space-y-4">
                <h2 className="text-4xl lg:text-5xl font-cliker">Bean Scene</h2>
                <p className="text-sm lg:text-xl">"Better beans. Better mornings. Start your journey with a cup of perfection. Whether you're grabbing a quick latte or settling in for the afternoon, we’ve got your caffeine needs covered."</p>
                <Social />
            </div>
            <div className="flex gap-12">
                {FOOTERNAV.map(item => (
                    <NavFooter 
                        key={item.id}
                        title={item.title}
                        items={item.items}
                    />
                ))}
            </div>
        </footer>
    )
}

export default Footer;