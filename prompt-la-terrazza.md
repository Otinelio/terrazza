# PROMPT COMPLET — LA TERRAZZA LOMÉ
## À coller dans Cursor / Antigravity / Windsurf pour reproduire le site à l'identique

---

## 0. CONTEXTE & STACK

Tu es un développeur senior. Tu vas construire **un site web fine-dining complet** pour le restaurant **La Terrazza** (Tokoin Wuiti, Lomé, Togo). Le site doit être **strictement identique** à la spécification ci-dessous : mêmes couleurs, mêmes polices, mêmes animations, mêmes routes, mêmes interactions.

**Stack obligatoire :**
- **TanStack Start v1** (React 19) avec Vite 7 et routing par fichier (`src/routes/`)
- **TypeScript strict**
- **Tailwind CSS v4** configuré via `src/styles.css` (PAS de `tailwind.config.js`) — `@import "tailwindcss"` + `@theme inline { ... }`
- **shadcn/ui** (style "new-york", base "slate") déjà disponible
- **lucide-react** pour les icônes
- **localStorage** comme couche de persistance (pas de backend)
- Polices Google Fonts : **Cormorant Garamond** (display) + **DM Sans** (sans)

Ne crée AUCUN fichier `entry-client.tsx` / `entry-server.tsx`. Le routing utilise `src/router.tsx`, `src/routes/__root.tsx`, et un `routeTree.gen.ts` auto-généré (à ne pas éditer manuellement).

---

## 1. DESIGN SYSTEM — « OBSIDIENNE & OR »

Ambiance : **fine-dining africain-méditerranéen, sombre, luxueux, cinématique**. Murs couleur nuit togolaise, taches d'or, bougies, terre cuite.

### 1.1 Palette (tokens à mettre dans `src/styles.css` sous `@theme inline`)

| Token | Hex / valeur |
|---|---|
| `--color-obsidian` | `#120C08` (fond principal) |
| `--color-obsidian-deep` | `#0A0603` |
| `--color-obsidian-darker` | `#0E0A06` |
| `--color-leather` | `#1E140E` (cards) |
| `--color-leather-light` | `#2D1A0E` |
| `--color-gold` | `#C9A55A` (primaire/accent) |
| `--color-gold-soft` | `rgba(201,165,90,0.15)` |
| `--color-terracotta` | `#A63D1F` (badges/destructive) |
| `--color-ivory` | `#F2EAD8` (texte principal) |
| `--color-grege` | `#9C8E7A` (texte secondaire) |
| `--color-grege-dim` | `#6B5E4E` |
| `--color-basil` | `#3A5435` |
| `--color-whatsapp` | `#25D366` |

Les rôles shadcn (`--color-background`, `--color-foreground`, `--color-primary`, etc.) sont mappés sur ces tokens (background = obsidian, foreground = ivory, primary = gold, accent = terracotta, card = leather, border = `rgba(201,165,90,0.12)`).

Radius : `--radius-sm: 2px`, `--radius-md: 4px`, `--radius-lg: 8px`, `--radius-xl: 12px`. **Le site utilise volontairement très peu de border-radius** (boutons à 2px, cards à 4px). Pas de coins arrondis genre SaaS moderne.

`color-scheme: dark` sur `:root`. `body { background: #120C08; color: #F2EAD8; font-family: "DM Sans"; }`. `h1-h4 { font-family: "Cormorant Garamond"; }`.

### 1.2 Typographie

- **Display** : `Cormorant Garamond` (poids 300/400/500/600/700, italique disponible) — utilisé pour les titres, en italique pour les hero/sous-titres.
- **Sans** : `DM Sans` (400/500/600/700) — corps, navigation, boutons, labels.
- **Eyebrow label** (utilité `.label-eyebrow`) : 10px, weight 700, uppercase, letter-spacing `0.2em`, couleur `#C9A55A`.
- Hero h1 : `52px` mobile / `96px` desktop, font-light, letter-spacing `-0.03em`.
- Section h2 : `36px` mobile / `52-56px` desktop, italic.

Import Google Fonts dans `styles.css` :
```css
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&display=swap");
```

### 1.3 Utilitaires CSS personnalisés (`@layer utilities`)

- `.font-display` / `.font-sans`
- `.label-eyebrow` (voir ci-dessus)
- `.grain::before` : pseudo-élément avec un SVG `feTurbulence` inline (baseFrequency 0.85, 2 octaves), opacité 0.04, en overlay, pointer-events none
- `.img-cinematic` : `filter: brightness(0.72) saturate(1.12) contrast(1.06)` — appliqué à TOUTES les images
- `.scrollbar-none` : masque la scrollbar (webkit + firefox)

