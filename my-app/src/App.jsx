import React, { useState, useEffect } from "react";

const STYLES = `
:root{color-scheme:dark;--bg:#0b0907;--card:#16120e;--line:#2a221a;--gold:#d9a441;--amber:#e0752b;--tx:#efe6d8;--mu:#9a8e7e;
--serif:"Cormorant Garamond",Georgia,serif;--sans:"Manrope",system-ui,sans-serif;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--tx);font:400 15px/1.6 var(--sans)}
a{color:inherit;text-decoration:none}button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.wrap{max-width:1120px;margin:0 auto;padding:12px 20px 0}

/* Search inside Catalog */
.search-bar{flex:1;min-width:220px;max-width:380px;position:relative;display:flex;align-items:center}
.search-icon{position:absolute;left:14px;width:16px;height:16px;color:var(--mu);pointer-events:none}
.search-bar input{width:100%;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:8px 36px 8px 38px;color:var(--tx);font:400 14px var(--sans);outline:none;transition:border-color .2s,box-shadow .2s}
.search-bar input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(217,164,65,0.15)}
.search-bar input::placeholder{color:var(--mu);opacity:.8}
.search-clear{position:absolute;right:10px;background:none;border:none;color:var(--mu);padding:4px;cursor:pointer;font-size:13px;display:flex;align-items:center;justify-content:center}
.search-clear:hover{color:var(--tx)}

/* Floating Bag Button (replaces top navbar) */
.floating-bag{position:fixed;right:24px;bottom:24px;z-index:900;display:inline-flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--gold);border-radius:999px;padding:11px 20px;font-size:14px;font-weight:600;color:var(--tx);box-shadow:0 10px 30px rgba(0,0,0,0.65);transition:transform .2s,background .2s,box-shadow .2s}
.floating-bag:hover{transform:translateY(-2px);background:#1f1912;box-shadow:0 14px 34px rgba(0,0,0,0.8)}
.bag-icon{width:17px;height:17px;color:var(--gold)}
.bag-count{background:var(--amber);color:#1a0d04;border-radius:10px;padding:1px 8px;font-size:12px;font-weight:700}

/* Breadcrumb & Headings */
.crumb{color:var(--mu);font-size:12px;margin:12px 0 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.crumb a:hover{color:var(--gold)}
h1,h2,h3{font-family:var(--serif);font-weight:600;margin:0}
.title{font-size:34px;color:var(--amber);text-align:center;margin:8px 0 18px}
.filters{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:22px;font-size:13px;color:var(--mu)}
.filter-controls{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
select{background:var(--card);color:var(--tx);border:1px solid var(--line);border-radius:6px;padding:6px 10px;font:inherit}

/* Product Grid */
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:14px;text-align:center;transition:border-color .2s,transform .2s;display:block}
.card:hover{border-color:var(--gold);transform:translateY(-3px)}
.card .art{height:auto;aspect-ratio:42/54;background:#151515;padding:0;overflow:hidden;align-items:stretch;border-radius:6px;margin-bottom:10px}
.card .art img{width:100%;height:100%;object-fit:cover;display:block}
.card h3{font-size:17px;margin:4px 0}.stars{color:var(--gold);letter-spacing:2px;font-size:13px}.price{color:var(--mu);font-size:13px}
.no-results{text-align:center;padding:50px 20px;color:var(--mu)}
.no-results p{font-size:17px;margin-bottom:14px}

/* Offers */
.offer{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;border-radius:10px;padding:28px;margin:20px 0}
.offer.a{background:radial-gradient(circle at 20% 50%,#12466a,#08141c 70%)}.offer.b{background:radial-gradient(circle at 80% 50%,#6a3a0c,#150d06 70%)}
.offer .art{display:flex;justify-content:center;position:relative}
.offer .art img{width:100%;max-width:440px;height:260px;object-fit:cover;border-radius:8px;display:block}
.offer h2{font-size:30px;margin-bottom:6px}.offer p{color:var(--mu);margin:6px 0 16px}
.btn{background:var(--amber);color:#1a0d04;border:0;border-radius:6px;padding:10px 22px;font-weight:600;transition:filter .2s}
.btn.line{background:none;color:var(--tx);border:1px solid var(--tx);padding:8px 18px}
.btn:hover{filter:brightness(1.1)}

/* Footer */
footer{border-top:1px solid var(--line);margin-top:56px;padding:32px 0 72px;display:grid;grid-template-columns:1.4fr repeat(4,1fr);gap:24px;font-size:13px;color:var(--mu)}
footer b{display:block;color:var(--tx);margin-bottom:8px;font-weight:600}footer span{display:block;margin:3px 0}

/* Detail Page */
.detail{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px}
.big{padding:0;min-height:0;background:#0b0b0b;overflow:hidden;border-radius:10px}
.big img{width:100%;height:520px;object-fit:contain;display:block}
.info h1{font-size:38px}.info .desc{color:var(--mu);margin:10px 0}
.sizes,.qty{display:flex;gap:8px;align-items:center;margin:12px 0;flex-wrap:wrap}
.chip{background:none;border:1px solid var(--line);border-radius:6px;padding:6px 14px;font-size:13px}.chip.on{border-color:var(--gold);color:var(--gold)}
.pr{font:600 28px var(--serif);color:var(--amber)}
.sec{margin-top:40px}.sec h2{font-size:26px;margin-bottom:8px}.sec p{color:var(--mu);max-width:70ch;margin:0}
.notes{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;text-align:center;margin-top:16px}
.dot{width:96px;height:96px;border-radius:50%;margin:10px auto 0;border:1px solid var(--line);object-fit:cover;display:block}
.notes small{color:var(--mu);display:block}
.rev{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;margin:14px 0 24px}
.bar{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mu);margin:4px 0}.bar i{flex:1;height:6px;background:var(--line);border-radius:3px;overflow:hidden}.bar i b{display:block;height:100%;background:var(--amber)}
.rv{display:flex;gap:12px;padding:14px 0;border-top:1px solid var(--line)}.av{width:30px;height:30px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:600;color:#1a0d04}
.rv p{margin:2px 0;color:var(--mu);font-size:13px}.rv small{color:#6f655a}
.more{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.center{text-align:center}

/* Dedicated Single-Page Cart */
.cart-page{max-width:780px;margin:0 auto;padding-bottom:32px}
.cart-page-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:24px}
.cart-page-head h1{font-size:34px;color:var(--amber)}
.cart-back-link{display:inline-flex;align-items:center;gap:6px;color:var(--mu);font-size:13px;border:1px solid var(--line);border-radius:20px;padding:6px 14px;transition:border-color .2s,color .2s}
.cart-back-link:hover{border-color:var(--gold);color:var(--gold)}
.cart-section{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:24px;margin-bottom:24px}
.cart-section-title{font-family:var(--serif);font-size:24px;color:var(--tx);margin:0 0 4px}
.cart-section-sub{font-size:13px;color:var(--mu);margin:0 0 18px}
.cart-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 20px;text-align:center;color:var(--mu);gap:14px}
.cart-items{display:flex;flex-direction:column;gap:16px}
.cart-item{display:flex;align-items:center;gap:16px;padding-bottom:16px;border-bottom:1px solid var(--line)}
.cart-item:last-child{padding-bottom:0;border-bottom:0}
.cart-thumb{width:76px;height:90px;object-fit:cover;border-radius:6px;border:1px solid var(--line);background:#1c1712;flex-shrink:0}
.cart-item-info{flex:1;min-width:0}
.cart-item-info h4{font-family:var(--serif);font-size:19px;margin:0 0 4px;color:var(--tx)}
.cart-item-size{display:inline-block;font-size:11px;color:var(--gold);background:rgba(217,164,65,0.12);padding:2px 8px;border-radius:4px;margin-bottom:4px}
.cart-item-price{font-size:13px;color:var(--mu)}
.cart-qty-ctrl{display:inline-flex;align-items:center;gap:10px;background:var(--bg);border:1px solid var(--line);border-radius:6px;margin-top:8px;padding:3px 10px}
.cart-qty-ctrl button{background:none;border:none;color:var(--tx);cursor:pointer;padding:0 4px;font-size:16px;line-height:1}
.cart-qty-ctrl button:hover{color:var(--gold)}
.cart-qty-ctrl span{font-size:13px;min-width:20px;text-align:center}
.cart-item-right{display:flex;flex-direction:column;align-items:flex-end;gap:12px;flex-shrink:0}
.cart-item-total{font-family:var(--serif);font-size:20px;font-weight:600;color:var(--amber)}
.cart-remove{background:none;border:none;color:var(--mu);cursor:pointer;padding:4px 8px;font-size:13px;border-radius:4px}
.cart-remove:hover{color:#ff6b6b}

/* Location Picker */
.loc-mode-tabs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.loc-tab{flex:1;min-width:160px;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 14px;text-align:left;transition:border-color .2s,background .2s}
.loc-tab.on{border-color:var(--gold);background:rgba(217,164,65,0.08)}
.loc-tab b{display:block;font-size:14px;color:var(--tx)}
.loc-tab small{display:block;font-size:12px;color:var(--mu)}
.loc-presets{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.loc-map{position:relative;width:100%;height:230px;border-radius:8px;border:1px solid var(--line);background:
  radial-gradient(circle at 25% 35%,rgba(217,164,65,0.09),transparent 45%),
  linear-gradient(to right,rgba(255,255,255,0.04) 1px,transparent 1px),
  linear-gradient(to bottom,rgba(255,255,255,0.04) 1px,transparent 1px),
  #110e0a;
  background-size:100% 100%,32px 32px,32px 32px,100% 100%;
  overflow:hidden;cursor:crosshair;margin-bottom:14px;user-select:none}
.loc-map-road{position:absolute;background:rgba(217,164,65,0.14);pointer-events:none}
.loc-map-label{position:absolute;bottom:10px;left:12px;background:rgba(11,9,7,0.85);border:1px solid var(--line);border-radius:6px;padding:4px 10px;font-size:12px;color:var(--mu);pointer-events:none}
.loc-pin{position:absolute;transform:translate(-50%,-100%);pointer-events:none;display:flex;flex-direction:column;align-items:center}
.loc-pin-dot{width:26px;height:26px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--amber);border:2px solid #fff3d6;box-shadow:0 4px 12px rgba(0,0,0,0.7)}
.loc-pin-tag{margin-top:4px;background:rgba(11,9,7,0.9);border:1px solid var(--gold);color:var(--gold);border-radius:4px;padding:1px 6px;font-size:11px;white-space:nowrap}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.field{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
.field label{font-size:12px;color:var(--mu)}
.field input,.field textarea{width:100%;background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:10px 12px;color:var(--tx);font:400 14px var(--sans);outline:none;transition:border-color .2s}
.field input:focus,.field textarea:focus{border-color:var(--gold)}
.loc-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}

/* Payment Methods */
.pay-options{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px}
.pay-card{display:flex;align-items:flex-start;gap:12px;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:16px;text-align:left;transition:border-color .2s,background .2s}
.pay-card.on{border-color:var(--gold);background:rgba(217,164,65,0.08)}
.pay-radio{width:18px;height:18px;border-radius:50%;border:2px solid var(--mu);margin-top:2px;flex-shrink:0;display:grid;place-items:center}
.pay-card.on .pay-radio{border-color:var(--amber)}
.pay-card.on .pay-radio::after{content:"";width:8px;height:8px;border-radius:50%;background:var(--amber)}
.pay-card b{display:block;font-size:15px;color:var(--tx);margin-bottom:2px}
.pay-card small{display:block;font-size:12px;color:var(--mu)}
.card-fields{padding-top:14px;border-top:1px solid var(--line)}
.summary-row{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--mu);margin-bottom:8px}
.summary-row.total{font-size:18px;color:var(--tx);padding-top:10px;margin-top:10px;border-top:1px solid var(--line)}
.summary-row.total b{font-family:var(--serif);font-size:26px;color:var(--amber)}
.cart-error{color:#ff8484;font-size:13px;margin:8px 0 0}
.order-done{text-align:center;padding:36px 24px}
.order-done h2{font-size:30px;color:var(--amber);margin-bottom:8px}
.order-done p{color:var(--mu);margin:6px 0}
.order-meta{background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:16px;margin:18px auto;max-width:460px;text-align:left;font-size:14px}
.order-meta div{display:flex;justify-content:space-between;gap:12px;margin:6px 0}
.order-meta span{color:var(--mu)}

@media(max-width:820px){
  .grid,.more{grid-template-columns:repeat(2,1fr)}
  .detail,.offer,.rev{grid-template-columns:1fr}
  footer{grid-template-columns:1fr 1fr}
}
@media(max-width:540px){
  .grid{grid-template-columns:1fr}
  .form-grid,.pay-options{grid-template-columns:1fr}
  .floating-bag{right:14px;bottom:14px;padding:10px 16px}
}
`;

