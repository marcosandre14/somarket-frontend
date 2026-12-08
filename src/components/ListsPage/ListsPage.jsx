import { useState } from "react";
import { NavLink, useLocation, useNavigate, useParams } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency";
import "./ListsPage.css";

// Página de gestão de listas pessoais (/listas) e sub-rota de listas partilhadas (/listas/partilhadas)
function ListsPage({
  personalLists,
  activeListId,
  onSelectActiveList,
  onCreateList,
  sharedLists,
  onLoadSharedListToActive,
}) {
  const [newListTitle, setNewListTitle] = useState("");
  const [shareFeedback, setShareFeedback] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { shareCode } = useParams();

  const isSharedView = location.pathname.startsWith("/listas/partilhadas");

  const handleCreateSubmit = (event) => {
    event.preventDefault();
    const trimmed = newListTitle.trim();
    if (!trimmed) return;

    onCreateList(trimmed);
    setNewListTitle("");
  };

  const handleCopyShareLink = async (list) => {
    const shareUrl = `${window.location.origin}/listas/partilhadas/${list.shareCode}`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setShareFeedback(
        `Link de partilha copiado para "${list.title}": ${shareUrl}`,
      );
    } catch {
      setShareFeedback(
        `Link pronto para partilhar "${list.title}": ${shareUrl}`,
      );
    }

    setTimeout(() => {
      setShareFeedback("");
    }, 5000);
  };

  const handleActivateAndOpen = (listId) => {
    onSelectActiveList(listId);
    navigate("/");
  };

  const handleImportShared = (sharedList) => {
    onLoadSharedListToActive(sharedList);
    navigate("/");
  };

  // Se alguém abriu um link direto /listas/partilhadas/:shareCode, destaca essa lista no topo
  const orderedSharedLists = shareCode
    ? [
        ...sharedLists.filter((list) => list.shareCode === shareCode),
        ...sharedLists.filter((list) => list.shareCode !== shareCode),
      ]
    : sharedLists;

  return (
    <section className='lists-page' aria-labelledby='lists-page-heading'>
      <header className='lists-page__header'>
        <div>
          <p className='lists-page__eyebrow'>Organização colaborativa</p>
          <h1 id='lists-page-heading' className='lists-page__title'>
            {isSharedView ? "Listas Partilhadas" : "Minhas Listas"}
          </h1>
          <p className='lists-page__subtitle'>
            {isSharedView
              ? "Acompanhe listas enviadas por familiares ou amigos e abra os itens direto na sua calculadora."
              : "Crie listas por ocasião, escolha qual está ativa nas compras e gere links de partilha num toque."}
          </p>
        </div>
      </header>

      <nav className='lists-page__tabs' aria-label='Sub-rotas de listas'>
        <NavLink
          to='/listas'
          end
          className={({ isActive }) =>
            `lists-page__tab ${isActive ? "lists-page__tab_active" : ""}`
          }
        >
          <span>Minhas listas</span>
          <span className='lists-page__tab-badge'>{personalLists.length}</span>
        </NavLink>

        <NavLink
          to='/listas/partilhadas'
          className={({ isActive }) =>
            `lists-page__tab ${isActive ? "lists-page__tab_active" : ""}`
          }
        >
          <span>Partilhadas</span>
          <span className='lists-page__tab-badge'>{sharedLists.length}</span>
        </NavLink>
      </nav>

      {shareFeedback && (
        <div className='lists-page__toast' role='status'>
          {shareFeedback}
        </div>
      )}

      {!isSharedView ? (
        <>
          <form
            className='lists-page__create-form'
            onSubmit={handleCreateSubmit}
          >
            <input
              type='text'
              className='lists-page__create-input'
              placeholder='Nome da nova lista (ex.: Churrasco sábado, Feira semanal...)'
              value={newListTitle}
              onChange={(event) => setNewListTitle(event.target.value)}
            />
            <button type='submit' className='lists-page__create-submit'>
              + Criar lista
            </button>
          </form>

          <div className='lists-page__grid'>
            {personalLists.map((list) => {
              const isActive = list.id === activeListId;
              const listTotal = list.items.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0,
              );

              return (
                <article
                  key={list.id}
                  className={`lists-page__card ${isActive ? "lists-page__card_active" : ""}`}
                >
                  <div>
                    <div className='lists-page__card-top'>
                      <div>
                        <h2 className='lists-page__card-title'>{list.title}</h2>
                        <p className='lists-page__card-meta'>
                          {list.items.length}{" "}
                          {list.items.length === 1 ? "produto" : "produtos"}
                        </p>
                      </div>
                      {isActive && (
                        <span className='lists-page__status-pill'>
                          Ativa no painel
                        </span>
                      )}
                    </div>
                  </div>

                  <p className='lists-page__card-total'>
                    {formatCurrency(listTotal)}
                  </p>

                  <div className='lists-page__card-actions'>
                    <button
                      type='button'
                      className='lists-page__btn lists-page__btn_primary'
                      onClick={() => handleActivateAndOpen(list.id)}
                    >
                      {isActive ? "Abrir calculadora" : "Usar esta lista"}
                    </button>

                    <button
                      type='button'
                      className='lists-page__btn'
                      onClick={() => handleCopyShareLink(list)}
                    >
                      Partilhar link
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <div className='lists-page__grid'>
          {orderedSharedLists.map((sharedList) => {
            const isHighlighted =
              shareCode && sharedList.shareCode === shareCode;
            const total = sharedList.items.reduce(
              (sum, item) => sum + item.price * item.quantity,
              0,
            );

            return (
              <article
                key={sharedList.id}
                className={`lists-page__card ${isHighlighted ? "lists-page__card_active" : ""}`}
              >
                <div>
                  <div className='lists-page__card-top'>
                    <div>
                      <h2 className='lists-page__card-title'>
                        {sharedList.title}
                      </h2>
                      <p className='lists-page__card-meta'>
                        Partilhada por {sharedList.owner} · Código #
                        {sharedList.shareCode}
                      </p>
                    </div>
                    {isHighlighted && (
                      <span className='lists-page__status-pill'>
                        Aberta por link
                      </span>
                    )}
                  </div>

                  <div
                    className='lists-page__members'
                    style={{ marginTop: "12px" }}
                  >
                    {sharedList.members.map((member) => (
                      <span key={member} className='lists-page__member-chip'>
                        <span
                          className='lists-page__member-avatar'
                          aria-hidden='true'
                        >
                          {member.charAt(0).toUpperCase()}
                        </span>
                        <span>{member}</span>
                      </span>
                    ))}
                  </div>

                  <ul className='lists-page__preview-list'>
                    {sharedList.items.map((item) => (
                      <li key={item.id} className='lists-page__preview-item'>
                        <span>
                          {item.quantity}× {item.name}
                        </span>
                        <span className='lists-page__preview-price'>
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p
                    className='lists-page__card-total'
                    style={{ marginBottom: "12px" }}
                  >
                    {formatCurrency(total)}
                  </p>

                  <div className='lists-page__card-actions'>
                    <button
                      type='button'
                      className='lists-page__btn lists-page__btn_primary'
                      onClick={() => handleImportShared(sharedList)}
                    >
                      Abrir na calculadora
                    </button>

                    <button
                      type='button'
                      className='lists-page__btn'
                      onClick={() => handleCopyShareLink(sharedList)}
                    >
                      Copiar link
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ListsPage;
