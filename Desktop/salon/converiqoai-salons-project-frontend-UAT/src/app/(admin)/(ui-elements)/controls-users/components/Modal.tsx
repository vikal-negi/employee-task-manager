import React from "react"

interface ModalProps {
    isOpen: boolean
    onClose: () => void
    title: string
    children: React.ReactNode
}

const Modal: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    title,
    children,
}) => {
    if (!isOpen) return null
    return (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center">
            {/* Responsive blur overlay: full-screen on phones; exclude left sidebar on tablet/desktop */}
            <div className="absolute inset-0">
                {/* Phone: full-page blur */}
                <div className="sm:hidden absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-[1px]" onClick={onClose} />
                {/* Tablet/Desktop: blur only main content area; keep left sidebar, header, footer clear */}
                <div className="hidden sm:block absolute inset-0 backdrop-blur-[1px] bg-black/30 dark:bg-black/50" onClick={onClose} />
            </div>
            <div
                className="z-10 bg-white dark:bg-gray-800 p-3 sm:p-6 md:p-8 rounded-xl shadow-2xl w-[83vw] sm:w-full max-w-[344px] sm:max-w-md md:max-w-lg mx-2 sm:mx-4 relative border-2 border-[#D4AF37]/30 dark:border-[#D4AF37]/40 transform transition-all duration-300 scale-100 ring-4 ring-[#F5E6BE]/50 dark:ring-[#D4AF37]/20 max-h-[92vh] sm:max-h-[85vh] overflow-y-auto overscroll-contain"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                onClick={e => e.stopPropagation()}
            >
                <h3 id="modal-title" className="text-base sm:text-xl leading-6 font-bold text-gray-900 dark:text-white mb-2 sm:mb-4 text-center border-b-2 border-[#D4AF37]/30 dark:border-[#D4AF37]/40 pb-2">{title}</h3>
                {children}
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 p-2 sm:p-2 rounded-full hover:bg-[#F5E6BE]/50 dark:hover:bg-[#D4AF37]/20 transition-all duration-200 border border-gray-200 dark:border-gray-600 hover:border-[#D4AF37]/30 dark:hover:border-[#D4AF37]/40 min-h-[40px] min-w-[40px] flex items-center justify-center"
                >
                    <svg className="text-gray-500 w-4 h-4 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default Modal
