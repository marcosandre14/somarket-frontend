import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Preloader from "../Preloader/Preloader";
import {
  MARKET_CATEGORIES,
  getSubcategoriesByCategory,
  suggestCategoryAndSubcategory,
  inferCategory,
  inferSubcategory,
} from "../../utils/categorizeItem";
import { formatCurrency } from "../../utils/formatCurrency";
import "./Main.css";

const DEFAULT_BUDGET = 65;

function MarketModeIcon() {
  return (
    <svg
      width='17'
      height='17'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2.2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <circle cx='9' cy='20' r='1.5' />
      <circle cx='18' cy='20' r='1.5' />
      <path d='M2 3h3l2.2 11.2a2 2 0 0 0 2 1.6h9.3a2 2 0 0 0 1.9-1.4L22 7H6.2' />
      <path d='m11.5 10.5 2 2 3.5-3.5' />
    </svg>
  );
}

function ListsFolderIcon() {
  return (
    <svg
      width='16'
      height='16'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2.1'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='M8 6h13' />
      <path d='M8 12h13' />
      <path d='M8 18h13' />
      <path d='M3 6h.01' />
      <path d='M3 12h.01' />
      <path d='M3 18h.01' />
    </svg>
  );
}

// Painel inicial editorial com indicadores rápidos, adição inteligente e calculadora em euros
function Main({
  listTitle = "Compras da Semana",
  items,
  onAddItem,
  onRemoveItem,
  isLoading,
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Mercearia e despensa");
  const [subcategory, setSubcategory] = useState(
    () => getSubcategoriesByCategory("Mercearia e despensa")[0],
  );
  const [autoSuggestedLabel, setAutoSuggestedLabel] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("1");
  // Guarda a mensagem de erro caso o utilizador tente submeter dados inválidos
  const [formError, setFormError] = useState("");
  const [budgetReference, setBudgetReference] = useState(
    String(DEFAULT_BUDGET),
  );
  const navigate = useNavigate();

  const availableSubcategories = getSubcategoriesByCategory(category);

  const handleNameChange = (event) => {
    const nextName = event.target.value;
    setName(nextName);
    if (formError) setFormError("");

    if (nextName.trim().length >= 2) {
      const suggestion = suggestCategoryAndSubcategory(nextName);
      if (suggestion.matched) {
        setCategory(suggestion.category);
        setSubcategory(suggestion.subcategory);
        setAutoSuggestedLabel(
          `${suggestion.category} · ${suggestion.subcategory}`,
        );
        return;
      }
    }

    setAutoSuggestedLabel("");
  };

  const handleCategoryChange = (event) => {
    const nextCategory = event.target.value;
    const nextSubs = getSubcategoriesByCategory(nextCategory);
    setCategory(nextCategory);
    setSubcategory(nextSubs[0] || "");
    setAutoSuggestedLabel("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const numericPrice = Number.parseFloat(price);
    const numericQty = Number.parseInt(quantity, 10);

    // Validação com feedback claro para o utilizador
    if (!trimmedName) {
      setFormError("Por favor, indique o nome do produto.");
      return;
    }

    if (price === "" || Number.isNaN(numericPrice) || numericPrice < 0) {
      setFormError("Introduza um preço válido (igual ou superior a 0 €).");
      return;
    }

    if (Number.isNaN(numericQty) || numericQty < 1) {
      setFormError("A quantidade deve ser de pelo menos 1 unidade.");
      return;
    }

    setFormError("");

    const finalCategory = category || inferCategory(trimmedName);
    const finalSubcategory =
      subcategory || inferSubcategory(trimmedName, finalCategory);

    onAddItem({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      category: finalCategory,
      subcategory: finalSubcategory,
      price: numericPrice,
      quantity: numericQty,
      checked: false,
    });

    const defaultSubs = getSubcategoriesByCategory("Mercearia e despensa");
    setName("");
    setCategory("Mercearia e despensa");
    setSubcategory(defaultSubs[0] || "");
    setAutoSuggestedLabel("");
    setPrice("");
    setQuantity("1");
  };

  const parsedBudget = Number.parseFloat(budgetReference);
  const activeBudget =
    Number.isFinite(parsedBudget) && parsedBudget > 0
      ? parsedBudget
      : DEFAULT_BUDGET;

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const estimatedTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const checkedCount = items.filter((item) => item.checked).length;
  const progressPercent = Math.min(
    100,
    Math.round((estimatedTotal / activeBudget) * 100),
  );
  const remainingBudget = activeBudget - estimatedTotal;
  const isExceeded = remainingBudget < 0;

  return (
    <main className='main'>
      <header className='main__hero'>
        <div className='main__hero-content'>
          <p className='main__eyebrow'>
            <span className='main__eyebrow-dot' aria-hidden='true' />
            <span>Lista ativa · {listTitle}</span>
          </p>
          <h1 className='main__title'>Compras planeadas, total sob controlo</h1>
          <p className='main__subtitle'>
            Registe produtos com classificação automática, acompanhe cada euro
            em tempo real e entre no Modo Mercado quando chegar ao corredor.
          </p>

          <div className='main__hero-actions'>
            <button
              type='button'
              className='main__submit'
              onClick={() => navigate("/mercado")}
            >
              <MarketModeIcon />
              <span>Modo Mercado</span>
            </button>

            <button
              type='button'
              className='main__btn-secondary'
              onClick={() => navigate("/listas")}
            >
              <ListsFolderIcon />
              <span>Gerir listas</span>
            </button>
          </div>
        </div>

        <div className='main__hero-stats' aria-label='Resumo rápido da lista'>
          <div className='main__hero-stat'>
            <span className='main__hero-stat-label'>Produtos</span>
            <strong className='main__hero-stat-value'>
              {items.length} <small>({totalUnits} un.)</small>
            </strong>
          </div>

          <div className='main__hero-stat'>
            <span className='main__hero-stat-label'>No carrinho</span>
            <strong className='main__hero-stat-value'>
              {checkedCount} / {items.length}
            </strong>
          </div>

          <div className='main__hero-stat'>
            <span className='main__hero-stat-label'>Orçamento usado</span>
            <strong
              className={`main__hero-stat-value ${
                isExceeded ? "main__hero-stat-value_danger" : ""
              }`}
            >
              {progressPercent}%
            </strong>
          </div>
        </div>
      </header>

      <div className='main__layout'>
        <div className='main__workspace'>
          <form className='main__form' onSubmit={handleSubmit} noValidate>
            <div className='main__field main__field_wide'>
              <label htmlFor='product-name' className='main__label'>
                Produto
              </label>
              <input
                id='product-name'
                type='text'
                className='main__input'
                placeholder='Ex.: Leite meio-gordo, Peito de frango, Azeite...'
                value={name}
                onChange={handleNameChange}
              />
              {autoSuggestedLabel && (
                <span className='main__suggestion' role='status'>
                  Sugestão automática: <strong>{autoSuggestedLabel}</strong>
                </span>
              )}
            </div>

            <div className='main__field'>
              <label htmlFor='product-category' className='main__label'>
                Categoria
              </label>
              <select
                id='product-category'
                className='main__input'
                value={category}
                onChange={handleCategoryChange}
              >
                {MARKET_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className='main__field'>
              <label htmlFor='product-subcategory' className='main__label'>
                Subcategoria
              </label>
              <select
                id='product-subcategory'
                className='main__input'
                value={subcategory}
                onChange={(event) => {
                  setSubcategory(event.target.value);
                  setAutoSuggestedLabel("");
                }}
              >
                {availableSubcategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div className='main__field'>
              <label htmlFor='product-price' className='main__label'>
                Preço unit. (€)
              </label>
              <input
                id='product-price'
                type='number'
                step='0.01'
                min='0'
                className='main__input main__input_mono'
                placeholder='1.85'
                value={price}
                onChange={(event) => {
                  setPrice(event.target.value);
                  if (formError) setFormError("");
                }}
              />
            </div>

            <div className='main__field'>
              <label htmlFor='product-qty' className='main__label'>
                Qtd.
              </label>
              <input
                id='product-qty'
                type='number'
                min='1'
                className='main__input main__input_mono'
                value={quantity}
                onChange={(event) => {
                  setQuantity(event.target.value);
                  if (formError) setFormError("");
                }}
              />
            </div>

            {formError && (
              <p className='main__form-error' role='alert'>
                {formError}
              </p>
            )}

            <button type='submit' className='main__submit main__submit_form'>
              + Adicionar item
            </button>
          </form>

          <section
            className='main__section'
            aria-labelledby='active-list-heading'
          >
            <div className='main__section-header'>
              <h2 id='active-list-heading' className='main__section-title'>
                Itens na lista
              </h2>
              <span className='main__section-count'>
                {items.length} {items.length === 1 ? "produto" : "produtos"} ·{" "}
                {totalUnits} un.
              </span>
            </div>

            {isLoading ? (
              <Preloader />
            ) : items.length === 0 ? (
              <div className='main__empty'>
                <h3 className='main__empty-title'>
                  A sua lista ainda está vazia
                </h3>
                <p className='main__empty-text'>
                  Adicione o primeiro produto acima ou carregue uma lista
                  partilhada para começar a calcular em euros.
                </p>
                <div className='main__empty-actions'>
                  <button
                    type='button'
                    className='main__btn-secondary'
                    onClick={() => navigate("/listas/partilhadas")}
                  >
                    Ver listas partilhadas
                  </button>
                </div>
              </div>
            ) : (
              <ul className='main__list'>
                {items.map((item) => {
                  const itemCategory =
                    item.category || inferCategory(item.name);
                  const itemSubcategory =
                    item.subcategory ||
                    inferSubcategory(item.name, itemCategory);
                  const subtotal = item.price * item.quantity;

                  return (
                    <li key={item.id} className='main__item'>
                      <div className='main__item-info'>
                        <div className='main__item-title-row'>
                          <h3 className='main__item-name'>{item.name}</h3>
                          {item.checked && (
                            <span className='main__item-badge'>
                              No carrinho
                            </span>
                          )}
                        </div>
                        <p className='main__item-calc'>
                          {itemCategory} · {itemSubcategory} · {item.quantity} ×{" "}
                          {formatCurrency(item.price)}
                        </p>
                      </div>

                      <div className='main__item-actions'>
                        <p className='main__item-subtotal'>
                          {formatCurrency(subtotal)}
                        </p>
                        <button
                          type='button'
                          className='main__remove-btn'
                          onClick={() => onRemoveItem(item.id)}
                        >
                          Remover
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        <aside className='main__calculator' aria-label='Calculadora automática'>
          <div>
            <p className='main__calc-tag'>Total estimado</p>
            <p
              className={`main__calc-total ${isExceeded ? "main__calc-total_exceeded" : ""}`}
            >
              {formatCurrency(estimatedTotal)}
            </p>
            <p className='main__calc-sub'>
              {totalUnits}{" "}
              {totalUnits === 1 ? "unidade calculada" : "unidades calculadas"} ·{" "}
              {progressPercent}% do orçamento
            </p>
          </div>

          <div className='main__calc-progress' aria-hidden='true'>
            <div
              className={`main__calc-progress-fill ${
                isExceeded ? "main__calc-progress-fill_exceeded" : ""
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className='main__calc-rows'>
            <div className='main__calc-row'>
              <label
                htmlFor='budget-reference'
                className='main__calc-row-label'
              >
                Orçamento (€)
              </label>
              <input
                id='budget-reference'
                type='number'
                min='1'
                step='1'
                className='main__calc-budget-input'
                value={budgetReference}
                onChange={(event) => setBudgetReference(event.target.value)}
              />
            </div>

            <div className='main__calc-row'>
              <span className='main__calc-row-label'>
                {isExceeded ? "Acima do orçamento" : "Margem disponível"}
              </span>
              <span
                className={`main__calc-row-value ${
                  isExceeded
                    ? "main__calc-row-value_danger"
                    : "main__calc-row-value_accent"
                }`}
              >
                {formatCurrency(Math.abs(remainingBudget))}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Main;
