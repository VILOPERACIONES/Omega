'use client'
import { useInView } from 'framer-motion';
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

const Ubicacion = () => {
    const ubicacionRef = useRef(null);
    const isInView = useInView(ubicacionRef, { once: true, margin: "-50px"});
    
    useEffect(() => {
    gsap.registerPlugin(SplitText);
    if(isInView) {
        const tl = gsap.timeline({delay: 0.3}); // Reducido de 0.3 a 0.15
        
        tl.from(".ubicacion", {
            y: 200,
            opacity: 0,
            duration: 0.8, 
            ease: "power4.inOut"
        });
       
        const titlesIntro = document.querySelectorAll('.titleUbicacionRef');
        titlesIntro.forEach(titleInf => {
            const split = new SplitText(titleInf, { type: 'words,chars' });
            tl.from(split.chars, {
                x: -100,
                opacity: 0,
                duration: 0.4, // Reducido de 0.4 a 0.3
                ease: 'power4.inOut',
                stagger: 0.025 // Reducido de 0.025 a 0.015
            }, "-=0.4"); // Mayor overlap (era -0.2)
        });

        tl.from('.img-intro', {
            y: 200,
            opacity: 0,
            duration: 0.3, // Reducido de 0.4 a 0.3
            ease: "power4.inOut",
            stagger: 0.2 // Reducido de 0.4 a 0.2
        }, "-=0.3"); // Mayor overlap (era -0.2)

        tl.from('.ubicacion-text', {
            y: 100,
            opacity: 0,
            duration: 0.6, // Reducido de 1.2 a 0.6 (¡era muy lento!)
            ease: "power4.inOut",
            stagger: 0.2 // Reducido de 0.4 a 0.2
        }, "-=0.2"); // Cambio a overlap en vez de delay positivo
        
        return () => tl.kill();
    }
}, [isInView]);
        


  return (
    <div ref={ubicacionRef} className='ubicacion relative min-h-[auto] sm:min-h-[auto] xl:min-h-[auto] bg-white px-4 py-12 sm:p-6 lg:p-8 xl:py-20 xl:flex justify-center'>
        <div className="max-w-screen-xl w-full flex flex-col gap-8 px-4 xl:gap-4 2xl:px-20 ">
            <div className="w-full flex justify-between">
                <div className='2xl:w-1/2 text-left flex items-center '>
                    <h1 className='titleUbicacionRef font-poppins text-[25px] leading-[40px] font-medium xl:text-[40px] xl:leading-[60px] text-secondary  '>VIVE EN EL CORAZÓN DE TEMOZÓN NORTE</h1>
                </div>
                <div className='xl:w-1/2 flex justify-end items-center'>
                    <img loading='lazy' src="/images/intro/logo-mobile.png" alt="Logo Fraseta" className=' hidden sm:block  object-contain sm:w-[150px] sm:h-[80px] xl:w-[243px] xl:h-[141px]' />
                </div>
            </div>
            
            <p className=' ubicacion-text xl:w-[50%] font-poppins xl:text-[16px] xl:leading-[28px] text-secondary font-normal mt-[8rem] sm:mt-0 '>
                <strong>A minutos </strong> de las principales universidades, hospitales, centros comerciales y restaurantes de Mérida. <br />
                Una <strong>ubicación estratégica </strong> que combina tranquilidad, conectividad y <strong>crecimiento</strong> constante.
            </p>
            <iframe className='w-full h-[279px] xl:h-[300px] img-intro ' src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3722.9609609962104!2d-89.60391822474216!3d21.074221380586504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjHCsDA0JzI3LjIiTiA4OcKwMzYnMDQuOCJX!5e0!3m2!1ses-419!2smx!4v1763570965758!5m2!1ses-419!2smx"   allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
           
        </div>
        
        <img loading='lazy' src="/images/intro/logo-mobile.png" alt="Ubi  logo" className='absolute w-[150px] h-[80px] top-[10rem] sm:hidden right-1/2 transform translate-x-1/2  object-contain ' />
    </div>
  )
}

export default Ubicacion