// Product catalogue: edit this file to add, remove or rename products.
//
// Each category gets a card on the home page and its own page at
// /products/<category id>. Each product gets its own page at
// /products/<category id>/<product slug>; the slug is made from the name.
// Images live in /public/images.
//
// Product fields:
//   name, img  – title and photo
//   desc       – one-line summary, shown on product cards
//   about      – opening paragraph on the product page
//   uses       – typical uses (not shown on the site at the moment)
//   specs      – rows of the "Product details" table ([label, value])
//
// Category fields:
//   audience   – who buys it, used in the product page text
//   packing    – rows of the "Packaging options" table ([type, size])

export const slugify = s =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const FOOD_PACKING = [
  ['PP bags', '25 kg / 50 kg'],
  ['Paper bags', '10 kg / 25 kg'],
  ['Jute bags', '25 kg / 50 kg'],
  ['Custom requirement', 'As per buyer’s requirement'],
]

const CATEGORIES = [
  {
    id: 'seeds',
    name: 'Seeds',
    cover: '/images/cover-seeds.jpg',
    blurb: 'Cleaned, sorted edible seeds for food processing, retail packing and health-food brands.',
    audience: 'importers, wholesalers, food manufacturers and health-food brands',
    packing: FOOD_PACKING,
    items: [
      {
        name: 'Chia Seeds', img: '/images/chia.jpg',
        desc: 'Small black and white seeds rich in fibre and plant protein, used in beverages, bakery and breakfast foods.',
        about: 'Chia seeds are tiny, oval seeds of Salvia hispanica, valued for their fibre, plant protein and omega-3 content. They absorb liquid and form a gel, which makes them popular in drinks, puddings and baked goods.',
        uses: ['Beverages, smoothies and chia drinks', 'Breakfast cereals, granola and muesli', 'Bakery products and energy bars', 'Health-food retail packs'],
        specs: [['Form', 'Whole seeds'], ['Colour', 'Black / white'], ['Processing', 'Cleaned and sorted']],
      },
      {
        name: 'Pumpkin Seeds', img: '/images/pumpkin.jpg',
        desc: 'Whole and shelled pumpkin seeds for snacking, roasting, trail mixes and bakery toppings.',
        about: 'Pumpkin seeds are a protein-rich snack seed supplied whole or as green shelled kernels. They are widely used for roasting, salted snacks, trail mixes and as a topping for breads and salads.',
        uses: ['Roasted and salted snacks', 'Trail mixes and seed blends', 'Bakery and bread toppings', 'Oil pressing'],
        specs: [['Form', 'Whole seeds / shelled kernels'], ['Colour', 'White (in-shell) / green (kernels)'], ['Processing', 'Cleaned and sorted']],
      },
      {
        name: 'Flax Seeds', img: '/images/flax.jpg',
        desc: 'Brown flax (linseed) for milling, oil pressing, cereals and nutrition products.',
        about: 'Flax seeds, also called linseed, are a rich plant source of omega-3 fatty acids and dietary fibre. They are used whole, milled into flour or pressed for linseed oil.',
        uses: ['Milled flaxseed and flour', 'Linseed oil pressing', 'Cereals, bakery and multigrain blends', 'Nutrition and supplement products'],
        specs: [['Form', 'Whole seeds'], ['Colour', 'Brown'], ['Processing', 'Cleaned and sorted']],
      },
      {
        name: 'Sesame Seeds', img: '/images/sesame.jpg',
        desc: 'Natural and hulled sesame for tahini, confectionery, bakery and oil extraction.',
        about: 'Sesame seeds are one of India’s best-known agricultural exports, with a rich nutty flavour and high oil content. They are supplied natural (unhulled) or hulled for food and oil industries.',
        uses: ['Tahini and sesame paste', 'Confectionery, chikki and sweets', 'Bakery and bun toppings', 'Sesame oil extraction'],
        specs: [['Form', 'Whole seeds'], ['Types', 'Natural / hulled'], ['Colour', 'White / black']],
      },
      {
        name: 'Sunflower Seeds', img: '/images/sunflower.jpg',
        desc: 'Striped and black sunflower seeds for snacking, kernels, bird feed and oil.',
        about: 'Sunflower seeds are supplied in-shell for snacking or as kernels for food processing. Black oil-type seeds are used for oil extraction and bird feed.',
        uses: ['Roasted in-shell snacks', 'Kernels for bakery and mixes', 'Bird and pet feed', 'Oil extraction'],
        specs: [['Form', 'In-shell seeds / kernels'], ['Types', 'Striped / black'], ['Processing', 'Cleaned and sorted']],
      },
    ],
  },
  {
    id: 'millets',
    name: 'Millets',
    cover: '/images/cover-millets.jpg',
    blurb: 'Traditional Indian grains, naturally gluten-free, for food manufacturers and ingredient markets.',
    audience: 'importers, wholesalers, flour mills and food manufacturers',
    packing: FOOD_PACKING,
    items: [
      {
        name: 'Pearl Millet (Bajra)', img: '/images/bajra.jpg',
        desc: 'A hardy staple grain used for flour, flatbreads, porridge and multigrain blends.',
        about: 'Pearl millet, known in India as bajra, is a hardy, drought-tolerant grain and one of the country’s major millet crops. It is naturally gluten-free and used for flour, flatbreads and porridge.',
        uses: ['Bajra flour and flatbreads', 'Porridge and breakfast foods', 'Multigrain and gluten-free blends', 'Animal and poultry feed'],
        specs: [['Form', 'Whole grain'], ['Colour', 'Grey-green'], ['Processing', 'Cleaned and sorted']],
      },
      {
        name: 'Finger Millet (Ragi)', img: '/images/ragi.jpg',
        desc: 'A calcium-rich grain used in flour, malt drinks, baby foods and health snacks.',
        about: 'Finger millet, or ragi, is a small reddish-brown grain known for its high calcium and fibre content. It is a traditional staple in South India and a popular ingredient in health foods.',
        uses: ['Ragi flour and malt drinks', 'Baby foods and porridge', 'Health snacks and cookies', 'Gluten-free bakery'],
        specs: [['Form', 'Whole grain'], ['Colour', 'Reddish brown'], ['Processing', 'Cleaned and sorted']],
      },
      {
        name: 'Sorghum (Jowar)', img: '/images/jowar.jpg',
        desc: 'A versatile grain for gluten-free flour, puffed snacks, flakes and animal feed.',
        about: 'Sorghum, known in India as jowar, is a versatile cereal grain that is naturally gluten-free. It is milled into flour and also used for flakes, puffed snacks and feed.',
        uses: ['Jowar flour and flatbreads', 'Puffed snacks and flakes', 'Gluten-free bakery', 'Animal feed'],
        specs: [['Form', 'Whole grain'], ['Colour', 'White / cream'], ['Processing', 'Cleaned and sorted']],
      },
    ],
  },
  {
    id: 'herbs',
    name: 'Herbal Powders',
    cover: '/images/cover-herbs.jpg',
    blurb: 'Finely milled Ayurvedic herbs for nutraceutical, wellness and traditional-use products.',
    audience: 'importers, nutraceutical and wellness brands, and Ayurvedic product makers',
    packing: [
      ['HDPE bags with inner liner', '25 kg'],
      ['Fibre drums', '25 kg'],
      ['Retail pouches', 'As per buyer’s requirement'],
      ['Custom requirement', 'As per buyer’s requirement'],
    ],
    items: [
      {
        name: 'Ashwagandha Powder', img: '/images/ashwagandha.jpg',
        desc: 'Powdered root of Withania somnifera, widely used in Ayurvedic and wellness formulations.',
        about: 'Ashwagandha powder is made from the dried root of Withania somnifera, one of the best-known herbs in Ayurveda. It is widely used in wellness supplements, herbal teas and traditional preparations.',
        uses: ['Capsules and tablets', 'Herbal teas and drink mixes', 'Ayurvedic formulations', 'Wellness and nutrition products'],
        specs: [['Botanical name', 'Withania somnifera'], ['Part used', 'Root'], ['Form', 'Fine powder']],
      },
      {
        name: 'Shatavari Powder', img: '/images/shatavari.jpg',
        desc: 'Powdered root of Asparagus racemosus, a traditional herb used in Ayurvedic preparations.',
        about: 'Shatavari powder is made from the dried root of Asparagus racemosus, a herb used in Ayurveda for centuries. It is a common ingredient in women’s wellness and traditional herbal products.',
        uses: ['Capsules and tablets', 'Herbal drink mixes', 'Ayurvedic formulations', 'Wellness and nutrition products'],
        specs: [['Botanical name', 'Asparagus racemosus'], ['Part used', 'Root'], ['Form', 'Fine powder']],
      },
      {
        name: 'Moringa Powder', img: '/images/moringa.jpg',
        desc: 'Dried, milled moringa leaves for supplements, teas, smoothies and food fortification.',
        about: 'Moringa powder is made from the dried leaves of Moringa oleifera, often called the drumstick tree. Its bright green colour and nutrient content make it popular in supplements, teas and smoothies.',
        uses: ['Capsules and tablets', 'Teas and smoothie blends', 'Food fortification', 'Health-food retail packs'],
        specs: [['Botanical name', 'Moringa oleifera'], ['Part used', 'Leaf'], ['Form', 'Fine powder']],
      },
      {
        name: 'Triphala Powder', img: '/images/triphala.jpg',
        desc: 'A classic blend of amla, haritaki and bibhitaki fruits, used in Ayurvedic products.',
        about: 'Triphala powder is a classic Ayurvedic blend of three dried fruits: amla, haritaki and bibhitaki. It is one of the most widely used formulations in traditional Indian herbal practice.',
        uses: ['Capsules and tablets', 'Herbal teas', 'Ayurvedic formulations', 'Wellness and nutrition products'],
        specs: [['Ingredients', 'Amla, haritaki, bibhitaki'], ['Part used', 'Fruit'], ['Form', 'Fine powder']],
      },
    ],
  },
  {
    id: 'incense',
    name: 'Incense',
    cover: '/images/cover-incense.jpg',
    blurb: 'Fragrance products for prayer, meditation, home and everyday use, in a range of scents.',
    audience: 'importers, distributors, retailers and private-label brands',
    packing: [
      ['Retail boxes / packs', 'As per buyer’s requirement'],
      ['Export cartons', 'As per buyer’s requirement'],
      ['Bulk (unpacked)', 'By weight'],
      ['Custom requirement', 'As per buyer’s requirement'],
    ],
    items: [
      {
        name: 'Incense Sticks', img: '/images/incense-stick.jpg',
        desc: 'Hand-rolled agarbatti in floral, woody and traditional fragrances.',
        about: 'Incense sticks, or agarbatti, are made by rolling an aromatic paste onto thin bamboo sticks. India is the world’s leading producer, with fragrances ranging from floral and woody to traditional temple blends.',
        uses: ['Prayer and religious use', 'Meditation and yoga', 'Home fragrance', 'Spa and wellness spaces'],
        specs: [['Type', 'Bamboo incense sticks'], ['Fragrances', 'Floral, woody, traditional and more'], ['Finish', 'Masala / perfumed']],
      },
      {
        name: 'Dhoop Sticks', img: '/images/dhoop-stick.jpg',
        desc: 'Bamboo-less dhoop sticks made from natural resins, herbs and aromatic ingredients.',
        about: 'Dhoop sticks are solid incense sticks made without a bamboo core, from a blend of resins, herbs and aromatic materials. They burn with a rich, dense fragrance.',
        uses: ['Prayer and religious use', 'Meditation and yoga', 'Home fragrance', 'Temples and pooja rooms'],
        specs: [['Type', 'Bamboo-less dhoop'], ['Fragrances', 'Traditional and herbal blends'], ['Finish', 'Solid stick']],
      },
      {
        name: 'Dhoop Cones', img: '/images/dhoop-cone.jpg',
        desc: 'Slow-burning fragrance cones for homes, temples and meditation spaces.',
        about: 'Dhoop cones are compact, cone-shaped incense that burn slowly and release a concentrated fragrance. They are popular for homes, temples and meditation spaces.',
        uses: ['Prayer and religious use', 'Meditation and yoga', 'Home fragrance', 'Gift packs'],
        specs: [['Type', 'Incense cones'], ['Fragrances', 'Floral, woody, traditional and more'], ['Finish', 'Solid cone']],
      },
      {
        name: 'Sambrani Cups', img: '/images/sambrani.jpg',
        desc: 'Cup-shaped sambrani (benzoin) dhoop that releases a thick, aromatic smoke.',
        about: 'Sambrani cups are small cup-shaped dhoop made with sambrani (benzoin resin) and natural ingredients. When lit, they release a thick, aromatic smoke traditionally used during prayers.',
        uses: ['Prayer and religious use', 'Home purification rituals', 'Home fragrance', 'Temples and pooja rooms'],
        specs: [['Type', 'Cup dhoop'], ['Main ingredient', 'Sambrani (benzoin resin)'], ['Finish', 'Solid cup']],
      },
    ],
  },
  {
    id: 'health',
    name: 'Health & Hygiene Care',
    cover: '/images/cover-health.jpg',
    blurb: 'First-aid bandages and cotton products for pharmacies, retailers and personal-care brands.',
    audience: 'importers, distributors, pharmacies and personal-care brands',
    packing: [
      ['Retail packs', 'As per buyer’s requirement'],
      ['Export cartons', 'As per buyer’s requirement'],
      ['Private label packs', 'As per buyer’s requirement'],
      ['Custom requirement', 'As per buyer’s requirement'],
    ],
    items: [
      {
        name: 'Adhesive Bandages', img: '/images/bandage.jpg',
        desc: 'Medigrip adhesive bandages for minor cuts and wounds, in a range of sizes and packs.',
        about: 'Medigrip adhesive bandages are first-aid strips with an absorbent pad for covering minor cuts, scrapes and wounds. They are supplied in a range of sizes and pack formats.',
        uses: ['Home first-aid kits', 'Pharmacies and retail', 'Clinics and workplaces', 'Travel kits'],
        specs: [['Brand', 'Medigrip'], ['Type', 'Adhesive strips'], ['Sizes', 'Assorted']],
      },
      {
        name: 'Cotton Ear Buds', img: '/images/ear-buds.jpg',
        desc: 'Soft cotton-tipped buds for personal hygiene, cosmetic and baby-care use.',
        about: 'Cotton ear buds are soft cotton tips wound onto a stick, used for personal hygiene, cosmetic application and baby care.',
        uses: ['Personal hygiene', 'Make-up application and touch-ups', 'Baby care', 'Retail and private-label packs'],
        specs: [['Type', 'Cotton-tipped buds'], ['Stick', 'Paper / bamboo'], ['Pack', 'Jars, boxes and pouches']],
      },
      {
        name: 'Cotton Pads', img: '/images/cotton-pads.jpg',
        desc: 'Round and square cotton pads for make-up removal, skincare and cleansing.',
        about: 'Cotton pads are soft, lint-free pads used for make-up removal, applying toner and everyday skincare. They are supplied in round and square shapes.',
        uses: ['Make-up removal', 'Skincare and toner application', 'Nail care', 'Retail and private-label packs'],
        specs: [['Type', 'Cosmetic cotton pads'], ['Shapes', 'Round / square'], ['Material', 'Cotton']],
      },
      {
        name: 'Cotton Rolls', img: '/images/cotton-roll.jpg',
        desc: 'Absorbent cotton wool rolls for medical, clinical and household applications.',
        about: 'Absorbent cotton rolls are made from cleaned, bleached cotton wool for medical, clinical and household use.',
        uses: ['Hospitals and clinics', 'First-aid and wound care', 'Pharmacies and retail', 'Household use'],
        specs: [['Type', 'Absorbent cotton wool'], ['Form', 'Rolls'], ['Material', 'Cotton']],
      },
      {
        name: 'Cotton Balls', img: '/images/cotton-balls.jpg',
        desc: 'Soft, absorbent cotton balls in white and colours for cosmetic and first-aid use.',
        about: 'Cotton balls are soft, absorbent balls of cotton wool for cosmetic, personal-care and first-aid use, supplied in white and colours.',
        uses: ['Make-up removal', 'First-aid and cleansing', 'Baby care', 'Retail and private-label packs'],
        specs: [['Type', 'Cotton wool balls'], ['Colours', 'White / coloured'], ['Material', 'Cotton']],
      },
    ],
  },
  {
    id: 'packaging',
    name: 'Packaging Products',
    cover: '/images/cover-packaging.jpg',
    blurb: 'Paper-based and wooden packaging for food service, retail and take-away businesses.',
    audience: 'importers, distributors, food-service and retail businesses',
    packing: [
      ['Sleeves / bundles', 'As per buyer’s requirement'],
      ['Export cartons', 'As per buyer’s requirement'],
      ['Printed / branded', 'On request'],
      ['Custom requirement', 'As per buyer’s requirement'],
    ],
    items: [
      {
        name: 'Paper Bags', img: '/images/paper-bag.jpg',
        desc: 'Kraft and white paper bags for retail, grocery, bakery and take-away packing.',
        about: 'Paper bags are a plastic-free carry and packing solution, made from kraft or white paper with flat or twisted handles.',
        uses: ['Retail and shopping bags', 'Grocery and bakery', 'Take-away food', 'Gift and branded bags'],
        specs: [['Material', 'Kraft / white paper'], ['Handles', 'Flat / twisted / without handle'], ['Sizes', 'As per requirement']],
      },
      {
        name: 'Paper Containers', img: '/images/paper-container.jpg',
        desc: 'Food-grade paper bowls and containers with lids for hot and cold food.',
        about: 'Paper containers are food-grade bowls and tubs with paper or clear lids, for serving and packing hot and cold food.',
        uses: ['Soups and hot meals', 'Salads and cold food', 'Ice cream and desserts', 'Take-away and delivery'],
        specs: [['Material', 'Food-grade kraft / white board'], ['Lids', 'Paper / clear PET'], ['Sizes', 'As per requirement']],
      },
      {
        name: 'Ripple Cups', img: '/images/ripple-cup.jpg',
        desc: 'Insulated ripple-wall paper cups for tea, coffee and hot beverages.',
        about: 'Ripple cups have a corrugated outer wall that insulates hot drinks and keeps the cup comfortable to hold, without a separate sleeve.',
        uses: ['Coffee shops and cafés', 'Tea and hot beverages', 'Offices and events', 'Take-away drinks'],
        specs: [['Material', 'Paper, ripple wall'], ['Colours', 'Kraft / white / printed'], ['Sizes', 'As per requirement']],
      },
      {
        name: 'Wooden Cutlery', img: '/images/wooden-cutlery.jpg',
        desc: 'Disposable wooden forks, spoons and knives, a plastic-free alternative.',
        about: 'Wooden cutlery is a disposable, plastic-free alternative made from smooth birch wood, supplied as forks, spoons and knives or in cutlery sets.',
        uses: ['Restaurants and take-away', 'Catering and events', 'Airlines and travel kits', 'Retail packs'],
        specs: [['Material', 'Birch wood'], ['Items', 'Forks, spoons, knives, sets'], ['Packing', 'Bulk or individually wrapped']],
      },
      {
        name: 'Paper Plates', img: '/images/paper-plates.jpg',
        desc: 'Sturdy disposable paper plates for events, catering and food service.',
        about: 'Paper plates are sturdy, disposable plates for serving food at events, in catering and in food service.',
        uses: ['Events and parties', 'Catering', 'Restaurants and food stalls', 'Retail packs'],
        specs: [['Material', 'Paper / bagasse'], ['Shapes', 'Round / compartment'], ['Sizes', 'As per requirement']],
      },
    ],
  },
]

// Add page slugs and a link back to the category.
export const PRODUCT_CATEGORIES = CATEGORIES.map(cat => ({
  ...cat,
  items: cat.items.map(item => ({ ...item, slug: slugify(item.name), categoryId: cat.id })),
}))

export const categoryPath = cat => `/products/${cat.id}`
export const productPath = item => `/products/${item.categoryId}/${item.slug}`

export const findCategory = id => PRODUCT_CATEGORIES.find(c => c.id === id)
export const findProduct = (catId, slug) => findCategory(catId)?.items.find(i => i.slug === slug)
