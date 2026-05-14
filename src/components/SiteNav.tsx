import { Link, useRouterState } from '@tanstack/react-router';
import { Home, UtensilsCrossed, Info, MapPin, Phone, CalendarPlus } from 'lucide-react';

export function SiteNav() {
  const routerState = useRouterState();
  const isHidden = routerState.location.pathname.startsWith('/admin') ||
                   routerState.location.pathname.startsWith('/cuisine') ||
                   routerState.location.pathname.startsWith('/menu/scan');

  if (isHidden) return null;

  return (
    <>
      {/* Desktop (≥ md) */}
      <header className="hidden md:flex fixed top-0 inset-x-0 h-[68px] z-50 items-center justify-between px-10 bg-[#120C08]/85 backdrop-blur-xl border-b border-[rgba(201,165,90,0.1)]">
        <Link to="/" className="font-display text-[22px] text-white">
          La Terrazza
        </Link>
        <nav className="flex items-center space-x-8 font-sans text-[13px] text-[#9C8E7A]">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ style: { color: "#C9A55A" } }} className="relative group hover:text-white transition-colors">
            Home
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-[#C9A55A] transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/menu" activeProps={{ style: { color: "#C9A55A" } }} className="relative group hover:text-white transition-colors">
            Menu
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-[#C9A55A] transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/about" activeProps={{ style: { color: "#C9A55A" } }} className="relative group hover:text-white transition-colors">
            À propos
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-[#C9A55A] transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link to="/contact" activeProps={{ style: { color: "#C9A55A" } }} className="relative group hover:text-white transition-colors">
            Contact
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-[#C9A55A] transition-all duration-200 group-hover:w-full"></span>
          </Link>
        </nav>
        <div className="flex items-center space-x-3">
          <a href="tel:+22892681313" title="Appel direct" className="border border-[#C9A55A] text-[#C9A55A] w-[34px] h-[34px] flex items-center justify-center rounded-sm hover:bg-[rgba(201,165,90,0.1)] transition-colors">
            <Phone size={16} strokeWidth={1.5} />
          </a>
          <a href="https://wa.me/22892681313" title="Réserver" target="_blank" rel="noopener noreferrer" className="bg-[#C9A55A] text-[#120C08] w-[34px] h-[34px] flex items-center justify-center rounded-sm hover:opacity-90 transition-opacity">
            <CalendarPlus size={16} strokeWidth={1.5} />
          </a>
        </div>
      </header>

      {/* Mobile (< md) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 h-[62px] z-50 bg-[#120C08]/95 border-t border-[rgba(201,165,90,0.15)] flex justify-around items-center px-2">
        <Link to="/" activeOptions={{ exact: true }} className="flex flex-col items-center justify-center space-y-1 relative w-16 text-[#9C8E7A] [&.active]:text-[#C9A55A]">
          {({ isActive }) => (
            <>
              {isActive && <span className="absolute top-[-10px] w-[3px] h-[3px] bg-[#C9A55A] rounded-full"></span>}
              <Home size={20} strokeWidth={1.5} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">Home</span>
            </>
          )}
        </Link>
        <Link to="/menu" className="flex flex-col items-center justify-center space-y-1 relative w-16 text-[#9C8E7A] [&.active]:text-[#C9A55A]">
          {({ isActive }) => (
            <>
              {isActive && <span className="absolute top-[-10px] w-[3px] h-[3px] bg-[#C9A55A] rounded-full"></span>}
              <UtensilsCrossed size={20} strokeWidth={1.5} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">Menu</span>
            </>
          )}
        </Link>
        <Link to="/about" className="flex flex-col items-center justify-center space-y-1 relative w-16 text-[#9C8E7A] [&.active]:text-[#C9A55A]">
          {({ isActive }) => (
            <>
              {isActive && <span className="absolute top-[-10px] w-[3px] h-[3px] bg-[#C9A55A] rounded-full"></span>}
              <Info size={20} strokeWidth={1.5} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">Infos</span>
            </>
          )}
        </Link>
        <Link to="/contact" className="flex flex-col items-center justify-center space-y-1 relative w-16 text-[#9C8E7A] [&.active]:text-[#C9A55A]">
          {({ isActive }) => (
            <>
              {isActive && <span className="absolute top-[-10px] w-[3px] h-[3px] bg-[#C9A55A] rounded-full"></span>}
              <MapPin size={20} strokeWidth={1.5} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">Lieu</span>
            </>
          )}
        </Link>
      </nav>
    </>
  );
}
