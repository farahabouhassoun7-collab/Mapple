import Card from "./Card";

import { RiRobot2Fill } from "react-icons/ri";
import { LuChartNoAxesColumnIncreasing } from "react-icons/lu";
import { PiPlugChargingLight } from "react-icons/pi";
import { AiOutlineSafety } from "react-icons/ai";
import { MdMemory } from "react-icons/md";
import { GoWorkflow } from "react-icons/go";

const CardsSection = () => {

  const CARDS = [
    {
      icon: <RiRobot2Fill />,
      title: "AI Agent Builder",
      subTitle: "Design intelligent agents with modular logic, memory and tools - no complex setup required."
    },
    {
      icon: <GoWorkflow />,
      title: "Workflow Orchestration",
      subTitle: "Chain actions, triggers and decisions to automate workflows reliably."
    },
    {
      icon: <PiPlugChargingLight />,
      title: "Plug & Play Integrations",
      subTitle: "Connect APIs, databases and third-party tools seamlessly."
    },
    {
      icon: <AiOutlineSafety />,
      title: "Production-Ready Security",
      subTitle: "Built-in safeguards, rate limits and isolation to protect your data."
    },
    {
      icon: <LuChartNoAxesColumnIncreasing />,
      title: "Real-Time Monitoring",
      subTitle: "Track executions, logs and performance metrics in real time."
    },
    {
      icon: <MdMemory />,
      title: "Scalable Infrastructure",
      subTitle: "Run agents efficiently with automatic scaling and optimization."
    },
  ];

  return (
    <div className=" border-t border-border-black w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
        {CARDS.map((item, index) => (
          <Card
            key={index}
            icon={item.icon}
            title={item.title}
            subTitle={item.subTitle}
          />
        ))}
      </div>

    </div>
  );
};

export default CardsSection;