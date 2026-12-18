import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import soMarketLogo from "../../assets/SOmarketLogo.svg";
import "./Header.css";

function SunIcon() {
  return (
    <svg
      width='17'
      height='17'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <circle cx='12' cy='12' r='4' />
      <path d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41' />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width='17'
      height='17'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
    </svg>
  );
}

// Navbar superior com marca limpa e menu de conta ("Sair" logo abaixo)
function Header({
  theme,
  onToggleTheme,
  isLoggedIn,
  currentUser,
  onOpenLogin,
  onLogout,
  onOpenCreateList,
}) {
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const accountRef = useRef(null);
  const location = useLocation();
  const [trackedPathname, setTrackedPathname] = useState(location.pathname);

  if (location.pathname !== trackedPathname) {
    setTrackedPathname(location.pathname);
    if (isAccountOpen) {
      setIsAccountOpen(false);
    }
  }

  const getLinkClass = ({ isActive }) =>
    `header__link ${isActive ? "header__link_active" : ""}`;

  useEffect(() => {
    if (!isAccountOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setIsAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isAccountOpen]);

  const handleAccountButtonClick = () => {
    if (!isLoggedIn) {
      if (typeof onOpenLogin === "function") onOpenLogin();
      return;
    }
    setIsAccountOpen((prev) => !prev);
  };

  const handleLogoutClick = () => {
    setIsAccountOpen(false);
    if (typeof onLogout === "function") {
      onLogout();
    } else if (typeof onOpenLogin === "function") {
      onOpenLogin();
    }
  };

  return (
    <header className='header'>
      <div className='header__bar'>
        <Link to='/' className='header__logo'>
          <img src={soMarketLogo} alt='SoMarket' className='header__logo-img' />
          <span className='header__brand-name'>SoMarket</span>
        </Link>

        <nav className='header__nav' aria-label='Navegação desktop'>
          <NavLink to='/' end className={getLinkClass}>
            Início
          </NavLink>
          <NavLink to='/listas' className={getLinkClass}>
            Minhas listas
          </NavLink>
          <NavLink to='/sugestoes' className={getLinkClass}>
            Sugestões
          </NavLink>
          <NavLink to='/perfil' className={getLinkClass}>
            Perfil
          </NavLink>
        </nav>

        <div className='header__actions'>
          <button
            type='button'
            className='header__create-btn'
            onClick={onOpenCreateList}
          >
            + Nova lista
          </button>

          <button
            type='button'
            className='header__theme-btn'
            onClick={onToggleTheme}
            aria-label={
              theme === "dark"
                ? "Mudar para tema claro"
                : "Mudar para tema escuro"
            }
            title={theme === "dark" ? "Tema claro" : "Tema escuro"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Botão de conta: quando logado mostra o nome e abre "Sair" logo abaixo */}
          <div className='header__account' ref={accountRef}>
            <button
              type='button'
              className='header__login-btn'
              onClick={handleAccountButtonClick}
              aria-expanded={isLoggedIn ? isAccountOpen : undefined}
            >
              {isLoggedIn ? currentUser?.name || "Conta" : "Log in"}
            </button>

            {isLoggedIn && isAccountOpen && (
              <div className='header__account-menu' role='menu'>
                <button
                  type='button'
                  className='header__account-logout'
                  role='menuitem'
                  onClick={handleLogoutClick}
                >
                  Sair
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