const IMG = {
  p1: "/img/p1.jpg",
  p2: "/img/p2.jpg",
  p3: "/img/p3.jpg",
  p4: "/img/p4.jpg",
  p5: "/img/p5.jpg",
  p6: "/img/p6.jpg",
  p7: "/img/p7.jpg",
  p8: "/img/p8.jpg",
  p9: "/img/p9.jpg",
  p10: "/img/p10.jpg",
  p11: "/img/p11.jpg",
  p12: "/img/p12.jpg",
  p13: "/img/p13.jpg",
  p14: "/img/p14.jpg",
  hero: "/img/hero.jpg",
  n0: "/img/n0.jpg",
  n1: "/img/n1.jpg",
  n2: "/img/n2.jpg",
  oa: "/img/p13.jpg",
  ob: "/img/p14.jpg"
};

const NV = {
  citrus: [
    "/img/nv-citrus-0.jpg",
    "/img/nv-citrus-1.jpg",
    "/img/nv-citrus-2.jpg",
    "/img/nv-citrus-3.jpg"
  ],
  fruit: [
    "/img/nv-fruit-0.jpg",
    "/img/nv-fruit-1.jpg",
    "/img/nv-fruit-2.jpg"
  ],
  floral: [
    "/img/nv-floral-0.jpg",
    "/img/nv-floral-1.jpg",
    "/img/nv-floral-2.jpg",
    "/img/nv-floral-3.jpg",
    "/img/nv-floral-4.jpg"
  ],
  spice: [
    "/img/nv-spice-0.jpg",
    "/img/nv-spice-1.jpg",
    "/img/nv-spice-2.jpg"
  ],
  wood: [
    "/img/nv-wood-0.jpg",
    "/img/nv-wood-1.jpg",
    "/img/nv-wood-2.jpg"
  ],
  sweet: [
    "/img/nv-sweet-0.jpg",
    "/img/nv-sweet-1.jpg",
    "/img/nv-sweet-2.jpg"
  ],
  sea: [
    "/img/nv-sea-0.jpg",
    "/img/nv-sea-1.jpg",
    "/img/nv-sea-2.jpg"
  ]
};

