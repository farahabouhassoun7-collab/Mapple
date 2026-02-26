import CardsSection from "./CardsSection"

const OfferSection = () => {
  return (
   <div className="pb-20 center-container border-x border-t border-border-black"> 
      <div className="flex flex-col flex-1 justify-center">
        <div className="pt-20 pb-20">
          <h1 className="font-urbanist text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold max-w-2xl bg-linear-to-r from-white to-white/50 bg-clip-text text-transparent text-center mx-auto">What We Offer</h1>
          <p className="text-base text-[#d4d4d8] mt-2 max-w-lg text-center mx-auto">Explore amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat.</p>
        </div>
      </div>
      <CardsSection />
    </div>
  )
}

export default OfferSection