import QustionSlide from "./QustionSlide";

const QUESTIONS = [
  {
    question: "How to use this component?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed odio sit amet nibh vulputate cursus.",
  },
  {
    question: "Is it responsive?",
    answer:
      "Yes, it is fully responsive and optimized for all devices.",
  },
  {
    question: "Can I customize it?",
    answer:
      "Absolutely. You can easily modify styles and content.",
  },
];

const AskedQustion = () => {
  return (
    <div className="center-container border-t border-x border-border-black py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
      
      {/* LEFT */}
      <div className="flex flex-col gap-4 ml-0 md:ml-9 mt-8">
        <h3 className="text-white font-bold  text-[35px]">
          Asked Questions.
        </h3>
        <p className="text-white max-w-[500px] opacity-60 text-[16px] ">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit.
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex flex-col border border-border-black w-full">
        <h3 className="text-white font-bold-[500] text-[22px] py-3.5 pl-4  border-b border-border-black">
          “General”
        </h3>

        {QUESTIONS.map((item, index) => (
          <QustionSlide  
            key={index}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>

    </div>
  );
};

export default AskedQustion;