/* ---------- Data: Har bir atirning o‘z ma’lumotlari ---------- */
const PRODUCTS = [
  {id:1,name:"Luxurious Elixir Rouge",price:89,rating:4.5,rc:128,fam:"Oriental",s:0,c:["#e8b955","#6b3b10"],top:["Bergamot","Pink pepper"],heart:["Rose","Saffron"],base:["Amber","Oud"],d:"A bold take on our signature elixir: smoky oud wrapped in warm saffron and crimson spice, built for evenings that run late."},
  {id:2,name:"The Golden Legacy",price:120,rating:4.8,rc:214,fam:"Woody",s:1,c:["#f5a623","#8a4a08"],top:["Citrus zest","Cardamom"],heart:["Cedar","Iris"],base:["Sandalwood","Vanilla"],d:"An heirloom in a bottle. Creamy sandalwood and iris glow beneath a bright citrus opening."},
  {id:3,name:"Luxurious Elixir",price:105,rating:4.9,rc:342,fam:"Oriental",s:2,c:["#2a2118","#c99a3e"],top:["Citrus accord","Sun-kissed fruits"],heart:["Golden roses","Rose blooms"],base:["Amber","Vanilla","Sandalwood"],d:"A rich, opulent blend that captures the essence of luxury and refinement. Citrus opens onto golden roses, settling into a warm amber base."},
  {id:4,name:"Luxurious Essence",price:98,rating:4.6,rc:97,fam:"Floral",s:2,c:["#d9b46a","#4a2e12"],top:["Mandarin","Neroli"],heart:["Jasmine","Tuberose"],base:["Musk","Benzoin"],d:"White florals soften into skin-like musk. Made to last from the first meeting to the last goodbye."},
  {id:5,name:"Aurum Aura",price:134,rating:4.7,rc:156,fam:"Oriental",s:1,c:["#ffd27a","#9a5a0a"],top:["Golden apple","Ginger"],heart:["Labdanum","Orange blossom"],base:["Tonka bean","Patchouli"],d:"Radiant and resinous, with a glow that clings to fabric and skin for hours."},
  {id:6,name:"Gleaming Gilt",price:76,rating:4.3,rc:64,fam:"Fresh",s:3,c:["#f0d08a","#7d5a22"],top:["Lemon","Green tea"],heart:["Lily of the valley","Peach"],base:["White musk","Cedar"],d:"A bright, luminous fragrance with crisp citrus and delicate petals for any season."},
  {id:7,name:"Gilded Elixir Rouge",price:92,rating:4.4,rc:81,fam:"Woody",s:0,c:["#caa458","#3a2a14"],top:["Juniper","Black pepper"],heart:["Vetiver","Leather"],base:["Oakmoss","Amber"],d:"Dry woods, warm amber and leather with a spark of black pepper. Bold, yet refined."},
  {id:8,name:"Golden Luminary",price:149,rating:4.9,rc:288,fam:"Floral",s:3,c:["#ffcf70","#b5651d"],top:["Pear","Bergamot"],heart:["Gardenia","Ylang-ylang"],base:["Honey","Amberwood"],d:"Honeyed gardenia in a radiant flacon. A luminous floral signature and quiet bestseller."},
  {id:9,name:"Decadent Opal",price:112,rating:4.5,rc:73,fam:"Oriental",s:2,c:["#e6a24a","#5a2c0a"],top:["Blood orange","Clove"],heart:["Cinnamon","Rose"],base:["Praline","Benzoin"],d:"Spiced, sweet and slightly mysterious, like a dessert served after midnight."},
  {id:10,name:"Gilded Elixir",price:84,rating:4.2,rc:59,fam:"Fresh",s:1,c:["#f2b45a","#7a3d0e"],top:["Grapefruit","Mint"],heart:["Sea notes","Geranium"],base:["Driftwood","Musk"],d:"Crisp air and bright citrus for effortless everyday wear. Clean, balanced and memorable."},
  {id:11,name:"Glamorous Elixir",price:70,rating:4.1,rc:45,fam:"Floral",s:0,c:["#e9c06b","#4b2c10"],top:["Pink grapefruit","Freesia"],heart:["Peony","Magnolia"],base:["Sheer musk","Sandalwood"],d:"Soft petals and a sheer musk finish. A vibrant, glamorous everyday scent."},
  {id:12,name:"Luxury Empire",price:159,rating:4.8,rc:201,fam:"Woody",s:3,c:["#d98a2b","#2b1606"],top:["Saffron","Cypress"],heart:["Smoked cedar","Incense"],base:["Oud","Leather","Amber"],d:"Our deepest woody fragrance. Smoked cedar and incense around a core of dark oud."},
  {id:13,name:"Aqua Serenity",price:115,rating:4.7,rc:142,fam:"Fresh",s:2,c:["#5fc7c0","#0d4a55"],top:["Bergamot","Sea salt"],heart:["Lilac","Water lily"],base:["Driftwood","White musk"],d:"Embrace the tranquil lilac and aquatic notes of a calm evening by the water."},
  {id:14,name:"Golden Angel",price:138,rating:4.9,rc:264,fam:"Floral",s:3,c:["#ffcf70","#8a4a08"],top:["Mandarin","White pear"],heart:["Honeyed rose","Jasmine"],base:["Warm amber","Vanilla"],d:"Unleash your divine glow with warm amber, vanilla and honeyed florals."}
];

