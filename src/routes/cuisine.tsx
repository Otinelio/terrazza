import { useState, useEffect, useRef } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { getOrders, saveOrders, Order, OrderStatus } from '../lib/store';
import { Clock, Flame, BellRing, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';

export const Route = createFileRoute('/cuisine')({
  component: Cuisine,
});

function Cuisine() {
  const [auth, setAuth] = useState(false);
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState(false);

  const [orders, setOrders] = useState<Order[]>(getOrders());
  const [now, setNow] = useState(Date.now());
  const knownOrderIds = useRef<Set<string>>(new Set(getOrders().map(o => o.id)));
  const newOrderIds = useRef<Set<string>>(new Set());
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (localStorage.getItem('cuisineAuth') === 'true') {
      setAuth(true);
    }
  }, []);

  useEffect(() => {
    if (!auth) return;

    const playBip = () => {
      try {
        if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        if (audioCtxRef.current.state === 'suspended') audioCtxRef.current.resume();
        
        const ctx = audioCtxRef.current;
        const playTone = (freq: number, delay: number) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          const t = ctx.currentTime + delay;
          gain.gain.setValueAtTime(0.3, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
          
          osc.start(t);
          osc.stop(t + 0.5);
        };
        
        playTone(880, 0);
        playTone(1100, 0.25);
      } catch (e) {
        console.error("Audio playback failed", e);
      }
    };

    const fetchOrders = () => {
      const currentOrders = getOrders();
      setOrders(currentOrders);
      
      let hasNew = false;
      
      currentOrders.forEach(o => {
        if (!knownOrderIds.current.has(o.id)) {
          knownOrderIds.current.add(o.id);
          newOrderIds.current.add(o.id);
          hasNew = true;
          
          setTimeout(() => {
            newOrderIds.current.delete(o.id);
            setOrders([...getOrders()]);
          }, 700);
        }
      });
      
      if (hasNew) playBip();
    };

    fetchOrders();
    const interval = setInterval(() => {
      setNow(Date.now());
      fetchOrders();
    }, 2000);
    
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'legrm_orders') fetchOrders();
    };
    window.addEventListener('storage', handleStorage);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorage);
    };
  }, [auth]);

  const login = () => {
    if (pwd === 'cuisine2025') {
      localStorage.setItem('cuisineAuth', 'true');
      setAuth(true);
      setError(false);
      
      // Initialize audio context on first interaction
      try {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch(e) {}
    } else {
      setError(true);
    }
  };

  const logout = () => {
    localStorage.removeItem('cuisineAuth');
    setAuth(false);
  };

  const updateStatus = (id: string, status: OrderStatus) => {
    const current = getOrders();
    const updated = current.map(o => o.id === id ? { ...o, status, statusUpdatedAt: Date.now() } : o);
    setOrders(updated);
    saveOrders(updated);
  };

  const archive = () => {
    const twoHoursAgo = Date.now() - 2 * 60 * 60 * 1000;
    const current = getOrders();
    const kept = current.filter(o => !(o.status === 'served' && o.statusUpdatedAt < twoHoursAgo));
    setOrders(kept);
    saveOrders(kept);
  };

  if (!auth) {
    return (
      <div className="min-h-screen bg-[#120C08] flex flex-col items-center justify-center p-4">
        <div className="bg-[#0A0603] p-8 rounded-lg shadow-xl text-center max-w-sm w-full border border-[rgba(201,165,90,0.1)]">
          <h1 className="font-display text-[28px] text-[#C9A55A] mb-1">Cuisine</h1>
          <p className="text-[#9C8E7A] text-[12px] mb-8">Accès restreint</p>
          <input 
            type="password"
            value={pwd}
            onChange={e => { setPwd(e.target.value); setError(false); }}
            onKeyDown={e => e.key === 'Enter' && login()}
            className="w-full h-[44px] bg-[#120C08] border border-[rgba(201,165,90,0.3)] text-[#F2EAD8] px-4 rounded-sm mb-4 focus:outline-none focus:border-[#C9A55A]"
            placeholder="Mot de passe"
          />
          {error && <p className="text-[#A63D1F] text-[12px] mb-4 text-left">Mot de passe incorrect</p>}
          <button onClick={login} className="w-full bg-[#C9A55A] text-[#120C08] h-[44px] rounded-sm font-bold text-[11px] uppercase tracking-wider hover:opacity-90 transition-opacity">
            Accéder
          </button>
        </div>
      </div>
    );
  }

  const activeCount = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;

  return (
    <div className="min-h-screen bg-[#120C08] text-[#F2EAD8] font-sans pb-10">
      <header className="fixed top-0 inset-x-0 h-[58px] bg-[#0A0603] border-b border-[rgba(201,165,90,0.15)] flex items-center justify-between px-6 z-50">
        <div className="text-[#C9A55A] text-[11px] font-bold uppercase tracking-[0.18em]">CUISINE</div>
        <div className="font-display text-[24px] text-[#C9A55A]">
          {new Date(now).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
        </div>
        <div className="flex items-center space-x-4">
          <div className="bg-[#A63D1F] text-white text-[10px] font-bold px-3 py-1 rounded-full">
            {activeCount} ACTIF{activeCount !== 1 && 'S'}
          </div>
          <button onClick={archive} className="text-[#9C8E7A] hover:text-[#C9A55A] text-[11px] font-bold uppercase tracking-wider">Archive</button>
          <button onClick={logout} className="text-[#A63D1F] hover:text-white text-[11px] font-bold uppercase tracking-wider">Logout</button>
        </div>
      </header>

      {/* Toasts container */}
      <div className="fixed top-[68px] right-4 z-50 space-y-2 flex flex-col items-end pointer-events-none">
        {Array.from(newOrderIds.current).slice(0, 3).map(id => {
          const order = orders.find(o => o.id === id);
          if (!order) return null;
          return (
            <div key={id} className="bg-[#1E140E] border-l-2 border-[#C9A55A] shadow-xl p-4 flex items-center space-x-3 rounded-md anim-toast-in pointer-events-auto">
              <BellRing size={20} className="text-[#C9A55A]" />
              <div className="text-[13px] font-semibold text-[#F2EAD8]">Nouvelle commande · Table {order.tableNumber}</div>
            </div>
          );
        })}
      </div>

      <main className="pt-[58px] min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 h-[calc(100vh-58px)]">
          <Column title="En attente" status="pending" color="#A63D1F" icon={Clock} orders={orders} now={now} updateStatus={updateStatus} isNew={id => newOrderIds.current.has(id)} />
          <Column title="En préparation" status="preparing" color="#C9A55A" icon={Flame} orders={orders} now={now} updateStatus={updateStatus} isNew={id => newOrderIds.current.has(id)} />
          <Column title="Prêt" status="ready" color="#25D366" icon={BellRing} orders={orders} now={now} updateStatus={updateStatus} isNew={id => newOrderIds.current.has(id)} />
          <Column title="Servi" status="served" color="#4A4035" icon={CheckCircle} orders={orders} now={now} updateStatus={updateStatus} isNew={id => newOrderIds.current.has(id)} />
        </div>
      </main>
    </div>
  );
}

function Column({ title, status, color, icon: Icon, orders, now, updateStatus, isNew }: { title: string, status: OrderStatus, color: string, icon: any, orders: Order[], now: number, updateStatus: (id: string, s: OrderStatus) => void, isNew: (id: string) => boolean }) {
  const colOrders = orders.filter(o => o.status === status).sort((a,b) => a.timestamp - b.timestamp);

  return (
    <div className="flex flex-col border-r border-[#2D1A0E] last:border-r-0 relative">
      <div className="sticky top-[58px] bg-[#0E0A06] z-40 p-4 border-b border-[#2D1A0E] flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-2">
          <Icon size={16} style={{ color }} />
          <span className="text-[12px] font-bold uppercase tracking-[0.12em]" style={{ color }}>{title}</span>
        </div>
        <span className="text-[12px] font-bold text-[#9C8E7A] bg-[#1E140E] px-2 py-0.5 rounded-sm">{colOrders.length}</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {colOrders.map(order => {
          const elapsedMins = Math.floor((now - order.timestamp) / 60000);
          return (
            <div key={order.id} className={`bg-[#1A110A] rounded-[4px] p-4 flex flex-col relative ${isNew(order.id) ? 'anim-slide-right' : ''} ${status === 'served' ? 'opacity-40' : ''}`} style={{ borderLeft: `3px solid ${color}` }}>
              <div className="flex justify-between items-start mb-4">
                <div className="font-display font-semibold text-[28px] text-[#C9A55A] leading-none">T{order.tableNumber}</div>
                {status !== 'served' && (
                  <div className={`flex items-center space-x-1 text-[13px] font-semibold ${elapsedMins >= 20 ? 'text-[#A63D1F]' : elapsedMins >= 10 ? 'text-[#C9A55A]' : 'text-[#9C8E7A]'}`}>
                    {elapsedMins >= 20 ? <AlertTriangle size={12} /> : elapsedMins >= 10 ? <AlertCircle size={12} /> : null}
                    <span>{elapsedMins}m</span>
                  </div>
                )}
              </div>
              
              <div className="space-y-1 mb-4 flex-1">
                {order.items.map((item, i) => (
                  <div key={i} className="text-[#F2EAD8] text-[13px]">
                    <span className="text-[#C9A55A] mr-2">{item.qty}×</span>{item.name}
                  </div>
                ))}
              </div>

              {order.note && (
                <div className="bg-[#2D1A0E] rounded-[3px] p-2 mb-4 flex items-start space-x-2">
                  <AlertCircle size={14} className="text-[#C9A55A] flex-shrink-0 mt-0.5" />
                  <span className="italic text-[#9C8E7A] text-[12px] leading-tight">{order.note}</span>
                </div>
              )}

              {status === 'pending' && (
                <button onClick={() => updateStatus(order.id, 'preparing')} className="w-full h-[44px] bg-[#A63D1F] text-[#F2EAD8] font-bold text-[12px] uppercase tracking-wider rounded-sm hover:opacity-90">Prendre en charge</button>
              )}
              {status === 'preparing' && (
                <button onClick={() => updateStatus(order.id, 'ready')} className="w-full h-[44px] bg-[#25D366] text-[#120C08] font-bold text-[12px] uppercase tracking-wider rounded-sm hover:opacity-90">Commande prête</button>
              )}
              {status === 'ready' && (
                <button onClick={() => updateStatus(order.id, 'served')} className="w-full h-[44px] bg-[#2D1A0E] text-[#9C8E7A] font-bold text-[12px] uppercase tracking-wider rounded-sm hover:text-white">Marquer servie</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
