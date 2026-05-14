import { Link, useRouterState } from '@tanstack/react-router';
import { MapPin, Clock, Instagram, Facebook, MessageCircle, Phone } from 'lucide-react';

export function SiteFooter() {
  const routerState = useRouterState();
  const isHidden = routerState.location.pathname.startsWith('/admin') ||
                   routerState.location.pathname.startsWith('/cuisine') ||
                   routerState.location.pathname.startsWith('/menu/scan');

  if (isHidden) return null;

  return (
    <footer className="bg-[#0A0603] border-t border-[rgba(201,165,90,0.12)] px-6 md:px-12 py-16 pb-28 md:pb-16 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="font-display text-[#C9A55A] text-[22px]">La Terrazza</h2>
          <p className="font-display italic text-[#9C8E7A] text-lg">L'Italie sur votre terrasse à Lomé</p>
          <div className="pt-2 space-y-2 text-[#9C8E7A] text-[13px]">
            <div className="flex items-start space-x-2">
              <MapPin size={14} className="mt-[2px]" strokeWidth={1.5} />
              <span>Rue 86, Tokoin Wuiti<br/>Lomé, Togo</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={14} strokeWidth={1.5} />
              <span>10h00 – 23h00, 7j/7</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-4">
          <div className="label-eyebrow text-[9px]">Navigation</div>
          <nav className="flex flex-col space-y-2 text-[13px] text-[#9C8E7A]">
            <Link to="/menu" className="hover:text-white transition-colors w-fit">Menu</Link>
            <Link to="/about" className="hover:text-white transition-colors w-fit">À propos</Link>
            <Link to="/contact" className="hover:text-white transition-colors w-fit">Contact</Link>
            <a href="https://wa.me/22892681313" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors w-fit">Réserver</a>
          </nav>
        </div>

        {/* Socials */}
        <div className="space-y-4">
          <div className="label-eyebrow text-[9px]">Nous suivre</div>
          <div className="flex space-x-4">
            <a href="https://instagram.com/la_terrazza_resto" target="_blank" rel="noopener noreferrer" className="text-[#9C8E7A] hover:text-[#C9A55A] transition-colors">
              <Instagram size={20} strokeWidth={1.5} />
            </a>
            <a href="https://facebook.com/restaurantlaterrazzalome" target="_blank" rel="noopener noreferrer" className="text-[#9C8E7A] hover:text-[#C9A55A] transition-colors">
              <Facebook size={20} strokeWidth={1.5} />
            </a>
            <a href="https://wa.me/22892681313" target="_blank" rel="noopener noreferrer" className="text-[#9C8E7A] hover:text-[#25D366] transition-colors">
              <MessageCircle size={20} strokeWidth={1.5} />
            </a>
            <a href="tel:+22892681313" className="text-[#9C8E7A] hover:text-[#C9A55A] transition-colors">
              <Phone size={20} strokeWidth={1.5} />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-[rgba(201,165,90,0.1)] text-[#6B5E4E] text-[10px] uppercase tracking-wider text-center md:text-left">
        © 2025 La Terrazza · Rue 86, Tokoin Wuiti, Lomé, Togo
      </div>
    </footer>
  );
}
