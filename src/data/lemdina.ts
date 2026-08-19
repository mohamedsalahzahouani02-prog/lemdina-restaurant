export const PHONE_DISPLAY = "55 113 333";
export const PHONE_TEL = "tel:55113333";
export const FACEBOOK = "https://www.facebook.com/lemdina.lac/";

export const NAV_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Notre cuisine", href: "#cuisine" },
  { label: "Menu", href: "#menu" },
  { label: "Galerie", href: "#galerie" },
  { label: "Avis", href: "#avis" },
  { label: "Contact", href: "#contact" },
];

export const SPECIAL_MENU = [
  {
    title: "Entrées",
    items: ["Trio de salades", "Entrées chaudes"],
  },
  {
    title: "Choix de suite",
    items: [
      "Couscous au Mérou ou Osben",
      "Riz aux fruits secs",
      "Koucha Veaux",
      "Filet de veau grillé",
      "Macaroni fruits de mer ou veau",
      "Poisson grillé",
      "Poulet farci",
      "Kebab veaux",
      "Mloukhia",
      "Madfouna",
    ],
  },
  {
    title: "Dessert",
    items: ["Corbeille de fruits de saison", "Assida Zgougou", "Thé à la menthe ou Café classique"],
  },
];

export type MenuItem = { name: string; description?: string; price: string };
export type MenuCategory = { id: string; label: string; items: MenuItem[] };

