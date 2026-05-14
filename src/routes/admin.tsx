import { useState, useEffect } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { getRestaurantData, saveRestaurantData, RestaurantData, Category, Item } from '../lib/store';
import { LogOut, Save, Plus, Edit2, Trash2 } from 'lucide-react';

export const Route = createFileRoute('/admin')({
  component: Admin,
});

function Admin() {
  const [auth, setAuth] = useState(false);
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState(false);
  
  const [data, setData] = useState<RestaurantData>(getRestaurantData());
  const [tab, setTab] = useState<'menu'|'categories'|'settings'|'export'>('menu');

  useEffect(() => {
    if (localStorage.getItem('adminAuth') === 'true') {
      setAuth(true);
    }
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'restaurantData') setData(getRestaurantData());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const login = () => {
    if (pwd === 'terrazza2025') {
      localStorage.setItem('adminAuth', 'true');
      setAuth(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  const logout = () => {
    localStorage.removeItem('adminAuth');
    setAuth(false);
  };

  const updateData = (newData: RestaurantData) => {
    setData(newData);
    saveRestaurantData(newData);
  };

  if (!auth) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-4">
        <div className="bg-[#120C08] p-8 rounded-lg shadow-xl text-center max-w-sm w-full">
          <h1 className="font-display text-[28px] text-[#C9A55A] mb-1">Admin</h1>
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

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans pb-20">
      <header className="h-[56px] bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-50">
        <h1 className="font-bold text-[16px] text-[#1E3A5F]">La Terrazza · Admin</h1>
        <div className="flex space-x-2">
          <button onClick={() => setTab('menu')} className={`px-4 py-1.5 rounded-full text-[13px] font-semibold ${tab === 'menu' ? 'bg-[#1E3A5F] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>Menu</button>
          <button onClick={() => setTab('categories')} className={`px-4 py-1.5 rounded-full text-[13px] font-semibold ${tab === 'categories' ? 'bg-[#1E3A5F] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>Catégories</button>
          <button onClick={() => setTab('settings')} className={`px-4 py-1.5 rounded-full text-[13px] font-semibold ${tab === 'settings' ? 'bg-[#1E3A5F] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>Settings</button>
          <button onClick={() => setTab('export')} className={`px-4 py-1.5 rounded-full text-[13px] font-semibold ${tab === 'export' ? 'bg-[#1E3A5F] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>Export</button>
        </div>
        <button onClick={logout} className="flex items-center text-[#A63D1F] hover:bg-red-50 px-3 py-1.5 rounded-md transition-colors text-[13px] font-semibold">
          <LogOut size={16} className="mr-2" /> Déconnexion
        </button>
      </header>

      <main className="max-w-4xl mx-auto mt-8 px-6">
        {tab === 'menu' && <MenuTab data={data} updateData={updateData} />}
        {tab === 'categories' && <CategoriesTab data={data} updateData={updateData} />}
        {tab === 'settings' && <SettingsTab data={data} updateData={updateData} />}
        {tab === 'export' && <ExportTab data={data} updateData={updateData} />}
      </main>
    </div>
  );
}

// -----------------------------------------------------------------------------
// TABS
// -----------------------------------------------------------------------------

function MenuTab({ data, updateData }: { data: RestaurantData, updateData: (d: RestaurantData) => void }) {
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const saveItem = (item: Item) => {
    const newItems = data.items.map(i => i.id === item.id ? item : i);
    if (!data.items.find(i => i.id === item.id)) {
      newItems.push(item);
    }
    updateData({ ...data, items: newItems });
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    if (confirm("Supprimer cet item ?")) {
      updateData({ ...data, items: data.items.filter(i => i.id !== id) });
    }
  };

  const toggleAvailable = (id: string) => {
    const newItems = data.items.map(i => i.id === id ? { ...i, available: !i.available } : i);
    updateData({ ...data, items: newItems });
  };

  return (
    <div className="space-y-8">
      {data.categories.sort((a,b) => a.order - b.order).map(cat => (
        <div key={cat.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
            <h2 className="font-bold text-[#1E3A5F]">{cat.name}</h2>
            <button 
              onClick={() => setEditingItem({ id: `i_${Date.now()}`, categoryId: cat.id, name: '', description: '', price: 0, available: true, order: 999 })}
              className="text-[#1E3A5F] hover:bg-[#1E3A5F]/10 px-3 py-1 rounded-sm text-[12px] font-semibold flex items-center"
            >
              <Plus size={14} className="mr-1" /> Ajouter
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {data.items.filter(i => i.categoryId === cat.id).sort((a,b) => a.order - b.order).map(item => (
              <div key={item.id} className="px-4 py-3 flex items-center justify-between hover:bg-gray-50">
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{item.name} <span className="text-gray-400 font-normal ml-2">{item.price} FCFA</span></div>
                  <div className="text-[12px] text-gray-500 truncate max-w-md">{item.description}</div>
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2 text-[12px] text-gray-600 cursor-pointer">
                    <input type="checkbox" checked={item.available} onChange={() => toggleAvailable(item.id)} className="rounded text-[#1E3A5F] focus:ring-[#1E3A5F]" />
                    <span>Dispo</span>
                  </label>
                  <button onClick={() => setEditingItem(item)} className="text-gray-400 hover:text-[#1E3A5F]"><Edit2 size={16} /></button>
                  <button onClick={() => deleteItem(item.id)} className="text-gray-400 hover:text-[#A63D1F]"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
            {data.items.filter(i => i.categoryId === cat.id).length === 0 && (
              <div className="px-4 py-6 text-center text-sm text-gray-400">Aucun item dans cette catégorie.</div>
            )}
          </div>
        </div>
      ))}

      {editingItem && (
        <ItemModal 
          item={editingItem} 
          categories={data.categories}
          onSave={saveItem} 
          onClose={() => setEditingItem(null)} 
        />
      )}
    </div>
  );
}

function ItemModal({ item, categories, onSave, onClose }: { item: Item, categories: Category[], onSave: (i:Item)=>void, onClose: ()=>void }) {
  const [form, setForm] = useState(item);

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="font-bold text-[18px] text-[#1E3A5F]">{item.name ? 'Éditer le plat' : 'Nouveau plat'}</h2>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-[12px] font-semibold text-gray-700 mb-1">Nom</label>
            <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-gray-700 mb-1">Description</label>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={2} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-gray-700 mb-1">Prix (FCFA)</label>
              <input type="number" value={form.price} onChange={e => setForm({...form, price: parseInt(e.target.value)||0})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-gray-700 mb-1">Catégorie</label>
              <select value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none bg-white">
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-gray-700 mb-1">URL de l'image (optionnel)</label>
            <input type="text" value={form.imageUrl || ''} onChange={e => setForm({...form, imageUrl: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
          </div>
        </div>
        <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3 border-t border-gray-200">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-200 rounded-md">Annuler</button>
          <button onClick={() => onSave(form)} className="px-4 py-2 text-sm font-semibold text-white bg-[#1E3A5F] hover:bg-[#152a46] rounded-md flex items-center">
            <Save size={16} className="mr-2" /> Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}

function CategoriesTab({ data, updateData }: { data: RestaurantData, updateData: (d: RestaurantData) => void }) {
  const [newCat, setNewCat] = useState('');

  const addCat = () => {
    if (!newCat.trim()) return;
    const cat: Category = { id: `c_${Date.now()}`, name: newCat.trim(), order: data.categories.length + 1 };
    updateData({ ...data, categories: [...data.categories, cat] });
    setNewCat('');
  };

  const deleteCat = (id: string) => {
    if (confirm("Supprimer cette catégorie ET tous ses plats ?")) {
      updateData({ 
        ...data, 
        categories: data.categories.filter(c => c.id !== id),
        items: data.items.filter(i => i.categoryId !== id)
      });
    }
  };

  const renameCat = (id: string, name: string) => {
    updateData({ ...data, categories: data.categories.map(c => c.id === id ? { ...c, name } : c) });
  };

  const moveCat = (index: number, direction: -1|1) => {
    const cats = [...data.categories].sort((a,b) => a.order - b.order);
    if (index + direction < 0 || index + direction >= cats.length) return;
    const temp = cats[index].order;
    cats[index].order = cats[index + direction].order;
    cats[index + direction].order = temp;
    updateData({ ...data, categories: cats });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex space-x-3 mb-8">
        <input type="text" value={newCat} onChange={e => setNewCat(e.target.value)} onKeyDown={e => e.key==='Enter' && addCat()} placeholder="Nouvelle catégorie" className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
        <button onClick={addCat} className="px-4 py-2 bg-[#1E3A5F] text-white rounded-md flex items-center font-semibold text-sm">
          <Plus size={16} className="mr-1" /> Ajouter
        </button>
      </div>

      <div className="space-y-3">
        {data.categories.sort((a,b) => a.order - b.order).map((cat, i) => (
          <div key={cat.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
            <div className="flex items-center flex-1 mr-4">
              <input type="text" value={cat.name} onChange={e => renameCat(cat.id, e.target.value)} className="font-semibold text-[#1E3A5F] focus:outline-none bg-transparent border-b border-transparent focus:border-gray-300 px-1 py-0.5" />
              <span className="text-gray-400 text-xs ml-4">{data.items.filter(item => item.categoryId === cat.id).length} plats</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <button onClick={() => moveCat(i, -1)} disabled={i===0} className="hover:text-[#1E3A5F] disabled:opacity-30">↑</button>
              <button onClick={() => moveCat(i, 1)} disabled={i===data.categories.length-1} className="hover:text-[#1E3A5F] disabled:opacity-30">↓</button>
              <button onClick={() => deleteCat(cat.id)} className="hover:text-[#A63D1F] ml-2"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsTab({ data, updateData }: { data: RestaurantData, updateData: (d: RestaurantData) => void }) {
  const [form, setForm] = useState(data.restaurant);

  const save = () => {
    updateData({ ...data, restaurant: form });
    alert("Paramètres enregistrés.");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-[12px] font-semibold text-gray-700 mb-1">Nom du restaurant</label>
          <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
        </div>
        <div>
          <label className="block text-[12px] font-semibold text-gray-700 mb-1">Numéro WhatsApp</label>
          <input type="text" value={form.whatsapp} onChange={e => setForm({...form, whatsapp: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
        </div>
        <div className="col-span-2">
          <label className="block text-[12px] font-semibold text-gray-700 mb-1">Tagline</label>
          <input type="text" value={form.tagline} onChange={e => setForm({...form, tagline: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
        </div>
        <div className="col-span-2">
          <label className="block text-[12px] font-semibold text-gray-700 mb-1">Adresse</label>
          <input type="text" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
        </div>
        <div className="col-span-2">
          <label className="block text-[12px] font-semibold text-gray-700 mb-1">Horaires</label>
          <input type="text" value={form.hours} onChange={e => setForm({...form, hours: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
        </div>
        <div className="col-span-2">
          <label className="block text-[12px] font-semibold text-gray-700 mb-1">Lien Instagram</label>
          <input type="text" value={form.instagram} onChange={e => setForm({...form, instagram: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
        </div>
        <div className="col-span-2">
          <label className="block text-[12px] font-semibold text-gray-700 mb-1">Lien Facebook</label>
          <input type="text" value={form.facebook} onChange={e => setForm({...form, facebook: e.target.value})} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-[#1E3A5F] focus:outline-none" />
        </div>
      </div>
      <div className="pt-4 flex justify-end">
        <button onClick={save} className="px-6 py-2 bg-[#1E3A5F] text-white rounded-md font-semibold text-sm flex items-center">
          <Save size={16} className="mr-2" /> Enregistrer
        </button>
      </div>
    </div>
  );
}

function ExportTab({ data, updateData }: { data: RestaurantData, updateData: (d: RestaurantData) => void }) {
  
  const copy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    alert("Configuration copiée dans le presse-papier.");
  };

  const reset = () => {
    if (confirm("Attention ! Ceci écrasera toutes vos données avec la configuration par défaut. Continuer ?")) {
      localStorage.removeItem('restaurantData');
      updateData(getRestaurantData());
      alert("Données réinitialisées.");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
      <div className="flex space-x-4">
        <button onClick={copy} className="px-4 py-2 bg-[#1E3A5F] text-white rounded-md font-semibold text-sm">Copier la configuration JSON</button>
        <button onClick={reset} className="px-4 py-2 border border-[#A63D1F] text-[#A63D1F] rounded-md font-semibold text-sm hover:bg-red-50">Réinitialiser aux données par défaut</button>
      </div>
      <pre className="bg-gray-900 text-gray-100 p-4 rounded-md text-[11px] max-h-96 overflow-y-auto font-mono">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
