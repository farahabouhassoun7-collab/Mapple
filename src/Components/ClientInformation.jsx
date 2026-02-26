const ClientInformation = ({ img, name, userName, isActive }) => {
  return (
    <div
      className={`
        flex items-center gap-4 p-8 cursor-pointer
        transition-all duration-300
        ${isActive ? "bg-white/10" : "hover:bg-white/5"}
      `}
    >
      <div className="w-14 h-14 rounded-full overflow-hidden">
        <img src={img} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col">
        <h4 className="text-white text-[16px] font-medium">
          {name}
        </h4>
        <h5 className="text-white opacity-50 text-[13px]">
          {userName}
        </h5>
      </div>
    </div>
  );
};

export default ClientInformation;