### 1.4 Animations (keyframes dans `styles.css`)

Définir ces keyframes ET les classes correspondantes :

| Keyframe | Classe | Détail |
|---|---|---|
| `fadeUp` | `.anim-fade-up` | opacity 0 + translateY 20px → 0, 700ms ease-out |
| `fadeIn` | `.anim-fade-in` | 600ms ease-out |
| `scaleIn` | `.anim-scale-in` | scale 0.9 → 1, 350ms ease-out |
| `slideRight` | `.anim-slide-right` | translateX -24px → 0, 400ms cubic-bezier(0.32,0.72,0,1) |
| `bounceDown` | `.anim-bounce-down` | translateY 0 ↔ 8px, 2.5s infinite (chevron hero) |
| `toastIn` | `.anim-toast-in` | translateX 120% → 0, 300ms |
| `pulseReady` | `.pulse-ready` | box-shadow vert pulsant 1.5s infinite (commande prête) |
| `loaderBar` | — | scaleX 0 → 1 |

Utiliser `animation-delay` inline pour orchestrer la chorégraphie du hero (200ms / 400ms / 700ms / 900ms).

---

## 2. ARBORESCENCE DES FICHIERS À CRÉER

```
src/
├── styles.css                       # design system complet (§1)
├── routes/
│   ├── __root.tsx                   # shell + nav + footer + QueryClient + 404 + ErrorBoundary
│   ├── index.tsx                    # home (hero + 6 sections)
│   ├── about.tsx                    # /about
│   ├── contact.tsx                  # /contact
│   ├── menu.tsx                     # /menu  (mode public, commande WhatsApp)
│   ├── menu.scan.tsx                # /menu/scan (mode QR-table, modal numéro de table + suivi)
│   ├── admin.tsx                    # /admin (back-office, mot de passe "terrazza2025")
│   └── cuisine.tsx                  # /cuisine (kanban brigade, mot de passe "cuisine2025")
├── components/
│   ├── SiteNav.tsx                  # nav top desktop + bottom-bar mobile
│   ├── SiteFooter.tsx               # footer 3 colonnes
│   └── MenuPage.tsx                 # composant partagé /menu et /menu/scan
└── lib/
    └── store.ts                     # types + DEFAULT_DATA + helpers localStorage
```

Toutes les routes admin/cuisine/scan : meta `robots: noindex,nofollow`. Le SiteNav et le SiteFooter se masquent automatiquement quand `pathname` commence par `/admin`, `/cuisine` ou `/menu/scan`.

---

## 3. NAVIGATION (`SiteNav.tsx`)

**Desktop (≥ md)** : header fixe en haut, hauteur **68px**, fond `rgba(18,12,8,0.85)` + `backdrop-blur-xl`, bordure basse `1px solid rgba(201,165,90,0.1)`. Padding horizontal `40px`.
- À gauche : logo `La Terrazza` en Cormorant Garamond 22px ivoire, lien vers `/`.
- À droite : 4 liens (Home, Menu, À propos, Contact) en DM Sans 13px, couleur `#9C8E7A`, état actif `#C9A55A`. Chaque lien a un underline animé : `<span>` absolu de 1px, largeur 0 → 100% au hover (transition 200ms).
- À l'extrême droite : bouton **Réserver** outline doré (`border 1px solid #C9A55A`, padding `5px 20px`, 13px semibold, radius 2px) qui ouvre `https://wa.me/22892681313` dans un nouvel onglet.

**Mobile (< md)** : bottom-bar fixe, hauteur **62px**, fond `rgba(18,12,8,0.95)`, bordure haute or 0.15 d'opacité, `justify-around`. Pour chaque lien : icône Lucide (Home, UtensilsCrossed, Info, MapPin) 20px stroke 1.5 + label uppercase 10px semibold letter-spacing `0.08em`. État actif : couleur or + un point or de 3×3px en haut.

Liens utilisent `<Link to="..." activeProps={{ style: { color: "#C9A55A" } }}>` de `@tanstack/react-router`. Pour Home, ajouter `activeOptions={{ exact: true }}`.

---

## 4. FOOTER (`SiteFooter.tsx`)

Fond `#0A0603`, bordure haute or 0.12, padding `64px 24-48px`, `pb-28 md:pb-16` (laisse de la place pour la bottom-bar mobile).

