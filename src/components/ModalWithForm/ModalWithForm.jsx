import { useEffect, useState } from "react";
import "./ModalWithForm.css";

const INITIAL_VALUES = {
  name: "",
  email: "",
  password: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STRONG_PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

// Componente de autenticação (login e registo) com validação segura e faixa deslizante
function ModalWithForm({
  isOpen,
  variant = "modal",
  mode = "login",
  onClose,
  onSwitchMode,
  onSubmit,
  onSocialAuth,
  isSubmitting = false,
  errorMessage = "",
}) {
  const [activeMode, setActiveMode] = useState(mode);
  const [prevPropMode, setPrevPropMode] = useState(mode);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  if (mode !== prevPropMode) {
    setPrevPropMode(mode);
    setActiveMode(mode);
    setFieldErrors({});
    setShowPassword(false);
  }

  const isEmbedded = variant === "page";
  const isRegister = activeMode === "register";

  useEffect(() => {
    if (!isOpen || isEmbedded) return undefined;

    // Fecha o modal ao pressionar Escape quando não está embutido na página
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && typeof onClose === "function") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, isEmbedded, onClose]);

  if (!isOpen) return null;

  // Remove o foco do botão antes de alternar para evitar foco retido no painel inativo
  const triggerModeSwitch = (targetMode, event) => {
    if (targetMode === activeMode) return;
    if (
      event?.currentTarget &&
      typeof event.currentTarget.blur === "function"
    ) {
      event.currentTarget.blur();
    }
    setValues(INITIAL_VALUES);
    setFieldErrors({});
    setShowPassword(false);
    setActiveMode(targetMode);
    if (typeof onSwitchMode === "function") {
      onSwitchMode(targetMode);
    }
  };

  // Atualiza valor do campo e limpa erro anterior daquele campo
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Valida campos obrigatórios, formato de e-mail e política de palavra-passe
  const validateForm = () => {
    const errors = {};
    const trimmedEmail = values.email.trim();
    const trimmedName = values.name.trim();

    if (activeMode === "register" && trimmedName.length < 2) {
      errors.name = "Indique o seu nome (mínimo 2 caracteres).";
    }

    if (!trimmedEmail) {
      errors.email = "O e-mail é obrigatório.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Introduza um endereço de e-mail válido.";
    }

    if (!values.password) {
      errors.password = "A palavra-passe é obrigatória.";
    } else if (
      activeMode === "register" &&
      !STRONG_PASSWORD_REGEX.test(values.password)
    ) {
      errors.password =
        "Use pelo menos 8 caracteres, incluindo letras e números.";
    } else if (values.password.length < 6) {
      errors.password = "A palavra-passe deve ter pelo menos 6 caracteres.";
    }

    return errors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateForm();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) return;

    if (typeof onSubmit === "function") {
      onSubmit({
        mode: activeMode,
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });
    }
  };

  const handleSocialClick = (provider) => {
    if (typeof onSocialAuth === "function") {
      onSocialAuth(provider);
    }
  };

  const handleBackdropClick = (event) => {
    if (
      !isEmbedded &&
      event.target === event.currentTarget &&
      typeof onClose === "function"
    ) {
      onClose();
    }
  };

  // Botões de entrada rápida com Google e GitHub (modo demonstrativo no front-end)
  const renderSocialButtons = () => (
    <div className='auth-social'>
      <div className='auth-social__divider'>
        <span>ou continuar com</span>
      </div>

      <div className='auth-social__buttons'>
        <button
          type='button'
          className='auth-social__btn'
          onClick={() => handleSocialClick("google")}
          disabled={isSubmitting}
        >
          <svg
            className='auth-social__icon'
            width='15'
            height='15'
            viewBox='0 0 24 24'
            fill='currentColor'
            aria-hidden='true'
          >
            <path d='M21.35 11.1h-9.18v2.98h5.27c-.23 1.24-.94 2.29-2 2.99v2.48h3.24c1.9-1.75 2.99-4.33 2.99-7.38 0-.71-.06-1.4-.32-2.07ZM12.17 22c2.7 0 4.96-.9 6.62-2.44l-3.24-2.48c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.75-5.59-4.1H3.24v2.56A10 10 0 0 0 12.17 22ZM6.58 13.94a5.98 5.98 0 0 1 0-3.88V7.5H3.24a10 10 0 0 0 0 9l3.34-2.56ZM12.17 5.96c1.47 0 2.79.5 3.83 1.5l2.87-2.87C17.13 2.98 14.87 2 12.17 2a10 10 0 0 0-8.93 5.5l3.34 2.56c.79-2.35 2.99-4.1 5.59-4.1Z' />
          </svg>
          <span>Google</span>
        </button>

        <button
          type='button'
          className='auth-social__btn'
          onClick={() => handleSocialClick("github")}
          disabled={isSubmitting}
        >
          <svg
            className='auth-social__icon'
            width='15'
            height='15'
            viewBox='0 0 24 24'
            fill='currentColor'
            aria-hidden='true'
          >
            <path d='M12 0.3a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.17c-3.34.73-4.05-1.42-4.05-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z' />
          </svg>
          <span>GitHub</span>
        </button>
      </div>

      <p className='auth-social__note'>
        Acesso via Google e GitHub em modo de demonstração (integração OAuth
        prevista na etapa de back-end).
      </p>
    </div>
  );

  const activeTitleId = isRegister ? "auth-register-title" : "auth-login-title";

  return (
    <div
      className={`auth-modal ${isEmbedded ? "auth-modal_embedded" : ""}`}
      role={isEmbedded ? undefined : "dialog"}
      aria-modal={isEmbedded ? undefined : "true"}
      aria-labelledby={activeTitleId}
      onMouseDown={handleBackdropClick}
    >
      <div
        className={`auth-card ${
          isRegister ? "auth-card_mode_register" : "auth-card_mode_login"
        }`}
      >
        {!isEmbedded && (
          <button
            type='button'
            className='auth-card__close'
            onClick={onClose}
            aria-label='Fechar janela de autenticação'
          >
            <svg
              width='16'
              height='16'
              viewBox='0 0 16 16'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              aria-hidden='true'
            >
              <path
                d='M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5'
                stroke='currentColor'
                strokeWidth='1.8'
                strokeLinecap='round'
              />
            </svg>
          </button>
        )}

        {/* Duas colunas reais: esquerda para criar conta, direita para iniciar sessão */}
        <div className='auth-card__panes'>
          {/* Coluna esquerda: Criar conta */}
          <section
            className='auth-pane auth-pane_register'
            aria-label='Criar conta'
          >
            <div className='auth-pane__header'>
              <span className='auth-pane__eyebrow'>Nova conta</span>
              <h2 id='auth-register-title' className='auth-pane__title'>
                Criar conta
              </h2>
              <p className='auth-pane__subtitle'>
                Organize listas partilhadas e controle o orçamento em tempo
                real.
              </p>
            </div>

            <form
              className='auth-form'
              onSubmit={activeMode === "register" ? handleSubmit : undefined}
              noValidate
            >
              <div className='auth-form__field'>
                <label htmlFor='register-name' className='auth-form__label'>
                  Nome
                </label>
                <input
                  id='register-name'
                  name='name'
                  type='text'
                  className='auth-form__input'
                  placeholder='O seu nome'
                  value={values.name}
                  onChange={handleChange}
                  disabled={!isRegister || isSubmitting}
                  autoComplete='name'
                />
                {fieldErrors.name && (
                  <span className='auth-form__field-error' role='alert'>
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              <div className='auth-form__field'>
                <label htmlFor='register-email' className='auth-form__label'>
                  E-mail
                </label>
                <input
                  id='register-email'
                  name='email'
                  type='email'
                  className='auth-form__input'
                  placeholder='nome@exemplo.pt'
                  value={values.email}
                  onChange={handleChange}
                  disabled={!isRegister || isSubmitting}
                  autoComplete='email'
                />
                {fieldErrors.email && (
                  <span className='auth-form__field-error' role='alert'>
                    {fieldErrors.email}
                  </span>
                )}
              </div>

              <div className='auth-form__field'>
                <label htmlFor='register-password' className='auth-form__label'>
                  Palavra-passe
                </label>
                <div className='auth-form__password-wrap'>
                  <input
                    id='register-password'
                    name='password'
                    type={showPassword ? "text" : "password"}
                    className='auth-form__input auth-form__input_password'
                    placeholder='Mín. 8 caracteres (letras e números)'
                    value={values.password}
                    onChange={handleChange}
                    disabled={!isRegister || isSubmitting}
                    autoComplete='new-password'
                  />
                  <button
                    type='button'
                    className='auth-form__toggle-pwd'
                    onClick={() => setShowPassword((prev) => !prev)}
                    disabled={!isRegister || isSubmitting}
                    aria-label={
                      showPassword
                        ? "Ocultar palavra-passe"
                        : "Mostrar palavra-passe"
                    }
                  >
                    {showPassword ? "Ocultar" : "Mostrar"}
                  </button>
                </div>
                {fieldErrors.password && (
                  <span className='auth-form__field-error' role='alert'>
                    {fieldErrors.password}
                  </span>
                )}
              </div>

              {errorMessage && activeMode === "register" && (
                <p className='auth-form__error' role='alert'>
                  {errorMessage}
                </p>
              )}

              <button
                type='submit'
                className='auth-form__submit'
                disabled={!isRegister || isSubmitting}
              >
                {isSubmitting ? "A criar conta..." : "Criar conta"}
              </button>
            </form>

            {renderSocialButtons()}

            <p className='auth-pane__footer'>
              <span>Já tem conta?</span>
              <button
                type='button'
                className='auth-pane__switch'
                onClick={(event) => triggerModeSwitch("login", event)}
                disabled={!isRegister || isSubmitting}
              >
                Iniciar sessão
              </button>
            </p>
          </section>

          {/* Coluna direita: Iniciar sessão */}
          <section
            className='auth-pane auth-pane_login'
            aria-label='Iniciar sessão'
          >
            <div className='auth-pane__header'>
              <span className='auth-pane__eyebrow'>Acesso seguro</span>
              <h2 id='auth-login-title' className='auth-pane__title'>
                Iniciar sessão
              </h2>
              <p className='auth-pane__subtitle'>
                Aceda às suas listas, compras partilhadas e orçamento em euros.
              </p>
            </div>

            <form
              className='auth-form'
              onSubmit={activeMode === "login" ? handleSubmit : undefined}
              noValidate
            >
              <div className='auth-form__field'>
                <label htmlFor='login-email' className='auth-form__label'>
                  E-mail
                </label>
                <input
                  id='login-email'
                  name='email'
                  type='email'
                  className='auth-form__input'
                  placeholder='nome@exemplo.pt'
                  value={values.email}
                  onChange={handleChange}
                  disabled={isRegister || isSubmitting}
                  autoComplete='email'
                />
                {fieldErrors.email && (
                  <span className='auth-form__field-error' role='alert'>
                    {fieldErrors.email}
                  </span>
                )}
              </div>

              <div className='auth-form__field'>
                <label htmlFor='login-password' className='auth-form__label'>
                  Palavra-passe
                </label>
                <div className='auth-form__password-wrap'>
                  <input
                    id='login-password'
                    name='password'
                    type={showPassword ? "text" : "password"}
                    className='auth-form__input auth-form__input_password'
                    placeholder='Introduza a sua palavra-passe'
                    value={values.password}
                    onChange={handleChange}
                    disabled={isRegister || isSubmitting}
                    autoComplete='current-password'
                  />
                  <button
                    type='button'
                    className='auth-form__toggle-pwd'
                    onClick={() => setShowPassword((prev) => !prev)}
                    disabled={isRegister || isSubmitting}
                    aria-label={
                      showPassword
                        ? "Ocultar palavra-passe"
                        : "Mostrar palavra-passe"
                    }
                  >
                    {showPassword ? "Ocultar" : "Mostrar"}
                  </button>
                </div>
                {fieldErrors.password && (
                  <span className='auth-form__field-error' role='alert'>
                    {fieldErrors.password}
                  </span>
                )}
              </div>

              {errorMessage && activeMode === "login" && (
                <p className='auth-form__error' role='alert'>
                  {errorMessage}
                </p>
              )}

              <button
                type='submit'
                className='auth-form__submit'
                disabled={isRegister || isSubmitting}
              >
                {isSubmitting ? "A entrar..." : "Entrar"}
              </button>
            </form>

            {renderSocialButtons()}

            <p className='auth-pane__footer'>
              <span>Ainda não tem conta?</span>
              <button
                type='button'
                className='auth-pane__switch'
                onClick={(event) => triggerModeSwitch("register", event)}
                disabled={isRegister || isSubmitting}
              >
                Criar conta
              </button>
            </p>
          </section>
        </div>

        {/* Faixa inclinada única que desliza diretamente via transform */}
        <div className='auth-band' aria-hidden='true'>
          <div className='auth-band__inner'>
            <div className='auth-band__content'>
              <span className='auth-band__tag'>SOMARKET</span>
              <h3 className='auth-band__heading'>
                {isRegister ? "Pronto para o corredor." : "Bem-vindo de volta."}
              </h3>
              <p className='auth-band__copy'>
                {isRegister
                  ? "Listas partilhadas e soma em euros antes de chegar à caixa."
                  : "Retome as suas listas e acompanhe o total em tempo real."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModalWithForm;
