import "./About.css";

const PILLARS = [
  {
    number: "01",
    tag: "Orçamento sob controlo",
    title: "Sem calculadora no corredor",
    description:
      "Cada item soma quantidade e preço em euros na hora, para saber o total exato antes de chegar à caixa.",
  },
  {
    number: "02",
    tag: "Casa e mercado ligados",
    title: "Listas partilhadas (demonstração)",
    description:
      "Simula a organização de compras em família ou em equipa com dados locais até à sincronização entre utilizadores no back-end.",
  },
  {
    number: "03",
    tag: "Uso com uma mão",
    title: "Modo Mercado direto ao ponto",
    description:
      "Organização por categorias e conferência clara enquanto enche o carrinho entre prateleiras.",
  },
];

// Secção institucional com proposta de valor clara e pilares do produto
function About() {
  return (
    <section className='about' aria-labelledby='about-title'>
      <div className='about__inner'>
        <div className='about__editorial'>
          <div className='about__meta'>
            <span className='about__eyebrow'>Sobre o SoMarket</span>
            <span className='about__index'>01 / PROPOSTA DE VALOR</span>
          </div>

          <h2 id='about-title' className='about__title'>
            Planeamento inteligente para compras sem surpresas na caixa
          </h2>

          <p className='about__lead'>
            Alternar entre anotações dispersas e a calculadora do telemóvel
            torna as compras mais lentas e dificulta o controlo do orçamento. O
            SoMarket centraliza todo o processo num único fluxo simples.
          </p>

          <p className='about__text'>
            Com as{" "}
            <strong>listas partilhadas (em modo de demonstração local)</strong>,
            pode explorar como familiares ou membros da mesma casa acompanham os
            itens, evitam esquecimentos e alinham prioridades antes mesmo de
            sair de casa.
          </p>

          <p className='about__text'>
            O <strong>SoMarket</strong> reúne cálculo automático em euros (€),
            categorização inteligente de produtos e um{" "}
            <strong>Modo Mercado</strong> desenhado para utilização rápida com
            uma mão no corredor.
          </p>
        </div>

        <ul className='about__pillars' aria-label='Pilares do SoMarket'>
          {PILLARS.map((pillar) => (
            <li key={pillar.number} className='about__pillar'>
              <div className='about__pillar-top'>
                <span className='about__pillar-number'>{pillar.number}</span>
                <span className='about__pillar-tag'>{pillar.tag}</span>
              </div>
              <h3 className='about__pillar-title'>{pillar.title}</h3>
              <p className='about__pillar-text'>{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;