3 colonnes (`md:grid-cols-3`, gap 48px) :
1. **Brand** : "La Terrazza" en Cormorant or 22px, baseline italique grège « L'Italie sur votre terrasse à Lomé », puis adresse + horaires (icônes MapPin/Clock 12px stroke 1.5).
2. **Navigation** : eyebrow 9px "Navigation", liens Menu / À propos / Contact / Réserver (13px, hover ivoire).
3. **Nous suivre** : eyebrow 9px, icônes Instagram / Facebook / MessageCircle (WhatsApp) / Phone, hover or (WhatsApp hover vert).

Bas : ligne `border-top` or 0.1, copyright 10px grège-dim : `© 2025 La Terrazza · Rue 86, Tokoin Wuiti, Lomé, Togo`.

Liens externes :
- WhatsApp : `https://wa.me/22892681313`
- Instagram : `https://instagram.com/la_terrazza_resto`
- Facebook : `https://facebook.com/restaurantlaterrazzalome`
- Tel : `tel:+22892681313`

---

## 5. ROOT (`src/routes/__root.tsx`)

`createRootRouteWithContext<{ queryClient: QueryClient }>()` avec :
- `head` : charset utf-8, viewport, title `"La Terrazza — Fine Dining Italien à Lomé"`, description, og:title/og:description/og:type, link stylesheet vers `../styles.css?url`.
- `shellComponent` : html lang="fr", `<HeadContent />` dans head, `<Scripts />` à la fin du body.
- `component` : `<QueryClientProvider><SiteNav /><main className="md:pt-[68px]"><Outlet/></main><SiteFooter/></QueryClientProvider>`.
- `notFoundComponent` : page 404 centrée, "404" en Cormorant 7xl or, "Page introuvable" italique ivoire, bouton outline or "Retour à l'accueil".
- `errorComponent` : reçoit `{ error, reset }`, utilise `useRouter()` pour `router.invalidate()` puis `reset()` au clic sur "Réessayer".

---

## 6. PAGE D'ACCUEIL `/` (`routes/index.tsx`)

Background global `#120C08`. **Six sections** dans cet ordre exact :

### 6.1 HERO (h-100svh)
- Image plein écran (Unsplash photo `1414235077428-338989a2e8c0`, query `?w=1920&q=80`) avec classe `img-cinematic` et `object-cover`.
- Overlay : `linear-gradient(180deg, rgba(18,12,8,0.3) 0%, rgba(18,12,8,0.1) 40%, rgba(18,12,8,0.75) 85%, rgba(18,12,8,1) 100%)`.
- Wrapper avec classe `grain` (overlay bruit SVG) et `-mt-0 md:-mt-[68px]` pour passer derrière le header.
- Contenu centré (z-10) :
  1. Eyebrow `Tokoin Wuiti · Lomé, Togo` (anim-fade-in delay 200ms)
  2. H1 **"La Terrazza"** — Cormorant 52/96px font-light, ivoire, letter-spacing -0.03em (anim-fade-up delay 400ms)
  3. Sous-titre italique or 20/24px **"L'Italie sur votre terrasse"** (anim-fade-up delay 700ms)
  4. Bouton outline or "Découvrir le menu" → `/menu` (anim-fade-up delay 900ms)
- Chevron-down or 20px stroke 1.5 en bas centre, `anim-bounce-down`, opacity 0.6.

### 6.2 STORY (fond `#1E140E`, py-24/32)
Grid 2 colonnes desktop. À gauche : eyebrow "Notre histoire", h2 italique 36/52px **« Deux mondes,<br/>une terrasse »**, paragraphe grège 15px (texte tel quel — voir ci-dessous), divider or 12×1px, puis 3 stats Cormorant 28-32px or : `8.5/10 / Note`, `10–23h / Tous les jours`, `2 / Espaces`.

Texte du paragraphe :
> À Tokoin Wuiti, La Terrazza réunit la générosité de la cuisine italienne authentique et la chaleur d'une soirée togolaise. Pizzas au feu de bois, pâtes fraîches, grillades — servies sur notre terrasse à ciel ouvert ou dans notre salle climatisée. Une cuisine du temps long, à savourer sans hâte.

À droite : image Unsplash `1559329007-40df8a9345d8`, hauteur 500px, `object-cover img-cinematic`, **clipPath en parallélogramme** : `polygon(0 4%, 100% 0%, 100% 96%, 0 100%)`, hover scale 1.02 (transition 700ms).

### 6.3 SIGNATURES (py-24/32)
Eyebrow "Nos signatures", h2 italique 36/56px **« Ce qui nous définit »**.

