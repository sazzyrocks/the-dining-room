export const RESTAURANT_INFO = {
  name: "Velvet & Vine",
  city: "San Francisco",
  neighborhood: "Embarcadero",
  tagline: "Hearth cooking, seasonal cellar, and craft spirits.",
  subheading: "An evening dining room and cocktail bar centered around open wood-fire cookery and low-intervention wines.",
  address: "442 Ember Boulevard, Embarcadero, San Francisco, CA",
  phone: "(415) 555-0198",
  email: "concierge@velvetandvine.com",
  hours: {
    dinner: "Wednesday – Sunday, 5:00 PM – 10:30 PM",
    bar: "Wednesday – Sunday, 4:30 PM – Midnight",
    brunch: "Saturday & Sunday, 10:30 AM – 2:30 PM",
    closed: "Monday & Tuesday"
  },
  pressQuote: {
    quote: "One of the most thoughtful wood-fired menus and bar programs to arrive in the city this decade.",
    source: "The San Francisco Chronicle"
  }
};

export const FOOD_MENU = [
  {
    id: "f1",
    name: "Hokkaido Scallops",
    category: "starters",
    price: 26,
    tags: ["Gluten-Free"],
    description: "Pan-roasted sea scallops, sunchoke puree, brown butter hazelnut vinaigrette, shaved winter black truffle.",
    origin: "Hokkaido, Japan / Sonoma County Farms",
    pairing: "Suggested pairing: 2022 Domaine Leflaive Bourgogne Blanc",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "f2",
    name: "Dry-Aged Beef Tartare",
    category: "starters",
    price: 24,
    tags: ["Raw"],
    description: "Miyazaki A5 wagyu and prime tenderloin, smoked egg yolk, preserved Meyer lemon, caperberry, toasted milk bread.",
    origin: "Miyazaki Prefecture & Snake River Farms",
    pairing: "Suggested pairing: Amaro Montenegro & Rye Sour",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "f3",
    name: "Wood-Roasted Heritage Duck",
    category: "mains",
    price: 44,
    tags: ["House Specialty"],
    description: "Liberty Farms breast and crispy leg confit, charred radicchio, fermented sour cherry jus, parsnip silk.",
    origin: "Liberty Duck Farms, Petaluma",
    pairing: "Suggested pairing: 2020 Domaine Dujac Morey-Saint-Denis",
    image: "https://images.unsplash.com/photo-1514944298352-f15599026410?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "f4",
    name: "Prime Dry-Aged Ribeye (16oz)",
    category: "mains",
    price: 68,
    tags: ["Gluten-Free"],
    description: "45-day bone-in ribeye roasted over white oak, marrow butter, smoked salt, charred spring onions, green peppercorn jus.",
    origin: "Flannery Beef, San Rafael",
    pairing: "Suggested pairing: 2019 Ridge Vineyards Monte Bello Cabernet",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "f5",
    name: "Wild Foraged Chanterelle Risotto",
    category: "mains",
    price: 36,
    tags: ["Vegetarian", "Gluten-Free"],
    description: "Acquerello carnaroli rice, Oregon golden chanterelles, 30-month Parmigiano-Reggiano, crispy sage, cold-pressed olive oil.",
    origin: "Pacific Northwest Foraged / Reggio Emilia",
    pairing: "Suggested pairing: 2021 Vietti Roero Arneis",
    image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "f6",
    name: "Black Cod in Saffron Broth",
    category: "mains",
    price: 48,
    tags: ["Sustainable Seafood"],
    description: "Line-caught Pacific black cod, hearth-charred baby leeks, Manila clams, fennel pollen, clarified shellfish saffron dashi.",
    origin: "Monterey Bay Fisheries",
    pairing: "Suggested pairing: 2021 Domaine Sigalas Assyrtiko, Santorini",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "f7",
    name: "Dark Chocolate & Espresso Tart",
    category: "desserts",
    price: 18,
    tags: ["Vegetarian"],
    description: "70% Guanaja chocolate ganache, single-origin espresso caramel, smoked sea salt, roasted hazelnut gelato.",
    origin: "Valrhona & Sightglass Coffee Roasters",
    pairing: "Suggested pairing: 20-Year Tawny Port, Taylor Fladgate",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "f8",
    name: "Meyer Lemon & Olive Oil Cake",
    category: "desserts",
    price: 16,
    tags: ["Vegetarian"],
    description: "Warm olive oil sponge, candied Meyer lemon curd, crème fraîche whip, toasted Sicilian pistachio.",
    origin: "Cobram Estate & Local Citrus",
    pairing: "Suggested pairing: 2022 Chateau d'Yquem Sauternes",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=80"
  }
];

