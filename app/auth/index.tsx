import Modal from "@/components/Modal";
import SignInModal from "@/components/ui/SignInModal";
import SignUpModal from "@/components/ui/SignUpModal";
import React, { useState } from "react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal:React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [modal, setModal] = useState<"signin" | "signup">("signin");

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        {modal === "signin" ? (
          <SignInModal switchToSignUp={() => setModal("signup")} />
        ) : (
          <SignUpModal switchToSignIn={() => setModal("signin")} />
        )}
      </Modal>
    </>
  );
};

export default AuthModal;