const REVIEWS = [
  ["Amina K.","The scent is unforgettable. I get compliments every time I wear it.","June 18, 2026"],
  ["Daniel R.","Lasts the whole day. The bottle looks stunning on my shelf as well.","January 05, 2026"],
  ["Sofia M.","Warm without being heavy. I bought a second one as a gift.","March 22, 2026"],
  ["Jonas B.","Good projection for the first hours, then it settles close to the skin.","August 02, 2026"],
  ["Layla T.","Packaging arrived perfectly and the scent is exactly as described.","October 11, 2026"]
];
const COLORS = ["#e0752b","#d9a441","#c4564a","#8f7f5a"];

const PRESET_LOCATIONS = [
  { name: "Tashkent City Mall", address: "Tashkent, Shayxontohur, Batir Zakirov st. 7", x: 46, y: 48 },
  { name: "Amir Temur Square", address: "Tashkent, Yunusobod, Amir Temur Ave. 15", x: 58, y: 42 },
  { name: "Chilonzor Flagship", address: "Tashkent, Chilonzor, Bunyodkor Ave. 42", x: 28, y: 66 },
  { name: "Mirzo Ulugbek Boutique", address: "Tashkent, Mirzo Ulugbek, Mustaqillik Ave. 88", x: 74, y: 34 }
];

