import React from "react";
import { IoTicketOutline } from "react-icons/io5";
import { RxCrossCircled } from "react-icons/rx";
import { GoShieldCheck } from "react-icons/go";

const COUPONS = ["15OFF", "JAMES5", "ASTON", "SHAKEN", "GOODIE", "15OFF"];

const SHIELD_BADGES = [
  { position: "-left-2 top-6.5", rotation: "-rotate-20", size: "h-10 w-10", iconSize: "text-2xl" },
  { position: "right-40 top-16", rotation: "rotate-20", size: "h-16 w-16", iconSize: "text-[42px]" },
  { position: "right-10 bottom-6.5", rotation: "-rotate-16", size: "h-12 w-12", iconSize: "text-3xl" },
];

const COUPON_SECTIONS = [
  {
    position: "top-15 left-10",
    rotation: "-rotate-2",
    title: "Codes Found",
    subtitle: "14 Found",
    icon: IoTicketOutline,
    strikethrough: false,
  },
  {
    position: "-top-5 right-4",
    rotation: "rotate-2",
    title: "Block Codes",
    showToggle: true,
    icon: RxCrossCircled,
    strikethrough: true,
  },
];

const Header = () => (
  <div className="flex flex-col gap-2 p-5">
    <h1 className="font-semibold text-lg leading-5.5">
      Create Links+Scripts in minutes
    </h1>
    <p className="text-xs text-gray-800 leading-4">
      Create and autoplay scripts to your sites or share links
      <br />
      with you customer in 7 clicks.
    </p>
  </div>
);

const Dots = () => (
  <div className="w-full h-5 border-b border-black/10 flex gap-2 px-2 items-center">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="h-1.5 w-1.5 bg-[#e9e9e9] rounded-full" />
    ))}
  </div>
);

const ShieldBadge = ({ position, rotation, size, iconSize }) => (
  <div
    className={`bg-black shadow-inner absolute ${position} ${rotation} rounded-md ${size} shadow-deep3 flex items-center justify-center`}
  >
    <GoShieldCheck className={`text-white ${iconSize}`} />
  </div>
);

const CouponCard = ({ code, icon: Icon, strikethrough }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-md px-2 py-1 text-[9px] flex items-center justify-center gap-1 hover:bg-gray-100 transition">
    <Icon className="text-gray-500 text-[10px]" />
    <p className={`font-medium text-gray-700 ${strikethrough ? "line-through" : ""}`}>
      {code}
    </p>
  </div>
);

const Toggle = () => (
  <div className="w-7 h-4 rounded-full bg-black flex items-center justify-end">
    <div className="w-3 h-3 rounded-full bg-white mr-px" />
  </div>
);

const CouponSection = ({ position, rotation, title, subtitle, showToggle, icon, strikethrough }) => (
  <div className={`absolute ${position} flex flex-col gap-2 ${rotation}`}>
    <div className="bg-white h-7 w-40 rounded-md shadow-deep4 flex items-center justify-between px-3">
      <h3 className="text-[11px] tracking-tight font-semibold text-gray-800">
        {title}
      </h3>
      {showToggle ? <Toggle /> : <h3 className="text-[9px] text-gray-500">{subtitle}</h3>}
    </div>

    <div className="w-40 bg-white rounded-lg shadow-deep4 grid grid-cols-2 p-2 gap-2">
      {COUPONS.map((code, i) => (
        <CouponCard key={i} code={code} icon={icon} strikethrough={strikethrough} />
      ))}
    </div>
  </div>
);

const Bn4 = () => {
  return (
    <div className="bg-[#f4f6f6] h-full rounded-2xl overflow-hidden flex flex-col shadow-border">
      <Header />
      <div className="grow flex items-center justify-center">
        <div className="w-[90%] h-full border-l border-t border-black/10 bg-[#f9f9f9] rounded-tl-xl rounded-tr-xl relative shadow-deep2">
          <div className="h-[85%] w-[90%] bottom-0 left-1/2 -translate-x-1/2 absolute bg-[#eef1f1] rounded-lg" />
          
          <Dots />
          
          {COUPON_SECTIONS.map((section, i) => (
            <CouponSection key={i} {...section} />
          ))}
          
          {SHIELD_BADGES.map((badge, i) => (
            <ShieldBadge key={i} {...badge} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bn4;