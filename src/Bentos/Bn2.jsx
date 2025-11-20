import React from "react";
import { BsFillLightningChargeFill } from "react-icons/bs";

const Bn2 = () => {
  return (
    <div className="bg-[#f4f6f6] h-full rounded-2xl overflow-hidden flex flex-col shadow-border">
      {/* Top content */}
      <div className="flex flex-col gap-2 p-5">
        <h1 className="font-semibold text-lg leading-5.5">
          No leftover code or scripts
        </h1>
        <p className="text-xs text-gray-800 leading-4">
          Once the campaign is over, the scripts disappear,
          <br />
          so there's no leftover code slowing down your site.
        </p>
      </div>

      {/* Remaining space */}
      <div className="grow  relative -mt-4">
        <div className="shadow-deep4 h-10 w-10 rounded-full bg-white absolute top-7 left-10 flex items-center justify-center">
            <img className="h-6" src="https://icons.veryicon.com/png/o/miscellaneous/tianchong/logo-nodejs-6.png"></img>
        </div>
        <div className="shadow-deep4 h-10 w-10 rounded-full bg-white absolute top-15 right-12 flex items-center justify-center">
            <img className="h-5" src="https://freesvg.org/img/1643312603cpp.png"></img>
        </div>
        <div className="shadow-deep4 h-7 w-7 rounded-full bg-white absolute bottom-9 left-14 flex items-center justify-center">
            <img className="h-4" src="https://images.seeklogo.com/logo-png/48/2/python-logo-png_seeklogo-480570.png"></img>
        </div>
        <div className="absolute inset-0   mask-b-from-0.5 mask-t-from-0.5 mask-l-from-0.5 mask-r-from-0.5   text-xs font-bold text-black overflow-hidden select-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="whitespace-nowrap">
              {Array.from({ length: 50 }).map((_, j) => (
                <span key={j} className="inline-block w-4">
                  {Math.random() > 0.5 ? "1" : "0"}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-30 w-30 bg-white  z-10 rounded-full shadow-deep border border-black/10 flex items-center justify-center">
          <div className="absolute h-1.5 w-1.5 rounded-full border border-black/70 -top-[3px] left-1/2 -translate-x-1/2"></div>
          <div className="absolute h-1.5 w-1.5 rounded-full border border-black/70 -left-[3px] top-1/2 -translate-y-1/2"></div>
          <div className="absolute h-1.5 w-1.5 rounded-full border border-black/70 -bottom-[3px] left-1/2 -translate-x-1/2"></div>
          <div className="absolute h-1.5 w-1.5 rounded-full border border-black/70 -right-[3px] top-1/2 -translate-y-1/2"></div>
          <div className="border border-black/10 w-20 h-20 rounded-full flex items-center justify-center">
            <BsFillLightningChargeFill className="text-3xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bn2;
