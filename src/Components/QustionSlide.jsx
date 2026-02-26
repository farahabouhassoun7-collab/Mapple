import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const QustionSlide = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border-black py-4">
      <div
        className="flex justify-between items-center cursor-pointer  px-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <p className="text-white text-[15px] ">
          {question}
        </p>

        {isOpen ? (
          <FaMinus className="text-white opacity-70 transition" />
        ) : (
          <FaPlus className="text-white opacity-50 transition" />
        )}
      </div>
      <div
        className={`
          overflow-hidden transition-all duration-500 px-4
          ${isOpen ? "max-h-40 mt-3" : "max-h-0"}
        `}
      >
        <p className="text-white opacity-60 text-[14px]">
          {answer}
        </p>
      </div>

    </div>
  );
};

export default QustionSlide;