const KINDS=[["floral",/rose|iris|jasmine|tuberose|peony|gardenia|ylang|blossom|lily|freesia|magnolia|geranium|neroli/i,["#f3a6b6","#7a2238"]],["fruit",/apple|pear|peach|fruit/i,["#e4573d","#6b1a10"]],["citrus",/bergamot|citrus|mandarin|lemon|orange|grapefruit/i,["#ffc15a","#c2500f"]],["spice",/pepper|cardamom|saffron|ginger|clove|cinnamon|juniper/i,["#c2672a","#4a1d08"]],["sea",/sea|mint|tea|green/i,["#5fc7c0","#0d4a55"]],["wood",/cedar|sandal|vetiver|oakmoss|oud|leather|patchouli|driftwood|cypress|amberwood|incense|wood/i,["#b07a45","#3a2410"]],["sweet",/amber|vanilla|tonka|honey|benzoin|praline|labdanum|musk|rum/i,["#e8b04a","#6a3a0c"]]];

function NoteIcon({note}){
  const kind=(KINDS.find(k=>k[1].test(note))||KINDS[6])[0];
  const list=NV[kind]; let h=0; for(const ch of note) h=(h*31+ch.charCodeAt(0))%997;
  return <img className="dot" src={list[h%list.length]} alt={note}/>;
}
const Stars=({r})=><span className="stars" aria-label={`${r} out of 5`}>{"★".repeat(Math.round(r))}{"☆".repeat(5-Math.round(r))}</span>;

function Footer(){
  const cols=[
    ["Categories",["Floral","Woody","Oriental","Fresh"]],
    ["Shopping",["Payment","Delivery options","Buyer protection"]],
    ["Customer care",["Help center","Terms & conditions","Privacy policy","Returns & refund"]],
    ["Pages",["Home","Shop","About","Blog"]]
  ];
  return (
    <footer>
      <div><b>Subscribe to our newsletter</b><span>Perfume updates, offers and new arrivals.</span></div>
      {cols.map(([t,l])=><div key={t}><b>{t}</b>{l.map(x=><span key={x}>{x}</span>)}</div>)}
    </footer>
  );
}

function Card({p}){
  return (
    <a className="card" href={`#product-${p.id}`}>
      <div className="art"><img src={IMG["p"+p.id]} alt={p.name}/></div>
      <h3>{p.name}</h3>
      <Stars r={p.rating}/>
      <div className="price">${p.price}</div>
    </a>
  );
}

function Catalog({ search, onSearchChange, onClearSearch }){
  const [sort,setSort]=useState("default");
  const [fam,setFam]=useState("All");

  const query = (search || "").trim().toLowerCase();
  let list = PRODUCTS.filter(p => {
    const matchFam = fam === "All" || p.fam === fam;
    if (!matchFam) return false;
    if (!query) return true;
    return (
      p.name.toLowerCase().includes(query) ||
      p.fam.toLowerCase().includes(query) ||
      p.d.toLowerCase().includes(query) ||
      p.top.some(n => n.toLowerCase().includes(query)) ||
      p.heart.some(n => n.toLowerCase().includes(query)) ||
      p.base.some(n => n.toLowerCase().includes(query))
    );
  });

  if(sort==="low") list=[...list].sort((a,b)=>a.price-b.price);
  if(sort==="high") list=[...list].sort((a,b)=>b.price-a.price);
  if(sort==="rating") list=[...list].sort((a,b)=>b.rating-a.rating);

  return (
    <>
      <div className="crumb"><span>Home / Products {query ? ` / Search: "${search}"` : ""}</span></div>
      <h1 className="title">Best Selling Products</h1>
      <div className="filters">
        <div className="search-bar">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder="Search perfumes, notes, scents..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search perfumes"
          />
          {search && (
            <button type="button" className="search-clear" onClick={onClearSearch} aria-label="Clear search">✕</button>
          )}
        </div>
        <div className="filter-controls">
          <label>Scent family: <select value={fam} onChange={e=>setFam(e.target.value)}>{["All","Floral","Woody","Oriental","Fresh"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Sort by: <select value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></label>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="no-results">
          <p>No perfumes found matching "{search}".</p>
          <button className="btn line" onClick={onClearSearch}>View all perfumes</button>
        </div>
      ) : (
        <div className="grid">{list.map(p=><Card key={p.id} p={p}/>)}</div>
      )}

      <h2 className="title center" style={{color:"var(--tx)",marginTop:48,fontSize:30}}>Special Offers</h2>
      <div className="offer a">
        <div className="art"><img src={IMG.oa} alt="Aqua Serenity"/></div>
        <div><h2>Limited time offer: 20% off on Aqua Serenity perfume</h2><p>Embrace the tranquil lilac notes of a calm evening by the water.</p><button className="btn line" onClick={()=>location.hash="product-13"}>Shop now</button></div>
      </div>
      <div className="offer b">
        <div><h2>Limited time offer: 25% off on Golden Angel perfume</h2><p>Unleash your divine glow with warm amber and honeyed florals.</p><button className="btn line" onClick={()=>location.hash="product-14"}>Shop now</button></div>
        <div className="art"><img src={IMG.ob} alt="Golden Angel"/></div>
      </div>
    </>
  );
}

