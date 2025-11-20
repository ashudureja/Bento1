import React from "react";
import { FaCheck } from "react-icons/fa6";
import { BsCursorFill } from "react-icons/bs";

const Bn3 = () => {
  return (
    <div className="bg-[#f4f6f6] h-full rounded-2xl overflow-hidden flex flex-col shadow-border">
      <div className="flex flex-col gap-2 p-5">
        <h1 className="font-semibold text-lg leading-5.5">
          Stop 'Use code X at checkout'
        </h1>
        <p className="text-xs text-gray-800 leading-4">
          Automatically apply discounts and change <br /> pricing dynamically to
          see an increase in conservations.
        </p>
      </div>

      <div className="grow flex flex-col gap-4 items-center jutify-center mask-t-from-85% mask-b-from-60% relative  ">
          <BsCursorFill className=' absolute bottom-18 -rotate-8 left-4 border-white  z-10   text-xl  ' />
        <div className="h-8 text-sm w-[80%]   bg-white rounded-lg line-through flex items-center justify-center text-black/40 shadow-2xl border border-black/10 relative">
          <h3>
            Use code <span className="font-bold"> &nbsp; 20OFF &nbsp; </span>at
            checkout.
          </h3>
          <div className="absolute -bottom-2 left-0 h-5 w-5 rotate-12  text-black rounded-full bg-white shadow-deep4 z-999 flex items-center justify-center text-xs">X</div>
        </div>

        <div className="h-25 w-[90%] rounded-xl border bg-white border-black/10 shadow-deep3 flex flex-col gap-2 p-4 relative">
          <div className="flex items-center justify-between w-full">
            <div className="h-7 border border-black/20 w-39 rounded-md p-2 flex gap-2 items-center">
              <div className="h-3 w-3 rounded-full bg-black flex items-center justify-center">
                <FaCheck className="text-white text-[7px]" />
              </div>
              <h1 className="text-[9px] tracking-tighter font-semibold">
                Offer automatically applied.
              </h1>
            </div>

            <div className="text-sm font-bold">
              $40.24 <span className="text-[8px] font-light">USD</span>
            </div>
          </div>
          <div className="h-8 w-full bg-black rounded-md text-white flex items-center justify-center text-xs font-light">
            Checkout
          </div>
        
        </div>

        <div className="h-8 w-[80%]  bg-white rounded-lg line-through flex items-center justify-center text-black/40 border border-black/10 shadow-2xl text-sm relative"><h3>
          Use code <span className="font-bold"> &nbsp; NEW10 &nbsp; </span>at
          checkout.</h3>
 <div className="absolute -top-2 right-0 h-4 w-4 -rotate-12  text-black rounded-full bg-white shadow-deep4 z-999 flex items-center justify-center text-[8px]">X</div>
        </div>
      </div>
    </div>
  );
};

export default Bn3;
