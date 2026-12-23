import { organization } from "@/data/organization";

export default function DonatePage() {
  return (
    <main>
      <section className="py-20 bg-gradient-to-b from-green-700 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-6xl mb-6">💚</div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Faire un don
          </h1>
          <p className="text-lg md:text-xl opacity-95 max-w-3xl mx-auto">
            Votre soutien change des vies à Ranotsara Nord.
          </p>
          <p className="text-xl md:text-2xl font-bold mt-6 text-yellow-300">
            AGIR ENSEMBLE POUR UN AVENIR MEILLEUR
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <span className="text-green-700 font-bold text-sm tracking-widest uppercase">
              Soutien
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-3">
              Comment nous soutenir ?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-600 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: "💰", title: "Don financier", desc: "Soutenez nos projets par un don ponctuel ou régulier.", color: "from-green-500 to-green-700" },
              { icon: "📦", title: "Don en nature", desc: "Fournitures scolaires, vêtements, nourriture...", color: "from-blue-500 to-blue-700" },
              { icon: "🤝", title: "Bénévolat", desc: "Donnez de votre temps pour nos actions.", color: "from-yellow-500 to-orange-500" },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 text-center">
                <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${item.color} rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-lg`}>
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* MOBILE MONEY */}
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-10 text-white shadow-2xl mb-8">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-2xl md:text-3xl font-black mb-2">
                Mobile Money
              </h3>
              <p className="text-lg opacity-95">
                Transfert rapide et sécurisé
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/30">
                <p className="text-sm font-bold uppercase tracking-wider mb-2 opacity-90">Numéro 1</p>
                <a href="tel:+261343996860" className="text-2xl md:text-3xl font-black hover:text-yellow-200 transition-colors">
                  +261 34 39 96 860
                </a>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/30">
                <p className="text-sm font-bold uppercase tracking-wider mb-2 opacity-90">Numéro 2</p>
                <a href="tel:+261332339843" className="text-2xl md:text-3xl font-black hover:text-yellow-200 transition-colors">
                  +261 33 23 39 843
                </a>
              </div>
            </div>

            <div className="text-center mt-6 bg-white/20 backdrop-blur-sm rounded-2xl p-4 max-w-md mx-auto">
              <p className="text-sm font-bold uppercase tracking-wider opacity-90 mb-1">Titulaire</p>
              <p className="text-xl font-black">Etienne</p>
            </div>
          </div>

          {/* COMPTE BANCAIRE */}
          <div className="bg-gradient-to-r from-green-700 to-blue-700 rounded-3xl p-10 text-white shadow-2xl mb-16">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🏦</div>
              <h3 className="text-2xl md:text-3xl font-black mb-2">
                Compte bancaire
              </h3>
              <p className="text-lg opacity-95">
                Virement bancaire — BNI Madagascar
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-4 text-sm md:text-base">
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Banque</p>
                  <p className="font-bold">BNI Madagascar</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Agence</p>
                  <p className="font-bold">BNI Ihosy</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 md:col-span-2">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Titulaire</p>
                  <p className="font-bold">Association de Travail et de Mutualité</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Code banque</p>
                  <p className="font-bold font-mono">00005</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Code guichet</p>
                  <p className="font-bold font-mono">00030</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Numéro de compte</p>
                  <p className="font-bold font-mono">75155710001</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Clé RIB</p>
                  <p className="font-bold font-mono">66</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 md:col-span-2">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">IBAN</p>
                  <p className="font-bold font-mono text-lg break-all">MG46000050003075155710001</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 max-w-3xl mx-auto">
            <h3 className="text-2xl font-black text-gray-900 mb-6 text-center">
              📞 Contact direct
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">📞</div>
                <a href={`tel:${organization.contact.telephone1}`} className="font-bold text-green-700 hover:text-green-800 transition-colors">
                  {organization.contact.telephone1}
                </a>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📧</div>
                <a href={`mailto:${organization.contact.email}`} className="font-bold text-green-700 hover:text-green-800 transition-colors break-all">
                  {organization.contact.email}
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