Grid 3 colonnes (gap `0.5` = 2px), chaque carte aspect 3/4, fond `#1E140E`, radius 4px, overflow hidden, group :
1. **Pizza Margherita** — catégorie "Pizzas" — "Tomate San Marzano, mozzarella fior di latte, basilic" — `7 500 FCFA` — img Unsplash `1513104890138-7c749659a591`
2. **Spaghetti Carbonara** — "Pâtes" — "Pancetta, œuf, pecorino romano, poivre noir" — `8 500 FCFA` — img `1621996346565-e3dbc646d9a9` — **badge "Chef's choice"** terracotta en haut à droite (uppercase 9px letter-spacing 0.1em)
3. **Entrecôte grillée** — "Grillades" — "Pièce 300g, chimichurri, pommes de terre rôties" — `14 500 FCFA` — img `1558030006-450675393462`

Chaque carte : image absolue plein cadre + overlay gradient `linear-gradient(to top, rgba(18,12,8,0.95) 0%, rgba(18,12,8,0.3) 50%, transparent 100%)`, contenu en bas (catégorie or 9px uppercase letter-spacing 0.2em, nom Cormorant 24px semibold ivoire, description 13px grège line-clamp-2, prix 17px semibold or). Hover : image scale 1.06 (transition 700ms).

### 6.4 GALLERY (fond `#0E0A06`, py-24/32)
Eyebrow "Galerie", h2 italique **« L'atmosphère »**. Grid 2 colonnes (gap 6px). Gauche : grande image 500px (`1552566626-52f8b828add9`). Droite : 2 images empilées 247px chacune (`1551024709-8f23befc6f87` cocktail, `1571877227200-a0d98ea607e9` dessert). Toutes en `img-cinematic`, hover scale 1.03 (500ms). Sous : bouton outline grège "Voir tous les moments" → Instagram.

### 6.5 RESERVATION CTA (py-32, classe `grain`)
Background `linear-gradient(135deg, #1E140E 0%, #2D1A0E 50%, #1A1008 100%)`. Centré max-w-2xl :
- Trait or 80×1px en haut
- Eyebrow "Réservation"
- H2 Cormorant font-light italic 44/64px **« Réservez votre table »**
- Sous-titre grège 15px : `Terrasse ou salle climatisée · Événements et privatisations` + saut de ligne + `+228 92 68 13 13`
- 2 boutons côte à côte (sm:flex-row) :
  - **Réserver via WhatsApp** — fond or, texte obsidian, padding 16/48px, 13px bold, icône MessageCircle 16px → `wa.me/22892681313`
  - **Voir le menu** — outline or 0.5, grège, → `/menu`

### 6.6 TESTIMONIALS (py-24/32)
Eyebrow "Témoignages", h2 italique **« Ce qu'ils en disent »**. Grid 3 cartes (md:grid-cols-3, gap 24px) :
- Fond `#1E140E`, bordure GAUCHE `2px solid #C9A55A`, padding 32px, hover translate -4px (300ms)
- Citation Cormorant italique 20px ivoire entre guillemets droits `"..."`
- Auteur uppercase 12px or letter-spacing 0.1em
- Lieu/année 11px grège

Citations :
1. « La meilleure pizza de Lomé, dans un cadre qui donne l'impression d'être en vacances à Amalfi. » — **Kofi A.** — Lomé · 2025
2. « Terrasse sublime le soir, service attentionné, pasta parfaite. On y revient chaque semaine. » — **Sarah M.** — Abidjan · 2025
3. « L'endroit idéal pour nos dîners d'affaires. Élégant, calme, et la cuisine est vraiment au niveau. » — **James T.** — Lagos · 2025

