
import "../styles/GlobalExplorer.css";

function GlobalExplorer() {
  return (
    <div className="global-explorer">
      <section className="explorer-heading">
        <div>
          <h2>Explorateur mondial</h2>
          <p>
            Explorez les territoires agricoles et environnementaux
            du monde entier.
          </p>
        </div>
      </section>

      <section className="explorer-search">
        <label htmlFor="region-search">
          Rechercher un pays ou une région
        </label>

        <input
          id="region-search"
          type="text"
          placeholder="Exemple : Madagascar, France, Brésil..."
        />
      </section>

      <section className="explorer-grid">
        <article className="explorer-card">
          <span>🌍</span>
          <h3>Afrique</h3>
          <p>Explorez les territoires agricoles africains.</p>
        </article>

        <article className="explorer-card">
          <span>🌏</span>
          <h3>Asie</h3>
          <p>Découvrez les régions agricoles d'Asie.</p>
        </article>

        <article className="explorer-card">
          <span>🌎</span>
          <h3>Amériques</h3>
          <p>Explorez les territoires des Amériques.</p>
        </article>

        <article className="explorer-card">
          <span>🌐</span>
          <h3>Europe</h3>
          <p>Découvrez les régions agricoles européennes.</p>
        </article>
      </section>
    </div>
  );
}

export default GlobalExplorer;
