const Card = ({ icon, title, subTitle }) => {
  return (
    <div className="flex flex-col items-start gap-4 px-8 py-12 border-x border-border-black border-b hover:bg-[#ffffff0d]">
      
      {/* Icon */}
      <div className=" bg-background-lightgreen text-white  text-3xl p-2 rounded-[6px]">
        {icon} 
      </div>

      {/* Title */}
      <h3 className="text-white text-xl font-semibold">
        {title}
      </h3>

      {/* Paragraph */}
      <p className="text-white/70 text-sm leading-relaxed">
        {subTitle}
      </p>

    </div>
  );
};

export default Card;