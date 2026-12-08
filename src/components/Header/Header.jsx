import { Link, NavLink } from "react-router-dom";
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

// Navbar superior flutuante: logo SoMarket + links no desktop + tema + Log in
function Header({
  theme,
  onToggleTheme,
  isLoggedIn,
  currentUser,
  onOpenLogin,
  onOpenCreateList,
}) {
  const getLinkClass = ({ isActive }) =>
    `header__link ${isActive ? "header__link_active" : ""}`;

  return (
    <header className='header'>
      <div className='header__bar'>
        <Link to='/' className='header__logo'>
          <img src={soMarketLogo} alt='SoMarket' className='header__logo-img' />
          <span>SoMarket</span>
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

          <button
            type='button'
            className='header__login-btn'
            onClick={onOpenLogin}
          >
            {isLoggedIn ? currentUser?.name || "Conta" : "Log in"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