function Detail({ p, onAddToCart }){
  const [size,setSize]=useState(100);
  const [qty,setQty]=useState(1);
  const [fav,setFav]=useState(false);
  const [more,setMore]=useState(3);

  useEffect(()=>{
    setSize(100);
    setQty(1);
    setFav(false);
    setMore(3);
    window.scrollTo(0,0);
  },[p.id]);

  const unit=Math.round(p.price*(size===50?0.65:size===200?1.7:1));
  const dist=[0,1,2,3,4].map(i=>Math.max(2,Math.round([62,24,9,3,2][i]+(p.rating-4.5)*(i===0?30:-8))));
  const related=PRODUCTS.filter(x=>x.id!==p.id).slice(p.id%5,(p.id%5)+4).concat(PRODUCTS).filter((x,i,a)=>x.id!==p.id&&a.findIndex(y=>y.id===x.id)===i).slice(0,4);
  const reviews=[0,1,2,3,4].map(i=>REVIEWS[(i+p.id)%REVIEWS.length]).slice(0,more);
  const notes=[["Top notes",p.top],["Heart notes",p.heart],["Base notes",p.base]];

  return (
    <>
      <div className="crumb"><span><a href="#">Home</a> / <a href="#">Products</a> / {p.name}</span></div>
      <div className="detail">
        <div className="big"><img src={p.id===3?IMG.hero:IMG["p"+p.id]} alt={p.name}/></div>
        <div className="info">
          <h1>{p.name}</h1>
          <div className="desc">{p.d}</div>
          <div><Stars r={p.rating}/> <small style={{color:"var(--mu)"}}>{p.rating} · {p.rc} reviews</small></div>
          <div className="pr" style={{marginTop:10}}>${unit}</div>
          <div className="sizes" role="group" aria-label="Size">
            {[50,100,200].map(s=>(
              <button key={s} className={"chip"+(size===s?" on":"")} onClick={()=>setSize(s)}>
                {s} ml
              </button>
            ))}
          </div>
          <div className="qty">
            <button className="chip" onClick={()=>setQty(Math.max(1,qty-1))} aria-label="Decrease">−</button>
            <span style={{minWidth:24,textAlign:"center"}}>{qty}</span>
            <button className="chip" onClick={()=>setQty(qty+1)} aria-label="Increase">+</button>
            <button className="btn" onClick={()=>onAddToCart(p, size, qty)}>Add to bag</button>
            <button className="chip" onClick={()=>setFav(!fav)} aria-pressed={fav}>{fav?"♥ Saved":"♡ Save"}</button>
          </div>
          <small style={{color:"var(--mu)"}}>Scent family: {p.fam}</small>
        </div>
      </div>
      <div className="sec"><h2>Product details</h2><p>{p.name} is a {p.fam.toLowerCase()} fragrance that opens with {p.top.join(" and ").toLowerCase()}, moves into {p.heart.join(" and ").toLowerCase()}, and rests on {p.base.join(", ").toLowerCase()}. Available in 50, 100 and 200 ml.</p></div>
      <div className="sec"><h2>The golden overture</h2><p>{p.d} The first spray introduces {p.top[0].toLowerCase()} and {p.top[1].toLowerCase()}, a bright start that gives way to the heart within minutes.</p></div>
      <div className="sec"><h2>Key notes</h2>
        <div className="notes">{notes.map(([t,n],i)=><div key={t}><b>{t}</b><small>{n.join(", ")}</small>{p.id===3?<img className="dot" src={IMG["n"+i]} alt={t}/>:<NoteIcon note={n[0]}/>}</div>)}</div>
      </div>
      <div className="sec"><h2>The heart of elegance</h2><p>{p.heart.join(" and ")} sit at the center of {p.name}, giving it character that stays with you through the day.</p></div>
      <div className="sec"><h2>The ultimate expression of luxury</h2><p>Finished with {p.base.join(", ").toLowerCase()}, this scent lingers softly on skin and fabric. Wear it as a signature or save it for occasions.</p></div>
      <div className="sec"><h2 className="center" style={{color:"var(--amber)"}}>Reviews</h2>
        <div className="rev">
          <div>{[5,4,3,2,1].map((n,i)=><div className="bar" key={n}>{n}<i><b style={{width:Math.min(dist[i],100)+"%"}}/></i>{dist[i]}%</div>)}</div>
          <div className="center"><div style={{font:"600 40px var(--serif)"}}>{p.rating}</div><Stars r={p.rating}/><div style={{color:"var(--mu)",fontSize:13}}>{p.rc} ratings</div></div>
        </div>
        {reviews.map(([n,t,d],i)=>(
          <div className="rv" key={n+i}><div className="av" style={{background:COLORS[i%4]}}>{n[0]}</div><div><Stars r={5-(i===3?1:0)}/><p>{t}</p><small>{n} · {d}</small></div></div>
        ))}
        {more<5&&<div className="center" style={{marginTop:14}}><button className="btn line" onClick={()=>setMore(5)}>Load more</button></div>}
      </div>
      <div className="sec"><h2 className="center" style={{color:"var(--amber)",marginBottom:16}}>Discover more</h2>
        <div className="more">{related.map(r=><Card key={r.id} p={r}/>)}</div>
      </div>
    </>
  );
}

