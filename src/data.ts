export type Product = {
  id: string; slug: string; name: string; category: string; price: number; was?: number
  img: string; colors: { name: string; hex: string }[]; sizes: string[]; desc: string; details: string[]
  material: string; rating: number; reviews: number; tags: string[]; created: number
}
export const CATEGORIES = [
  { slug: 'outerwear', name: 'Outerwear', blurb: 'Trench coats and wool coats cut to last.' },
  { slug: 'tailoring', name: 'Tailoring', blurb: 'Blazers and suiting with a relaxed line.' },
  { slug: 'dresses', name: 'Dresses', blurb: 'Satin, cotton and lace for slow days.' },
  { slug: 'knitwear-tops', name: 'Knitwear & Tops', blurb: 'Shirts, blouses and soft knits.' },
  { slug: 'bags', name: 'Bags', blurb: 'Leather bags in warm neutrals.' },
  { slug: 'jewellery', name: 'Jewellery', blurb: 'Small pieces in gold tone.' },
]
const CLOTH = ['XS', 'S', 'M', 'L', 'XL']
const C = {
  camel: { name: 'Camel', hex: '#b58a5b' }, ivory: { name: 'Ivory', hex: '#efe7db' }, choc: { name: 'Chocolate', hex: '#3b2a22' },
  taupe: { name: 'Taupe', hex: '#a39282' }, rose: { name: 'Dusty rose', hex: '#c9979c' }, wine: { name: 'Burgundy', hex: '#6e2434' },
  black: { name: 'Black', hex: '#1f1b19' }, sand: { name: 'Sand', hex: '#d6c4a8' }, navy: { name: 'Midnight', hex: '#222b3d' }, gold: { name: 'Gold tone', hex: '#c8a55a' },
  stone: { name: 'Stone', hex: '#cfc6b8' },
}
type Row = [number, string, string, number, number | undefined, (keyof typeof C)[], string, string, string, string[]]
const rows: Row[] = [
  [2, 'Heritage Trench', 'outerwear', 4890, undefined, ['camel', 'stone'], 'A double-breasted trench with a storm flap and a belt that cinches without bulk.', 'Cotton gabardine', 'bestseller', ['Water-resistant finish', 'Removable belt', 'Mid-calf length']],
  [3, 'Garden Trench', 'outerwear', 4590, undefined, ['stone', 'taupe'], 'A lighter trench for spring evenings. Long, fluid and easy over a dress.', 'Cotton twill', 'new', ['Single-breasted', 'Side pockets', 'Unlined']],
  [4, 'Sand Wrap Coat', 'outerwear', 5290, 5990, ['sand', 'camel'], 'An open-front coat with wide lapels and a soft shoulder.', 'Wool blend', 'sale', ['Half lined', 'Two front pockets', 'Relaxed fit']],
  [7, 'Cloud Scarf Coat', 'outerwear', 5490, undefined, ['ivory', 'stone'], 'A coat that arrives with its own oversized scarf collar.', 'Brushed wool blend', 'new', ['Detachable scarf', 'Concealed buttons', 'Fully lined']],
  [33, 'Camel Belted Coat', 'outerwear', 5990, undefined, ['camel', 'choc'], 'Our winter staple in classic camel. Warm, structured and a little dramatic.', 'Wool and cashmere', 'bestseller', ['Tie belt', 'Notch collar', 'Fully lined']],
  [55, 'Cocoa Teddy Coat', 'outerwear', 4290, undefined, ['choc', 'taupe'], 'A soft textured coat for cold mornings. Warm without the weight.', 'Recycled fleece', '', ['Hidden snap closure', 'Roomy fit', 'Fully lined']],
  [51, 'Midnight Wool Coat', 'outerwear', 6290, undefined, ['navy', 'black'], 'A clean, minimal coat in dense wool. Sharp shoulders, quiet finish.', 'Pure wool', '', ['Single breasted', 'Welt pockets', 'Fully lined']],
  [8, 'Ivory Two-Piece', 'tailoring', 4990, undefined, ['ivory', 'sand'], 'A blazer and wide trouser set in a soft crepe. Wear them together or apart.', 'Viscose crepe', 'new', ['Sold as a set', 'Elastic-free waist', 'Fully lined jacket']],
  [20, 'Cream Linen Blazer', 'tailoring', 2990, undefined, ['ivory', 'sand'], 'A cropped, lightweight blazer with a rounded shoulder.', 'Linen blend', 'bestseller', ['One button', 'Patch pockets', 'Half lined']],
  [22, 'Rosewater Blazer', 'tailoring', 3190, undefined, ['rose'], 'A fitted blazer in a quiet pink that works with black or denim.', 'Stretch crepe', '', ['Two buttons', 'Flap pockets', 'Fitted']],
  [36, 'Taupe Soft Blazer', 'tailoring', 3290, undefined, ['taupe', 'choc'], 'An unstructured blazer that looks sharp without effort.', 'Cotton-linen', '', ['Unstructured shoulder', 'Two pockets', 'Relaxed fit']],
  [40, 'Tobacco Blazer', 'tailoring', 3490, 3990, ['camel'], 'A warm, boxy blazer in tobacco brown.', 'Wool blend', 'sale', ['Double breasted', 'Horn-effect buttons', 'Boxy fit']],
  [41, 'Oversized Grey Blazer', 'tailoring', 3590, undefined, ['stone', 'black'], 'An extra-long blazer to wear over everything.', 'Wool blend', '', ['Oversized', 'Single button', 'Side vents']],
  [42, 'Slate Boxy Blazer', 'tailoring', 3390, undefined, ['taupe', 'black'], 'A broad-shouldered blazer in a soft slate wool.', 'Wool blend', '', ['Broad shoulder', 'Flap pockets', 'Half lined']],
  [43, 'Pin Blazer', 'tailoring', 3690, undefined, ['sand', 'choc'], 'A vintage-feeling jacket with a clean line and a single lapel pin.', 'Wool and silk', 'new', ['Lapel pin included', 'Two buttons', 'Fully lined']],
  [34, 'White Column Jumpsuit', 'tailoring', 3190, undefined, ['ivory'], 'A one-piece with a wide leg and a clean neckline.', 'Cotton poplin', '', ['Zip back', 'Side pockets', 'Wide leg']],
  [25, 'Champagne Slip Dress', 'dresses', 2790, undefined, ['sand', 'rose'], 'A bias-cut satin slip with adjustable straps.', 'Satin', 'bestseller', ['Bias cut', 'Adjustable straps', 'Midi length']],
  [27, 'Sunday Dress', 'dresses', 2290, undefined, ['ivory'], 'A light cotton dress with a gathered waist for warm weekends.', 'Cotton voile', 'new', ['Lined', 'Side zip', 'Midi length']],
  [53, 'Burgundy Open-Back Dress', 'dresses', 3190, undefined, ['wine'], 'A deep burgundy dress with an open back and a long, fluid skirt.', 'Satin crepe', '', ['Open back', 'Hidden zip', 'Maxi length']],
  [59, 'Wine Satin Slip', 'dresses', 2890, 3390, ['wine', 'black'], 'A flowing slip in a rich wine satin.', 'Satin', 'sale', ['Cowl neck', 'Adjustable straps', 'Maxi length']],
  [52, 'Poppy Wrap Dress', 'dresses', 2590, undefined, ['rose', 'wine'], 'A wrap dress with a swinging skirt.', 'Viscose', '', ['Wrap front', 'Tie waist', 'Midi length']],
  [30, 'Blush Lace Dress', 'dresses', 3990, undefined, ['rose', 'ivory'], 'A relaxed lace dress with short sleeves and a full skirt.', 'Cotton lace', 'new', ['Lined', 'Relaxed fit', 'Midi length']],
  [10, 'Poplin Shirt', 'knitwear-tops', 1490, undefined, ['ivory', 'stone'], 'A crisp shirt with a relaxed fit. Wear it open, tucked or tied.', 'Organic cotton poplin', 'bestseller', ['Mother-of-pearl buttons', 'Curved hem', 'Relaxed fit']],
  [12, 'Everyday White Shirt', 'knitwear-tops', 1390, undefined, ['ivory'], 'The shirt you will reach for every week.', 'Cotton poplin', '', ['Long sleeve', 'Boyfriend fit', 'Cotton']],
  [24, 'Cable Knit Jumper', 'knitwear-tops', 2190, undefined, ['ivory', 'choc'], 'A chunky cable knit in an easy, rounded shape.', 'Merino blend', 'new', ['Ribbed cuffs', 'Crew neck', 'Machine washable']],
  [31, 'Check Knit Top', 'knitwear-tops', 1790, undefined, ['taupe', 'ivory'], 'A fine knit with a soft check pattern.', 'Cotton blend', '', ['Slim fit', 'Crew neck', 'Fine gauge']],
  [44, 'Lace Cuff Blouse', 'knitwear-tops', 1690, 1990, ['ivory'], 'A light blouse with a softly gathered sleeve.', 'Cotton voile', 'sale', ['Button front', 'Gathered cuffs', 'Relaxed fit']],
  [13, 'Silk Camisole', 'knitwear-tops', 1290, undefined, ['black', 'sand'], 'A silky camisole to layer under a blazer.', 'Silk-touch satin', '', ['Adjustable straps', 'Straight hem', 'Slim fit']],
  [86, 'Olive Top-Handle Bag', 'bags', 3490, undefined, ['choc'], 'A compact structured bag in smooth olive leather.', 'Full-grain leather', 'new', ['Detachable strap', 'Interior zip pocket', '24 x 18 x 9 cm']],
  [94, 'Tobacco Shoulder Bag', 'bags', 3990, undefined, ['choc'], 'A soft leather shoulder bag with a brass clasp.', 'Vegetable-tanned leather', 'bestseller', ['Magnetic closure', 'Suede lining', '28 x 20 x 8 cm']],
  [97, 'Saddle Crossbody', 'bags', 2790, undefined, ['camel'], 'A slim crossbody in saddle leather. Fits a phone and the rest.', 'Full-grain leather', '', ['Zip top', 'Adjustable strap', '22 x 14 x 4 cm']],
  [99, 'Cloud Baguette', 'bags', 2490, undefined, ['ivory'], 'A small shoulder bag in a soft pale leather.', 'Nappa leather', 'new', ['Zip closure', 'Shoulder strap', '26 x 14 x 6 cm']],
  [124, 'Halo Hoops', 'jewellery', 890, undefined, ['gold'], 'Slim hoops set with tiny crystals.', 'Gold-plated brass', '', ['Hypoallergenic posts', '35 mm', 'Sold as a pair']],
  [117, 'Stacking Ring Set', 'jewellery', 790, undefined, ['gold'], 'Four slim rings to wear together or alone.', 'Gold-plated brass', 'new', ['Set of four', 'Sizes 6 to 8', 'Nickel free']],
]
export const PRODUCTS: Product[] = rows.map((r, i) => ({
  id: 'p' + r[0], slug: r[1].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), name: r[1], category: r[2], price: r[3], was: r[4],
  img: `img/p${String(r[0]).padStart(3, '0')}.jpg`, colors: r[5].map((k) => C[k]), sizes: r[2] === 'bags' || r[2] === 'jewellery' ? ['One size'] : CLOTH,
  desc: r[6], details: r[9], material: r[7], rating: 4.3 + ((i * 7) % 7) / 10, reviews: 12 + ((i * 37) % 140), tags: r[8] ? [r[8]] : [], created: 100 - i,
}))
export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)
export const egp = (n: number) => 'EGP ' + n.toLocaleString('en-US')
export const GOVERNORATES = ['Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Fayoum', 'Beni Suef', 'Minya', 'Asyut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Dakahlia', 'Sharqia', 'Gharbia', 'Monufia', 'Beheira', 'Kafr El Sheikh', 'Damietta', 'Port Said', 'Ismailia', 'Suez', 'Red Sea', 'South Sinai', 'North Sinai', 'Matrouh', 'New Valley']
