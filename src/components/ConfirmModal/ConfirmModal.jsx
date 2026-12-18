import { useEffect } from "react";
import "./ConfirmModal.css";

// Modal reutilizável de confirmação (substitui o window.confirm nativo do navegador)
function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  onConfirm,
  onCancel,
}) {
  // Permite fechar o modal com a tecla Escape e bloqueia o scroll da página atrás
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && typeof onCancel === "function") {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  // Fecha o modal apenas se o clique for no fundo escuro fora do cartão
  const handleBackdropClick = (event) => {
    if (
      event.target === event.currentTarget &&
      typeof onCancel === "function"
    ) {
      onCancel();
    }
  };

  return (
    <div
      className='confirm-modal'
      role='dialog'
      aria-modal='true'
      aria-labelledby='confirm-modal-title'
      onMouseDown={handleBackdropClick}
    >
      <div className='confirm-modal__card'>
        <h2 id='confirm-modal-title' className='confirm-modal__title'>
          {title}
        </h2>
        <p className='confirm-modal__message'>{message}</p>

        <div className='confirm-modal__actions'>
          <button
            type='button'
            className='confirm-modal__btn confirm-modal__btn_cancel'
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <button
            type='button'
            className='confirm-modal__btn confirm-modal__btn_danger'
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
