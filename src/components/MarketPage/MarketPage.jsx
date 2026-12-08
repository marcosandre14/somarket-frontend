import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MARKET_CATEGORIES,
  inferCategory,
  inferSubcategory,
} from "../../utils/categorizeItem";
import { formatCurrency } from "../../utils/formatCurrency";
import "./MarketPage.css";

const FILTER_OPTIONS = ["Todos", ...MARKET_CATEGORIES];

// Vista de conferência no supermercado com filtro pelas 16 categorias e marcação riscada legível
function MarketPage({ listTitle, items, onToggleCheckItem, onClearChecks }) {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const navigate = useNavigate();

  const normalizedItems = items.map((item) => {
    const category = item.category || inferCategory(item.name);
    const subcategory =
      item.subcategory || inferSubcategory(item.name, category);
    return {
      ...item,
      category,
      subcategory,
      checked: Boolean(item.checked),
    };
  });

  const filteredItems =
    selectedCategory === "Todos"
      ? normalizedItems
      : normalizedItems.filter((item) => item.category === selectedCategory);

  const checkedCount = normalizedItems.filter((item) => item.checked).length;
  const cartTotal = normalizedItems
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);
  const fullTotal = normalizedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <section className='market-page' aria-labelledby='market-page-heading'>
      <header className='market-page__header'>
        <div>
          <p className='market-page__eyebrow'>Modo Mercado · {listTitle}</p>
          <h1 id='market-page-heading' className='market-page__title'>
            Conferência no corredor
          </h1>
          <p className='market-page__subtitle'>
            Toque nos itens conforme coloca no carrinho. Os marcados ficam
            riscados, mas fáceis de ler.
          </p>
        </div>

        <div className='market-page__header-actions'>
          {checkedCount > 0 && (
            <button
              type='button'
              className='market-page__action-btn'
              onClick={onClearChecks}
            >
              Limpar checks ({checkedCount})
            </button>
          )}
          <button
            type='button'
            className='market-page__action-btn'
            onClick={() => navigate("/")}
          >
            Voltar ao painel
          </button>
        </div>
      </header>

      <div className='market-page__summary'>
        <div className='market-page__stat market-page__stat_highlight'>
          <p className='market-page__stat-label'>Já no carrinho</p>
          <p className='market-page__stat-value'>{formatCurrency(cartTotal)}</p>
        </div>

        <div className='market-page__stat'>
          <p className='market-page__stat-label'>Itens conferidos</p>
          <p className='market-page__stat-value'>
            {checkedCount} / {normalizedItems.length}
          </p>
        </div>

        <div className='market-page__stat'>
          <p className='market-page__stat-label'>Total estimado da lista</p>
          <p className='market-page__stat-value'>{formatCurrency(fullTotal)}</p>
        </div>
      </div>

      <div
        className='market-page__filters'
        role='group'
        aria-label='Filtrar por categoria'
      >
        {FILTER_OPTIONS.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type='button'
              className={`market-page__filter-btn ${
                isSelected ? "market-page__filter-btn_active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredItems.length === 0 ? (
        <div className='market-page__empty'>
          <h2 className='market-page__empty-title'>
            Nenhum item nesta categoria
          </h2>
          <p className='market-page__empty-text'>
            Escolha outro filtro acima ou adicione novos produtos na página
            inicial.
          </p>
        </div>
      ) : (
        <ul className='market-page__list'>
          {filteredItems.map((item) => {
            const subtotal = item.price * item.quantity;

            return (
              <li key={item.id}>
                <button
                  type='button'
                  className={`market-page__item ${
                    item.checked ? "market-page__item_checked" : ""
                  }`}
                  onClick={() => onToggleCheckItem(item.id)}
                  aria-pressed={item.checked}
                >
                  <div className='market-page__item-left'>
                    <span
                      className={`market-page__checkbox ${
                        item.checked ? "market-page__checkbox_checked" : ""
                      }`}
                      aria-hidden='true'
                    >
                      {item.checked ? "✓" : ""}
                    </span>

                    <div className='market-page__item-details'>
                      <p
                        className={`market-page__item-name ${
                          item.checked ? "market-page__item-name_checked" : ""
                        }`}
                      >
                        {item.name}
                      </p>
                      <div className='market-page__item-meta'>
                        <span className='market-page__category-tag'>
                          {item.category} · {item.subcategory}
                        </span>
                        <span>
                          {item.quantity} × {formatCurrency(item.price)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p
                    className={`market-page__item-subtotal ${
                      item.checked ? "market-page__item-subtotal_checked" : ""
                    }`}
                  >
                    {formatCurrency(subtotal)}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default MarketPage;
