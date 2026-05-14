import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/about')({
  component: About,
});

function About() {
  return (
    <div className="bg-[#120C08] font-sans text-[#F2EAD8] py-20 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <span className="label-eyebrow">À propos</span>
        <h1 className="font-display font-light text-[44px] md:text-[72px] leading-tight text-[#F2EAD8] mt-6 mb-12">
          Une terrasse,<br/>
          <em className="italic text-[#C9A55A]">deux civilisations.</em>
        </h1>

        <div className="w-full h-[300px] md:h-[450px] mb-12 rounded-[4px] overflow-hidden shadow-2xl">
          <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?w=1400&q=80" alt="Chef at work" className="w-full h-full object-cover img-cinematic" />
        </div>

        <div className="space-y-8 text-[#9C8E7A] text-[16px] leading-[1.8] mb-12">
          <p>
            La Terrazza est née d'une conviction simple : à Lomé, l'art de recevoir mérite la même attention que celui de cuisiner. Au cœur de Tokoin Wuiti, nous avons imaginé un lieu où les codes de la grande cuisine italienne — pâte longuement levée, sauces mijotées, ingrédients soigneusement sélectionnés — se déploient dans la chaleur d'une nuit togolaise.
          </p>
          <p>
            Notre terrasse, ouverte à la brise du soir, accueille les dîners qui s'éternisent. Notre salle climatisée, plus intime, abrite les déjeuners d'affaires et les rendez-vous discrets. Deux atmosphères, une même cuisine, un même service.
          </p>
          <div className="w-full h-[250px] md:h-[350px] my-12 rounded-[4px] overflow-hidden shadow-xl">
             <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&q=80" alt="Restaurant interior seating" className="w-full h-full object-cover img-cinematic" />
          </div>
          <p>
            Le four à bois fonctionne sept jours sur sept. Les pâtes sont travaillées chaque matin. Les grillades, marinées la veille. Et chaque soir, les bougies s'allument à la même heure — celle où la lumière dorée du Togo descend lentement sur la table.
          </p>
        </div>

        <blockquote className="font-display italic text-[28px] md:text-[38px] text-[#C9A55A] pl-6 border-l-2 border-[#C9A55A] mb-16 leading-tight">
          « Bien manger, c'est honorer ses invités. C'est tout ce que nous savons faire. »
        </blockquote>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-[rgba(201,165,90,0.15)] pt-12">
          <div>
            <div className="font-display text-[24px] text-[#C9A55A]">2 espaces</div>
            <div className="text-[12px] text-[#9C8E7A] mt-1">Terrasse + salle climatisée</div>
          </div>
          <div>
            <div className="font-display text-[24px] text-[#C9A55A]">10h–23h</div>
            <div className="text-[12px] text-[#9C8E7A] mt-1">Sept jours sur sept</div>
          </div>
          <div>
            <div className="font-display text-[24px] text-[#C9A55A]">100%</div>
            <div className="text-[12px] text-[#9C8E7A] mt-1">Recettes maison</div>
          </div>
        </div>
      </div>
    </div>
  );
}
