import { useCallback, useEffect, useRef, useState } from "react";
import { BsMicrosoft } from "react-icons/bs";
import {
  SiInstagram,
  SiWalmart,
  SiHuawei,
  SiFramer,
} from "react-icons/si";

const LogoLoop = ({ logos, speed = 40, gap = 70 }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const seqRef = useRef(null);

  const [seqWidth, setSeqWidth] = useState(0);
  const [copies, setCopies] = useState(2);

  const update = useCallback(() => {
    if (!containerRef.current || !seqRef.current) return;

    const containerWidth = containerRef.current.clientWidth;
    const sequenceWidth = seqRef.current.getBoundingClientRect().width;

    if (!sequenceWidth) return;

    setSeqWidth(sequenceWidth);
    const needed = Math.ceil(containerWidth / sequenceWidth) + 2;
    setCopies(Math.max(2, needed));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  useEffect(() => {
    if (!seqWidth) return;

    let offset = 0;
    let raf;

    const animate = () => {
      offset += speed / 60;
      if (offset >= seqWidth) offset = 0;

      if (trackRef.current)
        trackRef.current.style.transform = `translateX(-${offset}px)`;

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [speed, seqWidth]);

  return (
    <div
      ref={containerRef}
      className="
        relative 
        overflow-hidden 
        w-full
        [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]
        [-webkit-mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]
      "
    >
      <div ref={trackRef} className="flex w-max">
        {Array.from({ length: copies }).map((_, i) => (
          <ul
            key={i}
            ref={i === 0 ? seqRef : undefined}
            className="flex items-center"
          >
            {logos.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-white"
                style={{ marginRight: gap }}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};


const SliderTrustedBy = () => {
  const logos = [
    { icon: <BsMicrosoft />, name: "Microsoft" },
    { icon: <SiInstagram />, name: "Instagram" },
    { icon: <SiWalmart />, name: "Walmart" },
    { icon: <SiHuawei />, name: "Huawei" },
    { icon: <SiFramer />, name: "Framer" },
  ];

  return (
    <section className="border-t border-border-black">
      <div className="center-container border-x border-border-black py-8">
        <div className="flex items-center gap-10 px-3">
          <span className="text-white opacity-50 font-semibold whitespace-nowrap">
            Trusted by :
          </span>

          <LogoLoop
            logos={logos}
            speed={30}
            gap={80}
          />
        </div>
      </div>
    </section>
  );
};

export default SliderTrustedBy;