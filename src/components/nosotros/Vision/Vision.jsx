import React from 'react'

const Vision = () => {
  return (
    <div className='w-full xl:h-[600px] bg-primary flex justify-center items-center'>
        <div className="w-full 2xl:hidden flex flex-col-reverse sm:flex-row justify-center items-center xl:gap-8 ">
            <div className="w-full xl:w-[45%] bg-primary h-auto sm:h-[600px] xl:px-8 xl:py-12 flex flex-col justify-center items-start px-8 py-12 gap-4">
                <h2 className='font-poppins text-[25px] leading-[40px] xl:text-[40px] xl:leading-[60px] text-white font-normal  uppercase'>
                    Creamos <strong className='italic'>proyectos </strong> con <strong>propósito</strong>
                </h2>
                <p className='font-poppins font-normal xl:text-[15px] xl:leading-[28px] text-white '>
                    En <strong>OMEGA Desarrollos </strong>transformamos la forma de invertir y habitar, desarrollando espacios que combinan <strong>arquitectura inteligente, rentabilidad </strong> y estilo de vida. 
                    
                </p>
                <p className='font-poppins font-normal xl:text-[15px] xl:leading-[28px] text-white '>
                    Somos una <strong>desarrolladora inmobiliaria </strong> joven, visionaria y <strong>comprometida </strong>  con crear proyectos que inspiren y generen valor real para <strong>nuestros clientes </strong> e inversionistas.
                </p>
                
            </div>
            <div className="w-full sm:w-1/2">
                <img loading='lazy' src="/images/nosotros/nost-img.png" alt="Vision image" className='w-full h-[321px] sm:h-[600px] object-cover' />
            </div>
        </div>
        <div className="max-w-screen-xl w-full 2xl:px-20 hidden 2xl:flex justify-between items-center xl:gap-8 ">
            <div className="xl:w-[45%] bg-primary h-[600px] xl:px-8 xl:py-12 flex flex-col justify-center items-start px-8 py-12 2xl:px-0 gap-4">
                <h2 className='font-poppins xl:text-[40px] xl:leading-[60px] text-white font-normal  uppercase'>
                    Creamos <strong className='italic'>proyectos </strong> con <strong>propósito</strong>
                </h2>
                <p className='font-poppins font-normal xl:text-[15px] xl:leading-[28px] text-white '>
                    En <strong>OMEGA Desarrollos </strong>transformamos la forma de invertir y habitar, desarrollando espacios que combinan <strong>arquitectura inteligente, rentabilidad </strong> y estilo de vida. 
                    
                </p>
                <p className='font-poppins font-normal xl:text-[15px] xl:leading-[28px] text-white '>
                    Somos una <strong>desarrolladora inmobiliaria </strong> joven, visionaria y <strong>comprometida </strong>  con crear proyectos que inspiren y generen valor real para <strong>nuestros clientes </strong> e inversionistas.
                </p>
                
            </div>
            <div className="w-1/2">
                <img loading='lazy' src="/images/nosotros/nost-img.png" alt="Vision image" className='w-full h-[600px] object-cover' />
            </div>
        </div>

    </div>
  )
}

export default Vision