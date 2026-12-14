import { useEffect, useRef, useState } from "react";
import Preloader from "../Preloader/Preloader";
import NotFound from "../NotFound/NotFound";
import { EMPTY_QUERY_ERROR_MESSAGE } from "../../utils/openFoodFactsApi";
import "./ProductSearchSection.css";

const STEP_SIZE = 3;

const BASIC_SUGGESTION_LISTS = [
  {
    id: "sug-despensa",
    title: "Despensa do Dia a Dia",
    description: "Essenciais que costumam faltar na cozinha.",
    items: [
      {
        id: "basic-arroz",
        name: "Arroz (1kg)",
        brand: "Sugestão básica",
        quantity: "1kg",
        category: "Mercearia e despensa",
      },
      {
        id: "basic-azeite",
        name: "Azeite Virgem Extra",
        brand: "Sugestão básica",
        quantity: "750ml",
        category: "Mercearia e despensa",
      },
      {
        id: "basic-massa",
        name: "Massa Esparguete",
        brand: "Sugestão básica",
        quantity: "500g",
        category: "Mercearia e despensa",
      },
      {
        id: "basic-ovos",
        name: "Ovos (Dúzia)",
        brand: "Sugestão básica",
        quantity: "12 un.",
        category: "Ovos e laticínios",
      },
    ],
  },
  {
    id: "sug-pequeno-almoco",
    title: "Pequeno-Almoço e Frescos",
    description: "Para não ficar sem base logo de manhã.",
    items: [
      {
        id: "basic-leite",
        name: "Leite",
        brand: "Sugestão básica",
        quantity: "1L",
        category: "Laticínios",
      },
      {
        id: "basic-pao",
        name: "Pão",
        brand: "Sugestão básica",
        quantity: "1 un.",
        category: "Padaria e pastelaria",
      },
      {
        id: "basic-cafe",
        name: "Café",
        brand: "Sugestão básica",
        quantity: "250g",
        category: "Bebidas",
      },
      {
        id: "basic-frango",
        name: "Peito de Frango",
        brand: "Sugestão básica",
        quantity: "600g",
        category: "Talho e carnes",
      },
    ],
  },
];

function ChevronLeftIcon() {
  return (
    <svg
      width='18'
      height='18'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <polyline points='15 18 9 12 15 6' />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width='18'
      height='18'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <polyline points='9 18 15 12 9 6' />
    </svg>
  );
}

