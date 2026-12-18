import "./SoMarketLogo.css";

// Marca visual do SoMarket (cesto/carrinho com folha botânica e palavra SoMarket)
function SoMarketLogo({ showWordmark = true }) {
  return (
    <span className='somarket-logo'>
      <span className='somarket-logo__mark' aria-hidden='true'>
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <path d='M4 11h16l-1.5 7.5a2 2 0 0 1-2 1.5H7.5a2 2 0 0 1-2-1.5L4 11z' />
          <path d='M8 11l3-5' />
          <path d='M16 11l-3-5' />
          <path
            d='M12 13c0-3 3-4.5 5-4.5 0 3-2 5-5 4.5z'
            fill='currentColor'
            stroke='none'
          />
        </svg>
      </span>
      {showWordmark && (
        <span className='somarket-logo__wordmark'>SoMarket</span>
      )}
    </span>
  );
}

export default SoMarketLogo;