export const DRINKS_MENU = [
  {
    id: "d1",
    name: "Smoked Pecan Old Fashioned",
    category: "cocktails",
    price: 21,
    alcohol: "Spirit-Forward",
    ingredients: "Bulleit 10-Yr Bourbon, toasted pecan syrup, aromatic & walnut bitters, charred orange twist.",
    profile: "Woody, rich, dry finish",
    glass: "Double Rocks Glass with Hand-Cut Ice",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "d2",
    name: "French 75 No. 4",
    category: "cocktails",
    price: 20,
    alcohol: "Effervescent",
    ingredients: "St. George Terroir Gin, clarified Meyer lemon, elderflower cordial, Pierre Peters Blanc de Blancs Champagne.",
    profile: "Crisp, botanical, bright citrus",
    glass: "Coupe",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "d3",
    name: "Oaxacan Ember",
    category: "cocktails",
    price: 20,
    alcohol: "Complex & Smoky",
    ingredients: "Nuestra Soledad Mezcal, roasted pineapple cordial, ancho chili liqueur, lime, charred volcanic salt.",
    profile: "Smoky, tropical, gentle heat",
    glass: "Lowball",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "d4",
    name: "Single-Origin Espresso Martini",
    category: "cocktails",
    price: 21,
    alcohol: "Rich & Silky",
    ingredients: "Ketel One Vodka, freshly pulled single-origin Ethiopian espresso, Mr. Black coffee liqueur, Tahitian vanilla.",
    profile: "Dark cacao, dense crema, velvety",
    glass: "Nick & Nora Glass",
    image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "d5",
    name: "Yuzu & Shiso Spritz (Zero-Proof)",
    category: "zero-proof",
    price: 15,
    alcohol: "Non-Alcoholic",
    ingredients: "Distilled botanical elixir, Japanese yuzu, bruised purple shiso, clarified white peach, mineral soda.",
    profile: "Aromatic, tart, sparkling",
    glass: "Highball with Clear Spear Ice",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "d6",
    name: "Smoked Blackberry Bramble (Zero-Proof)",
    category: "zero-proof",
    price: 15,
    alcohol: "Non-Alcoholic",
    ingredients: "Wild mountain blackberry reduction, cold-infused lapsang souchong smoked tea, lemon, rosemary syrup.",
    profile: "Deep berries, tea tannin, gentle woodsmoke",
    glass: "Rocks Glass",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1000&q=80"
  }
];

export const SEATING_ZONES = [
  {
    id: "dining",
    name: "Main Dining Room",
    desc: "Spacious tables facing the hearth kitchen. Ideal for dinner parties and full course tastings.",
    capacity: "2 to 8 guests"
  },
  {
    id: "lounge",
    name: "Bar & Cocktail Lounge",
    desc: "Intimate low-slung banquette seating beside the back bar. Full menu and cocktail service.",
    capacity: "1 to 4 guests"
  },
  {
    id: "terrace",
    name: "Heated Garden Terrace",
    desc: "Sheltered outdoor terrace with radiant stone heaters and lush architectural plantings.",
    capacity: "2 to 6 guests"
  },
  {
    id: "counter",
    name: "Kitchen Counter",
    desc: "High stools overlooking the wood hearth. Direct interaction with the culinary team.",
    capacity: "1 to 2 guests"
  }
];

export const REVIEWS = [
  {
    id: 1,
    author: "Jonathan Gold Memorial Review",
    publication: "The San Francisco Chronicle",
    date: "Autumn 2026",
    quote: "The ribeye roasted over oak embers is extraordinary, but it is the precision of the cellar pairings and quiet, gracious service that make Velvet & Vine essential.",
    verified: true
  },
  {
    id: 2,
    author: "Michelin Guide Point of View",
    publication: "Michelin Guide California",
    date: "2026 Selection",
    quote: "A handsome dining room defined by raw brick, leather, and open hearth fires. The kitchen treats Northern California produce with restraint and impeccable technique.",
    verified: true
  },
  {
    id: 3,
    author: "Claire & David Vance",
    publication: "Verified Diner",
    date: "October 2026",
    quote: "We hosted an anniversary dinner at the Garden Terrace. The duck breast and chanterelle risotto were unforgettable, and the staff timed every course with effortless grace.",
    verified: true
  }
];
