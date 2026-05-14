import { useState, useEffect, useRef } from 'react';
import { UtensilsCrossed, Plus, Minus, ShoppingCart, X, MessageCircle, Hash, Clock, Flame, BellRing, CheckCircle } from 'lucide-react';
import { getRestaurantData, getOrders, saveOrders, formatPrice, Order } from '../lib/store';

export function MenuPage({ scanMode }: { scanMode: boolean }) {
  const [data, setData] = useState(getRestaurantData());
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [note, setNote] = useState('');
  
  // Scan mode state
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [showTableModal, setShowTableModal] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const tableInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'restaurantData') setData(getRestaurantData());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    if (scanMode) {
      const storedTable = localStorage.getItem('tableNumber');
      if (storedTable) {
        setTableNumber(storedTable);
      } else {
        setShowTableModal(true);
      }
      
      const storedOrderId = localStorage.getItem('legrm_last_order_id');
      if (storedOrderId) {
        setCurrentOrderId(storedOrderId);
      }
    }
  }, [scanMode]);

  useEffect(() => {
    if (!scanMode || !currentOrderId) return;
    
    const fetchOrder = () => {
      const orders = getOrders();
      const order = orders.find(o => o.id === currentOrderId);
      if (order) setCurrentOrder(order);
    };
    
    fetchOrder();
    const interval = setInterval(fetchOrder, 3000);
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'legrm_orders') fetchOrder();
    };
    window.addEventListener('storage', handleStorage);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorage);
    };
  }, [scanMode, currentOrderId]);

  const confirmTable = () => {
    const val = tableInputRef.current?.value.trim();
    if (val) {
      localStorage.setItem('tableNumber', val);
      setTableNumber(val);
      setShowTableModal(false);
    }
  };

  const updateCart = (itemId: string, delta: number) => {
    setCart(prev => {
      const newQty = (prev[itemId] || 0) + delta;
      if (newQty <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: newQty };
    });
  };

  const cartTotalQty = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const item = data.items.find(i => i.id === id)!;
    return { item, qty };
  });
  const cartTotalAmount = cartItems.reduce((acc, { item, qty }) => acc + (item.price * qty), 0);

  const placeOrder = () => {
    if (cartTotalQty === 0) return;
    
    let message = '';
    if (scanMode) {
      const newOrder: Order = {
        id: `order_${Date.now()}`,
        tableNumber: tableNumber || '?',
        items: cartItems.map(c => ({ name: c.item.name, qty: c.qty, unitPrice: c.item.price, price: c.item.price * c.qty })),
        note,
        total: cartTotalAmount,
        status: 'pending',
        timestamp: Date.now(),
        statusUpdatedAt: Date.now()
      };
      const orders = getOrders();
      saveOrders([...orders, newOrder]);
      localStorage.setItem('legrm_last_order_id', newOrder.id);
      setCurrentOrderId(newOrder.id);
      setCurrentOrder(newOrder);
      
      message = `Commande La Terrazza — Table ${tableNumber} :\n`;
      cartItems.forEach(c => {
        message += `- ${c.qty}× ${c.item.name} (${formatPrice(c.item.price * c.qty)})\n`;
      });
      if (note) message += `\nNote : ${note}\n`;
      message += `\nTotal : ${formatPrice(cartTotalAmount)}`;
    } else {
      message = `Bonjour La Terrazza, je souhaite commander :\n`;
      cartItems.forEach(c => {
        message += `- ${c.qty}× ${c.item.name}\n`;
      });
      if (note) message += `\nNote : ${note}\n`;
      message += `\nTotal : ${formatPrice(cartTotalAmount)}`;
    }
    
    setCart({});
    setIsDrawerOpen(false);
    window.open(`https://wa.me/${data.restaurant.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-[#120C08] font-sans text-[#F2EAD8] min-h-screen pb-24">
      {/* 10.3 Scan Mode Table Modal */}
      {showTableModal && (
        <div className="fixed inset-0 z-[60] bg-black/85 flex items-center justify-center p-4">
          <div className="bg-[#1E140E] rounded-xl p-8 max-w-sm w-full shadow-2xl flex flex-col items-center text-center">
            <Hash size={40} className="text-[#C9A55A] mb-4" />
            <h2 className="font-display italic text-[28px] text-[#C9A55A] mb-2">Votre numéro de table ?</h2>
            <p className="text-[#9C8E7A] text-[13px] mb-8">Entrez le numéro indiqué sur votre table</p>
            <input 
              ref={tableInputRef}
              type="text" 
              className="w-full h-[52px] bg-[#120C08] border border-[rgba(201,165,90,0.3)] text-center font-display text-[20px] font-bold text-[#F2EAD8] rounded-sm mb-4 focus:outline-none focus:border-[#C9A55A]"
              placeholder="Ex: 7"
              onKeyDown={(e) => e.key === 'Enter' && confirmTable()}
            />
            <button onClick={confirmTable} className="w-full bg-[#C9A55A] text-[#120C08] h-[44px] rounded-sm font-bold text-[13px] hover:opacity-90">
              Confirmer
            </button>
          </div>
        </div>
      )}

      {/* Mini-hero */}
      <section className="relative h-[40vh] w-full flex flex-col items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80" 
            alt="Menu"
            className="w-full h-full object-cover img-cinematic"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#120C08]/30 via-[#120C08]/10 to-[#120C08] from-[0%] via-[40%] to-[100%]"></div>
        </div>
        <div className="relative z-10 text-center flex flex-col items-center pt-8">
          <span className="label-eyebrow mb-2">
            {scanMode && tableNumber ? `Table ${tableNumber}` : "La carte"}
          </span>
          <h1 className="font-display font-light text-[44px] md:text-[64px] text-[#F2EAD8]">
            Notre menu
          </h1>
        </div>
      </section>

      {/* Order Tracking */}
      {scanMode && currentOrder && currentOrder.status !== 'served' && (
        <div className="max-w-5xl mx-auto px-4 md:px-6 mb-8 mt-[-20px] relative z-20">
          <div className={`bg-[#1E140E] rounded-md p-4 flex items-center space-x-4 border-l-[3px] shadow-lg ${
            currentOrder.status === 'pending' ? 'border-[#A63D1F]' :
            currentOrder.status === 'preparing' ? 'border-[#C9A55A]' :
            'border-[#25D366] pulse-ready'
          }`}>
            {currentOrder.status === 'pending' && <Clock size={24} className="text-[#9C8E7A]" />}
            {currentOrder.status === 'preparing' && <Flame size={24} className="text-[#C9A55A]" />}
            {currentOrder.status === 'ready' && <BellRing size={24} className="text-[#25D366]" />}
            <div className="flex-1">
              <div className="text-[14px] font-semibold text-[#F2EAD8]">
                {currentOrder.status === 'pending' && 'En attente de la cuisine'}
                {currentOrder.status === 'preparing' && 'En préparation…'}
                {currentOrder.status === 'ready' && 'Votre commande est prête !'}
              </div>
              <div className="text-[12px] text-[#9C8E7A]">
                Total : {formatPrice(currentOrder.total)}
              </div>
            </div>
          </div>
        </div>
      )}
      {scanMode && currentOrder && currentOrder.status === 'served' && (
        <div className="max-w-5xl mx-auto px-4 md:px-6 mb-8 mt-[-20px] relative z-20">
          <div className="bg-[#1E140E] rounded-md p-4 flex flex-col sm:flex-row items-center justify-between border-l-[3px] border-[#25D366] shadow-lg gap-4">
            <div className="flex items-center space-x-4">
              <CheckCircle size={24} className="text-[#25D366]" />
              <div className="text-[14px] font-semibold text-[#F2EAD8]">Commande servie · Bon appétit !</div>
            </div>
            <button onClick={() => {
              localStorage.removeItem('legrm_last_order_id');
              setCurrentOrderId(null);
              setCurrentOrder(null);
            }} className="border border-[#C9A55A] text-[#C9A55A] px-4 py-2 rounded-sm text-[12px] font-semibold">
              Nouvelle commande
            </button>
          </div>
        </div>
      )}

      {/* Sticky Cat Nav */}
      <div className="sticky top-0 md:top-[68px] z-30 h-[52px] bg-[#1E140E] flex items-center overflow-x-auto scrollbar-none px-4 md:px-6 shadow-md border-b border-[rgba(201,165,90,0.1)]">
        <div className="flex space-x-2">
          {data.categories.sort((a,b) => a.order - b.order).map(cat => (
            <button 
              key={cat.id}
              onClick={() => {
                document.getElementById(`cat-${cat.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="whitespace-nowrap px-4 py-2 rounded-[20px] text-[10px] font-bold uppercase tracking-[0.14em] text-[#9C8E7A] hover:bg-[rgba(201,165,90,0.1)] transition-colors"
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-12 space-y-14">
        {data.categories.sort((a,b) => a.order - b.order).map(cat => {
          const items = data.items.filter(i => i.categoryId === cat.id).sort((a,b) => a.order - b.order);
          if (items.length === 0) return null;
          return (
            <section key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-[140px]">
              <h2 className="font-display italic text-[32px] md:text-[44px] text-[#F2EAD8] mb-6">{cat.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map(item => (
                  <div key={item.id} className="bg-[#1E140E] rounded-lg p-4 flex flex-col sm:flex-row gap-4 hover:-translate-y-[2px] transition-transform">
                    <div className="relative w-full sm:w-[120px] h-[180px] sm:h-[120px] flex-shrink-0 bg-[#120C08] rounded-md overflow-hidden flex items-center justify-center">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover img-cinematic" />
                      ) : (
                        <UtensilsCrossed size={40} className="text-[#9C8E7A]" />
                      )}
                      {!item.available && (
                        <div className="absolute inset-0 bg-[#2D1A0E]/85 flex items-center justify-center z-10">
                          <span className="text-white text-[10px] uppercase tracking-[0.15em] font-bold bg-[#A63D1F] px-2 py-1 rounded-sm">Indisponible</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-display font-semibold text-[20px] text-[#F2EAD8] leading-tight mb-1">{item.name}</h3>
                        <p className="text-[#9C8E7A] text-[13px] line-clamp-2">{item.description}</p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="text-[#C9A55A] text-[16px] font-bold">{formatPrice(item.price)}</div>
                        {item.available && (
                          <div className="flex items-center">
                            {!cart[item.id] ? (
                              <button onClick={() => updateCart(item.id, 1)} className="w-[36px] h-[36px] rounded-full bg-[#C9A55A] flex items-center justify-center hover:opacity-90 transition-opacity">
                                <Plus size={16} strokeWidth={1.5} className="text-[#120C08]" />
                              </button>
                            ) : (
                              <div className="flex items-center space-x-3 bg-[#120C08] rounded-full p-1 border border-[#C9A55A]">
                                <button onClick={() => updateCart(item.id, -1)} className="w-[28px] h-[28px] rounded-full border border-[#C9A55A] flex items-center justify-center text-[#C9A55A] hover:bg-[rgba(201,165,90,0.1)]">
                                  <Minus size={14} />
                                </button>
                                <span className="text-[#C9A55A] text-[15px] font-semibold w-4 text-center">{cart[item.id]}</span>
                                <button onClick={() => updateCart(item.id, 1)} className="w-[28px] h-[28px] rounded-full bg-[#C9A55A] flex items-center justify-center text-[#120C08] hover:opacity-90">
                                  <Plus size={14} />
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* FAB */}
      {cartTotalQty > 0 && (
        <button 
          onClick={() => setIsDrawerOpen(true)}
          className={`fixed right-5 w-[56px] h-[56px] bg-[#C9A55A] rounded-full flex items-center justify-center shadow-xl z-40 hover:scale-105 transition-transform ${scanMode ? 'bottom-24' : 'bottom-[86px] md:bottom-8'}`}
        >
          <ShoppingCart size={24} className="text-[#120C08]" />
          <div className="absolute -top-1 -right-1 w-[22px] h-[22px] bg-[#A63D1F] rounded-full text-white text-[11px] font-bold flex items-center justify-center border-2 border-[#120C08]">
            {cartTotalQty}
          </div>
        </button>
      )}

      {/* Cart Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/70" onClick={() => setIsDrawerOpen(false)}></div>
          <div className="relative w-full md:w-[420px] h-full max-h-[85vh] md:max-h-full mt-auto md:mt-0 bg-[#1E140E] rounded-t-xl md:rounded-none flex flex-col anim-slide-right shadow-2xl">
            <div className="p-5 border-b border-[rgba(201,165,90,0.15)] flex items-center justify-between">
              <h2 className="font-display text-[24px] text-[#F2EAD8]">Votre commande</h2>
              <button onClick={() => setIsDrawerOpen(false)} className="text-[#9C8E7A] hover:text-white p-1">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cartItems.map(({ item, qty }) => (
                <div key={item.id} className="bg-[#120C08] rounded-md p-3 flex justify-between items-center border border-[rgba(201,165,90,0.05)]">
                  <div className="flex-1 pr-4">
                    <div className="text-[14px] text-[#F2EAD8] font-semibold mb-1">{item.name}</div>
                    <div className="text-[#C9A55A] text-[13px]">{formatPrice(item.price * qty)}</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button onClick={() => updateCart(item.id, -1)} className="w-[28px] h-[28px] rounded-full border border-[#C9A55A] flex items-center justify-center text-[#C9A55A]">
                      <Minus size={14} />
                    </button>
                    <span className="text-[#F2EAD8] text-[15px] font-semibold w-4 text-center">{qty}</span>
                    <button onClick={() => updateCart(item.id, 1)} className="w-[28px] h-[28px] rounded-full bg-[#C9A55A] flex items-center justify-center text-[#120C08]">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {cartItems.length === 0 && (
                <div className="text-[#9C8E7A] text-center pt-10">Votre panier est vide.</div>
              )}
            </div>

            <div className="p-5 border-t border-[rgba(201,165,90,0.15)] bg-[#1A110A]">
              <textarea 
                placeholder="Note pour la cuisine (allergies, cuisson…)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full bg-[#120C08] border border-[rgba(201,165,90,0.2)] rounded-sm p-3 text-[13px] text-[#F2EAD8] placeholder-[#6B5E4E] mb-4 focus:outline-none focus:border-[#C9A55A]"
                rows={3}
              />
              <div className="flex justify-between items-center mb-6">
                <span className="text-[#9C8E7A] text-[15px]">Total</span>
                <span className="text-[#C9A55A] text-[18px] font-bold">{formatPrice(cartTotalAmount)}</span>
              </div>
              <button 
                onClick={placeOrder}
                disabled={cartTotalQty === 0}
                className="w-full bg-[#25D366] disabled:opacity-50 disabled:cursor-not-allowed text-white flex items-center justify-center py-4 rounded-[2px] font-bold text-[14px] hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={18} className="mr-2" />
                Commander via WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
