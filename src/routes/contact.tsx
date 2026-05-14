import { createFileRoute } from '@tanstack/react-router';
import { MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react';

export const Route = createFileRoute('/contact')({
  component: Contact,
});

function Contact() {
  return (
    <div className="bg-[#120C08] font-sans text-[#F2EAD8] py-20 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-display font-light text-[44px] md:text-[72px] text-[#F2EAD8] mb-12 text-center md:text-left">
          Venez nous <em className="italic text-[#C9A55A]">retrouver</em>
        </h1>

        <div className="w-full h-[200px] md:h-[300px] mb-12 rounded-[4px] overflow-hidden shadow-xl">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=80" alt="Restaurant Terrace" className="w-full h-full object-cover img-cinematic" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          
          <div className="bg-[#1E140E] rounded-[4px] p-8 md:p-12">
            <h2 className="font-display text-[24px] text-[#C9A55A] mb-8">Coordonnées</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin size={18} strokeWidth={1.5} className="text-[#C9A55A] mt-1" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.15em] text-[#C9A55A] font-bold mb-1">Adresse</div>
                  <div className="text-[#F2EAD8]">Rue 86, Tokoin Wuiti<br/>Lomé, Togo</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Clock size={18} strokeWidth={1.5} className="text-[#C9A55A] mt-1" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.15em] text-[#C9A55A] font-bold mb-1">Horaires</div>
                  <div className="text-[#F2EAD8]">10h00 – 23h00<br/>7 jours sur 7</div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone size={18} strokeWidth={1.5} className="text-[#C9A55A] mt-1" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.15em] text-[#C9A55A] font-bold mb-1">Téléphone</div>
                  <a href="tel:+22892681313" className="text-[#F2EAD8] hover:text-[#C9A55A] transition-colors">+228 92 68 13 13</a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-[rgba(201,165,90,0.15)]">
              <div className="flex items-center space-x-4 mb-8">
                <a href="https://instagram.com/la_terrazza_resto" target="_blank" rel="noopener noreferrer" className="text-[#C9A55A] hover:text-[#F2EAD8] transition-colors">
                  <Instagram size={20} strokeWidth={1.5} />
                </a>
                <a href="https://facebook.com/restaurantlaterrazzalome" target="_blank" rel="noopener noreferrer" className="text-[#C9A55A] hover:text-[#F2EAD8] transition-colors">
                  <Facebook size={20} strokeWidth={1.5} />
                </a>
              </div>

              <a href="https://wa.me/22892681313" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full bg-[#25D366] text-white px-6 py-4 rounded-[2px] font-bold text-[13px] hover:opacity-90 transition-opacity">
                Écrire sur WhatsApp
              </a>
            </div>
          </div>

          <div className="w-full h-[460px] rounded-[4px] overflow-hidden">
            <iframe 
              src="https://www.google.com/maps?q=Tokoin+Wuiti,+Lom%C3%A9,+Togo&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) brightness(0.85)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  );
}
