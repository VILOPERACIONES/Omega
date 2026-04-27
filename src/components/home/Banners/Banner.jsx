'use client';
import { useInView } from 'framer-motion';
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

const Banner = () => {

  const bannerRef = useRef(null);
  const isInView = useInView(bannerRef, { once: true, margin: "-50px"});
  
  useEffect(() => {
    gsap.registerPlugin(SplitText);
        if(isInView) {
            const tl = gsap.timeline({delay: 0.3});
            tl.from(".banner", {
                x: 200,
                opacity: 0,
                duration: 0.8,
                ease: "power4.inOut"
            });
            const bannertitle = document.querySelectorAll('.banner-title');
            const split = new SplitText(bannertitle, { type: 'words,chars' });
            tl.from(split.chars, {
                x: -100,
                opacity: 0,
                duration: 0.4,
                ease: 'power4.inOut',
                stagger: 0.02
            }, "-=0.025");
            
        }
  })

  return (
    
    <div ref={bannerRef} className='banner w-full bg-primary flex justify-center items-center  px-4 sm:px-0 py-8'>
        <h1 className=' max-w-screen-xl w-full mx-auto banner-title font-poppins text-white xl:text-[19px] font-normal xl:leading-[32px] text-center uppercase 2xl:px-10 '>
            <strong>FRATESA</strong> no es solo un desarrollo. Es una <strong>nueva forma de invertir</strong>, vivir y disfrutar Temozón Norte con sentido, <strong>estilo </strong> y valor real.
        </h1>
    </div>
  )
}

export default Banner