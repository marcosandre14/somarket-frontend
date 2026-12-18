import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import AuthPage from "../../pages/AuthPage/AuthPage";
import Header from "../Header/Header";
import Navigation from "../Navigation/Navigation";
import Main from "../Main/Main";
import About from "../About/About";
import ListsPage from "../ListsPage/ListsPage";
import MarketPage from "../MarketPage/MarketPage";
import ProductSearchSection from "../ProductSearchSection/ProductSearchSection";
import Footer from "../Footer/Footer";
import {
  API_ERROR_MESSAGE,
  searchProducts,
} from "../../utils/openFoodFactsApi";
import "./App.css";

const AUTH_STORAGE_KEY = "somarket_auth_user";
const SEARCH_QUERY_STORAGE_KEY = "somarket_last_query";
const SEARCH_RESULTS_STORAGE_KEY = "somarket_search_results";
const PERSONAL_LISTS_STORAGE_KEY = "somarket_personal_lists";
const PRICE_HISTORY_STORAGE_KEY = "somarket_price_history";

const INITIAL_PERSONAL_LISTS = [
  {
    id: "list-default",
    title: "Compras da Semana",
    shareCode: "semana-2026",
    isOwner: true,
    items: [],
  },
];

const INITIAL_SHARED_LISTS = [
  {
    id: "shared-casa",
    title: "Despensa da Casa",
    owner: "Ana Silva",
    shareCode: "casa-partilhada",
    isOwner: false,
    members: ["Ana", "Marcos"],
    items: [
      {
        id: "sh-1",
        name: "Azeite Virgem Extra 750ml",
        price: 6.49,
        quantity: 1,
        category: "Mercearia e despensa",
        subcategory: "Óleos e azeites",
        checked: false,
        unavailable: false,
      },
      {
        id: "sh-2",
        name: "Arroz Carolino 1kg",
        price: 1.39,
        quantity: 2,
        category: "Mercearia e despensa",
        subcategory: "Arroz",
        checked: false,
        unavailable: false,
      },
      {
        id: "sh-3",
        name: "Detergente Loiça Limão",
        price: 2.15,
        quantity: 1,
        category: "Limpeza doméstica",
        subcategory: "Detergente da loiça",
        checked: false,
        unavailable: false,
      },
    ],
  },
  {
    id: "shared-jantar",
    title: "Jantar de Sexta",
    owner: "Pedro Costa",
    shareCode: "jantar-sexta",
    isOwner: false,
    members: ["Pedro", "Marcos", "Sofia"],
    items: [
      {
        id: "sh-4",
        name: "Peito de Frango 600g",
        price: 4.8,
        quantity: 1,
        category: "Talho e carnes",
        subcategory: "Frango e peru",
        checked: false,
        unavailable: false,
      },
      {
        id: "sh-5",
        name: "Pão Rústico",
        price: 1.8,
        quantity: 2,
        category: "Padaria e pastelaria",
        subcategory: "Pão",
        checked: false,
        unavailable: false,
      },
    ],
  },
];