Meta page d'accueil : title `La Terrazza — L'Italie sur votre terrasse à Lomé`, description `Fine dining italien à Tokoin Wuiti, Lomé. Pizzas au feu de bois, pâtes maison, grillades, terrasse et salle climatisée.`

---

## 7. PAGE `/about`

Fond obsidian, max-w-3xl centré, py-20/32.
- Eyebrow "À propos"
- H1 Cormorant font-light 44/72px : `Une terrasse,<br/><em italique or>deux civilisations.</em>`
- 3 paragraphes 16px grège line-height 1.8 (texte tel que ci-dessous)
- Blockquote Cormorant italique 28/38px or, padding-left 24px, border-left 2px or :
  > « Bien manger, c'est honorer ses invités. C'est tout ce que nous savons faire. »
- 3 stats (Cormorant 24px or + label 12px grège) sur grid 2/3 cols, séparées par border-top or 0.15 :
  - `2 espaces` / Terrasse + salle climatisée
  - `10h–23h` / Sept jours sur sept
  - `100%` / Recettes maison

Paragraphes :
1. La Terrazza est née d'une conviction simple : à Lomé, l'art de recevoir mérite la même attention que celui de cuisiner. Au cœur de Tokoin Wuiti, nous avons imaginé un lieu où les codes de la grande cuisine italienne — pâte longuement levée, sauces mijotées, ingrédients soigneusement sélectionnés — se déploient dans la chaleur d'une nuit togolaise.
2. Notre terrasse, ouverte à la brise du soir, accueille les dîners qui s'éternisent. Notre salle climatisée, plus intime, abrite les déjeuners d'affaires et les rendez-vous discrets. Deux atmosphères, une même cuisine, un même service.
3. Le four à bois fonctionne sept jours sur sept. Les pâtes sont travaillées chaque matin. Les grillades, marinées la veille. Et chaque soir, les bougies s'allument à la même heure — celle où la lumière dorée du Togo descend lentement sur la table.

---

## 8. PAGE `/contact`

Max-w-5xl, py-20/32. H1 Cormorant 44/72px : `Venez nous <em italique or>retrouver</em>`.

Grid 2 colonnes (md:grid-cols-2, gap 40px) :
- **Carte Coordonnées** (fond `#1E140E`, radius 4px, padding 32px) avec h2 Cormorant 24px or "Coordonnées", puis 3 blocs flex (icône or 18px stroke 1.5 + eyebrow 11px uppercase letter-spacing 0.15em + valeur ivoire) :
  - **Adresse** : Rue 86, Tokoin Wuiti / Lomé, Togo
  - **Horaires** : 10h00 – 23h00 / 7 jours sur 7
  - **Téléphone** : `+228 92 68 13 13` (lien tel:)
  - Sous-bloc séparé par border-top or 0.15 : icônes Instagram + Facebook
  - Bouton WhatsApp vert (fond `#25D366`, blanc, padding 16px, 13px bold, radius 2) "Écrire sur WhatsApp"
- **Carte Map** : iframe Google Maps `https://www.google.com/maps?q=Tokoin+Wuiti,+Lom%C3%A9,+Togo&output=embed`, hauteur 460px, radius 4px, **filtre `invert(0.9) hue-rotate(180deg) brightness(0.85)`** pour un rendu sombre.

---

## 9. STORE LOCAL (`src/lib/store.ts`)

Définir et exporter ces types/fonctions :

```ts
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
```

`DEFAULT_DATA` :
- restaurant : name "La Terrazza", tagline "L'Italie sur votre terrasse à Lomé", whatsapp "+22892681313", address "Rue 86, Tokoin Wuiti, Lomé, Togo", hours "10h00 – 23h00, 7j/7", instagram + facebook urls.
- 8 catégories ordonnées : Antipasti, Pizzas, Pâtes, Plats Principaux, Grillades, Desserts, Cocktails, Boissons.
- 10 items (Margherita 7500, Quattro Stagioni 9500, Diavola 9000, Carbonara 8500, Tagliatelles Bolognaise 8800, Burrata des Pouilles 7000, Entrecôte 14500, Tiramisu 4500, Spritz Aperol 4500, Eau minérale 1500).

Fonctions :
- `getRestaurantData()` lit `localStorage["restaurantData"]` ou retourne DEFAULT_DATA. SSR-safe (`typeof window === "undefined"` → DEFAULT_DATA).
- `saveRestaurantData(data)` : write + dispatch `new StorageEvent("storage", { key })` pour synchroniser les onglets ouverts.
- `getOrders()` / `saveOrders()` : idem avec clé `legrm_orders`.
- `formatPrice(p)` : `new Intl.NumberFormat("fr-FR").format(p) + " FCFA"`.

---

## 10. PAGE MENU (`components/MenuPage.tsx`, montée par `/menu` et `/menu/scan`)

Composant unique paramétré par `scanMode: boolean`. Les deux routes :
```tsx
// /menu        → <MenuPage scanMode={false} />
// /menu/scan   → <MenuPage scanMode={true} />
```