/* ---------- Dedicated Single-Page Cart (with Location & Cash/Card Payment) ---------- */
function CartPage({ cartItems, onUpdateQty, onRemove, onClear }){
  const [receiveMode, setReceiveMode] = useState("delivery");
  const [pin, setPin] = useState({ x: 46, y: 48, label: "Tashkent City Mall" });
  const [address, setAddress] = useState(PRESET_LOCATIONS[0].address);
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [geoMsg, setGeoMsg] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(4, Math.min(96, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(8, Math.min(94, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    const lat = (41.28 + (100 - y) * 0.0006).toFixed(4);
    const lng = (69.21 + x * 0.0011).toFixed(4);
    setPin({ x, y, label: `Pin ${lat}, ${lng}` });
    setAddress(`Map pin (${lat}, ${lng})`);
    setGeoMsg("");
    setError("");
  };

  const handleSelectPreset = (loc) => {
    setPin({ x: loc.x, y: loc.y, label: loc.name });
    setAddress(loc.address);
    setGeoMsg("");
    setError("");
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoMsg("Geolocation is not supported in this browser. Pick a point on the map.");
      return;
    }
    setGeoMsg("Detecting location...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(4);
        const lng = pos.coords.longitude.toFixed(4);
        setPin({ x: 52, y: 50, label: `GPS ${lat}, ${lng}` });
        setAddress(`Current location (${lat}, ${lng})`);
        setGeoMsg("Location updated from GPS.");
        setError("");
      },
      () => {
        setGeoMsg("Unable to access GPS. Click directly on the map or choose a branch.");
      }
    );
  };

  const formatCardNumber = (val) =>
    val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  };

  const handlePlaceOrder = () => {
    if (!address.trim()) {
      setError("Please select or enter a location before placing your order.");
      return;
    }
    if (paymentMethod === "card") {
      const digits = cardNumber.replace(/\s/g, "");
      if (digits.length < 16) {
        setError("Please enter a valid 16-digit card number.");
        return;
      }
      if (cardExpiry.length < 5 || cardCvv.length < 3) {
        setError("Please enter card expiry (MM/YY) and 3-digit CVV.");
        return;
      }
    }
    setError("");
    setPlacedOrder({
      itemsCount: totalCount,
      total,
      receiveMode,
      address: address.trim(),
      phone: phone.trim(),
      paymentMethod,
      cardLast4: paymentMethod === "card" ? cardNumber.replace(/\s/g, "").slice(-4) : ""
    });
    onClear();
    window.scrollTo(0, 0);
  };

  if (placedOrder) {
    return (
      <div className="cart-page">
        <div className="cart-section order-done">
          <h2>Order Confirmed</h2>
          <p>Thank you! Your perfume order has been received.</p>
          <div className="order-meta">
            <div><span>Items</span><b>{placedOrder.itemsCount}</b></div>
            <div><span>Method</span><b>{placedOrder.receiveMode === "pickup" ? "Store Pickup" : "Delivery"}</b></div>
            <div><span>Location</span><b>{placedOrder.address}</b></div>
            {placedOrder.phone && <div><span>Phone</span><b>{placedOrder.phone}</b></div>}
            <div>
              <span>Payment</span>
              <b>
                {placedOrder.paymentMethod === "cash"
                  ? "Cash (Naqd)"
                  : `Card (•••• ${placedOrder.cardLast4})`}
              </b>
            </div>
            <div><span>Total</span><b>${placedOrder.total}</b></div>
          </div>
          <a href="#" className="btn">Continue Shopping</a>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page-head">
        <div>
          <a href="#" className="cart-back-link">← Back to Perfumes</a>
          <h1 style={{marginTop:12}}>Shopping Bag ({totalCount})</h1>
        </div>
        {cartItems.length > 0 && (
          <button className="chip" onClick={onClear}>Clear bag</button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-section cart-empty">
          <svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="var(--mu)" strokeWidth="1.5">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <p>Your shopping bag is empty.</p>
          <a href="#" className="btn line">Explore Perfumes</a>
        </div>
      ) : (
        <>
          {/* 1. Selected Perfumes */}
          <section className="cart-section">
            <h2 className="cart-section-title">1. Your Perfumes</h2>
            <p className="cart-section-sub">Review your selected fragrances and quantities.</p>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={`${item.id}-${item.size}`}>
                  <img src={item.img} alt={item.name} className="cart-thumb" />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <span className="cart-item-size">{item.size} ml</span>
                    <div className="cart-item-price">${item.price} each</div>
                    <div className="cart-qty-ctrl">
                      <button onClick={() => onUpdateQty(item.id, item.size, -1)} aria-label="Decrease">−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, item.size, 1)} aria-label="Increase">+</button>
                    </div>
                  </div>
                  <div className="cart-item-right">
                    <span className="cart-item-total">${item.price * item.qty}</span>
                    <button className="cart-remove" onClick={() => onRemove(item.id, item.size)} title="Remove item">Remove ✕</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Location Selection & Receiving Option */}
          <section className="cart-section">
            <h2 className="cart-section-title">2. Location & Receiving</h2>
            <p className="cart-section-sub">Mark your location on the map or choose a pickup point to receive your order.</p>

            <div className="loc-mode-tabs">
              <button
                type="button"
                className={"loc-tab" + (receiveMode === "delivery" ? " on" : "")}
                onClick={() => setReceiveMode("delivery")}
              >
                <b>Courier Delivery</b>
                <small>Deliver directly to your pinned location</small>
              </button>
              <button
                type="button"
                className={"loc-tab" + (receiveMode === "pickup" ? " on" : "")}
                onClick={() => setReceiveMode("pickup")}
              >
                <b>Store Pickup</b>
                <small>Pick up from our nearest boutique</small>
              </button>
            </div>

            <div className="loc-presets">
              {PRESET_LOCATIONS.map((loc) => (
                <button
                  type="button"
                  key={loc.name}
                  className={"chip" + (pin.label === loc.name ? " on" : "")}
                  onClick={() => handleSelectPreset(loc)}
                >
                  {loc.name}
                </button>
              ))}
            </div>

            <div className="loc-map" onClick={handleMapClick} role="button" tabIndex={0} aria-label="Click on map to set location">
              <div className="loc-map-road" style={{left:"0",right:"0",top:"48%",height:"3px"}} />
              <div className="loc-map-road" style={{top:"0",bottom:"0",left:"46%",width:"3px"}} />
              <div className="loc-map-road" style={{left:"0",right:"0",top:"22%",height:"2px",transform:"rotate(6deg)"}} />
              <div className="loc-pin" style={{left:`${pin.x}%`,top:`${pin.y}%`}}>
                <div className="loc-pin-dot" />
                <div className="loc-pin-tag">{pin.label}</div>
              </div>
              <div className="loc-map-label">Click anywhere on the map to place pin</div>
            </div>

            <div className="loc-actions">
              <button type="button" className="chip on" onClick={handleUseCurrentLocation}>
                Use my GPS location
              </button>
              {geoMsg && <small style={{color:"var(--mu)"}}>{geoMsg}</small>}
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="loc-address">Address / Location</label>
                <input
                  id="loc-address"
                  type="text"
                  placeholder="Street, building, apartment..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="loc-phone">Phone number</label>
                <input
                  id="loc-phone"
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="field" style={{marginBottom:0}}>
              <label htmlFor="loc-note">Delivery / pickup note (optional)</label>
              <input
                id="loc-note"
                type="text"
                placeholder="Entrance code, landmark, or preferred time..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </section>

          {/* 3. Payment Method (Cash or Card) */}
          <section className="cart-section">
            <h2 className="cart-section-title">3. Payment Method</h2>
            <p className="cart-section-sub">Choose how you would like to pay for your order.</p>

            <div className="pay-options">
              <button
                type="button"
                className={"pay-card" + (paymentMethod === "cash" ? " on" : "")}
                onClick={() => { setPaymentMethod("cash"); setError(""); }}
              >
                <span className="pay-radio" />
                <div>
                  <b>Cash (Naqd)</b>
                  <small>Pay with cash when receiving your perfume</small>
                </div>
              </button>

              <button
                type="button"
                className={"pay-card" + (paymentMethod === "card" ? " on" : "")}
                onClick={() => { setPaymentMethod("card"); setError(""); }}
              >
                <span className="pay-radio" />
                <div>
                  <b>Card (Karta)</b>
                  <small>Uzcard, Humo, Visa or Mastercard</small>
                </div>
              </button>
            </div>

            {paymentMethod === "card" && (
              <div className="card-fields">
                <div className="field">
                  <label htmlFor="card-num">Card number</label>
                  <input
                    id="card-num"
                    type="text"
                    inputMode="numeric"
                    placeholder="8600 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  />
                </div>
                <div className="form-grid">
                  <div className="field" style={{marginBottom:0}}>
                    <label htmlFor="card-exp">Expiry (MM/YY)</label>
                    <input
                      id="card-exp"
                      type="text"
                      inputMode="numeric"
                      placeholder="12/28"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                    />
                  </div>
                  <div className="field" style={{marginBottom:0}}>
                    <label htmlFor="card-cvv">CVV</label>
                    <input
                      id="card-cvv"
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="123"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 4. Order Summary & Confirm */}
          <section className="cart-section">
            <div className="summary-row"><span>Items ({totalCount})</span><span>${total}</span></div>
            <div className="summary-row"><span>Receiving</span><span>{receiveMode === "pickup" ? "Store Pickup" : "Free Delivery"}</span></div>
            <div className="summary-row"><span>Location</span><span>{address || "Not selected"}</span></div>
            <div className="summary-row"><span>Payment method</span><span>{paymentMethod === "cash" ? "Cash (Naqd)" : "Card (Karta)"}</span></div>
            <div className="summary-row total"><span>Total</span><b>${total}</b></div>

            {error && <p className="cart-error">{error}</p>}

            <button
              type="button"
              className="btn"
              style={{width:"100%",padding:"13px",fontSize:"16px",marginTop:"14px"}}
              onClick={handlePlaceOrder}
            >
              Confirm Order • ${total}
            </button>
          </section>
        </>
      )}
    </div>
  );
}

