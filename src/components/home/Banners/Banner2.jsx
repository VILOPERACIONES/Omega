import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import React, { useEffect, useRef } from 'react'

const Banner2 = () => {
    const banner2Ref = useRef(null);
    const isInView = useInView(banner2Ref, { once: true, margin: "-50px"});

    useEffect(() => {
    gsap.registerPlugin(SplitText);
        if(isInView) {
            const tl = gsap.timeline({delay: 0.3});
            tl.from(".banner2", {
                x: 200,
                opacity: 0,
                duration: 0.8,
                ease: "power4.inOut"
            });
            const banner2title = document.querySelectorAll('.banner2-title');
            const split = new SplitText(banner2title, { type: 'words,chars' });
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
    <div ref={banner2Ref} className='banner2 w-full bg-primary flex justify-center items-center px-4 sm:px-0 xl:px-[250px] py-8'>
        <h1 className='banner2-title font-poppins text-white xl:text-[19px] font-normal xl:leading-[32px] text-center uppercase '>
            Invierte con <strong>estrategia </strong> en una de las zonas de mayor <strong>plusvalía </strong> de Mérida.
        </h1>
    </div>
  )
}

export default Banner2