// Normaliza o nome do produto para associar o mesmo histórico de preço entre compras
function normalizeProductKey(name) {
  return String(name || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Guarda de rota: envia para /entrar se não houver sessão ativa
function ProtectedRoute({ isLoggedIn, children }) {
  const location = useLocation();

  if (!isLoggedIn) {
    return (
      <Navigate to='/entrar' state={{ from: location.pathname }} replace />
    );
  }

  return children;
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Carrega listas pessoais guardadas no navegador
  const [personalLists, setPersonalLists] = useState(() => {
    try {
      const saved = localStorage.getItem(PERSONAL_LISTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignora falhas de armazenamento
    }
    return INITIAL_PERSONAL_LISTS;
  });

  const [activeListId, setActiveListId] = useState(() => {
    try {
      const saved = localStorage.getItem(PERSONAL_LISTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed[0].id;
        }
      }
    } catch {
      // Ignora falhas de armazenamento
    }
    return INITIAL_PERSONAL_LISTS[0].id;
  });

  const [sharedLists] = useState(INITIAL_SHARED_LISTS);

  // Histórico de preços por nome normalizado de produto: { [key]: number }
  const [priceHistory, setPriceHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(PRICE_HISTORY_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  });

  // Persiste listas pessoais no localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        PERSONAL_LISTS_STORAGE_KEY,
        JSON.stringify(personalLists),
      );
    } catch {
      // Ignora falhas de armazenamento
    }
  }, [personalLists]);

  // Persiste histórico de preços no localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        PRICE_HISTORY_STORAGE_KEY,
        JSON.stringify(priceHistory),
      );
    } catch {
      // Ignora falhas de armazenamento
    }
  }, [priceHistory]);

  // Carrega utilizador guardado no navegador
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Lê pesquisa e resultados guardados na montagem do App
  const [searchQuery, setSearchQuery] = useState(() => {
    try {
      return localStorage.getItem(SEARCH_QUERY_STORAGE_KEY) || "";
    } catch {
      return "";
    }
  });

  const [searchResults, setSearchResults] = useState(() => {
    try {
      const saved = localStorage.getItem(SEARCH_RESULTS_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(() => {
    try {
      const saved = localStorage.getItem(SEARCH_RESULTS_STORAGE_KEY);
      return Boolean(saved);
    } catch {
      return false;
    }
  });
  const [searchError, setSearchError] = useState("");

  const [authMode, setAuthMode] = useState("login");
  const [authError, setAuthError] = useState("");
  const [isAuthSubmitting, setIsAuthSubmitting] = useState(false);
  const [isLoading] = useState(false);

  const isLoggedIn = Boolean(currentUser);
  const destinationAfterAuth = location.state?.from || "/";

  // Persiste o tema claro/escuro
  const [theme, setTheme] = useState(
    () => localStorage.getItem("somarket-theme") || "light",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("somarket-theme", theme);
  }, [theme]);

  const activeList =
    personalLists.find((list) => list.id === activeListId) || personalLists[0];

  // Guarda ou atualiza o preço de referência para um produto
  const saveProductPriceToHistory = (productName, price) => {
    const numericPrice = Number(price);
    const key = normalizeProductKey(productName);
    if (!key || !Number.isFinite(numericPrice) || numericPrice <= 0) return;

    setPriceHistory((prev) => ({
      ...prev,
      [key]: numericPrice,
    }));
  };

  // Busca o último preço salvo para um produto (se existir)
  const getSavedPriceForProduct = (productName) => {
    const key = normalizeProductKey(productName);
    if (!key) return 0;
    const saved = Number(priceHistory[key]);
    return Number.isFinite(saved) && saved > 0 ? saved : 0;
  };

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // Guarda sessão e entra na aplicação
  const completeLoginSession = (userData) => {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
    } catch {
      // Ignora falhas de armazenamento
    }

    setCurrentUser(userData);
    setIsAuthSubmitting(false);
    navigate(destinationAfterAuth, { replace: true });
  };

  // TODO (Back-end Node/MongoDB): Autenticação provisória para testes de fluxo no front-end.
  // Na etapa de integração com a API, substituir esta simulação pelas chamadas reais
  // POST /signin e POST /signup, validando credenciais na base de dados e armazenando o token JWT.
  const handleAuthSubmit = ({ mode, name, email }) => {
    setIsAuthSubmitting(true);
    setAuthError("");

    completeLoginSession({
      name: mode === "register" ? name : email.split("@")[0],
      email,
      provider: "email",
    });
  };

  const handleSocialAuth = (provider) => {
    setIsAuthSubmitting(true);
    setAuthError("");

    completeLoginSession({
      name: provider === "google" ? "Conta Google" : "Conta GitHub",
      email: `${provider}@somarket.local`,
      provider,
    });
  };

  // Encerra a sessão e volta para /entrar
  const handleLogout = () => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignora falhas de armazenamento
    }

    setCurrentUser(null);
    setAuthMode("login");
    setAuthError("");
    navigate("/entrar", { replace: true });
  };

  const handleSearchProducts = async (term) => {
    const cleanTerm = String(term || "").trim();
    if (!cleanTerm) return;

    setIsSearching(true);
    setHasSearched(true);
    setSearchError("");

    try {
      const items = await searchProducts(cleanTerm, 24);
      setSearchResults(items);

      try {
        localStorage.setItem(SEARCH_QUERY_STORAGE_KEY, cleanTerm);
        localStorage.setItem(SEARCH_RESULTS_STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Ignora falhas de armazenamento
      }
    } catch (error) {
      setSearchResults([]);
      setSearchError(error?.message || API_ERROR_MESSAGE);
    } finally {
      setIsSearching(false);
    }
  };

  // Adiciona item à lista ativa e reaproveita o último preço salvo caso o preço venha zerado
  const handleAddItem = (newItem) => {
    const incomingPrice = Number(newItem.price) || 0;
    const resolvedPrice =
      incomingPrice > 0 ? incomingPrice : getSavedPriceForProduct(newItem.name);

    const preparedItem = {
      ...newItem,
      price: resolvedPrice,
      photoUrl: newItem.photoUrl || "",
      unavailable: false,
    };

    if (incomingPrice > 0) {
      saveProductPriceToHistory(newItem.name, incomingPrice);
    }

    setPersonalLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeList.id
          ? { ...list, items: [preparedItem, ...list.items] }
          : list,
      ),
    );
  };

  const handleAddSearchProductToList = (product) => {
    const quantity = Number(product.selectedQuantity) || 1;
    const price = Number(product.selectedPrice) || 0;
    const displayName = product.quantity
      ? `${product.name} (${product.quantity})`
      : product.name;

    const newItem = {
      id: `${product.id}-${Date.now()}`,
      name: displayName,
      price,
      quantity,
      category: product.category || "Catálogo Open Food Facts",
      subcategory: product.brand || "Geral",
      checked: false,
      unavailable: false,
      photoUrl: "",
    };

    handleAddItem(newItem);
  };

  const handleRemoveItem = (idToRemove) => {
    setPersonalLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeList.id
          ? {
              ...list,
              items: list.items.filter((item) => item.id !== idToRemove),
            }
          : list,
      ),
    );
  };

  // Marca o item como "Não tinha" para ficar separado embaixo e visível ao chegar em casa
  const handleMarkItemUnavailable = (itemId) => {
    setPersonalLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeList.id
          ? {
              ...list,
              items: list.items.map((item) =>
                item.id === itemId
                  ? { ...item, unavailable: true, checked: false }
                  : item,
              ),
            }
          : list,
      ),
    );
  };

  // Restaura um item de "Não tinha" de volta para a lista ativa de compras
  const handleRestoreUnavailableItem = (itemId) => {
    setPersonalLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeList.id
          ? {
              ...list,
              items: list.items.map((item) =>
                item.id === itemId
                  ? { ...item, unavailable: false, checked: false }
                  : item,
              ),
            }
          : list,
      ),
    );
  };

  // Confirma item no Modo Mercado: atualiza quantidade, preço, foto opcional e guarda preço no histórico
  const handleConfirmMarketItem = (itemId, { quantity, price, photoUrl }) => {
    const safeQty = Math.max(1, Math.min(99, Number(quantity) || 1));
    const parsedPrice = Number(price);
    const safePrice =
      Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0;

    let targetItemName = "";

    setPersonalLists((prevLists) =>
      prevLists.map((list) => {
        if (list.id !== activeList.id) return list;

        return {
          ...list,
          items: list.items.map((item) => {
            if (item.id !== itemId) return item;
            targetItemName = item.name;
            return {
              ...item,
              quantity: safeQty,
              price: safePrice,
              photoUrl: photoUrl !== undefined ? photoUrl : item.photoUrl || "",
              checked: true,
              unavailable: false,
            };
          }),
        };
      }),
    );

    if (safePrice > 0 && targetItemName) {
      saveProductPriceToHistory(targetItemName, safePrice);
    }
  };

  // Alterna marcação simples (usado para desmarcar um item que já estava no carrinho)
  const handleToggleCheckItem = (itemId) => {
    setPersonalLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeList.id
          ? {
              ...list,
              items: list.items.map((item) =>
                item.id === itemId ? { ...item, checked: !item.checked } : item,
              ),
            }
          : list,
      ),
    );
  };

  const handleClearChecks = () => {
    setPersonalLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeList.id
          ? {
              ...list,
              items: list.items.map((item) => ({ ...item, checked: false })),
            }
          : list,
      ),
    );
  };

  const handleCreateList = (title) => {
    const slug = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newList = {
      id: `list-${Date.now()}`,
      title,
      shareCode: `${slug || "lista"}-${Math.random().toString(36).slice(2, 6)}`,
      isOwner: true,
      ownerEmail: currentUser?.email || "",
      items: [],
    };

    setPersonalLists((prevLists) => [newList, ...prevLists]);
    setActiveListId(newList.id);
  };

  // Exclui apenas listas criadas pelo próprio utilizador (validação reforçada no back-end)
  const handleDeleteList = (listId) => {
    const targetList = personalLists.find((list) => list.id === listId);
    if (!targetList || !targetList.isOwner) return;

    const remainingLists = personalLists.filter((list) => list.id !== listId);

    if (remainingLists.length === 0) {
      const fallbackList = {
        id: `list-${Date.now()}`,
        title: "Compras da Semana",
        shareCode: `semana-${Math.random().toString(36).slice(2, 6)}`,
        isOwner: true,
        ownerEmail: currentUser?.email || "",
        items: [],
      };
      setPersonalLists([fallbackList]);
      setActiveListId(fallbackList.id);
      return;
    }

    setPersonalLists(remainingLists);
    if (activeListId === listId) {
      setActiveListId(remainingLists[0].id);
    }
  };

  // Importa uma lista partilhada por terceiros (isOwner: false impede exclusão pelo convidado)
  const handleLoadSharedListToActive = (sharedList) => {
    const existing = personalLists.find(
      (list) => list.shareCode === sharedList.shareCode,
    );
    if (existing) {
      setActiveListId(existing.id);
      return;
    }

    const importedList = {
      id: `imported-${Date.now()}`,
      title: `${sharedList.title} (Partilhada)`,
      shareCode: sharedList.shareCode,
      isOwner: false,
      sharedBy: sharedList.owner,
      items: sharedList.items.map((item) => ({
        ...item,
        checked: false,
        unavailable: false,
      })),
    };

    setPersonalLists((prevLists) => [importedList, ...prevLists]);
    setActiveListId(importedList.id);
  };

  const handleOpenLogin = () => {
    if (!isLoggedIn) {
      navigate("/entrar");
    }
  };

  const handleOpenCreateList = () => {
    navigate("/listas");
  };

  // Layout principal com botão de conta e opção "Sair" integrados no Header
  const renderAppLayout = (content) => (
    <div className='app'>
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        onOpenLogin={handleOpenLogin}
        onLogout={handleLogout}
        onOpenCreateList={handleOpenCreateList}
      />

      <div className='app__content-wrapper'>
        {content}
        <Footer />
      </div>

      <Navigation onOpenCreateList={handleOpenCreateList} />
    </div>
  );

  const listsElement = (
    <ListsPage
      personalLists={personalLists}
      activeListId={activeList.id}
      onSelectActiveList={setActiveListId}
      onCreateList={handleCreateList}
      onDeleteList={handleDeleteList}
      sharedLists={sharedLists}
      onLoadSharedListToActive={handleLoadSharedListToActive}
    />
  );

  return (
    <Routes>
      <Route
        path='/entrar'
        element={
          isLoggedIn ? (
            <Navigate to='/' replace />
          ) : (
            <AuthPage
              mode={authMode}
              onSwitchMode={(nextMode) => {
                setAuthError("");
                setAuthMode(nextMode);
              }}
              onSubmit={handleAuthSubmit}
              onSocialAuth={handleSocialAuth}
              isSubmitting={isAuthSubmitting}
              errorMessage={authError}
            />
          )
        }
      />
      <Route path='/login' element={<Navigate to='/entrar' replace />} />
      <Route path='/registo' element={<Navigate to='/entrar' replace />} />

      <Route
        path='/'
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            {renderAppLayout(
              <>
                <Main
                  listTitle={activeList.title}
                  items={activeList.items}
                  onAddItem={handleAddItem}
                  onRemoveItem={handleRemoveItem}
                  isLoading={isLoading}
                />
                <About />
              </>,
            )}
          </ProtectedRoute>
        }
      />

      <Route
        path='/mercado'
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            {renderAppLayout(
              <MarketPage
                listTitle={activeList.title}
                items={activeList.items}
                priceHistory={priceHistory}
                onConfirmMarketItem={handleConfirmMarketItem}
                onToggleCheckItem={handleToggleCheckItem}
                onClearChecks={handleClearChecks}
                onMarkItemUnavailable={handleMarkItemUnavailable}
                onRestoreUnavailableItem={handleRestoreUnavailableItem}
              />,
            )}
          </ProtectedRoute>
        }
      />

      <Route
        path='/listas'
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            {renderAppLayout(listsElement)}
          </ProtectedRoute>
        }
      />

      <Route
        path='/listas/partilhadas'
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            {renderAppLayout(listsElement)}
          </ProtectedRoute>
        }
      />

      <Route
        path='/listas/partilhadas/:shareCode'
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            {renderAppLayout(listsElement)}
          </ProtectedRoute>
        }
      />

      <Route
        path='/sugestoes'
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            {renderAppLayout(
              <section className='app__placeholder-view'>
                <div className='app__placeholder-card'>
                  <ProductSearchSection
                    query={searchQuery}
                    onQueryChange={setSearchQuery}
                    onSearch={handleSearchProducts}
                    products={searchResults}
                    isSearching={isSearching}
                    hasSearched={hasSearched}
                    errorMessage={searchError}
                    activeListTitle={activeList.title}
                    onAddProductToList={handleAddSearchProductToList}
                  />
                </div>
              </section>,
            )}
          </ProtectedRoute>
        }
      />

      <Route
        path='/perfil'
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            {renderAppLayout(
              <section className='app__placeholder-view'>
                <div className='app__placeholder-card'>
                  <h1 className='app__placeholder-title'>
                    Perfil e Preferências
                  </h1>
                  <p className='app__placeholder-text'>
                    Configurações da conta, partilha familiar e preferências do
                    SoMarket.
                  </p>
                </div>
              </section>,
            )}
          </ProtectedRoute>
        }
      />

      <Route
        path='*'
        element={<Navigate to={isLoggedIn ? "/" : "/entrar"} replace />}
      />
    </Routes>
  );
}

export default App;
