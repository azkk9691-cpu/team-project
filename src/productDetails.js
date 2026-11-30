export const details = {
  1: {
    intro:
      "A dark, architectural flacon frames a warm composition of cedarwood, pepper and amber. A dry, spiced opening gives way to a rounded woody finish.",
    movement:
      "Black pepper arrives first with a crisp, almost citrus-like edge. Cedarwood softens the spice before a resinous amber accord settles close to the skin.",
    notes: ["Black pepper", "Cedarwood", "Warm amber"],
    images: ["collection-3", "collection-5", "note-3"],
    heart:
      "The contrast between polished gold and deep black echoes the contrast between bright spice and dry woods.",
    gift: "For someone drawn to warm, quietly expressive scents and the geometry of a traditional flacon.",
  },
  2: {
    intro:
      "The Golden Legacy brings sunlit mandarin, white jasmine and creamy vanilla together in a rounded amber bottle.",
    movement:
      "A fresh twist of mandarin introduces the white floral heart. As the citrus softens, jasmine and vanilla leave a smooth, warm trail.",
    notes: ["Mandarin peel", "White jasmine", "Creamy vanilla"],
    images: ["note-1", "collection-4", "note-3"],
    heart:
      "The generous curve of the bottle catches the light, reflecting the soft transition from bright fruit to vanilla.",
    gift: "A fitting choice for someone who enjoys luminous citrus with a sweeter finish.",
  },
  3: {
    intro:
      "Step into a world of unparalleled opulence with Luxurious Elixir, an exquisite fragrance that weaves an enchanting symphony of gold and luxury. This gilded elixir is a celebration of sophistication, crafted with the finest essences and imbued with the allure of precious golden hues.",
    movement:
      "Luxurious Elixir opens with a grand flourish of radiant citrus and sun-kissed fruits. The heart unfolds with a bouquet of velvety roses and rare blooms. As the fragrance settles, warm amber, creamy vanilla and smooth sandalwood leave a soft, lingering finish.",
    notes: [
      "Citrus Accord, Sun-kissed Fruits",
      "Golden Roses, Rare Blooms",
      "Amber, Vanilla, Sandalwood",
    ],
    images: ["note-1", "note-2", "note-3"],
    heart:
      "Luxurious Elixir is the embodiment of elegance, drawing you into a world where glamour and prestige unite. With every spritz, the fragrance weaves a tapestry of glistening gold around you.",
    gift: "Luxurious Elixir makes an extraordinary gift, an expression of your discerning taste and admiration for the extraordinary.",
  },
  4: {
    intro:
      "A sculpted black and gold bottle holds an expressive blend of bergamot, rose and sandalwood. Bright citrus lifts the floral heart above a warm, polished base.",
    movement:
      "Bergamot opens with a green sparkle. Rose petals soften its edges, and sandalwood brings a creamy texture to the dry-down.",
    notes: ["Bergamot zest", "Rose petals", "Sandalwood"],
    images: ["note-1", "note-2", "collection-3"],
    heart:
      "The pointed gold cap and ornamental silhouette lend the bottle the same delicate balance as the rose and woods inside.",
    gift: "An elegant choice for lovers of classic floral fragrances with a warm woody finish.",
  },
};
export const slug = (p) => p.name.toLowerCase().replaceAll(" ", "-");
export const variantKey = (id, size) =>
  size === 100 ? String(id) : id + "-" + size;
export const priceFor = (p, size) => (size === 150 ? p.price * 1.5 : p.price);
