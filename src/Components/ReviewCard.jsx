import { FaStar } from "react-icons/fa";

const ReviewCard = ({ text,review, rating }) => {
  return (
    <div className="max-w-md text-white transition-all duration-500 ">

      {/* Stars */}
      <div className="flex gap-1 text-yellow-400 mb-4">
        {[...Array(rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>
        
      <p className="text-white font-bold1 text-[20px] mb-4">{text}</p>
      {/* Review Text */}
      <p className="opacity-80 leading-relaxed text-[15px] mb-6">
        {review}
      </p>

      {/* Read More */}
      <button className="mt-6 text-white underline underline-offset-4 hover:opacity-70 transition">
        Read more →
      </button>

    </div>
  );
};

export default ReviewCard;