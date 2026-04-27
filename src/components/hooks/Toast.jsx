import toast from 'react-hot-toast';

export const SuccessToast = ({ message, description }) => {
  return (
    <div className="flex items-start gap-3 bg-[#D4EDDA] border border-[#C3E6CB] rounded-lg p-4 min-w-[320px] max-w-[500px]">
      <div className="flex-shrink-0 mt-0.5">
        <div className="w-6 h-6 rounded-full bg-[#28A745] flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
      </div>
      <div className="flex-1">
        <h3 className="text-[#155724] font-semibold text-sm mb-1">{message}</h3>
        <p className="text-[#155724] text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export const ErrorToast = ({ message, description }) => {
  return (
    <div className="flex items-start gap-3 bg-[#F8D7DA] border border-[#F5C6CB] rounded-lg p-4 min-w-[320px] max-w-[500px]">
      <div className="flex-shrink-0 mt-0.5">
        <div className="w-6 h-6 rounded-full bg-[#DC3545] flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
      </div>
      <div className="flex-1">
        <h3 className="text-[#721C24] font-semibold text-sm mb-1">{message}</h3>
        <p className="text-[#721C24] text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export const showSuccessToast = () => {
  toast.custom(
    (t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'}`}>
        <SuccessToast 
          message="¡Mensaje enviado con éxito!"
          description="A continuación, el equipo de Omega Desarrollos se estará poniendo en contacto contigo en la brevedad."
        />
      </div>
    ),
    { duration: 5000, position: 'top-right' }
  );
};

export const showErrorToast = () => {
  toast.custom(
    (t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'}`}>
        <ErrorToast 
          message="Error"
          description="Ocurrió un error. Nos haremos cargo a la brevedad."
        />
      </div>
    ),
    { duration: 5000, position: 'top-right' }
  );
};