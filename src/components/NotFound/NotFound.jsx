import "./NotFound.css";

// Componente exibido quando a busca na API não retorna produtos correspondentes
function NotFound({
  title = "Nada encontrado",
  description = "Desculpe, mas nenhum produto corresponde aos seus termos de pesquisa.",
}) {
  return (
    <section className='not-found'>
      <span className='not-found__icon' role='img' aria-label='Lupa'>
        🔍
      </span>
      <h2 className='not-found__title'>{title}</h2>
      <p className='not-found__description'>{description}</p>
    </section>
  );
}

export default NotFound;
