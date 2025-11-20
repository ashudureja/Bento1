import React from 'react'
import { BiError } from "react-icons/bi";
import { BsCursorFill } from "react-icons/bs";
import { MdErrorOutline } from "react-icons/md";

const Bn1 = () => {
  return (
    <div className='bg-[#f4f6f6] h-full rounded-2xl overflow-hidden shadow-border'>
      <div className='flex flex-col gap-2 p-5'>
        <h1 className='font-semibold text-lg leading-5.5'>Honey + CapitalOne</h1>
        <p className='text-xs text-gray-800 leading-4'>Without coupon coded there is none to leak.<br/>Stop monitoring codes and over-praying fees affialiate fees.</p>
      </div>

      <div className='h-full w-full flex justify-end '>
        <div className='w-[90%] h-full border-l border-t border-black/10 bg-[#f9f9f9] rounded-tl-xl relative shadow-deep2'>
       
       <BsCursorFill className='border border-white  absolute top-20 right-10 text-xl scale-x-[-1] ' />

        <div className='bg-black shadow-inner  absolute -left-5 top-28 rotate-20 rounded-sm h-9 w-9 shadow-deep3 flex items-center justify-center'>
            <MdErrorOutline className='text-white/80 text-xl' />
          </div>
       
       <div className='w-full h-5 border-b border-black/10 flex gap-2 px-2 items-center'>
        <div className='h-1.5 w-1.5 bg-[#e9e9e9] rounded-full'></div>
        <div className='h-1.5 w-1.5 bg-[#e9e9e9] rounded-full'></div>
        <div className='h-1.5 w-1.5 bg-[#e9e9e9] rounded-full'></div>
        
        </div>

         <div className='absolute top-10 left-8 '>
          <h1 className='font-[font1] text-3xl text-shadow-lg' >honey</h1>
         </div>

         <div className='absolute rounded-lg border-black/40 top-10 right-8 bg-white h-11 w-37 -rotate-3 pl-2 py-2 flex gap-2 shadow-deep'>
          <div className='bg-black  rounded-sm h-full w-7 shadow-deep3 flex items-center justify-center'>
            <BiError className='text-white/80' />
          </div>
          <div className='flex flex-col -mt-[2px]'>
            <h3 className='text-[10px] font-bold'>Error</h3>
            <p className='text-[8px] tracking-tight'>No coupon code found.</p>
          </div>

         </div>

         <p className='absolute top-27 right-8 text-[10px]  tracking-tight leading-3.5'>Honey is automatically trying to <br/> find best coupons for you</p>

         <div className='absolute bottom-20 right-0 w-[90%]  h-30 flex flex-col gap-2 '>
          <div className='w-full h-1.5 bg-linear-to-r from-black via-black/50 to-black/10 rounded-l-full'></div>
          <div >
            <h1 className='text-[10px] mt-5'>Testing Codes:</h1>
            <div className='flex gap-2 mt-1'>
              <div className='shadow-border border-black/10 h-4 w-4 text-[5px] text-center text-black/80 rounded-full bg-white  flex items-center justify-center'>
              <h3 className='font-bold text-[10px]'>X</h3></div>
              <div className='h-4 w-4  shadow-border text-[5px] text-center text-black/80 rounded-full bg-white border-black/10 flex items-center justify-center'>
              <h3 className='font-bold text-[10px]'>X</h3></div>
              <div className='h-4 w-4 shadow-border text-[5px] text-center text-black/80 rounded-full bg-white border-black/10 flex items-center justify-center'>
              <h3 className='font-bold text-[10px]'>X</h3></div>
              <div className='h-4 w-4  shadow-border text-[5px] text-center text-black/80 rounded-full bg-white border-black/10 flex items-center justify-center'>
              <h3 className='font-bold text-[10px]'>X</h3></div>
            </div>
          </div>
         </div>
        </div>

       
        

      </div>
    </div>
  )
}

export default Bn1
