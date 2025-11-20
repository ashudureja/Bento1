import React from "react";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { BsCurrencyDollar } from "react-icons/bs";

import { AiOutlinePercentage } from "react-icons/ai";

const Bn5 = () => {
  return (
    <div className="bg-[#f4f6f6] h-full rounded-2xl overflow-hidden flex flex-col shadow-border relative ">

        <div className="absolute -bottom-54 h-120 w-120 border border-black/5 rounded-full left-1/2 -translate-x-1/2"></div>
         <div className="absolute -bottom-54 h-115 w-108 border border-black/5 rounded-full left-1/2 -translate-x-1/2"></div>

      <Text />

      <div className="grow relative">
        <Envelope />
        <Cardleft />
        <Cardright />
        <CouponLeft/>
        <CouponRight/>
        

      </div>
    </div>
  );
};

export default Bn5;

const Text = () => {
  return (
    <div className="flex flex-col gap-2 p-5">
      <h1 className="font-semibold text-lg leading-5.5">
        Only reward intended customers
      </h1>
      <p className="text-xs text-gray-800 leading-4">
        Ran multiple campaigns at the same time without unintended
        <br />
        customer segments even knowing.
      </p>
    </div>
  );
};

const Cardleft = () => {
  return (
    <div className="bottom-0 left-27 h-45 w-42 bg-white absolute z-5 rotate-6 rounded-md border border-black/10 shadow-deep p-2 flex flex-col">
      <div className="flex items-center gap-1 ">
        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
        <div className="flex flex-col">
          <h3 className="text-[8px]">Layers</h3>
          <div className="w-full h-1 bg-gray-200"></div>
        </div>
      </div>
      <div className="mt-2 w-full flex justify-center">
        <button className="px-2 py-1 text-[10px] shadow-border rounded-md font-semibold tracking-tight">
          Get 10% Off
        </button>
      </div>
      <div className="grow bg-[#e3e5e6] rounded-xs mt-2 flex items-center justify-center">
        <div className="bg-black shadow-inner -mt-4   rotate-2 rounded-md h-16 w-16 shadow-deep3 flex items-center justify-center">
          <BsCurrencyDollar className="text-white text-[42px]" />
        </div>
      </div>
    </div>
  );
};

const Cardright = () => {
  return (
    <div className="bottom-0 right-30 h-40 w-37 bg-white absolute z-4 -rotate-6 rounded-md border border-black/10 shadow-deep4 p-2 flex flex-col">
      <div className="flex items-center gap-1 ">
        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
        <div className="flex flex-col">
          <h3 className="text-[8px]">Layers</h3>
          <div className="w-full h-1 bg-gray-200"></div>
        </div>
      </div>
      <div className="mt-2 w-full flex justify-center">
        <button className="px-2 py-1 text-[10px] shadow-border rounded-md font-semibold tracking-tight">
          Get 20% Off
        </button>
      </div>
      <div className="grow bg-[#e3e5e6] rounded-xs mt-2 flex items-center justify-center">
        <div className="bg-black shadow-inner   -rotate-2 rounded-md h-16 w-16 shadow-deep3 flex items-center justify-center"></div>
      </div>
    </div>
  );
};

const Envelope = () => {
  return (
    <>
      <div class="absolute bottom-0 left-20 w-[200px] h-[150px] bg-white  clip-left   z-10"></div>
      <div class="absolute bottom-0 right-20 w-[200px] h-[150px] bg-white clip-right z-10"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-30 h-10 bg-white z-10"></div>
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[365px] h-[100px] bg-white clip-top z-1 "></div>
    </>
  );
};


const CouponLeft=()=>{
    return (
        <div className="absolute top-1 left-10 shadow-deep rounded-lg">
            <div className="flex bg-white items-center justify-center gap-2 px-2 py-1.5 rounded-lg">
                <div className="bg-white border shadow-deep4 border-black/5 h-7 w-7 flex items-center justify-center">
                <AiOutlinePercentage /></div>
                <div className="flex flex-col leading-3">
                    <h3 className="text-[10px] font-semibold">10% OFF</h3>
                    <p className="text-[7px] ">Active customers</p>
                </div>
            </div>
        </div>
    )
}

const CouponRight=()=>{
    return(
        <div className="absolute top-3 right-10 shadow-deep rounded-lg">
            <div className="flex bg-white items-center justify-center gap-2 px-2 py-1.5 rounded-lg">
                <div className="bg-black border shadow-deep4 border-black/5 h-7 w-7 flex items-center justify-center">
                <AiOutlinePercentage className="text-white" /></div>
                <div className="flex flex-col leading-3">
                    <h3 className="text-[10px] font-semibold">20% OFF</h3>
                    <p className="text-[7px] ">Inactive customers</p>
                </div>
            </div>
        </div>
    )
}