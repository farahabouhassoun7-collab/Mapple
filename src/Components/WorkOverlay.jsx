import { HiCursorArrowRays } from "react-icons/hi2";


const WorkOverlay = ({ message }) => {
  return (
    <div className="absolute bottom-0 left-4 md:left-[25px] w-[90%] md:w-[85%] bg-white rounded-[10px] px-4 md:px-6 py-2 translate-y-full transition-transform duration-500 group-hover:translate-y-[-40%]">
        <div className="flex justify-between items-start gap-4 text-black">
          <div className="text-sm md:text-base">
            {message}
          </div>
            <HiCursorArrowRays className="bg-text-lightgreen text-black text-2xl md:text-3xl rounded-full p-1" />
        </div>
    </div>
  );
};

export default WorkOverlay;