export default function App(){
  const parseRoute = () => {
    if (location.hash === "#cart") return { page: "cart", product: null };
    const m = location.hash.match(/^#product-(\d+)$/);
    const prod = m ? PRODUCTS.find(p => p.id === +m[1]) : null;
    return prod ? { page: "detail", product: prod } : { page: "catalog", product: null };
  };

  const [route, setRoute] = useState(parseRoute);
  const [search, setSearch] = useState("");
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("localface_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("localface_cart", JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  useEffect(() => {
    const f = () => setRoute(parseRoute());
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);

  const totalCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleAddToCart = (itemProduct, size, qty) => {
    const unitPrice = Math.round(itemProduct.price * (size === 50 ? 0.65 : size === 200 ? 1.7 : 1));
    setCartItems(prev => {
      const idx = prev.findIndex(item => item.id === itemProduct.id && item.size === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      } else {
        return [...prev, {
          id: itemProduct.id,
          name: itemProduct.name,
          price: unitPrice,
          size,
          qty,
          img: itemProduct.id === 3 ? IMG.hero : IMG["p" + itemProduct.id]
        }];
      }
    });
    window.location.hash = "cart";
  };

  const handleUpdateQty = (id, size, delta) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id && item.size === size) {
          const newQty = item.qty + delta;
          return newQty > 0 ? { ...item, qty: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const handleRemove = (id, size) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.size === size)));
  };

  const handleClear = () => {
    setCartItems([]);
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="wrap">
        {route.page === "cart" ? (
          <CartPage
            cartItems={cartItems}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemove}
            onClear={handleClear}
          />
        ) : route.page === "detail" ? (
          <Detail p={route.product} onAddToCart={handleAddToCart} />
        ) : (
          <Catalog search={search} onSearchChange={setSearch} onClearSearch={() => setSearch("")} />
        )}
        <Footer/>
      </div>

      {route.page !== "cart" && (
        <a href="#cart" className="floating-bag" aria-label="Open shopping bag">
          <svg className="bag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span>Bag</span>
          <span className="bag-count">{totalCount}</span>
        </a>
      )}
    </>
  );
}
