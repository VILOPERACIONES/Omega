import React from 'react'

const Footer = () => {
  return (
    <div className='w-full bg-secondary h-auto md:pt-[40px] xl:pt-[80px] xl:pb-[10px] flex  justify-center xl:px-[105px]'>
        <div className="max-w-screen-xl w-full px-4 pt-[32px] pb-[1rem] sm:pt-0 2xl:px-20 flex flex-col gap-6  justify-center">
            <div className="flex flex-col gap-8 sm:gap-0 sm:flex-row  justify-between">
                <div className='w.full xl:w-[305px] flex flex-col gap-8 xl:gap-4'>
                    <img loading='lazy' src="/images/footer/footer-logo.svg" alt="Footer logo" className='w-[180px] h-[43px]  xl:w-[180px] xl:h-[43px] object-contain ' />
                    <p className='font-inter xl:text-[16px] xl:leading-[28px] text-[#868686] '>
                        OMEGA Desarrollos crea proyectos inmobiliarios en Mérida con diseño moderno, acabados premium y ubicaciones estratégicas que garantizan plusvalía.
                    </p>
                </div>
                <div className="w-full sm:w-auto flex flex-col sm:flex-row md:gap-4 xl:gap-12">
                    <div className="sm:flex hidden sm:flex-col xl:gap-4">
                        <h1 className='font-inter font-bold xl:text-[19.53px] xl:leading-[24px] text-white'>Navegación</h1>
                        <ul className='flex flex-col xl:gap-2'>
                            <li className='font-inter font-normal xl:text-[15px] xl:leading-[28px] text-[#868686] '>Inicio</li>
                            <li className='font-inter font-normal xl:text-[15px] xl:leading-[28px] text-[#868686] '>Proyectos</li>
                            <li className='font-inter font-normal xl:text-[15px] xl:leading-[28px] text-[#868686] '>Nosotros</li>
                            <li className='font-inter font-normal xl:text-[15px] xl:leading-[28px] text-[#868686] '>Blog</li>
                            <li className='font-inter font-normal xl:text-[15px] xl:leading-[28px] text-[#868686] '>Contacto</li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4 xl:gap-4">
                        <h1 className='font-inter font-bold xl:text-[19.53px] xl:leading-[24px] text-white'>Información de contacto</h1>
                        <p className='font-inter font-normal xl:text-[16px] xl:leading-[28px] text-[#868686] '>
                            Av. Andrés García Lavín 349, <br />
                            Montebello, Mérida, Mexico
                        </p>
                        <p className='font-inter font-normal xl:text-[16px] xl:leading-[28px] text-[#868686]'>
                            Correo electrónico <br />
                            <a href="mailto:ventas@omegadesarrollos.mx" target='_blank' className='underline text-white'>ventas@omegadesarrollos.mx</a>
                        </p>
                        <p className='font-inter font-normal xl:text-[16px] xl:leading-[28px] text-[#868686]'>
                            Telefono <br />
                            <a href="tel:+52 (999) 456 2176" target='_blank' className='text-white'>+52 (999) 456 2176</a>
                        </p>
                
                    </div>
                </div>
                <div className="flex fle-col items-center justify-center sm:hidden">
                    <div className="w-[90%] h-[1px] bg-white "></div>
                </div>
                <p className='w-[90%] font-poppins text-[10px] text-center text-white  sm:hidden '>
                    © OMEGA DESARROLLOS | Todos los Derechos Reservados. Diseñado y Desarrollado por <a href="https://www.buho-solutions.com/" target='_blank' className='underline'>Búho Solutions</a>
                </p>
            </div>
            <div className="hidden sm:flex fle-col items-center justify-center ">
                    <div className="w-[90%] h-[1px] bg-white "></div>
            </div>
            <div className="w-full flex justify-center">
                <p className='w-[90%] font-poppins text-[16px]  text-center text-white hidden  sm:block '>
                        © OMEGA DESARROLLOS | Todos los Derechos Reservados. Diseñado y Desarrollado por <a href="https://www.buho-solutions.com/" target='_blank' className='underline'>Búho Solutions</a>
                </p>
            </div>
        </div>
    </div>
  )
}

export default Footer