### Layout
1. **Mini-hero** 40vh : image `1414235077428-338989a2e8c0?w=1600&q=80` cinematic, overlay gradient vers obsidian, eyebrow `"La carte"` (ou `"Table {n}"` en scanMode), h1 Cormorant 44/64px font-light "Notre menu".
2. **Sticky cat-nav** (top 0 mobile / top 68px desktop, h 52px, fond `#1E140E`, scroll horizontal sans scrollbar) : pour chaque catégorie, un bouton pill (radius 20px, padding 8/16px, 10px bold uppercase letter-spacing 0.14em). Actif : fond or, texte obsidian. Inactif : transparent, texte grège. Cliquer = `scrollIntoView({ behavior: "smooth", block: "start" })` sur la section correspondante.
3. **Bloc suivi de commande** (scanMode + commande active uniquement) — voir §10.3.
4. **Sections** par catégorie (max-w-5xl, space-y-14) : h2 italique Cormorant 32/44px ivoire, puis liste verticale d'items.

### 10.1 Carte item (fond `#1E140E`, radius 8, padding 16, hover translateY -2px)
Layout flex md:row : à gauche carré 120×120 (180h mobile) avec image cinematic OU icône `UtensilsCrossed` 40px grège (si pas d'image). Si `!available` : overlay « INDISPONIBLE » uppercase 10px letter-spacing 0.15em sur fond `rgba(45,26,14,0.85)`. À droite : nom Cormorant 20px semibold ivoire, description 13px grège line-clamp-2, et en bas justify-between : prix or 16px bold + bouton(s).

**Bouton add** : cercle 36×36 fond or, icône Plus 16px stroke 1.5 obsidian.
**Quand l'item est dans le panier** : groupe de 3 (Minus outline or 36×36 / quantité or 15px / Plus or 36×36).
Si non disponible : pas de bouton.

### 10.2 Cart FAB + Drawer
- FAB cercle 56×56 or, icône `ShoppingCart` 24px obsidian, position fixed `right-5`, `bottom-86px` (laisse de la place à la bottom-bar mobile) — sauf en scanMode (`bottom-24`). Badge terracotta 22×22 en haut-droite avec le nombre d'items.
- Drawer : overlay noir 70%, panneau `anim-slide-right`. Desktop : `right-0 top-0 bottom-0 w-[420px]`. Mobile : `inset-x-0 bottom-0 max-h-85vh`. Fond `#1E140E`, radius `12px 12px 0 0` (mobile).
  - Header : "Votre commande" Cormorant 24px + bouton X grège.
  - Body : ligne par item (fond `#120C08`, radius 6, padding 12) avec nom + sous-prix or, contrôles Minus/qty/Plus + Trash.
  - Footer : textarea 3 lignes "Note pour la cuisine (allergies, cuisson…)", total or 18px bold, bouton WhatsApp vert plein largeur "Commander via WhatsApp" (icône MessageCircle).

### 10.3 Mode scan — modal table (NON dismissable)
À l'arrivée sur `/menu/scan` sans `localStorage["tableNumber"]`, afficher un modal plein écran (z-60, fond noir 0.85) centré :
- Card `#1E140E` radius 12, padding 32, max-w-sm, ombre dramatique
- Icône `Hash` 40px or
- H2 Cormorant italique 28px "Votre numéro de table ?"
- Texte grège "Entrez le numéro indiqué sur votre table"
- Input grand format (52px, centré, Cormorant 20px bold), Enter ou bouton "Confirmer" valide
- Au confirm : `localStorage.setItem("tableNumber", n)` puis le modal disparaît.
- **Pas de bouton fermer** : c'est un gate d'entrée.

### 10.4 Mode scan — création de commande + suivi
À la confirmation panier en scanMode : créer un objet `Order` (id `order_${Date.now()}`, status "pending"), l'ajouter via `saveOrders([...getOrders(), order])`, stocker l'id dans `localStorage["legrm_last_order_id"]`. Puis ouvrir WhatsApp avec un message du type :
```
Commande La Terrazza — Table 7 :
- 2× Pizza Margherita (15 000 FCFA)
- 1× Spritz Aperol (4 500 FCFA)

Note : sans olives

Total : 19 500 FCFA
```

En mode public (`/menu`), le message est plus simple : "Bonjour La Terrazza, je souhaite commander : ...".

**Bloc suivi** affiché tant qu'il y a un `currentOrderId` :
- Polling toutes les 3s + écouteur `storage` qui relit l'ordre et synchronise `currentStatus`.
- Card avec border-left 3px coloré, icône + label selon status :
  - `pending` → Clock grège, "En attente de la cuisine"
  - `preparing` → Flame or, "En préparation…"
  - `ready` → BellRing vert, "Votre commande est prête !" + classe `pulse-ready`
  - `served` → CheckCircle vert, "Commande servie · Bon appétit !" + bouton outline or "Nouvelle commande" qui efface `legrm_last_order_id`.

---

## 11. PAGE `/admin` (mot de passe `terrazza2025`)

Meta robots `noindex,nofollow`. **Page UI claire** (fond `#F8F9FA`, texte `#1A1A1A`) — contraste avec le site principal sombre. Couleur d'accent : `#1E3A5F` (bleu nuit), destructive `#A63D1F`.

### Login
Card centré sur fond obsidian, Cormorant 28px or "Admin", "Accès restreint" 12px grège, input password (h 44, fond `#120C08`, border or 0.3, ivoire), bouton "Accéder" or 11px bold. Erreur en terracotta. Au succès : `localStorage["adminAuth"] = "true"`.

### Dashboard
Header blanc 56px : "La Terrazza · Admin", 4 onglets pill (Menu / Catégories / Settings / Export), bouton "Déconnexion" terracotta avec icône LogOut.

**Tab Menu** : pour chaque catégorie, une card blanche avec liste des items (nom · prix gris, description tronquée), checkbox "Dispo" qui toggle `available`, bouton crayon (édition modal), bouton trash (terracotta, confirm avant suppression). Bouton "+ Ajouter" en haut de chaque catégorie crée un item vide à éditer.

**Modal édition item** : overlay noir 50%, card blanche centrée. Champs : Nom (input), Description (textarea 2 lignes), Prix FCFA (number), Catégorie (select), Image URL (optionnel). Boutons Annuler / Enregistrer (bleu nuit + icône Save).

**Tab Catégories** : input "Nouvelle catégorie" + bouton +. Liste avec input renommage, compteur "n plats", flèches Up/Down (réordonne via tableau d'ordre), trash (cascade : supprime aussi les items).

**Tab Settings** : champs name / tagline / whatsapp / address / hours / instagram / facebook éditables, bouton Enregistrer.

**Tab Export** : bouton "Copier la configuration JSON" (`navigator.clipboard.writeText(JSON.stringify(data, null, 2))` + alert), bouton "Réinitialiser aux données par défaut" (confirm), `<pre>` qui affiche le JSON complet (max-h 384, scroll).

Toute mutation appelle `saveRestaurantData(d)` → propage via `storage` event vers les autres onglets/routes.

---

## 12. PAGE `/cuisine` (mot de passe `cuisine2025`)

Meta robots noindex. Fond obsidian, ivoire.

### Login
Identique à `/admin` mais titre "Cuisine".

### Dashboard brigade
**Topbar fixe** 58px (fond `#0A0603`, border bas or 0.15) :
- Gauche : "CUISINE" 11px bold uppercase or letter-spacing 0.18em
- Centre : horloge Cormorant 24px or, format `HH:MM`, mise à jour chaque seconde
- Droite : pill terracotta « N actifs » (pending+preparing), bouton Archive (archive les "served" > 2h), bouton Logout.

**Kanban 4 colonnes** (mobile 2x2, lg:grid-cols-4), border droite `#2D1A0E` :
| Colonne | Status | Couleur | Icône |
|---|---|---|---|
| En attente | pending | `#A63D1F` | Clock |
| En préparation | preparing | `#C9A55A` | Flame |
| Prêt | ready | `#25D366` | BellRing |
| Servi | served | `#4A4035` | CheckCircle |

Header de colonne sticky (top 58px), fond `#0E0A06`, label 12px bold uppercase letter-spacing 0.12em coloré, compteur à droite.

**Card commande** (fond `#1A110A`, border-left 3px couleur colonne, radius 4, padding 16) :
- Tête : `T{tableNumber}` Cormorant 28px semibold or à gauche ; à droite minutes écoulées :
  - 0–9 min : grège
  - 10–19 min : or + icône AlertCircle 12px
  - ≥ 20 min : terracotta + icône AlertTriangle 12px
- Liste items en ivoire 13px : `2× Pizza Margherita`
- Si note : bloc fond `#2D1A0E` radius 3 padding 8, icône AlertCircle or + texte italique grège 12px.
- Bouton d'action plein largeur 44px selon status :
  - pending → "Prendre en charge" (bg terracotta, fg ivoire) → preparing
  - preparing → "Commande prête" (bg vert WhatsApp, fg obsidian) → ready
  - ready → "Marquer servie" (bg `#2D1A0E`, fg grège) → served
  - served → pas de bouton, opacity 0.4 sur la card.
- Si carte nouvelle (apparue depuis la dernière update) : classe `anim-slide-right` (one-shot, supprimer l'id du Set après 700ms).

**Détection nouvelles commandes** (toutes les 2s, et sur événement `storage`) : compare aux ids connus. Pour chaque nouvelle commande :
- Joue un **double bip** (`AudioContext`, sinusoïde 880Hz puis 1100Hz, gain 0.3 → 0.001 sur 400ms, le second bip déclenché à +250ms)
- Push une toast (max 3 visibles, top-[68px] right-4) : « Nouvelle commande · Table N », icône UtensilsCrossed or, border-left or, classe `anim-toast-in`, auto-dismiss 5s.

`setStatus(id, status)` met à jour `statusUpdatedAt` et appelle `saveOrders` (synchronise les onglets/clients via `storage`).
`archive()` : supprime les "served" dont `statusUpdatedAt < now - 2h`.

---

## 13. CONVENTIONS & PIÈGES À ÉVITER

1. **Couleurs en dur acceptées dans ce projet** : malgré la règle générale, ce site utilise massivement des hex inline (`style={{ background: "#1E140E" }}`) parce que les tokens existent en parallèle pour les composants shadcn. Ne refactore pas en classes Tailwind sémantiques sauf demande explicite.
2. **TanStack Router** : imports depuis `@tanstack/react-router`, jamais `react-router-dom`. Pas de slash final dans les paths. `useRouter()` est un hook standalone, pas `Route.useRouter()`.
3. **Routes flat** : `menu.scan.tsx` (pas de dossier `menu/scan.tsx`).
4. **Ne pas éditer `routeTree.gen.ts`** — auto-généré.
5. **SSR-safe** : tous les accès `localStorage` / `window` sont gardés par `typeof window !== "undefined"`.
6. **Synchronisation multi-onglets** : utiliser `window.dispatchEvent(new StorageEvent("storage", { key }))` après chaque write, et écouter `"storage"` sur les pages qui consomment (Menu, Cuisine, Admin).
7. **Polling cuisine** : 2 secondes. **Polling suivi commande client** : 3 secondes.
8. **Mots de passe** : `terrazza2025` (admin), `cuisine2025` (cuisine) — à changer avant prod.
9. **Le SiteNav et le SiteFooter se masquent** sur `/admin`, `/cuisine`, `/menu/scan`. La page `/menu` (publique) garde nav + footer.
10. **Grain texture** : pseudo-élément SVG inline en data-uri, opacity 0.04, jamais d'image externe.
11. **Toutes les images** ont la classe `.img-cinematic` (filtre brightness 0.72 / saturate 1.12 / contrast 1.06).

---

## 14. URLS DES IMAGES UNSPLASH (placeholders)

À remplacer plus tard par de vraies photos du restaurant.

| Variable | URL |
|---|---|
| HERO_IMG | `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80` |
| MENU_HERO | `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80` |
| STORY_IMG | `https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&q=80` |
| PIZZA_IMG | `https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80` |
| PASTA_IMG | `https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&q=80` |
| GRILL_IMG | `https://images.unsplash.com/photo-1558030006-450675393462?w=900&q=80` |
| GAL_BIG | `https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1400&q=80` |
| GAL_COCKTAIL | `https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=900&q=80` |
| GAL_DESSERT | `https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&q=80` |

---

## 15. CRITÈRE D'ACCEPTATION

Le site est fini quand :
- [ ] `/` affiche les 6 sections dans l'ordre, animations chorégraphiées au load.
- [ ] La nav desktop a un underline animé doré au hover ; la bottom-bar mobile montre l'état actif avec un point.
- [ ] `/menu` permet d'ajouter au panier, d'ouvrir un drawer, d'envoyer la commande sur WhatsApp `+22892681313`.
- [ ] `/menu/scan` bloque l'utilisateur sur un modal "numéro de table" non dismissable, puis crée un Order qui apparaît instantanément sur `/cuisine` (autre onglet).
- [ ] `/cuisine` joue 2 bips et affiche une toast à chaque nouvelle commande, le client voit le statut changer en moins de 3 secondes (Prêt = pulse vert).
- [ ] `/admin` permet d'ajouter/éditer/supprimer plats et catégories, change le menu en temps réel sur les autres onglets.
- [ ] Aucune erreur TypeScript, aucun import non résolu, aucune fonte fallback à l'écran.

---

**Construis tout cela en une seule passe, sans rien omettre. Respecte les hex, les pixels, les délais d'animation, les textes français à la lettre.**
