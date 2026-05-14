import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronDown, MessageCircle } from 'lucide-react';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="bg-[#120C08] font-sans text-[#F2EAD8]">
      
      {/* 6.1 HERO */}
      <section className="relative h-[100svh] w-full flex flex-col items-center justify-center -mt-[68px] md:mt-[-68px]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" 
            alt="La Terrazza Hero"
            className="w-full h-full object-cover img-cinematic"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#120C08]/30 via-[#120C08]/10 to-[#120C08] from-[0%] via-[40%] to-[100%] [background-image:linear-gradient(180deg,rgba(18,12,8,0.3)_0%,rgba(18,12,8,0.1)_40%,rgba(18,12,8,0.75)_85%,rgba(18,12,8,1)_100%)]"></div>
          <div className="grain"></div>
        </div>
        
        <div className="relative z-10 text-center flex flex-col items-center pt-24 px-4">
          <span className="label-eyebrow anim-fade-in" style={{ animationDelay: '200ms' }}>
            Tokoin Wuiti · Lomé, Togo
          </span>
          <h1 className="font-display font-light text-[52px] md:text-[96px] text-[#F2EAD8] tracking-[-0.03em] mt-4 mb-2 anim-fade-up" style={{ animationDelay: '400ms' }}>
            La Terrazza
          </h1>
          <p className="font-display italic text-[#C9A55A] text-[20px] md:text-[24px] anim-fade-up" style={{ animationDelay: '700ms' }}>
            L'Italie sur votre terrasse
          </p>
          <Link to="/menu" className="mt-8 border border-[#C9A55A] text-[#C9A55A] px-8 py-3 rounded-sm font-semibold text-[13px] hover:bg-[rgba(201,165,90,0.1)] transition-colors anim-fade-up" style={{ animationDelay: '900ms' }}>
            Découvrir le menu
          </Link>
        </div>

        <div className="absolute bottom-10 z-10 opacity-60 anim-bounce-down text-[#C9A55A]">
          <ChevronDown size={20} strokeWidth={1.5} />
        </div>
      </section>

      {/* 6.2 STORY */}
      <section className="bg-[#1E140E] py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <span className="label-eyebrow">Notre histoire</span>
            <h2 className="font-display italic text-[36px] md:text-[52px] leading-tight text-[#C9A55A] mt-4 mb-8">
              « Deux mondes,<br/>une terrasse »
            </h2>
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <p className="text-[#9C8E7A] text-[15px] leading-relaxed flex-1">
                À Tokoin Wuiti, La Terrazza réunit la générosité de la cuisine italienne authentique et la chaleur d'une soirée togolaise. Pizzas au feu de bois, pâtes fraîches, grillades — servies sur notre terrasse à ciel ouvert ou dans notre salle climatisée. Une cuisine du temps long, à savourer sans hâte.
              </p>
              <img 
                src="https://images.unsplash.com/photo-1590846406792-0adc7f138fbc?w=600&q=80" 
                alt="Wood fired oven" 
                className="w-full md:w-[220px] h-[220px] object-cover img-cinematic rounded-[4px] shadow-lg flex-shrink-0" 
              />
            </div>
            <div className="w-12 h-[1px] bg-[#C9A55A] mb-8"></div>
            <div className="space-y-4">
              <div className="flex items-center text-[#C9A55A]">
                <span className="font-display text-[28px] md:text-[32px] w-24">8.5/10</span>
                <span className="text-[#9C8E7A] text-[15px]">/ Note</span>
              </div>
              <div className="flex items-center text-[#C9A55A]">
                <span className="font-display text-[28px] md:text-[32px] w-24">10–23h</span>
                <span className="text-[#9C8E7A] text-[15px]">/ Tous les jours</span>
              </div>
              <div className="flex items-center text-[#C9A55A]">
                <span className="font-display text-[28px] md:text-[32px] w-24">2</span>
                <span className="text-[#9C8E7A] text-[15px]">/ Espaces</span>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden group [clip-path:polygon(0_4%,100%_0%,100%_96%,0_100%)]">
            <img 
              src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&q=80" 
              alt="Story"
              className="w-full h-[500px] object-cover img-cinematic transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* 6.3 SIGNATURES */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#120C08]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="label-eyebrow">Nos signatures</span>
            <h2 className="font-display italic text-[36px] md:text-[56px] text-[#C9A55A] mt-4">
              « Ce qui nous définit »
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px]">
            {[
              {
                title: "Pizza Margherita", cat: "Pizzas", desc: "Tomate San Marzano, mozzarella fior di latte, basilic", price: "7 500 FCFA", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80"
              },
              {
                title: "Spaghetti Carbonara", cat: "Pâtes", desc: "Pancetta, œuf, pecorino romano, poivre noir", price: "8 500 FCFA", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&q=80", badge: "Chef's choice"
              },
              {
                title: "Entrecôte grillée", cat: "Grillades", desc: "Pièce 300g, chimichurri, pommes de terre rôties", price: "14 500 FCFA", img: "https://images.unsplash.com/photo-1558030006-450675393462?w=900&q=80"
              }
            ].map((item, i) => (
              <div key={i} className="relative aspect-[3/4] bg-[#1E140E] rounded-[4px] overflow-hidden group">
                <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover img-cinematic transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120C08]/95 via-[#120C08]/30 to-transparent"></div>
                {item.badge && (
                  <div className="absolute top-4 right-4 bg-[#A63D1F] text-white text-[9px] uppercase tracking-[0.1em] px-2 py-1 z-10">
                    {item.badge}
                  </div>
                )}
                <div className="absolute bottom-0 inset-x-0 p-6 z-10">
                  <span className="text-[#C9A55A] text-[9px] uppercase tracking-[0.2em] font-bold">{item.cat}</span>
                  <h3 className="font-display font-semibold text-[24px] text-[#F2EAD8] mt-2 mb-1">{item.title}</h3>
                  <p className="text-[#9C8E7A] text-[13px] line-clamp-2 mb-3">{item.desc}</p>
                  <div className="text-[#C9A55A] text-[17px] font-semibold">{item.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.4 GALLERY */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#0E0A06]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="label-eyebrow">Galerie</span>
            <h2 className="font-display italic text-[36px] md:text-[56px] text-[#C9A55A] mt-4">
              « L'atmosphère »
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-[6px] auto-rows-[250px]">
            <div className="md:col-span-2 md:row-span-2 relative overflow-hidden group rounded-[4px]">
              <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1400&q=80" alt="Gallery Main" className="w-full h-full object-cover img-cinematic transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="md:col-span-1 md:row-span-1 relative overflow-hidden group rounded-[4px]">
              <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80" alt="Interior" className="w-full h-full object-cover img-cinematic transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="md:col-span-1 md:row-span-1 relative overflow-hidden group rounded-[4px]">
              <img src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80" alt="Cocktail" className="w-full h-full object-cover img-cinematic transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="md:col-span-1 md:row-span-1 relative overflow-hidden group rounded-[4px]">
              <img src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80" alt="Dessert" className="w-full h-full object-cover img-cinematic transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="md:col-span-1 md:row-span-1 relative overflow-hidden group rounded-[4px]">
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80" alt="Table" className="w-full h-full object-cover img-cinematic transition-transform duration-500 group-hover:scale-105" />
            </div>
          </div>
          <div className="mt-12">
            <a href="https://instagram.com/la_terrazza_resto" target="_blank" rel="noopener noreferrer" className="inline-block border border-[#9C8E7A] text-[#9C8E7A] px-6 py-3 rounded-[2px] text-[13px] hover:bg-[rgba(156,142,122,0.1)] transition-colors">
              Voir tous les moments
            </a>
          </div>
        </div>
      </section>

      {/* 6.5 RESERVATION CTA */}
      <section className="py-32 px-6 grain relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1E140E 0%, #2D1A0E 50%, #1A1008 100%)' }}>
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center relative z-10">
          <div className="w-[80px] h-[1px] bg-[#C9A55A] mb-8"></div>
          <span className="label-eyebrow">Réservation</span>
          <h2 className="font-display font-light italic text-[44px] md:text-[64px] text-[#F2EAD8] mt-4 mb-6 leading-tight">
            « Réservez votre table »
          </h2>
          <p className="text-[#9C8E7A] text-[15px] mb-10">
            Terrasse ou salle climatisée · Événements et privatisations<br/>
            +228 92 68 13 13
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="https://wa.me/22892681313" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-[#C9A55A] text-[#120C08] px-12 py-4 rounded-[2px] font-bold text-[13px] hover:opacity-90 transition-opacity">
              <MessageCircle size={16} className="mr-2" />
              Réserver via WhatsApp
            </a>
            <Link to="/menu" className="flex items-center justify-center border border-[rgba(201,165,90,0.5)] text-[#9C8E7A] px-12 py-4 rounded-[2px] font-bold text-[13px] hover:bg-[rgba(201,165,90,0.1)] transition-colors">
              Voir le menu
            </Link>
          </div>
        </div>
      </section>

      {/* 6.6 TESTIMONIALS */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#120C08]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="label-eyebrow">Témoignages</span>
            <h2 className="font-display italic text-[36px] md:text-[56px] text-[#C9A55A] mt-4">
              « Ce qu'ils en disent »
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "La meilleure pizza de Lomé, dans un cadre qui donne l'impression d'être en vacances à Amalfi.", author: "Kofi A.", place: "Lomé · 2025"
              },
              {
                quote: "Terrasse sublime le soir, service attentionné, pasta parfaite. On y revient chaque semaine.", author: "Sarah M.", place: "Abidjan · 2025"
              },
              {
                quote: "L'endroit idéal pour nos dîners d'affaires. Élégant, calme, et la cuisine est vraiment au niveau.", author: "James T.", place: "Lagos · 2025"
              }
            ].map((t, i) => (
              <div key={i} className="bg-[#1E140E] border-l-2 border-[#C9A55A] p-8 hover:-translate-y-1 transition-transform duration-300">
                <p className="font-display italic text-[20px] text-[#F2EAD8] mb-6">« {t.quote} »</p>
                <div className="text-[#C9A55A] text-[12px] uppercase tracking-[0.1em] font-bold mb-1">{t.author}</div>
                <div className="text-[#9C8E7A] text-[11px]">{t.place}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
