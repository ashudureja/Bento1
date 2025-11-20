import React from 'react'
import Bn1 from './Bentos/Bn1'
import Bn2 from './Bentos/Bn2'
import Bn3 from './Bentos/Bn3'
import Bn4 from './Bentos/Bn4'
import Bn5 from './Bentos/Bn5'
import Bn22 from './Bentos/Bn22'

const Bento1 = () => {
  return (
    <div className='h-screen w-full bg-white'>
        
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 2px, #f3f4f6 2px, #f3f4f6 4px)",
        }}
      />

      <div className='max-w-5xl mx-auto h-full bg-white border-l border-r border-gray-200 relative z-10 grid grid-rows-2 gap-4 p-4'>

        {/* Top row (3 equal columns) */}
        <div className='grid grid-cols-3 gap-4'>
         <Bn1/>
          <Bn22/>
         <Bn3/>
        </div>

        {/* Bottom row (45% + 55%) */}
        <div className='grid grid-cols-[45%_53.2%] gap-4'>
         <Bn4/>
         <Bn5/>
        </div>

      </div>
    </div>
  )
}

export default Bento1
