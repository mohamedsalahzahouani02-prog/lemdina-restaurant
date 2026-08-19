import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as useMotionValueEvent, i as useScroll, n as useReducedMotion, r as useTransform, s as AnimatePresence, t as useInView } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { S as Accessibility, _ as ChevronRight, a as Sparkles, b as ArrowRight, c as Quote, d as MapPin, f as Instagram, g as CircleParking, h as Clock, i as Star, l as Phone, m as Facebook, n as X, o as Soup, p as HandHeart, r as UtensilsCrossed, s as Sofa, t as ZoomIn, u as Menu, v as ChevronLeft, x as ArrowLeft, y as CarFront } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BoyQQkgv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHONE_DISPLAY = "55 113 333";
var PHONE_TEL = "tel:55113333";
var FACEBOOK = "https://www.facebook.com/lemdina.lac/";
var NAV_LINKS = [
	{
		label: "Accueil",
		href: "#accueil"
	},
	{
		label: "Notre cuisine",
		href: "#cuisine"
	},
	{
		label: "Menu",
		href: "#menu"
	},
	{
		label: "Galerie",
		href: "#galerie"
	},
	{
		label: "Avis",
		href: "#avis"
	},
	{
		label: "Contact",
		href: "#contact"
	}
];
var SPECIAL_MENU = [
	{
		title: "Entrées",
		items: ["Trio de salades", "Entrées chaudes"]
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
			"Madfouna"
		]
	},
	{
		title: "Dessert",
		items: [
			"Corbeille de fruits de saison",
			"Assida Zgougou",
			"Thé à la menthe ou Café classique"
		]
	}
];
var MENU = [
	{
		id: "cafes-classiques",
		label: "Cafés classiques",
		items: [
			{
				name: "Espresso",
				price: "8.000 DT"
			},
			{
				name: "Café Macchiato",
				price: "9.000 DT"
			},
			{
				name: "Lattè Macchiato",
				price: "10.000 DT"
			},
			{
				name: "Café Americano",
				price: "9.000 DT"
			},
			{
				name: "Cappuccino",
				price: "10.000 DT"
			}
		]
	},
	{
		id: "cafes-speciaux",
		label: "Cafés spéciaux",
		items: [
			{
				name: "Macchiato au choix",
				description: "Chocolat, Caramel, Caramel beurre salé, Noisette, Nutella",
				price: "11.000 DT"
			},
			{
				name: "Frappuccino au choix",
				description: "Noisette, Caramel, Chocolat, Café",
				price: "12.000 DT"
			},
			{
				name: "Café Turc",
				price: "10.000 DT"
			},
			{
				name: "Café Viennois",
				price: "11.000 DT"
			}
		]
	},
	{
		id: "nespresso",
		label: "Nespresso",
		items: [
			{
				name: "Espresso",
				price: "10.000 DT"
			},
			{
				name: "Café Macchiato",
				price: "11.000 DT"
			},
			{
				name: "Lattè Macchiato",
				price: "12.000 DT"
			},
			{
				name: "Americano",
				price: "11.000 DT"
			},
			{
				name: "Macchiato au choix",
				price: "11.000 DT"
			},
			{
				name: "Cappuccino",
				price: "12.000 DT"
			}
		]
	},
	{
		id: "chocolats",
		label: "Chocolats",
		items: [
			{
				name: "Chocolat chaud",
				price: "6.500 DT"
			},
			{
				name: "Chocolat au lait",
				price: "5.500 DT"
			},
			{
				name: "Chocolat Liégeois",
				price: "8.000 DT"
			},
			{
				name: "Nutella Glacé",
				price: "8.500 DT"
			}
		]
	},
	{
		id: "thes",
		label: "Thés",
		items: [
			{
				name: "Thé vert à la menthe",
				price: "5.000 DT"
			},
			{
				name: "Thé vert aux amandes",
				price: "7.000 DT"
			},
			{
				name: "Thé vert aux pignons",
				price: "8.000 DT"
			},
			{
				name: "Thé vert glacé",
				price: "6.000 DT"
			},
			{
				name: "Thé infusion au choix",
				price: "6.500 DT"
			}
		]
	},
	{
		id: "boissons",
		label: "Boissons",
		items: [
			{
				name: "Eau plate Safia",
				price: "4.500 / 7.000 DT"
			},
			{
				name: "Eau gazeuse Garci",
				price: "4.500 / 7.000 DT"
			},
			{
				name: "Perrier",
				price: "7.000 DT"
			},
			{
				name: "Sodas & pétillantes",
				price: "6.000 / 12.000 DT"
			},
			{
				name: "Boissons énergétiques",
				price: "7.000 DT"
			}
		]
	},
	{
		id: "jus-frais",
		label: "Jus frais",
		items: [
			{
				name: "Citronnade",
				price: "10.000 DT"
			},
			{
				name: "Citronnade à la menthe fraîche",
				price: "11.000 DT"
			},
			{
				name: "Jus de fraise",
				price: "15.000 DT"
			}
		]
	},
	{
		id: "sandwichs",
		label: "Sandwichs",
		items: [
			{
				name: "Sandwich Thon",
				price: "9.500 DT"
			},
			{
				name: "Sandwich Merguez",
				price: "11.000 DT"
			},
			{
				name: "Sandwich Escalope",
				price: "11.000 DT"
			},
			{
				name: "Sandwich Jambon",
				price: "11.000 DT"
			},
			{
				name: "Baguette Farcie",
				price: "12.000 DT"
			}
		]
	},
	{
		id: "pizzas",
		label: "Pizzas",
		items: [
			{
				name: "Marguerite",
				price: "10.000 DT"
			},
			{
				name: "Neptune",
				price: "14.000 DT"
			},
			{
				name: "Reine",
				price: "13.000 DT"
			},
			{
				name: "Végétarienne",
				price: "13.000 DT"
			},
			{
				name: "Fruits de Mer",
				price: "16.500 DT"
			},
			{
				name: "4 Fromages",
				price: "15.000 DT"
			}
		]
	},
	{
		id: "gaufres",
		label: "Gaufres",
		items: [
			{
				name: "Gaufre Nutella",
				price: "8.000 DT"
			},
			{
				name: "Gaufre Nutella Banane",
				price: "9.500 DT"
			},
			{
				name: "Gaufre Nutella Amandes",
				price: "9.500 DT"
			},
			{
				name: "Gaufre Nutella Fruits Frais",
				price: "9.500 DT"
			}
		]
	},
	{
		id: "crepes",
		label: "Crêpes",
		items: [
			{
				name: "Crêpe Sucre Citron",
				price: "7.000 DT"
			},
			{
				name: "Crêpe Chocolat",
				price: "9.000 DT"
			},
			{
				name: "Crêpe Miel",
				price: "9.000 DT"
			},
			{
				name: "Crêpe Nutella",
				price: "8.000 DT"
			},
			{
				name: "Crêpe Nutella Banane",
				price: "9.500 DT"
			},
			{
				name: "Crêpe Nutella Amandes",
				price: "9.500 DT"
			},
			{
				name: "Crêpe Nutella Fruits Frais",
				price: "9.500 DT"
			}
		]
	},
	{
		id: "chicha",
		label: "Chicha",
		items: [
			{
				name: "Chicha Classique",
				price: "13.000 DT"
			},
			{
				name: "Chicha en Verre",
				price: "18.000 DT"
			},
			{
				name: "Chicha Menu Lemdina",
				price: "50.000 DT"
			}
		]
	}
];
var TESTIMONIALS = [
	{
		name: "Rawan Aladdin",
		quote: "Starting from their lovely hospitality to their lovely tasty food!! I would absolutely recommend this restaurant! For their quality of hospitality and taste!!"
	},
	{
		name: "Ismé Ladj",
		quote: "Une bonne adresse pour tester la cuisine locale. J'ai beaucoup aimé leurs assortiments d'entrées et agréablement surprise par le couscous au poisson. Salle très spacieuse et calme sans musique. Personnel accueillant et au petit soin."
	},
	{
		name: "Bérangère M",
		quote: "Menu unique pour découvrir la cuisine locale. C'est bon et très très copieux. Le couscous au poisson est vraiment excellent."
	},
	{
		name: "Sofiene Lahdheri",
		quote: "The location is good. Tasty food presented by great service. Perfect for taking foreigners to try Tunisian dishes."
	}
];
var HOURS = [
	{
		day: "Lundi",
		time: "08:00 – 22:00"
	},
	{
		day: "Mardi",
		time: "08:00 – 22:00"
	},
	{
		day: "Mercredi",
		time: "08:00 – 22:00"
	},
	{
		day: "Jeudi",
		time: "08:00 – 22:00"
	},
	{
		day: "Vendredi",
		time: "08:00 – 23:00",
		highlight: true
	},
	{
		day: "Samedi",
		time: "08:00 – 22:00"
	},
	{
		day: "Dimanche",
		time: "Fermé",
		closed: true
	}
];
function Navbar() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	const { scrollY } = useScroll();
	useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-border/70 bg-background/85 py-3 backdrop-blur-xl" : "border-b border-transparent py-5"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#accueil",
					className: `font-display text-2xl tracking-[0.28em] transition-colors ${scrolled ? "text-foreground" : "text-primary-foreground"}`,
					children: "LEMDINA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Navigation principale",
					className: "hidden items-center gap-7 lg:flex",
					children: NAV_LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: l.href,
						className: `group relative text-[0.8rem] tracking-wide transition-colors ${scrolled ? "text-muted-foreground hover:text-foreground" : "text-primary-foreground/85 hover:text-primary-foreground"}`,
						children: [l.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1 left-0 h-px w-0 bg-terracotta transition-all duration-300 group-hover:w-full" })]
					}, l.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: PHONE_TEL,
						className: `hidden items-center gap-2 rounded-full px-6 py-2.5 text-[0.75rem] tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex ${scrolled ? "bg-primary text-primary-foreground hover:bg-bordeaux/90" : "border border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground hover:text-ink"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5" }), " Appeler"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOpen(true),
						"aria-label": "Ouvrir le menu",
						className: `lg:hidden ${scrolled ? "text-foreground" : "text-primary-foreground"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-6 w-6" })
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			className: "fixed inset-0 z-50 bg-background lg:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-5 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-2xl tracking-[0.28em]",
					children: "LEMDINA"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setOpen(false),
					"aria-label": "Fermer le menu",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex flex-col px-5 pt-6",
				"aria-label": "Navigation mobile",
				children: [NAV_LINKS.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.a, {
					href: l.href,
					onClick: () => setOpen(false),
					initial: {
						opacity: 0,
						y: 16
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						delay: .05 + i * .05,
						duration: .4
					},
					className: "border-b border-border/60 py-4 font-display text-3xl",
					children: l.label
				}, l.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: PHONE_TEL,
					className: "mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm tracking-[0.18em] text-primary-foreground uppercase",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }),
						" ",
						PHONE_DISPLAY
					]
				})]
			})]
		}) : null })]
	});
}
var lemdina_restaurant_default = "/assets/lemdina-restaurant-BkjNkaBi.png";
function Hero() {
	const ref = (0, import_react.useRef)(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
	const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
	const ease = [
		.22,
		1,
		.36,
		1
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "accueil",
		ref,
		className: "relative h-[100svh] min-h-[620px] overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			style: {
				y,
				scale
			},
			className: "absolute inset-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: lemdina_restaurant_default,
					alt: "Façade nocturne du restaurant Lemdina à Tunis, éclairée de violet",
					width: 1920,
					height: 1280,
					className: "h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink/85" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,oklch(0.238_0.017_60/0.55)_100%)]" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			transition: {
				delay: 1.3,
				duration: 1
			},
			className: "absolute inset-x-0 bottom-8 z-10 px-6 text-center text-[0.65rem] tracking-[0.3em] text-primary-foreground/80 uppercase",
			style: { textShadow: "0 1px 10px oklch(0.238 0.017 60 / 0.6)" },
			children: "Cuisine tunisienne • Petit déjeuner • Déjeuner • Dîner"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "bg-cream px-6 py-16 text-center sm:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				initial: {
					opacity: 0,
					scaleX: 0
				},
				whileInView: {
					opacity: 1,
					scaleX: 1
				},
				viewport: { once: true },
				transition: {
					duration: .9,
					ease
				},
				className: "mx-auto block h-px w-32 bg-gold/80",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
				initial: {
					opacity: 0,
					y: 18
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: {
					duration: .9,
					ease
				},
				className: "mx-auto mt-8 max-w-xl text-base leading-relaxed text-ink/90 sm:text-lg",
				children: "L'authenticité de la cuisine tunisienne, dans un cadre chaleureux et élégant."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 18
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: {
					delay: .2,
					duration: .9,
					ease
				},
				className: "mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#menu",
					className: "w-full rounded-full bg-terracotta px-9 py-4 text-center text-[0.75rem] tracking-[0.2em] text-accent-foreground uppercase shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-bordeaux sm:w-auto",
					children: "Découvrir le menu"
				})
			})
		]
	})] });
}
function Reveal({ children, className, delay = 0, y = 28 }) {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		initial: reduce ? { opacity: 0 } : {
			opacity: 0,
			y
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-80px"
		},
		transition: {
			duration: .7,
			delay,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		children
	});
}
function SectionHeading({ eyebrow, title, intro, align = "center" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
		children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: eyebrow
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 text-4xl leading-[1.08] sm:text-5xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `hairline mt-6 block h-px w-24 ${align === "center" ? "mx-auto" : ""}`,
				"aria-hidden": "true"
			}),
			intro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-base leading-relaxed text-muted-foreground",
				children: intro
			}) : null
		]
	});
}
var lemdina_interior_default = "/assets/lemdina-interior-CrqCJJmW.png";
var lemdina_spread_default = "/assets/lemdina-spread-CGJexElG.png";
var HIGHLIGHTS = [
	"Cuisine tunisienne",
	"Produits savoureux",
	"Portions généreuses",
	"Service attentionné",
	"Cadre calme",
	"Accueil chaleureux"
];
function Intro() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "cuisine",
		className: "relative overflow-hidden py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					className: "overflow-hidden rounded-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: lemdina_interior_default,
						alt: "Intérieur élégant du restaurant Lemdina avec lustres et zellige traditionnel",
						loading: "lazy",
						width: 1280,
						height: 960,
						className: "aspect-4/3 w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: .15,
					className: "relative -mt-16 ml-auto w-2/3 overflow-hidden rounded-sm border-4 border-background shadow-lift lg:-mr-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: lemdina_spread_default,
						alt: "Table généreuse de spécialités tunisiennes au restaurant Lemdina",
						loading: "lazy",
						width: 1280,
						height: 960,
						className: "aspect-square w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.05]"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Bienvenue"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-4xl leading-[1.1] sm:text-5xl",
					children: "Bienvenue chez Lemdina"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hairline mt-6 block h-px w-24",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-7 text-lg leading-relaxed text-muted-foreground",
					children: "Lemdina vous invite à découvrir une cuisine tunisienne généreuse et authentique, servie dans un cadre agréable, calme et chaleureux."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2",
				children: HIGHLIGHTS.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					as: "div",
					delay: .06 * i,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 border-b border-border/70 pb-3 text-sm tracking-wide",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-1.5 w-1.5 rotate-45 bg-terracotta",
							"aria-hidden": "true"
						}), h]
					})
				}, h))
			})] })]
		})
	});
}
var CARDS = [
	{
		icon: Soup,
		title: "Cuisine tunisienne",
		text: "Découvrez les saveurs authentiques de la Tunisie."
	},
	{
		icon: HandHeart,
		title: "Hospitalité",
		text: "Un service accueillant et attentionné."
	},
	{
		icon: Sofa,
		title: "Cadre agréable",
		text: "Une salle spacieuse, calme et confortable."
	},
	{
		icon: Sparkles,
		title: "Saveurs généreuses",
		text: "Des plats copieux préparés pour partager un véritable moment de plaisir."
	}
];
function Experience() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-secondary/50 py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "L'expérience",
				title: "Une expérience qui se savoure"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: CARDS.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: .08 * i,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "group h-full border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-terracotta/50 hover:shadow-lift",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex h-12 w-12 items-center justify-center rounded-full border border-terracotta/35 text-terracotta transition-all duration-500 group-hover:bg-terracotta group-hover:text-accent-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, {
									className: "h-5 w-5",
									strokeWidth: 1.4
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-6 text-2xl",
								children: c.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted-foreground",
								children: c.text
							})
						]
					})
				}, c.title))
			})]
		})
	});
}
function SpecialMenu() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative overflow-hidden py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-4xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "La spécialité"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-4xl sm:text-5xl",
						children: "Menu LEMDINA"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 inline-flex items-baseline gap-2 border border-terracotta/40 bg-card px-7 py-3 shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-4xl text-terracotta",
							children: "75 DT"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs tracking-[0.2em] text-muted-foreground uppercase",
							children: "/ personne"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				className: "mt-14",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border border-border bg-card p-8 shadow-soft sm:p-14",
					children: SPECIAL_MENU.map((block, bi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: bi > 0 ? "mt-12" : "",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-center text-xs tracking-[0.32em] text-terracotta uppercase",
								children: block.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hairline mx-auto mt-4 block h-px w-16",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-6 space-y-3 text-center",
								children: block.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
									delay: .03 * i,
									y: 14,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "font-display text-xl leading-snug sm:text-2xl",
										children: item
									})
								}, item))
							})
						]
					}, block.title))
				})
			})]
		})
	});
}
function MenuSection() {
	const [active, setActive] = (0, import_react.useState)(MENU[0].id);
	const category = MENU.find((c) => c.id === active) ?? MENU[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "menu",
		className: "bg-secondary/50 py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Carte",
					title: "Notre carte café & snacking",
					intro: "Cafés, thés, jus frais, sandwichs, pizzas et douceurs — servis toute la journée."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "tablist",
					"aria-label": "Catégories du menu",
					className: "mt-12 -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0",
					children: MENU.map((c) => {
						const isActive = c.id === active;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							role: "tab",
							"aria-selected": isActive,
							onClick: () => setActive(c.id),
							className: `relative shrink-0 snap-start rounded-full border px-5 py-2.5 text-[0.72rem] tracking-[0.14em] uppercase transition-all duration-300 ${isActive ? "border-terracotta bg-terracotta text-accent-foreground" : "border-border bg-card text-muted-foreground hover:border-terracotta/50 hover:text-foreground"}`,
							children: c.label
						}, c.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							y: 18
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -12
						},
						transition: {
							duration: .4,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "mt-12 grid gap-4 sm:grid-cols-2",
						children: category.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
							initial: {
								opacity: 0,
								y: 14
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .04 * i,
								duration: .45
							},
							className: "group flex items-start justify-between gap-6 border border-border bg-card p-6 transition-all duration-400 hover:-translate-y-1 hover:border-terracotta/50 hover:shadow-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xl leading-snug transition-colors group-hover:text-terracotta",
									children: item.name
								}), item.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs leading-relaxed text-muted-foreground",
									children: item.description
								}) : null]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "shrink-0 font-display text-lg whitespace-nowrap text-terracotta",
								children: item.price
							})]
						}, item.name + i))
					}, category.id)
				})
			]
		})
	});
}
var STATS = [
	{
		value: "75 DT",
		label: "Menu Lemdina",
		num: 75,
		suffix: " DT"
	},
	{
		value: "08:00",
		label: "Ouverture"
	},
	{
		value: "23:00",
		label: "Vendredi"
	},
	{
		value: "100%",
		label: "Hospitalité",
		num: 100,
		suffix: "%"
	}
];
function Counter({ target, suffix }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-60px"
	});
	const reduce = useReducedMotion();
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!inView) return;
		if (reduce) {
			setValue(target);
			return;
		}
		let raf = 0;
		const start = performance.now();
		const tick = (now) => {
			const p = Math.min((now - start) / 1400, 1);
			setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [
		inView,
		reduce,
		target
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		children: [value, suffix]
	});
}
function Stats() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-ink py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h2, {
				initial: {
					opacity: 0,
					y: 20
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: { duration: .7 },
				className: "text-center text-3xl text-primary-foreground sm:text-4xl",
				children: "Pourquoi venir chez Lemdina ?"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid grid-cols-2 gap-y-12 lg:grid-cols-4",
				children: STATS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 22
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-60px"
					},
					transition: {
						delay: .1 * i,
						duration: .7
					},
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-4xl text-gold sm:text-5xl",
						children: s.num ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
							target: s.num,
							suffix: s.suffix ?? ""
						}) : s.value
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[0.7rem] tracking-[0.26em] text-primary-foreground/65 uppercase",
						children: s.label
					})]
				}, s.label))
			})]
		})
	});
}
var GOOGLE_REVIEWS_URL = "https://search.google.com/local/writereview?placeid=ChIJIwMKskE1_RIRlZ8rnDumPts";
function Testimonials() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [dir, setDir] = (0, import_react.useState)(1);
	const t = TESTIMONIALS[index];
	const go = (d) => {
		setDir(d);
		setIndex((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "avis",
		className: "py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Avis clients",
					title: "Ils sont passés chez Lemdina"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mt-14 min-h-[300px] border border-border bg-card p-8 shadow-soft sm:p-14",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, {
						className: "h-8 w-8 text-terracotta/35",
						strokeWidth: 1.2,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						custom: dir,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.blockquote, {
							initial: {
								opacity: 0,
								x: dir * 40
							},
							animate: {
								opacity: 1,
								x: 0
							},
							exit: {
								opacity: 0,
								x: dir * -40
							},
							transition: {
								duration: .45,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "mt-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex gap-1",
									"aria-label": "5 étoiles sur 5",
									children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
										className: "h-4 w-4 fill-gold text-gold",
										"aria-hidden": "true"
									}, i))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-6 font-display text-2xl leading-relaxed sm:text-3xl",
									children: [
										"« ",
										t.quote,
										" »"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
									className: "mt-8 text-[0.72rem] tracking-[0.26em] text-muted-foreground uppercase",
									children: t.name
								})
							]
						}, index)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						children: TESTIMONIALS.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": `Avis ${i + 1}`,
							onClick: () => {
								setDir(i > index ? 1 : -1);
								setIndex(i);
							},
							className: `h-1.5 rounded-full transition-all duration-400 ${i === index ? "w-8 bg-terracotta" : "w-3 bg-border hover:bg-terracotta/50"}`
						}, item.name))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => go(-1),
							"aria-label": "Avis précédent",
							className: "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-300 hover:border-terracotta hover:text-terracotta",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => go(1),
							"aria-label": "Avis suivant",
							className: "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-300 hover:border-terracotta hover:text-terracotta",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: GOOGLE_REVIEWS_URL,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "inline-flex items-center gap-2 rounded-full border border-terracotta bg-terracotta px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-primary-foreground uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-terracotta",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), "Laisser un avis"]
					})
				})
			]
		})
	});
}
var IMAGES = [
	{
		src: "/assets/gal-6-CULMd0BD.png",
		alt: "Thé à la menthe tunisien servi avec pignons de pin et gâteau",
		ratio: "aspect-square"
	},
	{
		src: "/assets/gal-7-Dpvt3Ffs.png",
		alt: "Pâtes aux légumes et viande mijotée",
		ratio: "aspect-square"
	},
	{
		src: "/assets/gal-8-BeJJOVNJ.png",
		alt: "Assida Zgougou et corbeille de fruits frais en salle",
		ratio: "aspect-3/4"
	},
	{
		src: "/assets/gal-9-DE_wu-Aq.png",
		alt: "Salon privé du restaurant avec zellige et grande table dressée",
		ratio: "aspect-3/4"
	},
	{
		src: "/assets/gal-10-GZR2fnQM.png",
		alt: "Table ronde dressée près des grandes fenêtres lumineuses",
		ratio: "aspect-3/4"
	},
	{
		src: "/assets/gal-12-BjR6sWO6.png",
		alt: "Brik tunisien croustillant servi avec citron",
		ratio: "aspect-3/4"
	},
	{
		src: "/assets/gal-13-Dv0qH-Z1.png",
		alt: "Koucha d'agneau sur riz aux fruits secs",
		ratio: "aspect-3/4"
	},
	{
		src: "/assets/gal-17-C2z1QnWh.png",
		alt: "Terrasse extérieure du restaurant au coucher du soleil",
		ratio: "aspect-3/4"
	},
	{
		src: "/assets/gal-18-Cks_89dZ.png",
		alt: "Table dressée avec petit-déjeuner tunisien et chandelles",
		ratio: "aspect-3/4"
	},
	{
		src: "/assets/gal-19-9ehAU2qf.png",
		alt: "Café turc servi en terrasse avec pâtisserie",
		ratio: "aspect-3/4"
	}
];
function Gallery() {
	const [open, setOpen] = (0, import_react.useState)(null);
	const [direction, setDirection] = (0, import_react.useState)(0);
	const [touchStart, setTouchStart] = (0, import_react.useState)(null);
	const goTo = (0, import_react.useCallback)((index, dir) => {
		setDirection(dir);
		setOpen((index + IMAGES.length) % IMAGES.length);
	}, []);
	const close = (0, import_react.useCallback)(() => setOpen(null), []);
	(0, import_react.useEffect)(() => {
		if (open === null) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") close();
			if (e.key === "ArrowRight") goTo(open + 1, 1);
			if (e.key === "ArrowLeft") goTo(open - 1, -1);
		};
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [
		open,
		close,
		goTo
	]);
	const handleTouchStart = (e) => {
		setTouchStart(e.changedTouches[0].screenX);
	};
	const handleTouchEnd = (e) => {
		if (touchStart === null || open === null) return;
		const diff = e.changedTouches[0].screenX - touchStart;
		if (Math.abs(diff) > 50) goTo(open + (diff < 0 ? 1 : -1), diff < 0 ? 1 : -1);
		setTouchStart(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "galerie",
		className: "py-24 sm:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Galerie",
				title: "Un avant-goût de Lemdina"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4",
				children: IMAGES.map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: .04 * i,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setOpen(i),
						className: "group relative block w-full cursor-zoom-in overflow-hidden rounded-sm",
						"aria-label": `Agrandir : ${img.alt}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: img.src,
							alt: img.alt,
							loading: "lazy",
							className: `${img.ratio} w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "h-8 w-8 text-white opacity-0 drop-shadow-md transition-opacity duration-300 group-hover:opacity-100" })
						})]
					})
				}, img.src))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			onClick: close,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `Image ${open + 1} sur ${IMAGES.length}`,
			className: "fixed inset-0 z-60 flex items-center justify-center bg-ink/95 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: close,
					"aria-label": "Fermer",
					className: "absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-primary-foreground/90 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-primary-foreground sm:top-6 sm:right-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: (e) => {
						e.stopPropagation();
						goTo(open - 1, -1);
					},
					"aria-label": "Image précédente",
					className: "absolute left-2 z-10 rounded-full bg-white/10 p-2 text-primary-foreground/90 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-primary-foreground sm:left-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: (e) => {
						e.stopPropagation();
						goTo(open + 1, 1);
					},
					"aria-label": "Image suivante",
					className: "absolute right-2 z-10 rounded-full bg-white/10 p-2 text-primary-foreground/90 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-primary-foreground sm:right-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative max-h-[85svh] max-w-full",
					onClick: (e) => e.stopPropagation(),
					onTouchStart: handleTouchStart,
					onTouchEnd: handleTouchEnd,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						custom: direction,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
							custom: direction,
							initial: {
								x: direction > 0 ? 60 : -60,
								opacity: 0
							},
							animate: {
								x: 0,
								opacity: 1
							},
							exit: {
								x: direction > 0 ? -60 : 60,
								opacity: 0
							},
							transition: {
								duration: .25,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							src: IMAGES[open].src,
							alt: IMAGES[open].alt,
							className: "max-h-[85svh] max-w-full rounded-sm object-contain shadow-2xl"
						}, IMAGES[open].src)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-primary-foreground/90 backdrop-blur-sm",
					children: [
						open + 1,
						" / ",
						IMAGES.length
					]
				})
			]
		}) : null })]
	});
}
function OpeningHours() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Informations",
				title: "Horaires d'ouverture"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				className: "mt-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-border bg-card p-6 shadow-soft sm:p-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-[0.7rem] tracking-[0.26em] text-muted-foreground uppercase",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
							className: "h-4 w-4 text-terracotta",
							strokeWidth: 1.5,
							"aria-hidden": "true"
						}), "Semaine"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6",
						children: HOURS.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border/70 py-4 last:border-0 ${h.highlight ? "-mx-4 bg-terracotta/8 px-4" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate font-display text-xl",
									children: h.day
								}), h.highlight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 rounded-full bg-terracotta px-2.5 py-1 text-[0.6rem] tracking-[0.16em] text-accent-foreground uppercase",
									children: "Tard"
								}) : null]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `shrink-0 text-sm tracking-wide ${h.closed ? "text-muted-foreground" : h.highlight ? "text-terracotta" : "text-foreground"}`,
								children: h.time
							})]
						}, h.day))
					})]
				})
			})]
		})
	});
}
var PRACTICAL = [
	{
		icon: CircleParking,
		text: "Parking gratuit"
	},
	{
		icon: CarFront,
		text: "Parking gratuit dans la rue"
	},
	{
		icon: CarFront,
		text: "Stationnement facile"
	},
	{
		icon: Accessibility,
		text: "Entrée accessible en fauteuil roulant"
	}
];
function Location() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Contact",
				title: "Nous trouver & nous joindre"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-full border border-border bg-card p-8 shadow-soft sm:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl tracking-[0.2em]",
							children: "LEMDINA"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hairline mt-5 block h-px w-20",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 space-y-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: PHONE_TEL,
								className: "group flex items-center gap-3 text-lg transition-colors hover:text-terracotta",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									className: "h-4 w-4 text-terracotta transition-transform duration-500 group-hover:rotate-12",
									"aria-hidden": "true"
								}), PHONE_DISPLAY]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-10 space-y-3",
							children: PRACTICAL.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, {
									className: "h-4 w-4 shrink-0 text-olive",
									strokeWidth: 1.5,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "min-w-0",
									children: p.text
								})]
							}, p.text))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-10 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground",
							children: "Retrouvez Lemdina sur Google Maps pour l'itinéraire exact et les avis clients."
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: .12,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-full min-h-[360px] flex-col overflow-hidden border border-border bg-card shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							title: "Carte Google Maps - Restaurant Lemdina",
							src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.0!2d10.2407141!3d36.835213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd3541b20a0323%3A0xdb3ea63b9c2b9f95!2sLemdina!5e0!3m2!1sfr!2stn!4v1",
							className: "h-full w-full min-h-[320px] flex-1 border-0",
							allowFullScreen: true,
							loading: "lazy",
							referrerPolicy: "no-referrer-when-downgrade"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://www.google.com/maps/place/Lemdina/@36.8352173,10.2381392,17z/data=!3m1!4b1!4m6!3m5!1s0x12fd3541b20a0323:0xdb3ea63b9c2b9f95!8m2!3d36.835213!4d10.2407141!16s%2Fg%2F11bzrdw6nc?entry=ttu",
							target: "_blank",
							rel: "noreferrer noopener",
							className: "flex items-center justify-center gap-2 border-t border-border py-3 text-[0.72rem] tracking-[0.2em] text-terracotta uppercase transition-colors hover:bg-terracotta/5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), "Ouvrir dans Google Maps"]
						})]
					})
				})]
			})]
		})
	});
}
var FOOTER_LINKS = NAV_LINKS.filter((l) => l.label !== "Notre cuisine");
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-secondary/60 pt-16 pb-28 sm:pb-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl tracking-[0.3em]",
						children: "LEMDINA"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-[0.7rem] tracking-[0.24em] text-muted-foreground uppercase",
						children: "Cuisine tunisienne • Hospitalité • Saveurs authentiques"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3",
						"aria-label": "Pied de page",
						children: FOOTER_LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: l.href,
							className: "text-sm text-muted-foreground transition-colors hover:text-terracotta",
							children: l.label
						}, l.href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-wrap items-center justify-center gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: PHONE_TEL,
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), PHONE_DISPLAY]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: FACEBOOK,
								target: "_blank",
								rel: "noreferrer noopener",
								"aria-label": "Facebook Lemdina",
								className: "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.instagram.com/lemdina.restaurant/?hl=fr",
								target: "_blank",
								rel: "noreferrer noopener",
								"aria-label": "Instagram Lemdina",
								className: "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-4 w-4" })
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-14 border-t border-border pt-7 text-center text-xs text-muted-foreground",
				children: "© 2026 Lemdina — Tous droits réservés."
			})]
		})
	});
}
function FloatingActions() {
	const [show, setShow] = (0, import_react.useState)(false);
	const { scrollY } = useScroll();
	useMotionValueEvent(scrollY, "change", (v) => setShow(v > 600));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-label": "Actions rapides",
		className: "fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-background/95 backdrop-blur-xl sm:hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: PHONE_TEL,
			className: "flex flex-col items-center gap-1 py-3 text-[0.62rem] tracking-[0.16em] uppercase active:bg-secondary",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
				className: "h-4 w-4 text-terracotta",
				"aria-hidden": "true"
			}), "Appeler"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: "#menu",
			className: "flex flex-col items-center gap-1 border-l border-border py-3 text-[0.62rem] tracking-[0.16em] uppercase active:bg-secondary",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, {
				className: "h-4 w-4 text-terracotta",
				"aria-hidden": "true"
			}), "Menu"]
		})]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Intro, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialMenu, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpeningHours, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Location, {})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingActions, {})
	] });
}
//#endregion
export { Index as component };
