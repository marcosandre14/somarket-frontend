import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "../Header/Header";
import Navigation from "../Navigation/Navigation";
import Main from "../Main/Main";
import ListsPage from "../ListsPage/ListsPage";
import MarketPage from "../MarketPage/MarketPage";
import Footer from "../Footer/Footer";
import "./App.css";

const INITIAL_PERSONAL_LISTS = [
  {
    id: "list-default",
    title: "Compras da Semana",
    shareCode: "semana-2026",
    items: [],
  },
];

const INITIAL_SHARED_LISTS = [
  {
    id: "shared-casa",
    title: "Despensa da Casa",
    owner: "Ana Silva",
    shareCode: "casa-partilhada",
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
      },
      {
        id: "sh-2",
        name: "Arroz Carolino 1kg",
        price: 1.39,
        quantity: 2,
        category: "Mercearia e despensa",
        subcategory: "Arroz",
        checked: false,
      },
      {
        id: "sh-3",
        name: "Detergente Loiça Limão",
        price: 2.15,
        quantity: 1,
        category: "Limpeza doméstica",
        subcategory: "Detergente da loiça",
        checked: false,
      },
    ],
  },
  {
    id: "shared-jantar",
    title: "Jantar de Sexta",
    owner: "Pedro Costa",
    shareCode: "jantar-sexta",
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
      },
      {
        id: "sh-5",
        name: "Pão Rústico",
        price: 1.8,
        quantity: 2,
        category: "Padaria e pastelaria",
        subcategory: "Pão",
        checked: false,
      },
    ],
  },
];

function App() {
  const [personalLists, setPersonalLists] = useState(INITIAL_PERSONAL_LISTS);
  const [activeListId, setActiveListId] = useState(
    INITIAL_PERSONAL_LISTS[0].id,
  );
  const [sharedLists] = useState(INITIAL_SHARED_LISTS);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading] = useState(false);
  const navigate = useNavigate();

  // Estado do tema claro/escuro persistido no navegador
  const [theme, setTheme] = useState(
    () => localStorage.getItem("somarket-theme") || "light",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("somarket-theme", theme);
  }, [theme]);

  const activeList =
    personalLists.find((list) => list.id === activeListId) || personalLists[0];

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const handleAddItem = (newItem) => {
    setPersonalLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeList.id
          ? { ...list, items: [newItem, ...list.items] }
          : list,
      ),
    );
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
      items: [],
    };

    setPersonalLists((prevLists) => [newList, ...prevLists]);
    setActiveListId(newList.id);
  };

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
      items: sharedList.items.map((item) => ({ ...item, checked: false })),
    };

    setPersonalLists((prevLists) => [importedList, ...prevLists]);
    setActiveListId(importedList.id);
  };

  const handleOpenLogin = () => {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      setCurrentUser(null);
    } else {
      setIsLoggedIn(true);
      setCurrentUser({ name: "Marcos" });
    }
  };

  const handleOpenCreateList = () => {
    navigate("/listas");
  };

  return (
    <div className='app'>
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        onOpenLogin={handleOpenLogin}
        onOpenCreateList={handleOpenCreateList}
      />

      <div className='app__content-wrapper'>
        <Routes>
          <Route
            path='/'
            element={
              <Main
                listTitle={activeList.title}
                items={activeList.items}
                onAddItem={handleAddItem}
                onRemoveItem={handleRemoveItem}
                isLoading={isLoading}
              />
            }
          />

          <Route
            path='/mercado'
            element={
              <MarketPage
                listTitle={activeList.title}
                items={activeList.items}
                onToggleCheckItem={handleToggleCheckItem}
                onClearChecks={handleClearChecks}
              />
            }
          />

          <Route
            path='/listas'
            element={
              <ListsPage
                personalLists={personalLists}
                activeListId={activeList.id}
                onSelectActiveList={setActiveListId}
                onCreateList={handleCreateList}
                sharedLists={sharedLists}
                onLoadSharedListToActive={handleLoadSharedListToActive}
              />
            }
          />

          <Route
            path='/listas/partilhadas'
            element={
              <ListsPage
                personalLists={personalLists}
                activeListId={activeList.id}
                onSelectActiveList={setActiveListId}
                onCreateList={handleCreateList}
                sharedLists={sharedLists}
                onLoadSharedListToActive={handleLoadSharedListToActive}
              />
            }
          />

          <Route
            path='/listas/partilhadas/:shareCode'
            element={
              <ListsPage
                personalLists={personalLists}
                activeListId={activeList.id}
                onSelectActiveList={setActiveListId}
                onCreateList={handleCreateList}
                sharedLists={sharedLists}
                onLoadSharedListToActive={handleLoadSharedListToActive}
              />
            }
          />

          <Route
            path='/sugestoes'
            element={
              <section className='app__placeholder-view'>
                <div className='app__placeholder-card'>
                  <h1 className='app__placeholder-title'>
                    Sugestões de Compras
                  </h1>
                  <p className='app__placeholder-text'>
                    Descubra ideias de produtos para a sua despensa e adicione
                    itens à sua lista ativa em euros (€).
                  </p>
                </div>
              </section>
            }
          />

          <Route
            path='/perfil'
            element={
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
              </section>
            }
          />

          <Route
            path='*'
            element={
              <Main
                listTitle={activeList.title}
                items={activeList.items}
                onAddItem={handleAddItem}
                onRemoveItem={handleRemoveItem}
                isLoading={isLoading}
              />
            }
          />
        </Routes>

        <Footer />
      </div>

      <Navigation onOpenCreateList={handleOpenCreateList} />
    </div>
  );
}

export default App;
