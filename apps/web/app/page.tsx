const sections = [
  "Ventes flash",
  "Produits populaires",
  "Services populaires",
  "Ebooks recommandes",
  "Categories visuelles",
  "Vendeurs populaires"
];

export default function HomePage() {
  return (
    <main className="page">
      <header className="header">
        <div className="logo">Marketplace</div>
        <input className="search" placeholder="Rechercher produits, services, ebooks..." />
        <nav className="menu">
          <a>Accueil</a>
          <a>Boutique</a>
          <a>Services</a>
          <a>Ebooks</a>
          <a>Vendeurs</a>
          <a>A propos</a>
          <a>Contact</a>
        </nav>
      </header>
      <section className="hero">
        <h1>Achetez et vendez facilement au Benin</h1>
        <p>Produits, services et ebooks en FCFA, avec vendeurs verifies.</p>
        <div className="actions">
          <button>Acheter maintenant</button>
          <button className="ghost">Commencer a vendre</button>
        </div>
      </section>
      <section className="grid">
        {sections.map((section) => (
          <article key={section} className="card">
            <h2>{section}</h2>
            <p>Contenu optimisé mobile et charge rapide.</p>
          </article>
        ))}
      </section>
      <button className="assistant">Assistant IA</button>
      <footer className="footer">Cotonou | Abomey-Calavi | Porto-Novo | +229 xx xx xx xx</footer>
    </main>
  );
}
