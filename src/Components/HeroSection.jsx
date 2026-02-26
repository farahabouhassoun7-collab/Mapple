import { FaArrowTrendUp } from "react-icons/fa6";
import { FiArrowDownRight } from "react-icons/fi";
import logo from "../assets/images/rating-logo-mark.svg"
import { FaStar } from "react-icons/fa";
import Button from "./Button";
const HeroSection = () =>{
  return (
  <div className="center-container border-x border-border-black">
      <div className="flex flex-col items-center justify-center pt-10 md:pt-20 pb-10 md:pb-20 px-4 md:px-0">
       <div className="flex gap-2 text-center items-center mb-4"><FaArrowTrendUp className="text-white" /><p className="text-white">Trusted by 50,000+ users worldwide</p></div>
       <h1 className="text-center font-urbanist text-2xl sm:text-3xl md:text-[42px] lg:text-6xl font-bold max-w-2xl bg-linear-to-r from-white to-white/50 bg-clip-text text-transparent mb-6">Everything you need to <span className="text-text-lightgreen">scale</span> your agency</h1>
       <p className="text-[#d4d4d8] max-w-lg text-center mb-6 px-2">Explore amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat.</p>
       <div className="flex flex-col sm:flex-row gap-4 items-center mb-8">
        <Button title={"Get Started"}/>
        <button className="border border-[#4a5565] rounded-[8px] text-white flex gap-2 py-2 px-5 cursor-pointer hover:bg-[#101828]">See How It Works<FiArrowDownRight className="mt-1.5"/></button>
       </div>
       <div className="flex flex-wrap items-center gap-3 justify-center">
        <div className="mt-1"><img src={logo} alt="" /></div>
        <div className="flex items-center gap-1 mt-1.5">
            <FaStar className="text-text-darkyellow" />
            <FaStar className="text-text-darkyellow" />
            <FaStar className="text-text-darkyellow" />
            <FaStar className="text-text-darkyellow" />
            <FaStar className="text-text-darkyellow" />
        </div>
        <p className="text-white">| Innovating UI solution 2025 by Prebuiltui</p>
       </div>
    </div>
  </div>
  )
}

export default HeroSection