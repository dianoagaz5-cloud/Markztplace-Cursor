const cards = [
  "Validation vendeurs",
  "Validation produits/services/ebooks",
  "Commissions",
  "Retraits vendeurs",
  "Moderation avis",
  "Suivi paiements"
];

export default function AdminHomePage() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: "1rem", maxWidth: 1080, margin: "0 auto" }}>
      <h1>Dashboard Admin Marketplace</h1>
      <p>Supervision centrale de la marketplace (FCFA).</p>
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "1rem" }}>
        {cards.map((card) => (
          <article key={card} style={{ border: "1px solid #ddd", borderRadius: "12px", padding: "1rem" }}>
            <h2 style={{ fontSize: "1rem" }}>{card}</h2>
            <p style={{ margin: 0 }}>Module pret pour integration API.</p>
          </article>
        ))}
      </section>
    </main>
  );
}
