import { useEffect, useMemo, useRef, useState } from 'react';
import heroCollage from './assets/blog/hero-collage.jpg';
import blog1Img from './assets/blog/blog-1-signature.jpg';
import blog2Img from './assets/blog/blog-2-curating.jpg';
import blog3Img from './assets/blog/blog-3-notes.jpg';
import blog4Img from './assets/blog/blog-4-lavender.jpg';
import blog5Img from './assets/blog/blog-5-history.jpg';
import blog6Img from './assets/blog/blog-6-rose.jpg';
import blog7Img from './assets/blog/blog-7-amber.jpg';
import blog8Img from './assets/blog/blog-8-bergamot.jpg';
import blog9Img from './assets/blog/blog-9-atelier.jpg';
import blog10Img from './assets/blog/blog-10-woody.jpg';
import blog11Img from './assets/blog/blog-11-layering.jpg';
import blog12Img from './assets/blog/blog-12-jasmine.jpg';
import blog13Img from './assets/blog/blog-13-pinkcrystal.jpg';
import blog14Img from './assets/blog/blog-14-apothecary.jpg';
import blog15Img from './assets/blog/blog-15-frosted.jpg';
import blog16Img from './assets/blog/blog-16-blossom.jpg';
import blog17Img from './assets/blog/blog-17-travertine.jpg';
import blog18Img from './assets/blog/blog-18-sunlit.jpg';
import blog19Img from './assets/blog/blog-19-botanical.jpg';
import blog20Img from './assets/blog/blog-20-dappled.jpg';
import blog21Img from './assets/blog/blog-21-espresso.jpg';

const HERO_COLLAGE_IMAGE = heroCollage;

const BLOG_CATEGORIES = [
  'Signature & Style',
  'Luxury Collections',
  'Fragrance Notes',
  'Botanical Ingredients',
  'Perfume History',
];

