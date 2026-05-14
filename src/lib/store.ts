export type Category = { id: string; name: string; order: number };
export type Item = {
  id: string; categoryId: string; name: string; description: string;
  price: number; imageUrl?: string; available: boolean; order: number;
};
export type Restaurant = {
  name: string; tagline: string; whatsapp: string;
  address: string; hours: string; instagram: string; facebook: string;
};
export type RestaurantData = { restaurant: Restaurant; categories: Category[]; items: Item[] };

export type OrderStatus = "pending" | "preparing" | "ready" | "served";
export type OrderItem = { name: string; qty: number; unitPrice: number; price: number };
export type Order = {
  id: string; tableNumber: string; items: OrderItem[]; note: string;
  total: number; status: OrderStatus; timestamp: number; statusUpdatedAt: number;
};

const DEFAULT_DATA: RestaurantData = {
  restaurant: {
    name: "La Terrazza",
    tagline: "L'Italie sur votre terrasse à Lomé",
    whatsapp: "+22892681313",
    address: "Rue 86, Tokoin Wuiti, Lomé, Togo",
    hours: "10h00 – 23h00, 7j/7",
    instagram: "https://instagram.com/la_terrazza_resto",
    facebook: "https://facebook.com/restaurantlaterrazzalome",
  },
  categories: [
    { id: "c1", name: "Antipasti", order: 1 },
    { id: "c2", name: "Pizzas", order: 2 },
    { id: "c3", name: "Pâtes", order: 3 },
    { id: "c4", name: "Plats Principaux", order: 4 },
    { id: "c5", name: "Grillades", order: 5 },
    { id: "c6", name: "Desserts", order: 6 },
    { id: "c7", name: "Cocktails", order: 7 },
    { id: "c8", name: "Boissons", order: 8 },
  ],
  items: [
    { id: "i1", categoryId: "c2", name: "Margherita", description: "Tomate San Marzano, mozzarella fior di latte, basilic", price: 7500, imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80", available: true, order: 1 },
    { id: "i2", categoryId: "c2", name: "Quattro Stagioni", description: "Tomate, mozzarella, jambon, champignons, artichauts, olives", price: 9500, imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80", available: true, order: 2 },
    { id: "i3", categoryId: "c2", name: "Diavola", description: "Tomate, mozzarella, spianata piccante", price: 9000, imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900&q=80", available: true, order: 3 },
    { id: "i4", categoryId: "c3", name: "Carbonara", description: "Pancetta, œuf, pecorino romano, poivre noir", price: 8500, imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&q=80", available: true, order: 1 },
    { id: "i5", categoryId: "c3", name: "Tagliatelles Bolognaise", description: "Ragoût de bœuf mijoté aux herbes", price: 8800, imageUrl: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=900&q=80", available: true, order: 2 },
    { id: "i6", categoryId: "c1", name: "Burrata des Pouilles", description: "Tomates cerises, basilic, huile d'olive", price: 7000, imageUrl: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=900&q=80", available: true, order: 1 },
    { id: "i7", categoryId: "c5", name: "Entrecôte", description: "Pièce 300g, chimichurri, pommes de terre rôties", price: 14500, imageUrl: "https://images.unsplash.com/photo-1558030006-450675393462?w=900&q=80", available: true, order: 1 },
    { id: "i8", categoryId: "c6", name: "Tiramisu", description: "Savoiardi, café, mascarpone, cacao", price: 4500, imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&q=80", available: true, order: 1 },
    { id: "i9", categoryId: "c7", name: "Spritz Aperol", description: "Aperol, prosecco, eau gazeuse, orange", price: 4500, imageUrl: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=900&q=80", available: true, order: 1 },
    { id: "i10", categoryId: "c8", name: "Eau minérale", description: "Plate ou gazeuse 1L", price: 1500, imageUrl: "https://images.unsplash.com/photo-1559839914-11aae4d09073?w=900&q=80", available: true, order: 1 },
  ]
};

export function getRestaurantData(): RestaurantData {
  if (typeof window === "undefined") return DEFAULT_DATA;
  try {
    const data = localStorage.getItem("restaurantData");
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error("Failed to parse restaurant data", e);
  }
  return DEFAULT_DATA;
}

export function saveRestaurantData(data: RestaurantData) {
  if (typeof window === "undefined") return;
  localStorage.setItem("restaurantData", JSON.stringify(data));
  window.dispatchEvent(new StorageEvent("storage", { key: "restaurantData" }));
}

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem("legrm_orders");
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error("Failed to parse orders", e);
  }
  return [];
}

export function saveOrders(orders: Order[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem("legrm_orders", JSON.stringify(orders));
  window.dispatchEvent(new StorageEvent("storage", { key: "legrm_orders" }));
}

export function formatPrice(p: number): string {
  return new Intl.NumberFormat("fr-FR").format(p) + " FCFA";
}
