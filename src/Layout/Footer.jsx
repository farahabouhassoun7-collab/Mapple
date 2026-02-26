import { NavLink } from "react-router-dom"
import logoMark from "../assets/images/logo-mark.svg"
import CopyRight from "../Components/CopyRight"
const Footer = () => { 
  return (
    <>
    <footer className="border-t border-border-black">
          <div className="center-container border-x border-border-black grid grid-cols-1 md:grid-cols-2 gap-10 py-6">
                <div className="flex flex-col gap-4">
                  <div> <img src={logoMark} alt="logo" /></div>
                  <p className="text-[#6a7282] text-sm max-w-[400px]">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="flex flex-col gap-4">
                          <h5 className="text-white">Product</h5>
                          <nav className="flex flex-col gap-1 text-[#6a7282]">
                            <NavLink to={"/about" } className=" hover:underline hover:decoration-[#6a7282] decoration-[0.5px]">About</NavLink>
                            <NavLink to={"/features" } className="hover:underline hover:decoration-[#6a7282] decoration-[0.5px]">Features</NavLink>
                            <NavLink to={"/pricing" } className="hover:underline hover:decoration-[#6a7282] decoration-[0.5px]">Pricing</NavLink>
                            <NavLink to={"/docs" } className="hover:underline hover:decoration-[#6a7282] decoration-[0.5px]">Docs</NavLink>
                          </nav>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h5 className="text-white">Company</h5>
                          <nav className="flex flex-col gap-1 text-[#6a7282]">
                          <NavLink to={"/about" } className="hover:underline hover:decoration-[#6a7282] decoration-[0.5px]">About</NavLink>
                          <NavLink to={"/careers" } className="hover:underline hover:decoration-[#6a7282] decoration-[0.5px]">Careers</NavLink>
                          <NavLink to={"/press" } className="hover:underline hover:decoration-[#6a7282] decoration-[0.5px]">Press</NavLink>
                          <NavLink to={"/partners" } className="hover:underline hover:decoration-[#6a7282] decoration-[0.5px]">Partners</NavLink>
                        </nav>
                    </div>
                </div>
          </div>
    </footer>
    <CopyRight/>
    </>
    
  )
}

export default Footer