const BLOG_POSTS = [
  {
    id: 1,
    title: 'Finding Your Signature Scent: A Guide to Perfume Personalities',
    excerpt:
      "Embark on a journey of self-discovery as we delve into the concept of perfume personalities. From bold and adventurous to elegant and timeless, there's a fragrance that perfectly complements your essence. Let us help you find your signature scent, a fragrant expression of your unique style.",
    image: blog1Img,
    category: 'Signature & Style',
    date: '2023-10-18',
    readTime: '5 min read',
    author: 'Elena Vance',
    content: [
      'Choosing a signature scent is much like selecting a piece of heirloom jewelry — it speaks before you say a word and lingers fondly in memory long after you leave a room. Rather than chasing fleeting trends, the art of finding your personal fragrance begins with understanding your perfume personality.',
      'Warm, spicy oriental compositions anchored by amber, saffron, and sandalwood resonate deeply with bold and charismatic spirits. Crisp citrus and marine accords suit minimalist, energetic wardrobes, while powdery iris and white florals reflect timeless sophistication.',
      'To test a fragrance properly, wear it directly on your wrist for an entire day. Allow the fleeting top notes to give way to the heart and dry-down before deciding if the composition truly feels like home on your skin.',
    ],
  },
  {
    id: 2,
    title: 'The Art of Curating a Luxury Perfume Collection: A Symphony of Scents and Stories',
    excerpt:
      "A luxury perfume collection is not just an assortment of fragrances; it is a reflection of one's taste, personality, and experiences. Each bottle holds a unique olfactory journey, crafted with the finest ingredients and artistic mastery.",
    image: blog2Img,
    category: 'Luxury Collections',
    date: '2023-10-11',
    readTime: '6 min read',
    author: 'Julian Mercer',
    content: [
      'A thoughtful fragrance wardrobe balances mood, season, and occasion. Instead of collecting dozens of similar bottles, master collectors build around distinct olfactory pillars: a radiant daytime citrus, an intimate skin musk, a statement evening oud, and a comforting resinous scent for cooler nights.',
      'Storage matters just as much as selection. Keep flacons away from direct sunlight and bathroom humidity so delicate natural absolutes and volatile citrus oils preserve their brilliance for years.',
      'Each bottle in your collection eventually becomes a scent diary — reminding you of milestone evenings, sunlit travels, and quiet rituals.',
    ],
  },
  {
    id: 3,
    title: 'Decoding Fragrance Notes: Unraveling the Symphony of Scents',
    excerpt:
      'Ever wondered how perfumers compose their masterpieces? Unravel the mystery behind fragrance notes — top, middle, and base — and learn how each layer contributes to the overall olfactory experience of a perfume. Get ready to appreciate your favorite scents on a whole new level!',
    image: blog3Img,
    category: 'Fragrance Notes',
    date: '2023-10-04',
    readTime: '4 min read',
    author: 'Claire Moreau',
    content: [
      'Every fine perfume unfolds like a musical composition structured across three distinct movements: top, heart, and base notes.',
      'Top notes — often bergamot, pink pepper, or neroli — create the sparkling first impression during the opening 15 minutes. As they evaporate, the heart (or middle) notes step forward with lush jasmine, rose, or cardamom, forming the emotional core of the fragrance.',
      'Finally, rich base notes such as vanilla bean, labdanum, cedarwood, and vetiver anchor the composition on the skin for hours, giving the scent depth and lasting sillage.',
    ],
  },
  {
    id: 4,
    title: 'The Soothing Symphony of Lavender Perfumes: Unlocking the Secrets of a Fragrant Elixir',
    excerpt:
      'Lavender, with its enchanting aroma and rich history, has been cherished for centuries as a symbol of relaxation, healing, and timeless beauty. In the world of perfumery, lavender plays a key role in creating captivating fragrances loved by many.',
    image: blog4Img,
    category: 'Botanical Ingredients',
    date: '2023-09-25',
    readTime: '5 min read',
    author: 'Sébastien Laurent',
    content: [
      'Harvested at peak bloom across sun-drenched Provençal plateaus, fine French lavender offers far more complexity than simple soap-like freshness. Its herbal camphoraceous lift seamlessly bridges aromatic fougères and modern unisex gourmands.',
      'When paired with tonka bean, bergamot, and warm oakmoss, lavender transforms from tranquil botanical into an effortlessly polished evening signature.',
      'High-altitude lavender oil retains delicate floral-honey undertones that calm the senses while lending crisp structure to warm woody compositions.',
    ],
  },
  {
    id: 5,
    title: "A Journey Through Time: Unearthing Perfumery's Rich History",
    excerpt:
      'In our blog collection, we invite you to embark on a journey through time, where we explore the fascinating history of perfumery. From ancient civilizations to modern-day masterpieces, we unravel the tales of how scents have adorned humanity throughout the ages.',
    image: blog5Img,
    category: 'Perfume History',
    date: '2023-09-17',
    readTime: '7 min read',
    author: 'Dr. Nadia Al-Mansoor',
    content: [
      'Long before glass atomizers existed, ancient perfumers in Mesopotamia and Egypt steeped precious resins like frankincense and myrrh into oils and balms used in sacred rituals and royal courts.',
      'Centuries later, advances in steam distillation across the Islamic Golden Age unlocked pure rosewater and essential oils, paving the way for the legendary European fragrance ateliers of Grasse and Paris.',
      'Today, contemporary perfumers honor that heritage by blending time-tested natural extractions with sustainable botanical innovations.',
    ],
  },
  {
    id: 6,
    title: 'The Timeless Elegance of Rose Perfumes: Unveiling the Queen of Flowers in Fragrance',
    excerpt:
      'Rose, often referred to as the "Queen of Flowers," has held a special place in human culture and history for centuries. Beyond its captivating beauty, this iconic blossom has also inspired perfumers to create some of the most timeless and exquisite fragrances in the world.',
    image: blog6Img,
    category: 'Botanical Ingredients',
    date: '2023-09-09',
    readTime: '5 min read',
    author: 'Elena Vance',
    content: [
      'From dewy Rosa Centifolia harvested at dawn in Grasse to velvety Damask rose prized for its spicy-honey depth, no single flower offers a wider expressive range in fine perfumery.',
      'Modern noses love pairing translucent rose petals with crisp aquatic accords, blackcurrant bud, or smoky patchouli to reinvent this classic blossom for a new generation.',
      'Whether worn as a whisper-soft veil or an opulent chypre centerpiece, rose remains eternally captivating.',
    ],
  },
  {
    id: 7,
    title: 'Golden Amber & Saffron: The Allure of Warm Oriental Extracts',
    excerpt:
      'Step into the luminous warmth of ambered resins and crimson saffron threads. Learn why spiced oriental fragrances create an unforgettable evening aura that deepens gracefully on the skin.',
    image: blog7Img,
    category: 'Fragrance Notes',
    date: '2023-09-01',
    readTime: '5 min read',
    author: 'Julian Mercer',
    content: [
      'Amber in perfumery is a rich fantasy accord woven from labdanum, benzoin, and Madagascar vanilla. When crowned with leathery red saffron, it radiates quiet luxury and sensual depth.',
      'Because these heavy resinous molecules evaporate slowly, oriental extracts shine brightest in twilight air and cooler seasons, enveloping the wearer in a golden veil.',
    ],
  },
  {
    id: 8,
    title: 'Mediterranean Citrus & Neroli: Capturing Sunlit Brightness in Glass',
    excerpt:
      'From bitter orange blossoms to cold-pressed Sicilian bergamot, explore how sparkling citrus top notes bring effortless energy and crisp radiance to modern luxury compositions.',
    image: blog8Img,
    category: 'Botanical Ingredients',
    date: '2023-08-24',
    readTime: '4 min read',
    author: 'Claire Moreau',
    content: [
      'Bergamot is the jewel of Calabrian groves — simultaneously zesty, floral, and lightly tea-like. Paired with steam-distilled neroli petals, it creates an instant lift of Mediterranean sunlight.',
      'Master perfumers anchor volatile citrus oils with clean white musks and ambroxan so that morning freshness lingers well into the afternoon.',
    ],
  },
  {
    id: 9,
    title: "Inside the Perfumer's Organ: How Iconic Formulas Are Born",
    excerpt:
      'Discover the meticulous craft behind every bespoke flacon — from hundreds of amber essence vials and hand-labeled blotter strips to months of patient maceration.',
    image: blog9Img,
    category: 'Perfume History',
    date: '2023-08-15',
    readTime: '6 min read',
    author: 'Dr. Nadia Al-Mansoor',
    content: [
      'A classic perfumer’s organ arranges hundreds of natural absolutes and fine aroma molecules in tiered arcs, allowing the nose to compose accords much like a pianist voices a chord.',
      'Even after a formula is finalized, the concentrate must rest and macerate for weeks so every botanical oil harmonizes into one seamless, rounded scent.',
    ],
  },
  {
    id: 10,
    title: 'Cedarwood, Vetiver & Moss: The Grounded Soul of Woody Chypres',
    excerpt:
      'Explore the earthy elegance of forest roots, damp oakmoss, and noble cedarwood that lend quiet confidence and architectural poise to timeless unisex fragrances.',
    image: blog10Img,
    category: 'Luxury Collections',
    date: '2023-08-06',
    readTime: '5 min read',
    author: 'Sébastien Laurent',
    content: [
      'Woody and chypre fragrances bridge nature and tailoring. Smoky Haitian vetiver brings crisp mineral earthiness, while Atlas cedar provides dry, resinous structure.',
      'Worn on wool or warm skin, these forest-inspired compositions convey understated authority without ever feeling overpowering.',
    ],
  },
  {
    id: 11,
    title: 'The Art of Perfume Layering: Pairing Contrasting Scents for Depth',
    excerpt:
      'Master the modern ritual of scent layering by combining deep smoky woods with luminous florals or vanilla musks to craft a fragrance signature uniquely your own.',
    image: blog11Img,
    category: 'Signature & Style',
    date: '2023-07-28',
    readTime: '4 min read',
    author: 'Elena Vance',
    content: [
      'Layering invites you to become your own perfumer. Start with a deeper woody, amber, or leather-toned base scent on your pulse points, then mist a lighter floral or citrus fragrance over the top.',
      'Limiting yourself to two complementary fragrances prevents muddiness and lets each accord breathe cleanly across the day.',
    ],
  },
  {
    id: 12,
    title: 'Night-Blooming Jasmine: The Intoxicating Heart of Floral Elixirs',
    excerpt:
      'Picked before sunrise when its petals hold peak aromatic richness, jasmine sambac brings creamy radiance and magnetic allure to the world’s finest floral perfumes.',
    image: blog12Img,
    category: 'Botanical Ingredients',
    date: '2023-07-19',
    readTime: '5 min read',
    author: 'Claire Moreau',
    content: [
      'Known as the moonlight flower, jasmine releases its fullest narcotic sweetness after dusk. Harvesters gather each delicate blossom by hand at dawn before the sun diminishes its essential oils.',
      'Just a drop of jasmine absolute transforms a composition, lending velvety richness, warm tea facets, and luminous elegance.',
    ],
  },
  {
    id: 13,
    title: 'Crystal Flacons & Light: Why Bottle Design Shapes Scent Perception',
    excerpt:
      'From faceted pink crystal to hand-polished stoppers, explore how luxury glassmakers design vessels that honor and protect the liquid artistry inside.',
    image: blog13Img,
    category: 'Luxury Collections',
    date: '2023-07-10',
    readTime: '5 min read',
    author: 'Julian Mercer',
    content: [
      'Long before the first spritz reaches the air, the silhouette and weight of a crystal bottle set an emotional expectation. Refracted light through tinted glass hints at whether a juice inside is airy, romantic, or deeply nocturnal.',
      'Heritage glasshouses still finish luxury collars and stoppers by hand, turning every flacon into a sculptural object for your vanity.',
    ],
  },
  {
    id: 14,
    title: 'European Apothecary Heritage: From Botanical Tinctures to Haute Parfumerie',
    excerpt:
      'Step inside sun-lit nineteenth-century apothecaries where herbalists blended distilled blossoms, tinctures, and resins into the earliest modern colognes.',
    image: blog14Img,
    category: 'Perfume History',
    date: '2023-07-02',
    readTime: '6 min read',
    author: 'Dr. Nadia Al-Mansoor',
    content: [
      'Long before boutique fragrance houses lined Parisian boulevards, European apothecaries served as laboratories of scent and wellness, infusing rosemary, orange blossom, and iris root into aromatic waters.',
      'Those foundational formulas laid the blueprint for classic eau de cologne and modern botanical perfumery.',
    ],
  },
  {
    id: 15,
    title: 'Minimalist Frosted Glass & Sheer Skin Musks: The New Quiet Luxury',
    excerpt:
      'Discover why translucent second-skin musks, clean woods, and understated frosted silhouettes have become the signature of effortless modern elegance.',
    image: blog15Img,
    category: 'Signature & Style',
    date: '2023-06-24',
    readTime: '4 min read',
    author: 'Elena Vance',
    content: [
      'Not every memorable fragrance announces itself from across the hall. Sheer skin musks, ambrette seed, and cashmere woods melt into your natural warmth to create an intimate aura noticed only up close.',
      'Paired with matte frosted flacons, this quiet luxury movement celebrates subtlety, comfort, and authenticity.',
    ],
  },
  {
    id: 16,
    title: 'Spring Blossoms in Perfumery: Cherry Petal, Peony, and White Tea',
    excerpt:
      'Delicate, airy, and uplifting — learn how perfumers capture fleeting spring blossoms that cannot be steam-distilled using modern headspace artistry.',
    image: blog16Img,
    category: 'Botanical Ingredients',
    date: '2023-06-15',
    readTime: '5 min read',
    author: 'Claire Moreau',
    content: [
      'Unlike rose or lavender, delicate blooms such as cherry blossom, lily of the valley, and peony yield almost no oil through traditional distillation.',
      'Instead, perfumers reconstruct their dewy green-floral radiance by blending headspace analysis with mimosa, white tea, and airy musks.',
    ],
  },
  {
    id: 17,
    title: 'Extrait vs. Eau de Parfum: Understanding Fragrance Concentrations',
    excerpt:
      'Confused by Eau de Toilette, Eau de Parfum, and Extrait? Unpack how aromatic oil percentages influence projection, richness, and longevity on skin.',
    image: blog17Img,
    category: 'Fragrance Notes',
    date: '2023-06-07',
    readTime: '5 min read',
    author: 'Julian Mercer',
    content: [
      'Concentration shapes more than strength — it alters how quickly a perfume moves from top notes to base. Lighter concentrations emphasize sparkling citrus openings, while Extraits amplify velvety heart and base accords.',
      'Understanding concentration helps you pick the ideal format for warm afternoons versus black-tie evenings.',
    ],
  },
  {
    id: 18,
    title: 'How to Store Your Perfumes: Preserving Delicate Top Notes for Years',
    excerpt:
      'Sunlight, heat, and oxygen are the quiet enemies of fine fragrance. Follow these simple archival habits to keep every bottle smelling true to its first spray.',
    image: blog18Img,
    category: 'Luxury Collections',
    date: '2023-05-29',
    readTime: '4 min read',
    author: 'Sébastien Laurent',
    content: [
      'Natural citrus oils and delicate florals oxidize rapidly when left on sunlit windowsills or humid bathroom shelves.',
      'Store treasured bottles upright inside dark drawers or original presentation boxes at steady room temperature to preserve every nuance for years.',
    ],
  },
  {
    id: 19,
    title: 'Dried Botanicals & Resins: The Secret Texture Behind Niche Scents',
    excerpt:
      'Explore how dried immortelle, myrrh tears, and sun-cured woods give artisanal niche fragrances their unmistakable tactile warmth and golden glow.',
    image: blog19Img,
    category: 'Fragrance Notes',
    date: '2023-05-19',
    readTime: '5 min read',
    author: 'Dr. Nadia Al-Mansoor',
    content: [
      'Dried botanicals introduce honeyed hay, toasted spice, and mineral facets that fresh flowers alone cannot achieve.',
      'Perfumers weave immortelle, dried chamomile, and benzoin resin together to give compositions a nostalgic, sun-baked elegance.',
    ],
  },
  {
    id: 20,
    title: 'Day-to-Night Fragrance Wardrobes: Building Versatility in Three Bottles',
    excerpt:
      'You do not need thirty bottles to feel dressed for every hour. Learn the minimalist three-scent formula that carries you from morning coffee to midnight.',
    image: blog20Img,
    category: 'Signature & Style',
    date: '2023-05-10',
    readTime: '4 min read',
    author: 'Elena Vance',
    content: [
      'A curated trio begins with a crisp daytime scent rich in neroli or green tea, followed by an adaptable floral-woody signature for meetings and dinner.',
      'Complete the triad with an enveloping evening extract of amber, oud, or smoky vanilla for unforgettable nights.',
    ],
  },
  {
    id: 21,
    title: 'Roasted Tonka, Vanilla & Cacao: The Rise of Dark Gourmand Elegance',
    excerpt:
      'Far beyond sugary treats, modern luxury gourmands pair bitter cacao nibs, roasted tonka bean, and smoky vanilla pods with dark woods for seductive sophistication.',
    image: blog21Img,
    category: 'Fragrance Notes',
    date: '2023-05-01',
    readTime: '5 min read',
    author: 'Julian Mercer',
    content: [
      'Contemporary dark gourmands trade syrupy sweetness for roasted, bittersweet complexity. Whole Madagascar vanilla pods bring leathery warmth, while roasted tonka adds almond-tobacco depth.',
      'Balanced with dark cacao and cedar, these decadent extracts feel tailored, grown-up, and irresistibly comforting.',
    ],
  },
];

