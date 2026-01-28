import { useState } from "react";

function MissionPage({ onBack }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-sky-50 text-gray-800">
      <header className="w-full px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="text-2xl font-semibold tracking-tight">Solidarité Immunité</div>
        <button onClick={onBack} className="text-sm font-medium hover:text-rose-500 transition">← Retour à l’accueil</button>
      </header>
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Notre mission</h1>
        <p className="text-lg text-gray-700 mb-6">Depuis <span className="font-semibold text-rose-500">2002</span>, l’association <span className="font-semibold">Solidarité Immunité</span> agit pour améliorer la qualité de vie des personnes immunitairement déficitaires.</p>
        <p className="text-gray-600 mb-6 leading-relaxed">Fondée par le chanteur <span className="font-semibold text-rose-500">Iscor</span>, l’association est née d’une volonté forte : permettre aux personnes les plus vulnérables de vivre avec sécurité et soutien.</p>
        <p className="text-gray-600 mb-10 leading-relaxed">Nous intervenons partout où le système immunitaire fragilisé rend la vie quotidienne plus difficile, en apportant une aide concrète et humaine.</p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-md"><h3 className="font-semibold text-lg mb-2">🛡️ Protection</h3><p className="text-sm text-gray-600">Fourniture de matériel de protection et amélioration des conditions sanitaires à domicile.</p></div>
          <div className="bg-white p-6 rounded-2xl shadow-md"><h3 className="font-semibold text-lg mb-2">🏥 Soins</h3><p className="text-sm text-gray-600">Soutien à l’accès à des suivis médicaux spécialisés et à des traitements adaptés.</p></div>
          <div className="bg-white p-6 rounded-2xl shadow-md"><h3 className="font-semibold text-lg mb-2">🤝 Accompagnement</h3><p className="text-sm text-gray-600">Présence humaine, aide psychologique et lutte contre l’isolement des patients.</p></div>
        </div>
        <div className="mt-12">
          <button className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg text-lg transition">Soutenir notre mission</button>
        </div>
      </section>
    </div>
  );
}

function TicketPage({ onBack }) {
  const [selectedCategory, setSelectedCategory] = useState('VIP');
  const seatCategories = [
    { name: 'VIP', price: 150 },
    { name: 'Catégorie 1', price: 100 },
    { name: 'Catégorie 2', price: 60 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-rose-50 text-gray-800">
      <header className="w-full px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="text-2xl font-semibold tracking-tight">Solidarité Immunité</div>
        <button onClick={onBack} className="text-sm font-medium hover:text-rose-500 transition">← Retour à l’accueil</button>
      </header>
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Réserver votre place pour le concert</h1>
        <p className="text-gray-600 mb-6">Choisissez votre catégorie de siège et le nombre de billets.</p>
        <form className="bg-white p-8 rounded-2xl shadow-md space-y-4">
          <input type="text" placeholder="Nom complet" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <input type="email" placeholder="Email" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <label className="block text-gray-700 font-semibold">Catégorie de siège</label>
          <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2">
            {seatCategories.map(cat => (
              <option key={cat.name} value={cat.name}>{cat.name} - {cat.price}€</option>
            ))}
          </select>
          <label className="block text-gray-700 font-semibold">Nombre de billets</label>
          <input type="number" min={1} defaultValue={1} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <div className="bg-gray-100 p-4 rounded-lg mb-4">
            <h3 className="font-semibold mb-2">Plan des sièges</h3>
            <img src="https://via.placeholder.com/400x200?text=Plan+des+si%C3%A8ges" alt="Plan des sièges" className="w-full rounded-lg" />
          </div>
          <button type="submit" className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-6 py-3 rounded-2xl shadow-md transition">Réserver</button>
        </form>
      </section>
    </div>
  );
}

function DonatePage({ onBack }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-rose-50 to-sky-50 text-gray-800">
      <header className="w-full px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="text-2xl font-semibold tracking-tight">Solidarité Immunité</div>
        <button onClick={onBack} className="text-sm font-medium hover:text-rose-500 transition">← Retour à l’accueil</button>
      </header>
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Faire un don</h1>
        <p className="text-gray-600 mb-6">Votre don aide directement les personnes immunitairement fragiles.</p>
        <form className="bg-white p-8 rounded-2xl shadow-md space-y-4">
          <input type="text" placeholder="Nom complet" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <input type="email" placeholder="Email" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <input type="text" placeholder="Adresse" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <input type="text" placeholder="Code postal" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <input type="text" placeholder="Ville" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <select className="w-full border border-gray-300 rounded-lg px-4 py-2">
            <option value="once">Don unique</option>
            <option value="monthly">Don mensuel</option>
          </select>
          <input type="number" placeholder="Montant (€)" className="w-full border border-gray-300 rounded-lg px-4 py-2" min={1} />
          <input type="text" placeholder="Nom de la carte" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <input type="text" placeholder="Numéro de carte" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="MM/AA" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
            <input type="text" placeholder="CVV" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
          </div>
          <button type="submit" className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-6 py-3 rounded-2xl shadow-md transition">Faire un don</button>
        </form>
      </section>
    </div>
  );
}

