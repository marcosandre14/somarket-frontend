import ModalWithForm from "../../components/ModalWithForm/ModalWithForm";
import "./AuthPage.css";

// Tela inicial de autenticação com visual limpo e acesso rápido
function AuthPage({
  mode = "login",
  onSwitchMode,
  onSubmit,
  onSocialAuth,
  isSubmitting = false,
  errorMessage = "",
}) {
  return (
    <main className='auth-page' aria-label='Acesso ao SoMarket'>
      {/* Carrinho decorativo discreto no fundo escuro */}
      <svg
        className='auth-page__cart-bg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.4'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <circle cx='9' cy='20' r='1.5' />
        <circle cx='18' cy='20' r='1.5' />
        <path d='M2 3h3l2.2 11.2a2 2 0 0 0 2 1.6h9.3a2 2 0 0 0 1.9-1.4L22 7H6.2' />
      </svg>

      <div className='auth-page__brand'>
        <span className='auth-page__logo'>SoMarket</span>
        <span className='auth-page__hint'>
          Gestão inteligente de listas e orçamento
        </span>
      </div>

      <ModalWithForm
        isOpen
        variant='page'
        mode={mode}
        onSwitchMode={onSwitchMode}
        onSubmit={onSubmit}
        onSocialAuth={onSocialAuth}
        isSubmitting={isSubmitting}
        errorMessage={errorMessage}
      />
    </main>
  );
}

export default AuthPage;
