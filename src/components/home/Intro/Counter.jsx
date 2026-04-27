'use client'
import React from 'react'
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer'


const Counter = ({end}) => {
    const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <div className='text-left lg:text-left' ref={ref}>
        <div className='font-grotta font-bold text-[35px] xl:text-[45px] text-black'>
            {inView && <CountUp end={end} duration={6} />}
        </div>
    </div>
  )
}

export default Counter