function Dropdown({
  value,
  options,
  onChange,
  icon = 'filter',
  defaultValue,
  ariaLabel,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption =
    options.find((opt) => opt.value === value) || options[0];
  const isActive = defaultValue !== undefined && value !== defaultValue;

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleClickOutside(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const isHighlighted = isOpen || isActive;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        className={`inline-flex items-center gap-[10px] min-w-[196px] max-[600px]:w-full max-[600px]:min-w-0 h-[44px] px-[14px] rounded-[8px] text-[13.5px] font-medium cursor-pointer border transition-all duration-200 ${
          isHighlighted
            ? 'border-[#e7a675]/65 bg-[#ab572d]/[0.12] text-white shadow-[0_0_0_3px_rgba(171,87,45,0.14)]'
            : 'bg-white/[0.04] border-white/[0.16] text-[#cfcfcf] hover:bg-white/[0.08] hover:border-[#e7a675]/45 hover:text-white'
        }`}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="inline-flex text-[#e7a675] shrink-0" aria-hidden="true">
          {icon === 'filter' ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M7 12h10M10 18h4" />
            </svg>
          )}
        </span>

        <span className="flex-1 text-left whitespace-nowrap">
          {selectedOption?.label}
        </span>

        <span
          className={`inline-flex transition-all duration-200 ${
            isOpen ? 'rotate-180 text-[#e7a675]' : 'text-[#9a9a9a]'
          }`}
          aria-hidden="true"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <ul
          className="absolute top-[calc(100%+8px)] right-0 min-w-[240px] max-[600px]:left-0 max-[600px]:right-0 max-[600px]:min-w-0 m-0 p-[6px] list-none bg-[#121212]/[0.96] backdrop-blur-[18px] border border-[#e7a675]/[0.28] rounded-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.82)] z-40"
          role="listbox"
          aria-label={ariaLabel}
        >
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`w-full flex items-center gap-[10px] py-[10px] px-[12px] border-0 rounded-[7px] text-[13.5px] text-left cursor-pointer transition-colors duration-150 ${
                    selected
                      ? 'bg-[#ab572d]/[0.22] text-white font-semibold'
                      : 'bg-transparent text-[#cfcfcf] hover:bg-white/[0.07] hover:text-white'
                  }`}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                >
                  <span className="flex-1">{option.label}</span>
                  {option.count !== undefined && (
                    <span
                      className={`text-[11.5px] py-[2px] px-[7px] rounded-full ${
                        selected
                          ? 'bg-[#e7a675]/[0.22] text-[#e7a675]'
                          : 'bg-white/[0.07] text-[#9a9a9a]'
                      }`}
                    >
                      {option.count}
                    </span>
                  )}
                  {selected && (
                    <span className="inline-flex text-[#e7a675]" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function BlogModal({ post, onClose }) {
  useEffect(() => {
    if (!post) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      className="fixed inset-0 bg-black/[0.82] backdrop-blur-[6px] flex items-center justify-center p-6 z-[100]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lf-blog-modal-title"
      onClick={onClose}
    >
      <article
        className="w-full max-w-[760px] max-h-[90vh] overflow-y-auto bg-[#111111] border border-white/[0.14] rounded-[10px] shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[290px] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover block"
          />
          <button
            type="button"
            className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/30 bg-black/70 text-white text-[20px] leading-none cursor-pointer flex items-center justify-center transition-colors duration-200 hover:bg-[#ab572d] hover:border-[#ab572d]"
            aria-label="Close article"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="pt-7 px-8 pb-[34px] max-[600px]:pt-[22px] max-[600px]:px-5 max-[600px]:pb-[26px]">
          <div className="flex items-center gap-3 flex-wrap text-[12.5px] text-[#e7a675] mb-3">
            <span className="bg-[#ab572d]/[0.18] border border-[#ab572d]/[0.45] py-[3px] px-[10px] rounded-full">
              {post.category}
            </span>
            <span>{post.author}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <h2
            id="lf-blog-modal-title"
            className="m-0 mb-[18px] text-[24px] leading-[1.35] font-semibold text-white"
          >
            {post.title}
          </h2>
          {post.content.map((paragraph, index) => (
            <p
              key={index}
              className="text-[14.5px] leading-[1.75] text-[#cfcfcf] m-0 mb-4 last:mb-0"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}

/**
 * Single-file Blogs Collection page styled entirely with Tailwind CSS.
 * Optional props for integrating with any team router or parent layout:
 * - onSelectPost(post): called when a user clicks "Read More" (falls back to built-in BlogModal).
 * - onNavigate(route): called when a user clicks the "Home" breadcrumb link.
 * - searchFocusTrigger: increment/change to scroll and focus the search bar from a shared Navbar.
 */
export default function Box({
  onSelectPost,
  onNavigate,
  searchFocusTrigger = 0,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [activePost, setActivePost] = useState(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (!searchFocusTrigger) return;
    searchInputRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
    const timer = setTimeout(() => searchInputRef.current?.focus(), 250);
    return () => clearTimeout(timer);
  }, [searchFocusTrigger]);

  const categoryOptions = useMemo(
    () => [
      {
        value: 'all',
        label: 'Filter by Category',
        count: BLOG_POSTS.length,
      },
      ...BLOG_CATEGORIES.map((category) => ({
        value: category,
        label: category,
        count: BLOG_POSTS.filter((p) => p.category === category).length,
      })),
    ],
    []
  );

  const sortOptions = [
    { value: 'featured', label: 'Sort by' },
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'title-asc', label: 'Title (A–Z)' },
  ];

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'all' || post.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'newest') {
      return [...matched].sort((a, b) => b.date.localeCompare(a.date));
    }
    if (sortBy === 'oldest') {
      return [...matched].sort((a, b) => a.date.localeCompare(b.date));
    }
    if (sortBy === 'title-asc') {
      return [...matched].sort((a, b) => a.title.localeCompare(b.title));
    }
    return matched;
  }, [searchQuery, selectedCategory, sortBy]);

  function handleResetFilters() {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('featured');
  }

  function handleReadMore(post) {
    if (onSelectPost) {
      onSelectPost(post);
      return;
    }
    setActivePost(post);
  }

  function handleBreadcrumbHome(event) {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('home');
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-white antialiased font-['Plus_Jakarta_Sans',-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif]">
      <main className="text-white pt-4 pb-20 flex-1">
        <div className="w-full max-w-[1220px] mx-auto px-6">
          <nav
            className="flex items-center gap-2 text-[12px] text-[#9a9a9a] mt-[14px] mb-6"
            aria-label="Breadcrumb"
          >
            <a
              href="#home"
              onClick={handleBreadcrumbHome}
              className="hover:text-white transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#cfcfcf]">Blog</span>
          </nav>

          <h1 className="text-center text-[clamp(32px,4vw,44px)] font-medium tracking-[-0.01em] mt-2 mb-11 text-white">
            Our Blog Collection
          </h1>

          <section
            className="grid grid-cols-[1fr_1.06fr] gap-12 items-center mb-[58px] max-[820px]:grid-cols-1 max-[820px]:gap-7"
            aria-labelledby="discover-heading"
          >
            <div>
              <h2
                id="discover-heading"
                className="text-[clamp(22px,2.3vw,28px)] font-medium m-0 mb-[18px] text-white"
              >
                Discover the Art of Perfumery
              </h2>
              <p className="text-[14.5px] leading-[1.72] text-[#cfcfcf] m-0 mb-[18px]">
                Welcome to Local Face&apos;s Perfumery Blog Collection! Here, we
                invite you to immerse yourself in the captivating world of
                fragrances, where each blog post is a sensory journey that unveils
                the magic and allure of perfumes. Our team of fragrance
                enthusiasts, industry experts, and perfumers have curated an array
                of captivating articles to enrich your understanding and
                appreciation for these olfactory delights.
              </p>
              <p className="text-[14.5px] leading-[1.72] text-[#cfcfcf] m-0">
                At Local Face, we believe that perfumery is an extraordinary
                fusion of art, science, and emotion. Our passion for exquisite
                fragrances has inspired us to curate a treasure trove of blog
                posts, each designed to ignite your senses and deepen your
                appreciation for these olfactory wonders.
              </p>
            </div>

            <div className="rounded-[4px] overflow-hidden bg-[#111111] aspect-[4/3] shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
              <img
                src={HERO_COLLAGE_IMAGE}
                alt="Collage of luxury glass perfume bottles and sunlit perfumery scenes"
                className="w-full h-full object-cover block"
              />
            </div>
          </section>

          <section
            className="flex items-center justify-between gap-6 mb-11 flex-wrap"
            aria-label="Filter and search articles"
          >
            <div className="relative w-full max-w-[380px]">
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Search here"
                aria-label="Search blog posts"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-[44px] bg-white text-[#141414] border-0 rounded-[6px] pl-4 pr-[42px] text-[14px] outline-none placeholder:text-[#777777] focus:shadow-[0_0_0_2px_#ab572d] transition-shadow duration-200"
              />
              <span
                className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#555555] pointer-events-none flex"
                aria-hidden="true"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7.5" />
                  <path d="m20 20-3.8-3.8" />
                </svg>
              </span>
            </div>

            <div className="flex items-center gap-4 flex-wrap max-[600px]:w-full max-[600px]:grid max-[600px]:grid-cols-2 max-[600px]:gap-3">
              <Dropdown
                icon="filter"
                ariaLabel="Filter by Category"
                value={selectedCategory}
                defaultValue="all"
                options={categoryOptions}
                onChange={setSelectedCategory}
              />

              <Dropdown
                icon="sort"
                ariaLabel="Sort by"
                value={sortBy}
                defaultValue="featured"
                options={sortOptions}
                onChange={setSortBy}
              />
            </div>
          </section>

          <section aria-label="Blog articles">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16 px-6 border border-white/10 rounded-[8px] bg-[#0b0b0b]">
                <p className="text-[#cfcfcf] m-0 mb-[18px]">
                  No blog articles matched your search or selected category.
                </p>
                <button
                  type="button"
                  className="bg-[#ab572d] hover:bg-[#c36637] text-white border-0 rounded-[6px] py-[10px] px-[22px] text-[13.5px] font-medium cursor-pointer transition-colors"
                  onClick={handleResetFilters}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-x-7 gap-y-[50px] max-[1024px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-y-10">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="group flex flex-col">
                    <div
                      className="w-full aspect-square rounded-[4px] overflow-hidden bg-[#121212] mb-[18px] cursor-pointer"
                      onClick={() => handleReadMore(post)}
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover block transition-transform duration-[450ms] ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <h3 className="text-[16.5px] font-semibold leading-[1.42] text-white m-0 mb-3">
                      {post.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.66] text-[#cfcfcf] m-0 mb-[22px] grow">
                      {post.excerpt}
                    </p>
                    <button
                      type="button"
                      className="self-start bg-transparent text-white border border-white/45 rounded-[6px] py-[9px] px-[26px] text-[12.5px] font-medium cursor-pointer transition-all duration-200 hover:bg-[#ab572d] hover:border-[#ab572d] hover:-translate-y-px"
                      onClick={() => handleReadMore(post)}
                    >
                      Read More
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <BlogModal post={activePost} onClose={() => setActivePost(null)} />
      </main>
    </div>
  );
}
``