function ProductSearchSection({
  query,
  onQueryChange,
  onSearch,
  products,
  isSearching,
  hasSearched,
  errorMessage,
  activeListTitle,
  onAddProductToList,
}) {
  const [validationError, setValidationError] = useState("");
  const [visibleCount, setVisibleCount] = useState(STEP_SIZE);
  const [prevProducts, setPrevProducts] = useState(products);
  const [selectedSuggestionListId, setSelectedSuggestionListId] = useState(
    BASIC_SUGGESTION_LISTS[0].id,
  );
  const [addedFeedback, setAddedFeedback] = useState("");
  // Guarda { [itemId]: { quantity: number, price: string } }
  const [itemDrafts, setItemDrafts] = useState({});
  const trackRef = useRef(null);

  if (products !== prevProducts) {
    setPrevProducts(products);
    setVisibleCount(STEP_SIZE);
  }

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [products]);

  useEffect(() => {
    if (!addedFeedback) return undefined;
    const timer = setTimeout(() => setAddedFeedback(""), 3500);
    return () => clearTimeout(timer);
  }, [addedFeedback]);

  const getDraftValues = (itemId) => {
    const current = itemDrafts[itemId];
    return {
      quantity: current?.quantity ?? 1,
      price: current?.price ?? "",
    };
  };

  const handleQuantityChange = (itemId, nextQty) => {
    const safeQty = Math.max(1, Math.min(99, Number(nextQty) || 1));
    setItemDrafts((prev) => ({
      ...prev,
      [itemId]: {
        ...getDraftValues(itemId),
        quantity: safeQty,
      },
    }));
  };

  const handlePriceChange = (itemId, rawValue) => {
    setItemDrafts((prev) => ({
      ...prev,
      [itemId]: {
        ...getDraftValues(itemId),
        price: rawValue,
      },
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!query || !query.trim()) {
      setValidationError(EMPTY_QUERY_ERROR_MESSAGE);
      return;
    }

    setValidationError("");
    onSearch(query.trim());
  };

  const handleInputChange = (event) => {
    const nextValue = event.target.value;
    onQueryChange(nextValue);
    if (validationError && nextValue.trim()) {
      setValidationError("");
    }
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + STEP_SIZE, products.length));
  };

  const handleSlideTrack = (direction) => {
    const container = trackRef.current;
    if (!container) return;

    const firstCard = container.querySelector(".product-search__card");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 300;
    const gap = 16;
    const offset = (cardWidth + gap) * direction;

    container.scrollBy({
      left: offset,
      behavior: "smooth",
    });
  };

  const handleAddItemClick = (item) => {
    if (typeof onAddProductToList !== "function") return;

    const draft = getDraftValues(item.id);
    const parsedPrice = Number(String(draft.price).replace(",", "."));
    const safePrice =
      Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0;

    onAddProductToList({
      ...item,
      selectedQuantity: draft.quantity,
      selectedPrice: safePrice,
    });

    // Reinicia quantidade e preço desse item após adicionar
    setItemDrafts((prev) => ({
      ...prev,
      [item.id]: { quantity: 1, price: "" },
    }));

    const priceLabel =
      safePrice > 0 ? ` · ${safePrice.toFixed(2).replace(".", ",")} €` : "";

    setAddedFeedback(
      `${draft.quantity}× "${item.name}"${priceLabel} adicionado à lista "${
        activeListTitle || "ativa"
      }".`,
    );
  };

  const activeSuggestionGroup =
    BASIC_SUGGESTION_LISTS.find(
      (group) => group.id === selectedSuggestionListId,
    ) || BASIC_SUGGESTION_LISTS[0];

  const visibleProducts = products.slice(0, visibleCount);
  const hasMoreToReveal = visibleCount < products.length;
  const shouldShowResultsBlock =
    isSearching || Boolean(errorMessage) || hasSearched;

  return (
    <section
      className='product-search'
      aria-labelledby='product-search-heading'
    >
      <div className='product-search__header'>
        <p className='product-search__eyebrow'>Sugestões e Catálogo</p>
        <h2 id='product-search-heading' className='product-search__title'>
          Sugestões rápidas e pesquisa de produtos
        </h2>
        <p className='product-search__subtitle'>
          Defina quantidade e preço (opcional) e adicione diretamente à lista{" "}
          <strong>{activeListTitle || "ativa"}</strong>.
        </p>
      </div>

      {addedFeedback && (
        <div className='product-search__feedback' role='status'>
          {addedFeedback}
        </div>
      )}

      {/* Listas básicas prontas para consulta rápida e adição num clique */}
      <div
        className='product-search__suggestions'
        aria-label='Listas básicas de sugestão'
      >
        <div className='product-search__suggestions-top'>
          <div>
            <h3 className='product-search__suggestions-title'>
              Listas básicas de sugestão
            </h3>
            <p className='product-search__suggestions-desc'>
              {activeSuggestionGroup.description}
            </p>
          </div>

          <div
            className='product-search__suggestions-tabs'
            role='tablist'
            aria-label='Escolha uma lista básica'
          >
            {BASIC_SUGGESTION_LISTS.map((group) => {
              const isSelected = group.id === activeSuggestionGroup.id;
              return (
                <button
                  key={group.id}
                  type='button'
                  role='tab'
                  aria-selected={isSelected}
                  className={`product-search__suggestion-tab ${
                    isSelected ? "product-search__suggestion-tab_active" : ""
                  }`}
                  onClick={() => setSelectedSuggestionListId(group.id)}
                >
                  {group.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className='product-search__suggestions-grid'>
          {activeSuggestionGroup.items.map((item) => {
            const draft = getDraftValues(item.id);
            return (
              <div key={item.id} className='product-search__suggestion-item'>
                <div className='product-search__suggestion-info'>
                  <span className='product-search__suggestion-name'>
                    {item.name}
                  </span>
                  <span className='product-search__suggestion-meta'>
                    {item.category}
                  </span>
                </div>

                <div className='product-search__item-controls'>
                  <div
                    className='product-search__qty'
                    aria-label={`Quantidade de ${item.name}`}
                  >
                    <button
                      type='button'
                      className='product-search__qty-btn'
                      onClick={() =>
                        handleQuantityChange(item.id, draft.quantity - 1)
                      }
                      aria-label={`Diminuir quantidade de ${item.name}`}
                    >
                      −
                    </button>
                    <span className='product-search__qty-value'>
                      {draft.quantity}
                    </span>
                    <button
                      type='button'
                      className='product-search__qty-btn'
                      onClick={() =>
                        handleQuantityChange(item.id, draft.quantity + 1)
                      }
                      aria-label={`Aumentar quantidade de ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <label className='product-search__price-field'>
                    <span className='product-search__sr-only'>
                      Preço unitário de {item.name} em euros
                    </span>
                    <input
                      type='number'
                      inputMode='decimal'
                      min='0'
                      step='0.01'
                      placeholder='0,00 €'
                      className='product-search__price-input'
                      value={draft.price}
                      onChange={(e) =>
                        handlePriceChange(item.id, e.target.value)
                      }
                    />
                  </label>

                  <button
                    type='button'
                    className='product-search__add-btn product-search__add-btn_compact'
                    onClick={() => handleAddItemClick(item)}
                  >
                    + Adicionar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pesquisa na Open Food Facts */}
      <form className='product-search__form' onSubmit={handleSubmit} noValidate>
        <div className='product-search__controls'>
          <label
            htmlFor='product-search-input'
            className='product-search__sr-only'
          >
            Palavra-chave do produto
          </label>
          <input
            id='product-search-input'
            type='text'
            className='product-search__input'
            placeholder='Ex.: azeite, arroz, leite, massa...'
            value={query}
            onChange={handleInputChange}
            aria-invalid={Boolean(validationError)}
            aria-describedby={
              validationError ? "product-search-validation" : undefined
            }
          />
          <button type='submit' className='product-search__submit'>
            Pesquisar
          </button>
        </div>

        {validationError && (
          <p
            id='product-search-validation'
            className='product-search__validation'
            role='alert'
          >
            {validationError}
          </p>
        )}
      </form>

      {shouldShowResultsBlock && (
        <div className='product-search__results'>
          {isSearching && (
            <Preloader text='A procurar produtos na Open Food Facts...' />
          )}

          {!isSearching && errorMessage && (
            <div className='product-search__error' role='alert'>
              <p className='product-search__error-text'>{errorMessage}</p>
            </div>
          )}

          {!isSearching && !errorMessage && products.length === 0 && (
            <NotFound
              title='Nada encontrado'
              description='Nenhum produto foi encontrado para a palavra-chave informada.'
            />
          )}

          {!isSearching && !errorMessage && products.length > 0 && (
            <>
              <div className='product-search__toolbar'>
                <p className='product-search__count'>
                  A mostrar <strong>{visibleProducts.length}</strong> de{" "}
                  <strong>{products.length}</strong>{" "}
                  {products.length === 1 ? "produto" : "produtos"}
                </p>

                {visibleProducts.length > 1 && (
                  <div
                    className='product-search__arrows'
                    aria-label='Navegar pelos produtos'
                  >
                    <button
                      type='button'
                      className='product-search__arrow-btn'
                      onClick={() => handleSlideTrack(-1)}
                      aria-label='Ver produtos anteriores'
                      title='Anterior'
                    >
                      <ChevronLeftIcon />
                    </button>
                    <button
                      type='button'
                      className='product-search__arrow-btn'
                      onClick={() => handleSlideTrack(1)}
                      aria-label='Ver próximos produtos'
                      title='Próximo'
                    >
                      <ChevronRightIcon />
                    </button>
                  </div>
                )}
              </div>

              <div
                ref={trackRef}
                className='product-search__track'
                role='region'
                aria-label='Resultados da pesquisa de produtos'
                tabIndex={0}
              >
                {visibleProducts.map((product) => {
                  const draft = getDraftValues(product.id);
                  return (
                    <article key={product.id} className='product-search__card'>
                      <div className='product-search__media'>
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className='product-search__img'
                            loading='lazy'
                          />
                        ) : (
                          <div
                            className='product-search__img-placeholder'
                            aria-hidden='true'
                          >
                            Sem imagem
                          </div>
                        )}

                        {product.nutriscore && (
                          <span className='product-search__badge'>
                            Nutri-Score {product.nutriscore}
                          </span>
                        )}
                      </div>

                      <div className='product-search__body'>
                        <h3 className='product-search__card-title'>
                          {product.name}
                        </h3>
                        <p className='product-search__card-meta'>
                          {product.brand}
                          {product.quantity ? ` · ${product.quantity}` : ""}
                        </p>
                      </div>

                      <div className='product-search__card-inputs'>
                        <div
                          className='product-search__qty'
                          aria-label={`Quantidade de ${product.name}`}
                        >
                          <button
                            type='button'
                            className='product-search__qty-btn'
                            onClick={() =>
                              handleQuantityChange(
                                product.id,
                                draft.quantity - 1,
                              )
                            }
                            aria-label={`Diminuir quantidade de ${product.name}`}
                          >
                            −
                          </button>
                          <span className='product-search__qty-value'>
                            {draft.quantity}
                          </span>
                          <button
                            type='button'
                            className='product-search__qty-btn'
                            onClick={() =>
                              handleQuantityChange(
                                product.id,
                                draft.quantity + 1,
                              )
                            }
                            aria-label={`Aumentar quantidade de ${product.name}`}
                          >
                            +
                          </button>
                        </div>

                        <label className='product-search__price-field product-search__price-field_card'>
                          <span className='product-search__sr-only'>
                            Preço unitário de {product.name} em euros
                          </span>
                          <input
                            type='number'
                            inputMode='decimal'
                            min='0'
                            step='0.01'
                            placeholder='Preço (€)'
                            className='product-search__price-input'
                            value={draft.price}
                            onChange={(e) =>
                              handlePriceChange(product.id, e.target.value)
                            }
                          />
                        </label>
                      </div>

                      <button
                        type='button'
                        className='product-search__add-btn'
                        onClick={() => handleAddItemClick(product)}
                      >
                        + Adicionar à lista
                      </button>
                    </article>
                  );
                })}
              </div>

              {hasMoreToReveal && (
                <div className='product-search__more-wrap'>
                  <button
                    type='button'
                    className='product-search__more-btn'
                    onClick={handleShowMore}
                  >
                    Mostrar mais
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}

export default ProductSearchSection;
