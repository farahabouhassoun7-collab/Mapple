import { useState, useEffect } from "react";
import ClientInformation from "./ClientInformation";
import ReviewCard from "./ReviewCard";

import user1 from "../assets/images/person1.webp";
import user2 from "../assets/images/person2.webp";
import user3 from "../assets/images/person3.webp";

const CLIENTS = [
  {
    img: user1,
    name: "John Doe",
    userName: " @johndoe",
    text:"Amet minim mollit non deserunt.",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed odio sit amet nibh vulputate cursus.",
    rating: 5,
  },
  {
    img: user2,
    name: "Jane Smith",
    userName: "@janesmith",
     text:"Amet minim mollit non deserunt",
    review:
      "Great automation tools and a very intuitive interface. It helped our team move faster.",
    rating: 4,
  },
  {
    img: user3,
    name: "Bob Johnson",
    userName: "@bobjohnson",
     text:"Amet minim mollit non deserunt",
    review:
      "Flexible and scalable solution. Perfect for modern SaaS products.",
    rating: 3,
  },
];

const ClientSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto change every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev === CLIENTS.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="center-container border-t border-x border-border-black py-16">
      
      {/* Header */}
      <div className="flex flex-col gap-3 items-start mx-8 mb-12">
        <h3 className="text-white text-[30px] font-bold">
          Our Testimonial.
        </h3>
        <p className="text-white opacity-70 text-[16px] max-w-[550px]">
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.
        </p>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-y border-x border-border-black ">

        {/* LEFT SIDE */}
        <div className="flex flex-col divide-y divide-border-black">
          {CLIENTS.map((client, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <ClientInformation
                img={client.img}
                name={client.name}
                userName={client.userName}
                isActive={activeIndex === index}
              />
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-6 md:p-12 border-l border-border-black">
          <ReviewCard
            text={CLIENTS[activeIndex].text}
            review={CLIENTS[activeIndex].review}
            rating={CLIENTS[activeIndex].rating}
          />
        </div>

      </div>
    </div>
  );
};

export default ClientSection;