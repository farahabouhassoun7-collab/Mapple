import { useState } from "react";
import logo from "../assets/images/logo.svg"
import Button from "../Components/Button"
import HeaderLinks from "../Components/HeaderLinks";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
     <>
     <header className="bg-background-black border-b border-[#1e2939] relative z-50">
          <div className="center-container flex items-center justify-between gap-3.5 py-3">
                <div className="flex items-center gap-4">
                    <img src={logo}  alt="" />
                </div>

                {/* desktop links */}
                <HeaderLinks />

                {/* actions */}
                <div className="hidden md:flex items-center gap-3">
                  <Button title={"Get Started"}/>
                </div>

                {/* mobile menu button */}
                <button aria-label="menu" onClick={() => setOpen(!open)} className="md:hidden text-white cursor-pointer z-50 relative">
                  {open ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </button>
          </div>
     </header>

     {/* mobile menu overlay - full screen with blur */}
     {open && (
       <div className="fixed inset-0 z-40 md:hidden">
         {/* backdrop with blur */}
         <div 
           className="absolute inset-0 bg-black/80 backdrop-blur-md"
           onClick={() => setOpen(false)}
         />
         
         {/* menu content */}
         <div className="relative z-50 flex flex-col items-center justify-center h-full">
           <HeaderLinks mobile={true} onLinkClick={() => setOpen(false)} />
           <div className="mt-8">
             <Button title={"Get Started"} />
           </div>
         </div>
       </div>
     )}
     </>
  ) 
}

export default Header