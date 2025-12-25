import { X } from "lucide-react";
import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  showCloseIcon?: boolean;
  children?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  className,
  showCloseIcon,
  children,
}) => {
  if (!isOpen) return null;
  return (
    <>
       <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div
        className={`bg-white border rounded-md relative p-6 ${className}`}
      >
        {showCloseIcon && (
          <button
            onClick={onClose}
            className="absolute top-3 right-3"
          >
            <X size={20} />
          </button>
        )}

        {children}
      </div>
    </div>
    </>
  );
};

export default Modal;
