import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MARKET_CATEGORIES,
  inferCategory,
  inferSubcategory,
} from "../../utils/categorizeItem";
import { formatCurrency } from "../../utils/formatCurrency";
import "./MarketPage.css";

const FILTER_OPTIONS = ["Todos", ...MARKET_CATEGORIES];

// Ícone simples de lixeira para mover item para a secção "Não tinha"
function TrashIcon() {
  return (
    <svg
      width='16'
      height='16'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <polyline points='3 6 5 6 21 6' />
      <path d='M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' />
      <path d='M10 11v6' />
      <path d='M14 11v6' />
      <path d='M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' />
    </svg>
  );
}

// Ícone de filtro para economizar espaço vertical no mobile
function FilterIcon() {
  return (
    <svg
      width='15'
      height='15'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <polygon points='22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3' />
    </svg>
  );
}

// Normaliza o nome para consultar o histórico de preços salvo
function normalizeNameKey(name) {
  return String(name || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Vista de conferência no supermercado com check-in rápido, desmarcação direta, preço salvo, foto opcional e secção "Não tinha"
function MarketPage({
  listTitle,
  items,
  priceHistory = {},
  onConfirmMarketItem,
  onToggleCheckItem,
  onClearChecks,
  onMarkItemUnavailable,
  onRestoreUnavailableItem,
}) {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Estado do modal de check-in (quantidade, preço, foto)
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [draftQuantity, setDraftQuantity] = useState(1);
  const [draftPrice, setDraftPrice] = useState("");
  const [draftPhotoUrl, setDraftPhotoUrl] = useState("");

  // Estado da janela rápida ao clicar na lixeirinha ("Não tinha o produto")
  const [itemToSkip, setItemToSkip] = useState(null);

  const navigate = useNavigate();

  // Fecha qualquer modal aberto ao pressionar Escape e limpa o listener ao desmontar
  useEffect(() => {
    if (!activeModalItem && !itemToSkip) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveModalItem(null);
        setDraftQuantity(1);
        setDraftPrice("");
        setDraftPhotoUrl("");
        setItemToSkip(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalItem, itemToSkip]);

  const normalizedItems = items.map((item) => {
    const category = item.category || inferCategory(item.name);
    const subcategory =
      item.subcategory || inferSubcategory(item.name, category);
    return {
      ...item,
      category,
      subcategory,
      checked: Boolean(item.checked),
      unavailable: Boolean(item.unavailable),
      photoUrl: item.photoUrl || "",
    };
  });

  // Separa os itens ativos/conferidos dos que estavam em falta ("Não tinha")
  const activeMarketItems = normalizedItems.filter((item) => !item.unavailable);
  const unavailableItems = normalizedItems.filter((item) => item.unavailable);

  const filteredActiveItems =
    selectedCategory === "Todos"
      ? activeMarketItems
      : activeMarketItems.filter((item) => item.category === selectedCategory);

  const filteredUnavailableItems =
    selectedCategory === "Todos"
      ? unavailableItems
      : unavailableItems.filter((item) => item.category === selectedCategory);

  const checkedCount = activeMarketItems.filter((item) => item.checked).length;
  const cartTotal = activeMarketItems
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);
  const fullTotal = activeMarketItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // Abre o modal rápido ao tocar num item ainda não marcado no corredor
  const handleOpenItemModal = (item) => {
    const historyPrice = Number(priceHistory[normalizeNameKey(item.name)] || 0);
    const currentPrice = Number(item.price) || 0;
    const initialPrice = currentPrice > 0 ? currentPrice : historyPrice;

    setActiveModalItem(item);
    setDraftQuantity(Math.max(1, Number(item.quantity) || 1));
    setDraftPrice(initialPrice > 0 ? String(initialPrice) : "");
    setDraftPhotoUrl(item.photoUrl || "");
  };

  // Clique direto no quadradinho do item: se já estiver marcado, desmarca na hora; se não, abre check-in
  const handleCheckButtonClick = (event, item) => {
    event.stopPropagation();

    if (item.checked) {
      if (typeof onToggleCheckItem === "function") {
        onToggleCheckItem(item.id);
      }
      return;
    }

    handleOpenItemModal(item);
  };

  // Clique no cartão do item: se já estiver marcado, desmarca direto; caso contrário abre check-in
  const handleItemCardClick = (item) => {
    if (item.checked && typeof onToggleCheckItem === "function") {
      onToggleCheckItem(item.id);
      return;
    }

    handleOpenItemModal(item);
  };

  // Abre o modal para editar um item já marcado (usado no botão "Editar")
  const handleEditCheckedItem = (event, item) => {
    event.stopPropagation();
    handleOpenItemModal(item);
  };

  const handleCloseModal = () => {
    setActiveModalItem(null);
    setDraftQuantity(1);
    setDraftPrice("");
    setDraftPhotoUrl("");
  };

  // Lê ficheiro de foto (câmara ou galeria) como Data URL para pré-visualização
  const handlePhotoFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraftPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmModalSubmit = (event) => {
    event.preventDefault();
    if (!activeModalItem) return;

    const parsedPrice = Number(String(draftPrice).replace(",", "."));
    const safePrice =
      Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0;

    if (typeof onConfirmMarketItem === "function") {
      onConfirmMarketItem(activeModalItem.id, {
        quantity: draftQuantity,
        price: safePrice,
        photoUrl: draftPhotoUrl,
      });
    }

    handleCloseModal();
  };

  // Permite desmarcar rapidamente um item que já esteja no carrinho
  const handleUncheckFromModal = () => {
    if (!activeModalItem) return;
    if (activeModalItem.checked && typeof onToggleCheckItem === "function") {
      onToggleCheckItem(activeModalItem.id);
    }
    handleCloseModal();
  };

  // Abre a confirmação de "Não tinha o produto" sem abrir o modal de check-in
  const handleOpenSkipModal = (event, item) => {
    event.stopPropagation();
    setItemToSkip(item);
  };

  // Move o item para a secção separada "Não tinha" embaixo
  const handleConfirmSkipItem = () => {
    if (!itemToSkip) return;
    if (typeof onMarkItemUnavailable === "function") {
      onMarkItemUnavailable(itemToSkip.id);
    }
    setItemToSkip(null);
  };

  // Devolve um item da secção "Não tinha" de volta para a lista ativa
  const handleRestoreItem = (itemId) => {
    if (typeof onRestoreUnavailableItem === "function") {
      onRestoreUnavailableItem(itemId);
    }
  };

  const modalSavedPrice = activeModalItem
    ? Number(priceHistory[normalizeNameKey(activeModalItem.name)] || 0)
    : 0;

  return (
    <section className='market-page' aria-labelledby='market-page-heading'>
      <header className='market-page__header'>
        <div>
          <p className='market-page__eyebrow'>Modo Mercado · {listTitle}</p>
          <h1 id='market-page-heading' className='market-page__title'>
            Conferência no corredor
          </h1>
          <p className='market-page__subtitle'>
            Toque no item ao pegar para confirmar. Se já estiver marcado e não
            pegou, toque nele de novo para tirar o check.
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
            {checkedCount} / {activeMarketItems.length}
          </p>
        </div>

        <div className='market-page__stat'>
          <p className='market-page__stat-label'>Não tinha / Total lista</p>
          <p className='market-page__stat-value'>
            {unavailableItems.length} · {formatCurrency(fullTotal)}
          </p>
        </div>
      </div>

      {/* Barra de filtros recolhível para não ocupar espaço excessivo no telemóvel */}
      <div className='market-page__filter-bar'>
        <button
          type='button'
          className={`market-page__filter-toggle ${
            isFiltersOpen || selectedCategory !== "Todos"
              ? "market-page__filter-toggle_active"
              : ""
          }`}
          onClick={() => setIsFiltersOpen((prev) => !prev)}
          aria-expanded={isFiltersOpen}
        >
          <FilterIcon />
          <span>
            {selectedCategory === "Todos"
              ? "Filtros de categoria"
              : `Categoria: ${selectedCategory}`}
          </span>
        </button>

        {selectedCategory !== "Todos" && (
          <button
            type='button'
            className='market-page__filter-reset'
            onClick={() => setSelectedCategory("Todos")}
          >
            Ver todos
          </button>
        )}
      </div>

      {isFiltersOpen && (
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
                onClick={() => {
                  setSelectedCategory(category);
                  setIsFiltersOpen(false);
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Lista principal de itens ativos e conferidos no carrinho */}
      {filteredActiveItems.length === 0 ? (
        <div className='market-page__empty'>
          <h2 className='market-page__empty-title'>
            {activeMarketItems.length === 0 && unavailableItems.length > 0
              ? "Todos os itens restantes foram marcados como Não tinha"
              : "Nenhum item nesta categoria"}
          </h2>
          <p className='market-page__empty-text'>
            {activeMarketItems.length === 0 && unavailableItems.length > 0
              ? "Confira abaixo a secção Não tinha ou adicione novos produtos no painel."
              : "Altere o filtro acima ou adicione novos produtos na página inicial."}
          </p>
        </div>
      ) : (
        <ul className='market-page__list'>
          {filteredActiveItems.map((item) => {
            const subtotal = item.price * item.quantity;

            return (
              <li key={item.id} className='market-page__list-row'>
                <div
                  role='button'
                  tabIndex={0}
                  className={`market-page__item ${
                    item.checked ? "market-page__item_checked" : ""
                  }`}
                  onClick={() => handleItemCardClick(item)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleItemCardClick(item);
                    }
                  }}
                  aria-pressed={item.checked}
                >
                  <div className='market-page__item-left'>
                    <button
                      type='button'
                      className={`market-page__checkbox ${
                        item.checked ? "market-page__checkbox_checked" : ""
                      }`}
                      onClick={(event) => handleCheckButtonClick(event, item)}
                      aria-label={
                        item.checked
                          ? `Desmarcar ${item.name}`
                          : `Confirmar ${item.name}`
                      }
                      title={item.checked ? "Tirar o check" : "Confirmar item"}
                    >
                      {item.checked ? "✓" : ""}
                    </button>

                    {item.photoUrl && (
                      <img
                        src={item.photoUrl}
                        alt={`Foto de ${item.name}`}
                        className='market-page__item-thumb'
                      />
                    )}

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
                        {item.photoUrl && (
                          <span className='market-page__photo-badge'>
                            Com foto
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className='market-page__item-right'>
                    <p
                      className={`market-page__item-subtotal ${
                        item.checked ? "market-page__item-subtotal_checked" : ""
                      }`}
                    >
                      {formatCurrency(subtotal)}
                    </p>

                    {item.checked && (
                      <button
                        type='button'
                        className='market-page__edit-pill'
                        onClick={(event) => handleEditCheckedItem(event, item)}
                      >
                        Editar
                      </button>
                    )}
                  </div>
                </div>

                <button
                  type='button'
                  className='market-page__trash-btn'
                  onClick={(event) => handleOpenSkipModal(event, item)}
                  aria-label={`Não tinha ${item.name}`}
                  title='Não tinha o produto'
                >
                  <TrashIcon />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Secção separada embaixo para itens que não tinham no mercado */}
      {filteredUnavailableItems.length > 0 && (
        <section
          className='market-page__unavailable-section'
          aria-label='Itens que não tinham no mercado'
        >
          <div className='market-page__unavailable-header'>
            <div>
              <h2 className='market-page__unavailable-title'>
                Não tinha ({filteredUnavailableItems.length})
              </h2>
              <p className='market-page__unavailable-subtitle'>
                Itens em falta ou não levados para conferência em casa.
              </p>
            </div>
          </div>

          <ul className='market-page__unavailable-list'>
            {filteredUnavailableItems.map((item) => (
              <li key={item.id} className='market-page__unavailable-row'>
                <div className='market-page__unavailable-info'>
                  <span className='market-page__unavailable-badge'>
                    Não tinha
                  </span>
                  <div className='market-page__item-details'>
                    <p className='market-page__unavailable-name'>{item.name}</p>
                    <div className='market-page__item-meta'>
                      <span className='market-page__category-tag'>
                        {item.category} · {item.subcategory}
                      </span>
                      <span>Qtd: {item.quantity}</span>
                    </div>
                  </div>
                </div>

                <button
                  type='button'
                  className='market-page__restore-btn'
                  onClick={() => handleRestoreItem(item.id)}
                >
                  Voltar à lista
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Janela rápida quando a pessoa toca na lixeirinha ("Não tinha o produto") */}
      {itemToSkip && (
        <div
          className='market-modal'
          role='dialog'
          aria-modal='true'
          aria-labelledby='market-skip-title'
          onClick={() => setItemToSkip(null)}
        >
          <div
            className='market-modal__card'
            onClick={(event) => event.stopPropagation()}
          >
            <div className='market-modal__header'>
              <div>
                <p className='market-modal__eyebrow'>Item indisponível</p>
                <h2 id='market-skip-title' className='market-modal__title'>
                  Não tinha o produto?
                </h2>
              </div>
              <button
                type='button'
                className='market-modal__close'
                onClick={() => setItemToSkip(null)}
                aria-label='Fechar janela'
              >
                ×
              </button>
            </div>

            <p className='market-modal__skip-text'>
              <strong>{itemToSkip.name}</strong> vai ficar separado em{" "}
              <strong>Não tinha</strong> logo abaixo, para você ver depois ou
              mostrar em casa.
            </p>

            <div className='market-modal__actions'>
              <button
                type='button'
                className='market-modal__danger-btn'
                onClick={handleConfirmSkipItem}
              >
                Não tinha o produto
              </button>
              <button
                type='button'
                className='market-modal__uncheck-btn'
                onClick={() => setItemToSkip(null)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal rápido de confirmação no corredor */}
      {activeModalItem && (
        <div
          className='market-modal'
          role='dialog'
          aria-modal='true'
          aria-labelledby='market-modal-title'
          onClick={handleCloseModal}
        >
          <div
            className='market-modal__card'
            onClick={(event) => event.stopPropagation()}
          >
            <div className='market-modal__header'>
              <div>
                <p className='market-modal__eyebrow'>Check-in no corredor</p>
                <h2 id='market-modal-title' className='market-modal__title'>
                  {activeModalItem.name}
                </h2>
              </div>
              <button
                type='button'
                className='market-modal__close'
                onClick={handleCloseModal}
                aria-label='Fechar janela de confirmação'
              >
                ×
              </button>
            </div>

            <form
              className='market-modal__form'
              onSubmit={handleConfirmModalSubmit}
            >
              {/* Ajuste de quantidade */}
              <div className='market-modal__field'>
                <span className='market-modal__label'>Quantidade</span>
                <div className='market-modal__qty'>
                  <button
                    type='button'
                    className='market-modal__qty-btn'
                    onClick={() =>
                      setDraftQuantity((prev) => Math.max(1, prev - 1))
                    }
                    aria-label='Diminuir quantidade'
                  >
                    −
                  </button>
                  <span className='market-modal__qty-value'>
                    {draftQuantity}
                  </span>
                  <button
                    type='button'
                    className='market-modal__qty-btn'
                    onClick={() =>
                      setDraftQuantity((prev) => Math.min(99, prev + 1))
                    }
                    aria-label='Aumentar quantidade'
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Atualização de preço unitário (€) + referência salva */}
              <div className='market-modal__field'>
                <label
                  htmlFor='market-modal-price-input'
                  className='market-modal__label'
                >
                  Preço unitário (€)
                </label>
                <input
                  id='market-modal-price-input'
                  type='number'
                  inputMode='decimal'
                  min='0'
                  step='0.01'
                  placeholder='0,00'
                  className='market-modal__price-input'
                  value={draftPrice}
                  onChange={(event) => setDraftPrice(event.target.value)}
                />
                {modalSavedPrice > 0 && (
                  <p className='market-modal__hint'>
                    Último preço salvo: {formatCurrency(modalSavedPrice)}
                  </p>
                )}
              </div>

              {/* Foto opcional */}
              <div className='market-modal__field'>
                <span className='market-modal__label'>Foto (opcional)</span>

                <div className='market-modal__photo-row'>
                  <label className='market-modal__photo-btn'>
                    <input
                      type='file'
                      accept='image/*'
                      capture='environment'
                      className='market-modal__file-input'
                      onChange={handlePhotoFileChange}
                    />
                    {draftPhotoUrl ? "Trocar foto" : "Tirar / escolher foto"}
                  </label>

                  {draftPhotoUrl && (
                    <button
                      type='button'
                      className='market-modal__remove-photo'
                      onClick={() => setDraftPhotoUrl("")}
                    >
                      Sem foto
                    </button>
                  )}
                </div>

                {draftPhotoUrl && (
                  <div className='market-modal__preview-wrap'>
                    <img
                      src={draftPhotoUrl}
                      alt={`Pré-visualização de ${activeModalItem.name}`}
                      className='market-modal__preview-img'
                    />
                  </div>
                )}
              </div>

              <div className='market-modal__actions'>
                <button type='submit' className='market-modal__confirm-btn'>
                  Confirmar no carrinho
                </button>

                {activeModalItem.checked && (
                  <button
                    type='button'
                    className='market-modal__uncheck-btn'
                    onClick={handleUncheckFromModal}
                  >
                    Tirar do carrinho
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default MarketPage;
