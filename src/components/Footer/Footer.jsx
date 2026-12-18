import { Link } from "react-router-dom";
import "./Footer.css";

// Rodapé com atalhos compactos, GitHub do autor e crédito da API
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='footer'>
      <div className='footer__container'>
        <div className='footer__top'>
          <p className='footer__brand'>
            <strong className='footer__title'>SoMarket</strong>
            <span className='footer__tagline'>Sem calculadora no corredor</span>
          </p>

          <ul className='footer__links'>
            <li>
              <Link to='/' className='footer__link'>
                Início
              </Link>
            </li>
            <li>
              <Link to='/mercado' className='footer__link'>
                Modo Mercado
              </Link>
            </li>
            <li>
              <Link to='/listas' className='footer__link'>
                Listas
              </Link>
            </li>
            <li>
              <Link to='/sugestoes' className='footer__link'>
                Sugestões
              </Link>
            </li>
            <li>
              <a
                href='https://github.com/marcosandre14'
                target='_blank'
                rel='noreferrer'
                className='footer__link footer__link_github'
              >
                <svg
                  className='footer__github-icon'
                  width='13'
                  height='13'
                  viewBox='0 0 24 24'
                  fill='currentColor'
                  aria-hidden='true'
                >
                  <path d='M12 0.3a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.17c-3.34.73-4.05-1.42-4.05-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z' />
                </svg>
                <span>GitHub</span>
              </a>
            </li>
          </ul>
        </div>

        <div className='footer__bottom'>
          <p className='footer__copyright'>
            © {currentYear} SoMarket · <strong>Marcos André</strong>
          </p>
          <p className='footer__meta'>
            Dados de produtos:{" "}
            <a
              href='https://world.openfoodfacts.org'
              target='_blank'
              rel='noreferrer'
              className='footer__api-link'
            >
              Open Food Facts
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
