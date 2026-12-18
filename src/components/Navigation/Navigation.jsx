import { NavLink } from "react-router-dom";
import "./Navigation.css";

function HomeIcon() {
  return (
    <svg
      width='20'
      height='20'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='M3 10.5L12 3l9 7.5' />
      <path d='M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5' />
    </svg>
  );
}

function ListsIcon() {
  return (
    <svg
      width='20'
      height='20'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <rect x='3' y='5' width='4' height='4' rx='1' />
      <line x1='11' y1='7' x2='21' y2='7' />
      <rect x='3' y='12' width='4' height='4' rx='1' />
      <line x1='11' y1='14' x2='21' y2='14' />
      <rect x='3' y='19' width='4' height='4' rx='1' />
      <line x1='11' y1='21' x2='21' y2='21' />
    </svg>
  );
}

function SuggestionsIcon() {
  return (
    <svg
      width='20'
      height='20'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='M12 3l1.9 4.6L19 9.5l-5.1 1.9L12 16l-1.9-4.6L5 9.5l5.1-1.9L12 3z' />
      <path d='M18 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z' />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg
      width='20'
      height='20'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <circle cx='12' cy='8' r='4' />
      <path d='M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6' />
    </svg>
  );
}

// Barra inferior mobile alinhada com transição suave no botão '+'
function Navigation({ onOpenCreateList }) {
  const getLinkClass = ({ isActive }) =>
    `navigation__link ${isActive ? "navigation__link_active" : ""}`;

  return (
    <nav className='navigation' aria-label='Navegação inferior mobile'>
      <div className='navigation__wrapper'>
        <ul className='navigation__list'>
          <li className='navigation__item'>
            <NavLink to='/' end className={getLinkClass}>
              <span className='navigation__icon'>
                <HomeIcon />
              </span>
              <span>Início</span>
            </NavLink>
          </li>

          <li className='navigation__item'>
            <NavLink to='/listas' className={getLinkClass}>
              <span className='navigation__icon'>
                <ListsIcon />
              </span>
              <span>Listas</span>
            </NavLink>
          </li>

          <li className='navigation__item'>
            <button
              type='button'
              className='navigation__center-btn'
              onClick={onOpenCreateList}
              aria-label='Criar nova lista'
              title='Criar nova lista'
            >
              <span className='navigation__center-icon' aria-hidden='true'>
                +
              </span>
              <span className='navigation__center-label'>Nova</span>
            </button>
          </li>

          <li className='navigation__item'>
            <NavLink to='/sugestoes' className={getLinkClass}>
              <span className='navigation__icon'>
                <SuggestionsIcon />
              </span>
              <span>Sugestões</span>
            </NavLink>
          </li>

          <li className='navigation__item'>
            <NavLink to='/perfil' className={getLinkClass}>
              <span className='navigation__icon'>
                <ProfileIcon />
              </span>
              <span>Perfil</span>
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
