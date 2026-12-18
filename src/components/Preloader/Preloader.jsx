import "./Preloader.css";

// Componente funcional de apresentação para indicar carregamento de dados da API
function Preloader({ text = "A procurar produtos no mercado..." }) {
  return (
    <div className='preloader' role='status' aria-live='polite'>
      <i className='preloader__circle' aria-hidden='true' />
      <p className='preloader__text'>{text}</p>
    </div>
  );
}

export default Preloader;
