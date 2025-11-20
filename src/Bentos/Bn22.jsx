import React from 'react';
import { LuMessageCircle, LuSquareArrowOutUpRight } from "react-icons/lu";
import { IoQrCode, IoStarOutline } from "react-icons/io5";
import { BsGlobe2 } from "react-icons/bs";
import { FaRegEnvelope } from "react-icons/fa";
import { IoIosLink } from "react-icons/io";


const GRID_ITEMS = [
  { icon: LuMessageCircle, variant: 'active' },
  { variant: 'placeholder' },
  { icon: IoQrCode, variant: 'active' },
  { variant: 'placeholder' },
  { icon: LuSquareArrowOutUpRight, variant: 'active' },
  { variant: 'placeholder' },
  { icon: IoStarOutline, variant: 'active' },
  { icon: IoIosLink, variant: 'dark' },
  { variant: 'placeholder' },
  { variant: 'placeholder', className: 'row-span-2' },
  { icon: BsGlobe2, variant: 'active' },
  { variant: 'placeholder', className: 'col-span-2' },
  { icon: FaRegEnvelope, variant: 'active' },
];

const VARIANTS = {
  active: 'bg-white shadow-deep2',
  dark: 'bg-black shadow-deep',
  placeholder: 'bg-[#f3f5f5]',
};

const GridItem = ({ icon: Icon, variant = 'placeholder', className = '' }) => {
  const baseClasses = 'border border-black/10 rounded-lg';
  const variantClasses = VARIANTS[variant];
  const centerClasses = Icon ? 'flex items-center justify-center' : '';
  const iconColor = variant === 'dark' ? 'text-white' : '';

  return (
    <div className={`${baseClasses} ${variantClasses} ${centerClasses} ${className}`}>
      {Icon && <Icon className={`text-2xl ${iconColor}`} />}
    </div>
  );
};

const Header = () => (
  <div className="flex flex-col gap-2 p-5">
    <h1 className="font-semibold text-lg leading-5.5">
      Sell anywhere to customers
    </h1>
    <p className="text-xs text-gray-800 leading-4">
      Shoppable links that allow you to sell anywhere your customers are.
    </p>
  </div>
);

const Bn22 = () => {
  return (
    <div className="bg-[#f4f6f6] h-full rounded-2xl overflow-hidden flex flex-col shadow-border">
      <Header />
      <div className="grow grid grid-cols-5 grid-rows-3 gap-2 mt-5 p-5 pb-10">
        {GRID_ITEMS.map((item, idx) => (
          <GridItem key={idx} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Bn22;