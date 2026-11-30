export const art = (name) => "/art/" + name + ".webp";
export const money = (amount) => "$" + amount.toFixed(2);
export const products = [
  ["Luxurious Elixir Rough", 220, "Cedarwood · Black pepper · Amber"],
  ["The Golden Legacy", 160, "Mandarin · Jasmine · Vanilla"],
  ["Luxurious Elixir", 250, "Bergamot · White flowers · Soft musk"],
  ["Luxurious Essence", 260, "Rose · Saffron · Sandalwood"],
].map(([name, price, notes], index) => ({
  id: index + 1,
  name,
  price,
  notes,
  image: art("product-" + (index + 1)),
}));
export const collections = [
  [
    "Designer Delights Collection",
    "Sculptural bottles and expressive signatures for the dressing table.",
  ],
  [
    "Travel Essentials Collection",
    "A wardrobe of scents for journeys near and far.",
  ],
  [
    "Special Occasions Collection",
    "Deep amber and warm woods for an evening to remember.",
  ],
  [
    "Seasonal Sensations Collection",
    "Fresh flowers and bright citrus capture the changing seasons.",
  ],
  [
    "Vintage Treasures Collection",
    "Ornate flacons inspired by the heritage of fine perfumery.",
  ],
  [
    "Limited Edition Treasures",
    "Discover the detailed finishes of our collector’s edit.",
  ],
  [
    "Modern Classics Collection",
    "Clean lines and balanced accords for everyday wear.",
  ],
];
export const articles = [
  [
    "The Soothing Symphony of Lavender Perfumes: Unlocking the Secrets of a Fragrant Elixir",
    "Lavender, with its enchanting aroma and rich history, has been cherished for centuries as a symbol of relaxation, healing, and timeless beauty.",
    "In a perfume, lavender can feel cool and herbal at first. As the brighter notes soften, look for the powdery floral heart that makes it such a natural partner for vanilla and woods.",
  ],
  [
    "The Art of Curating a Luxury Perfume Collection: A Symphony of Scents and Stories",
    "A luxury perfume collection is not just an assortment of fragrances; it is a reflection of one’s taste, personality, and experiences.",
    "Try wearing one scent for a whole day before adding it to your collection. Notice the opening, the heart and the traces left on a scarf the next morning.",
  ],
  [
    "The Timeless Elegance of Rose Perfumes: Unveiling the Queen of Flowers in Fragrance",
    "Rose, often referred to as the “Queen of Flowers,” has held a special place in human culture and history for centuries.",
    "From the green scent of a freshly cut stem to rich petals warmed by spice, rose has many expressions. Citrus brings out its freshness, while wood and amber lend depth.",
  ],
];
