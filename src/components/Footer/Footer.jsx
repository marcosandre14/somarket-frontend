import { Link } from "react-router-dom";
import "./Footer.css";

// Rodapé com informações do projeto, autoria, crédito da API e atalhos
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='footer'>
      <div className='footer__container'>
        <div className='footer__top'>
          <div className='footer__brand'>
            <p className='footer__title'>
              SoMarket — Sem calculadora no corredor
            </p>
            <p className='footer__about'>
              Acompanhe a lista de compras, registe preços em euros (€) na hora
              e veja o total somando automaticamente sem precisar alternar para
              a calculadora do telemóvel.
            </p>
          </div>

          <ul className='footer__links'>
            <li>
              <Link to='/' className='footer__link'>
                Início
              </Link>
            </li>
            <li>
              <Link to='/listas' className='footer__link'>
                Minhas listas
              </Link>
            </li>
            <li>
              <Link to='/sugestoes' className='footer__link'>
                Sugestões
              </Link>
            </li>
            <li>
              <Link to='/perfil' className='footer__link'>
                Perfil
              </Link>
            </li>
          </ul>
        </div>

        <div className='footer__bottom'>
          <p className='footer__copyright'>
            © {currentYear} SoMarket · Cálculo automático em euros (€) e listas
            partilhadas.
          </p>
          <p className='footer__meta'>
            Por <strong>Marcos André</strong> · Dados de produtos:{" "}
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
