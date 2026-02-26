import work1 from "../assets/images/work-img-1.png";
import work2 from "../assets/images/work-img-2.png";
import work3 from "../assets/images/work-img-5.png";
import work4 from "../assets/images/work-img-4.png";
import work5 from "../assets/images/work-img-5.png";
import work6 from "../assets/images/work-img-6.png";

import WorkOverlay from "./WorkOverlay";

const LatestWorkSection = () => {

  const WORKS = [
    { image: work1, message: "AI-Powered ChatBot" },
    { image: work2, message: "AI-Powered E-Commerce" },
    { image: work3, message: "AI-Powered Landing Page" },
    { image: work4, message: "AI-Powered Product Page" },
    { image: work5, message: "AI-Powered Email Markiting" },
    { image: work6, message: "AI-Powered Video Production" },
  ];

  return (
    <div className="center-container border-b border-t border-x border-border-black py-10">
      
      {/* Title */}
      <div className="flex flex-col justify-center pt-20 pb-10 gap-3">
        <h3 className="text-white text-center text-[42px] font-bold">
          Our Latest Work.
        </h3>
        <p className="text-white text-center max-w-[500px] mx-auto">
          Discover how our platform empowers you to build, deploy, and manage intelligent AI agents with ease.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {WORKS.map((item, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-[10px] group cursor-pointer h-48 sm:h-60 md:h-72"
          >
            {/* Image */}
            <img
              src={item.image}
              alt=""
              className="w-full h-full object-cover transition duration-500 group-hover:opacity-50"
            />

            {/* Overlay */}
            <WorkOverlay message={item.message} />
          </div>
        ))}
      </div>

    </div>
  );
};

export default LatestWorkSection;