export const MENU: MenuCategory[] = [
  {
    id: "cafes-classiques",
    label: "Cafés classiques",
    items: [
      { name: "Espresso", price: "8.000 DT" },
      { name: "Café Macchiato", price: "9.000 DT" },
      { name: "Lattè Macchiato", price: "10.000 DT" },
      { name: "Café Americano", price: "9.000 DT" },
      { name: "Cappuccino", price: "10.000 DT" },
    ],
  },
  {
    id: "cafes-speciaux",
    label: "Cafés spéciaux",
    items: [
      {
        name: "Macchiato au choix",
        description: "Chocolat, Caramel, Caramel beurre salé, Noisette, Nutella",
        price: "11.000 DT",
      },
      {
        name: "Frappuccino au choix",
        description: "Noisette, Caramel, Chocolat, Café",
        price: "12.000 DT",
      },
      { name: "Café Turc", price: "10.000 DT" },
      { name: "Café Viennois", price: "11.000 DT" },
    ],
  },
  {
    id: "nespresso",
    label: "Nespresso",
    items: [
      { name: "Espresso", price: "10.000 DT" },
      { name: "Café Macchiato", price: "11.000 DT" },
      { name: "Lattè Macchiato", price: "12.000 DT" },
      { name: "Americano", price: "11.000 DT" },
      { name: "Macchiato au choix", price: "11.000 DT" },
      { name: "Cappuccino", price: "12.000 DT" },
    ],
  },
  {
    id: "chocolats",
    label: "Chocolats",
    items: [
      { name: "Chocolat chaud", price: "6.500 DT" },
      { name: "Chocolat au lait", price: "5.500 DT" },
      { name: "Chocolat Liégeois", price: "8.000 DT" },
      { name: "Nutella Glacé", price: "8.500 DT" },
    ],
  },
  {
    id: "thes",
    label: "Thés",
    items: [
      { name: "Thé vert à la menthe", price: "5.000 DT" },
      { name: "Thé vert aux amandes", price: "7.000 DT" },
      { name: "Thé vert aux pignons", price: "8.000 DT" },
      { name: "Thé vert glacé", price: "6.000 DT" },
      { name: "Thé infusion au choix", price: "6.500 DT" },
    ],
  },
  {
    id: "boissons",
    label: "Boissons",
    items: [
      { name: "Eau plate Safia", price: "4.500 / 7.000 DT" },
      { name: "Eau gazeuse Garci", price: "4.500 / 7.000 DT" },
      { name: "Perrier", price: "7.000 DT" },
      { name: "Sodas & pétillantes", price: "6.000 / 12.000 DT" },
      { name: "Boissons énergétiques", price: "7.000 DT" },
    ],
  },
  {
    id: "jus-frais",
    label: "Jus frais",
    items: [
      { name: "Citronnade", price: "10.000 DT" },
      { name: "Citronnade à la menthe fraîche", price: "11.000 DT" },
      { name: "Jus de fraise", price: "15.000 DT" },
    ],
  },
  {
    id: "sandwichs",
    label: "Sandwichs",
    items: [
      { name: "Sandwich Thon", price: "9.500 DT" },
      { name: "Sandwich Merguez", price: "11.000 DT" },
      { name: "Sandwich Escalope", price: "11.000 DT" },
      { name: "Sandwich Jambon", price: "11.000 DT" },
      { name: "Baguette Farcie", price: "12.000 DT" },
    ],
  },
  {
    id: "pizzas",
    label: "Pizzas",
    items: [
      { name: "Marguerite", price: "10.000 DT" },
      { name: "Neptune", price: "14.000 DT" },
      { name: "Reine", price: "13.000 DT" },
      { name: "Végétarienne", price: "13.000 DT" },
      { name: "Fruits de Mer", price: "16.500 DT" },
      { name: "4 Fromages", price: "15.000 DT" },
    ],
  },
  {
    id: "gaufres",
    label: "Gaufres",
    items: [
      { name: "Gaufre Nutella", price: "8.000 DT" },
      { name: "Gaufre Nutella Banane", price: "9.500 DT" },
      { name: "Gaufre Nutella Amandes", price: "9.500 DT" },
      { name: "Gaufre Nutella Fruits Frais", price: "9.500 DT" },
    ],
  },
  {
    id: "crepes",
    label: "Crêpes",
    items: [
      { name: "Crêpe Sucre Citron", price: "7.000 DT" },
      { name: "Crêpe Chocolat", price: "9.000 DT" },
      { name: "Crêpe Miel", price: "9.000 DT" },
      { name: "Crêpe Nutella", price: "8.000 DT" },
      { name: "Crêpe Nutella Banane", price: "9.500 DT" },
      { name: "Crêpe Nutella Amandes", price: "9.500 DT" },
      { name: "Crêpe Nutella Fruits Frais", price: "9.500 DT" },
    ],
  },
  {
    id: "chicha",
    label: "Chicha",
    items: [
      { name: "Chicha Classique", price: "13.000 DT" },
      { name: "Chicha en Verre", price: "18.000 DT" },
      { name: "Chicha Menu Lemdina", price: "50.000 DT" },
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Rawan Aladdin",
    quote:
      "Starting from their lovely hospitality to their lovely tasty food!! I would absolutely recommend this restaurant! For their quality of hospitality and taste!!",
  },
  {
    name: "Ismé Ladj",
    quote:
      "Une bonne adresse pour tester la cuisine locale. J'ai beaucoup aimé leurs assortiments d'entrées et agréablement surprise par le couscous au poisson. Salle très spacieuse et calme sans musique. Personnel accueillant et au petit soin.",
  },
  {
    name: "Bérangère M",
    quote:
      "Menu unique pour découvrir la cuisine locale. C'est bon et très très copieux. Le couscous au poisson est vraiment excellent.",
  },
  {
    name: "Sofiene Lahdheri",
    quote:
      "The location is good. Tasty food presented by great service. Perfect for taking foreigners to try Tunisian dishes.",
  },
];

export const SERVICES = [
  "Petit déjeuner",
  "Déjeuner",
  "Dîner",
  "Traiteur",
  "Desserts",
  "Service à table",
  "Réservations",
  "Plats halal",
  "Café",
  "Toilettes",
  "Parking gratuit",
  "Parking facile",
  "Paiement par carte",
  "Accessible fauteuil roulant",
];

export const HOURS = [
  { day: "Lundi", time: "08:00 – 22:00" },
  { day: "Mardi", time: "08:00 – 22:00" },
  { day: "Mercredi", time: "08:00 – 22:00" },
  { day: "Jeudi", time: "08:00 – 22:00" },
  { day: "Vendredi", time: "08:00 – 23:00", highlight: true },
  { day: "Samedi", time: "08:00 – 22:00" },
  { day: "Dimanche", time: "Fermé", closed: true },
];