export default function CharityHomePage() {
  const [page, setPage] = useState("home");

  if (page === "mission") return <MissionPage onBack={() => setPage("home")} />;
  if (page === "ticket") return <TicketPage onBack={() => setPage("home")} />;
  if (page === "donate") return <DonatePage onBack={() => setPage("home")} />;

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-sky-50 text-gray-800">
      <header className="w-full px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="text-2xl font-semibold tracking-tight">Solidarité Immunité</div>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <button onClick={() => setPage("mission")} className="hover:text-rose-500 transition">Notre mission</button>
          <a href="#concert" className="hover:text-rose-500 transition">Concert caritatif</a>
          <a href="#impact" className="hover:text-rose-500 transition">Votre impact</a>
          <a href="#faq" className="hover:text-rose-500 transition">FAQ</a>
        </nav>
        <button onClick={() => setPage("donate")} className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-5 py-2 rounded-2xl shadow-md transition">Faire un don</button>
      </header>

      <section className="px-6 pt-12 pb-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Ensemble pour protéger les personnes <span className="text-rose-500">immunitairement fragiles</span></h1>
          <p className="text-lg text-gray-600 mb-8">Vos dons financent des équipements de protection, des soins spécialisés et un accompagnement quotidien.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setPage("donate")} className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg text-lg transition">❤️ Donner maintenant</button>
            <a href="#concert" className="px-8 py-4 rounded-2xl border border-gray-300 hover:border-rose-400 hover:text-rose-500 font-medium transition">Voir le concert caritatif</a>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <img src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2" alt="Concert caritatif" className="rounded-xl mb-4 object-cover h-64 w-full" />
          <p className="text-sm text-gray-500">Chaque don compte. Même un petit geste peut sauver des vies.</p>
        </div>
      </section>

      <section id="concert" className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">🎶 Concert caritatif exceptionnel</h2>
          <p className="text-lg text-gray-600 mb-8">Le chanteur <span className="font-semibold text-rose-500">Iscor</span> se mobilise pour la cause lors d'un concert unique au <span className="font-semibold">Parc des Princes</span>.</p>
          <div className="bg-gradient-to-r from-rose-100 to-sky-100 rounded-2xl p-8 shadow-inner">
            <p className="text-xl font-semibold mb-2">📍 Paris — Parc des Princes</p>
            <p className="text-lg mb-2">📅 Samedi 14 juin — 20h00</p>
            <p className="text-gray-600 mb-6">Tous les bénéfices seront reversés pour soutenir les personnes immunitairement déficitaires.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => setPage("ticket")} className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-6 py-3 rounded-2xl shadow-md transition">Réserver sa place</button>
              <button onClick={() => setPage("donate")} className="bg-white border border-rose-400 text-rose-500 hover:bg-rose-50 font-semibold px-6 py-3 rounded-2xl transition">Faire un don pour l'événement</button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 px-6 bg-sky-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <div className="text-4xl font-bold text-rose-500 mb-2">25€</div>
            <p className="text-gray-600">Finance des masques et protections pour un patient fragile</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <div className="text-4xl font-bold text-rose-500 mb-2">80€</div>
            <p className="text-gray-600">Contribue à un suivi médical spécialisé</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <div className="text-4xl font-bold text-rose-500 mb-2">150€</div>
            <p className="text-gray-600">Soutient un mois d'accompagnement à domicile</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 px-6 mt-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-semibold text-white mb-2">Solidarité Immunité</div>
            <p>Association dédiée au soutien des personnes immunitairement déficitaires.</p>
          </div>
          <div>
            <div className="font-semibold text-white mb-2">Transparence</div>
            <p>Rapports financiers</p>
            <p>Partenaires médicaux</p>
          </div>
          <div>
            <div className="font-semibold text-white mb-2">Contact</div>
            <p>contact@solidarite-immunite.org</p>
            <p>Paris, France</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
