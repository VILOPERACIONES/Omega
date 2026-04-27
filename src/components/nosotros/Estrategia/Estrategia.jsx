import React from 'react'

const Estrategia = () => {
  return (
    <div className='bg-secondary w-full h-auto xl:pb-0 flex justify-center px-4 pb-8 sm:px-0 xl:mb-16'>
        <div className="container bg-secondary px-4 sm:px-0 py-12 2xl:px-20">
            <div className="flex flex-col items-center gap-4">
                <h1 className=' font-poppins text-white font-normal sm:font-medium text-[25px] leading-[40px] text-center sm:text-left xl:text-[40px] xl:leading-[60px]  '>
                    NUESTRAS ALIANZAS ESTRATÉGICAS
                </h1>
                <p className=' xl:w-[60%] font-poppins hidden sm:block xl:text-[15px] xl:leading-[28px] text-white text-center '>
                    En <strong>OMEGA Desarrollos </strong> creemos que los <strong>grandes proyectos </strong> nacen de grandes colaboraciones. Por eso, fortalecemos nuestra visión con el respaldo y la <strong>experiencia </strong> de aliados que comparten nuestro compromiso con la <strong>excelencia</strong> y la innovación.
                </p>
                <p className=' xl:w-[60%] font-poppins block sm:hidden text-[14px] leading-[21px] xl:text-[15px] xl:leading-[28px] text-white text-center '>
                    En OMEGA Desarrollos  creemos que los grandes proyectos nacen de grandes colaboraciones. <br />
                    Por eso, fortalecemos nuestra visión con el respaldo y la experiencia  de aliados que comparten nuestro compromiso con la excelencia y la innovación.
                </p>
                <div className=" px-2  sm:px-0 xl:w-[80%] w-full grid grid-cols-1 sm:grid-cols-2 gap-4 justify-items-center">
                    <div className=' border-[1px] border-white xl:w-[381px] xl:h-[223px] flex flex-col items-center justify-evenly px-4 py-4 gap-2 sm:gap-0 sm:px-8 ' >
                        <img loading='lazy' src="/images/nosotros/oblic-logo.svg" alt="oblicuo Logo" className=' w-[174px] h-[43px] xl:w-[246px] xl:h-[60px] sm:object-contain  ' />
                        <p className='font-poppins text-[13px] leading-[23px] xl:text-[15px] xl:leading-[28px] text-white font-light text-center '>
                            Oblicuo Arquitectura, despacho con enfoque en diseño contemporáneo, sustentable y emocionalmente funcional.
                        </p>
                    </div>
                    <div className=' border-[1px] border-white xl:w-[381px] xl:h-[223px] flex flex-col items-center justify-evenly px-4 py-4' >
                        <img loading='lazy' src="/images/nosotros/numus-logo.svg" alt="Numus Logo" className='w-[174px] h-[55px] xl:w-[215px] xl:h-[69px] object-contain' />
                        <p className='font-poppins xl:text-[15px] xl:leading-[28px] text-white font-light text-center '>
                           Numus, empresa de estrategia financiera y estructuración de proyectos inmobiliarios.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Estrategia