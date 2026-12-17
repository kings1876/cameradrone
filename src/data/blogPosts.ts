import { BlogPost } from '../types';

// Buying guides. Figures come from the manufacturer specifications on each product page; prices are left to the
// product pages so these guides do not go stale. Inline links use [text](/path).
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-10',
    slug: 'thermal-camera-vs-thermal-drone-infrared-inspections',
    intent: 'informational',
    title: 'Thermal Camera vs Thermal Drone: How to Choose and Use One for Inspections',
    metaTitle: 'Thermal Camera vs Thermal Drone: Choose and Use One',
    metaDescription: 'Thermal camera or thermal drone? How to choose one, then get a usable image: palettes, emissivity, reflections, weather and timing, plus DJI and FLIR options.',
    subtitle: 'When a thermal imaging camera on a drone beats a handheld, and which infrared cameras and aircraft we supply.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '10 min read',
    author: 'Enterprise Systems Specialist',
    tags: ['Thermal Camera', 'Infrared Cameras', 'Inspections'],
    excerpt: 'A thermal camera on the ground and a thermal drone solve different problems. Here is how to choose an infrared camera for roofs, solar farms, power lines and search work.',
    image: '/images/blog-thermal-camera-vs-drone.webp',
    imageAlt: 'Zenmuse H30T thermal payload, FLIR Vue TZ20 and DJI Matrice 4 Thermal',
    relatedProducts: ['dji-zenmuse-h30t', 'flir-vue-tz20', 'dji-matrice-4-thermal', 'dji-mavic-3-thermal'],
    content: [
      'If you need to see heat, you have two broad choices: a thermal camera you carry, or a thermal imaging camera flown on a drone. Both are infrared cameras that turn temperature differences into an image, but they suit different jobs. This guide compares them, explains the specifications that matter and shows the thermal camera options we supply in Australia.',
      { h2: 'What a thermal camera actually measures' },
      'An infrared thermal camera does not see in the dark the way a night-vision camera does. It detects infrared radiation given off by objects and turns the differences into an image, so a hot connection, a failing solar cell or a person in a paddock stands out against a cooler background. A radiometric thermal camera goes further and records a temperature value for each pixel, which is what you need for inspection reports.',
      { h2: 'Ground camera or drone: how to decide' },
      { table: {
        head: ['Factor', 'Ground thermal camera', 'Thermal drone'],
        rows: [
          ['Coverage', 'One spot at a time', 'Whole roofs, solar farms, lines and paddocks in one flight'],
          ['Access', 'Needs safe ground or ladder access', 'Reaches roofs, towers and rough terrain without climbing'],
          ['Detail', 'Close, high-detail views', 'Depends on altitude, lens and sensor resolution'],
          ['Cost', 'Lower for a single camera', 'Higher, but one aircraft covers many jobs'],
          ['Typical use', 'Switchboards, plant rooms, building checks', 'Roof, solar, power line, search and rescue and agricultural work']
        ]
      } },
      'Many teams end up with both: a ground camera for close checks and a drone for coverage. If your work is mostly large or hard-to-reach assets, start with the drone.',
      'Fixed-site checks, such as switchboards and plant, are often done with an industrial thermal imaging camera on a tripod or in hand. A drone takes the same kind of measurement to places a person cannot easily reach.',
      { h2: 'Thermal imaging camera specifications that matter' },
      { ul: [
        '**Thermal resolution.** More pixels mean more detail at distance. Most enterprise drones use 640×512; the top payloads reach 1280×1024.',
        '**Sensitivity (NETD).** A lower figure, such as 50 mK or less, reveals smaller temperature differences.',
        '**Field of view.** A wide lens covers more ground; a narrow lens reaches further.',
        '**Radiometric measurement.** Needed if you report absolute temperatures.',
        '**Visual cameras.** A good wide and zoom camera alongside the thermal sensor tells you what you are looking at.',
        '**Weather rating.** An ingress protection (IP) rating shows how well the camera handles dust and water.'
      ] },
      { h2: 'Thermal camera options we supply' },
      { table: {
        head: ['Option', 'Thermal sensor', 'Notes'],
        rows: [
          ['[Zenmuse H30T](/product/dji-zenmuse-h30t)', '1280×1024 uncooled VOx, 30 fps, -20 to 1,600°C', '48 MP wide, 40 MP zoom (34× optical), laser rangefinder 3 to 3,000 m, 920 g'],
          ['[FLIR Vue TZ20](/product/flir-vue-tz20)', 'Dual FLIR Boson 640×512, 12 µm LWIR', '95° wide and 18° narrow fields of view, about 640 g, IP44'],
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '640×512, 12 µm, uncooled VOx, 50 mK or less', 'Complete aircraft, up to 49 min flight, 1,219 g'],
          ['[DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal)', '640×512 uncooled VOx', 'Portable aircraft, up to 45 min flight, 920 g'],
          ['[DJI Matrice 30T](/product/dji-matrice-30t)', '640×512, 12 µm, radiometric', 'Rugged, IP55, up to 41 min flight']
        ]
      } },
      { h2: 'Payload or complete aircraft?' },
      'If you already fly a compatible enterprise aircraft, a thermal payload such as the [Zenmuse H30T](/product/dji-zenmuse-h30t) or the [FLIR Vue TZ20](/product/flir-vue-tz20) adds an infrared camera for far less than a new drone. If you are starting from scratch, a complete thermal aircraft is simpler: the [DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal) and [Mavic 3 Thermal](/product/dji-mavic-3-thermal) arrive with the camera, software and batteries ready to fly. Browse every [thermal camera](/category/cameras-sensors/thermal-cameras) and [Zenmuse camera](/category/cameras-sensors/dji-zenmuse-cameras).',
      { h2: 'How to get a usable thermal image' },
      'A thermal camera shows surface temperature differences, so the conditions on the day decide whether the image is useful. The points below apply to a handheld camera and to a drone, and they are why two surveys of the same asset can look different.',
      { ul: [
        '**Choose the time with care.** Long sunny periods let surfaces absorb heat, which can make a fault hard to separate from its surroundings, and direct or reflected sunlight affects accuracy. Stored heat is released after sunset, which changes the contrast. There is no single best time for every job, so test on your own asset.',
        '**Watch for thermal crossover.** When a target and its background are close in temperature the camera cannot tell them apart, and a warm item can even look cooler than its surroundings.',
        '**Expect reflections.** Glass, bare metal and wet surfaces reflect heat from their surroundings and can give a wrong reading. Paint or corrosion changes how a metal surface behaves. Change your viewing angle to tell a real hot spot from a reflection.',
        '**Allow for weather.** Rain, snow, smoke and strong wind reduce what the camera can read, and rain narrows the temperature differences between objects.',
        '**Get closer for measurements.** Accuracy falls as distance grows, and warm, humid air makes a reading look colder than the true surface temperature. A higher-resolution sensor helps at range, and a narrower lens picks out a distant area.',
        '**Pick a palette to suit the job.** White hot and black hot suit finding people and animals. Iron red is a good all-round choice for roofs and solar panels. Arctic and medical palettes show small differences in a low-contrast scene.',
        '**Shoot radiometric files if you report numbers.** A radiometric file stores a temperature for each pixel, so you can adjust settings such as emissivity and distance after the flight. A non-radiometric image is often enough to find a person or an animal.'
      ] },
      'This practice is called thermography. It finds temperature differences, not moisture or damage directly, so a person still has to check each finding. To choose the aircraft, see our [thermal drones guide](/blog/thermal-drones-australia-guide) and our [DJI thermal drone comparison](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices), and for what the sensor numbers mean read [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained).',
      { h2: 'Common inspection jobs' },
      { ul: [
        '**Roof and building checks:** find moisture, missing insulation and heat loss from the air.',
        '**Solar farms:** locate hot cells, failed strings and connection faults quickly.',
        '**Power lines and substations:** spot hot joints and failing components without shutting down.',
        '**Search and rescue:** a person or animal stands out in low light.',
        '**Agriculture and wildlife:** survey livestock and irrigation from above.'
      ] },
      'For a deeper look at the aircraft, read our [thermal drones guide](/blog/thermal-drones-australia-guide) and the [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide). A drone with a heat camera and a laser rangefinder can also measure the distance to the fault you have found.',
      { h2: 'Getting started in Australia' },
      'Commercial flying has CASA requirements, including accreditation or a ReOC depending on the aircraft weight and the work, so confirm yours before you fly for hire. Send a [quote request](/quote) with your inspection type and any aircraft you already own, and we will recommend the right thermal camera Australia-wide delivery included. Questions first? [Contact us](/contact).',
      { faq: [
        { q: 'When is the best time to fly a thermal inspection?', a: 'There is no single best time. Stored heat is released after sunset and direct or reflected sunlight affects accuracy, so avoid strong sun where you can and test on your own asset before you plan a full survey.' },
        { q: 'Why does my thermal camera show a hot spot that is not there?', a: 'It is often a reflection. Glass, bare metal and wet surfaces reflect heat from their surroundings. Change your viewing angle: a real hot spot stays on the object, and a reflection moves.' },
        { q: 'Does a thermal camera show moisture or damage?', a: 'Not directly. It shows temperature differences, and a trained person has to interpret them and check the cause on site.' },
        { q: 'Is a thermal camera the same as an infrared camera?', a: 'In practice, yes. A thermal imaging camera is an infrared camera that detects heat radiation and shows it as an image. Radiometric versions also report temperatures.' },
        { q: 'Can a thermal drone replace a handheld thermal camera?', a: 'For large or hard-to-reach assets, yes, because one flight covers far more ground. For close checks inside plant rooms, a handheld still has a place.' },
        { q: 'What thermal resolution do I need for inspections?', a: 'A 640×512 sensor suits most roof, solar and line inspections. Choose 1280×1024 if you need more detail at greater distance.' }
      ] }
    ],
    targetKeywords: ['industrial thermal imaging camera', 'drone thermography', 'thermal imaging inspection', 'thermal camera vs thermal drone', 'infrared drone', 'thermal camera or thermal drone']
  },
  {
    id: 'post-11',
    slug: 'dji-neo-2-fly-more-combo-guide',
    intent: 'commercial',
    title: 'DJI Neo 2 Fly More Combo: Which Neo 2 Kit Should You Buy?',
    metaTitle: `DJI Neo 2 Fly More Combo Price: Kits From $549`,
    metaDescription: `DJI Neo 2 Fly More Combo kits compared: drone only $549, with RC-N3 $709, Motion kit $989, plus batteries and what to buy first. Free shipping in Australia.`,
    subtitle: 'The Neo 2 comes in four kits. Here is what is in each one and who should buy which.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Neo 2', 'Fly More Combo', 'Accessories'],
    excerpt: 'Confused by the DJI Neo 2 kits? We explain the drone-only, Fly More Combo, RC-N3 and Motion Fly More Combo options and who each one suits.',
    image: '/images/blog-neo2-kits.webp',
    imageAlt: 'DJI Neo 2 drone only, Fly More Combo with RC-N3 and Motion Fly More Combo',
    relatedProducts: ['dji-neo-2-drone-only', 'dji-neo-2-fly-more-combo-dji-rc-n3', 'dji-neo-2-motion-fly-more-combo', 'dji-neo-2-intelligent-flight-battery'],
    content: [
      'The DJI Neo 2 is one of the most popular small drones in Australia, and it is sold in several kits. Choosing the wrong one is the most common mistake: some include a controller, some do not, and the extra batteries are what actually let you keep flying. This guide explains each Neo 2 kit, adds a short DJI Neo 2 review of what the drone does well, and tells you which to buy. You can check the specifications in this guide on DJI\'s official page for the [DJI Neo 2](https://www.dji.com/global/neo-2/specs).',
      { h2: 'DJI Neo 2 in brief' },
      'The [DJI Neo 2](/product/dji-neo-2-drone-only) weighs about 151 g, shoots 4K video up to 60 fps, senses obstacles in every direction and flies for up to about 19 minutes per battery. It is built for selfies, follow-me shots and social video. For a wider comparison, read our [DJI Neo 2 vs Flip vs Mini 4 Pro guide](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro).',
      { h2: 'The four Neo 2 kits compared' },
      { table: {
        head: ['Kit', 'What is included', 'Controller', 'Best for'],
        rows: [
          ['[DJI Neo 2 (Drone Only)](/product/dji-neo-2-drone-only)', 'Aircraft with its battery', 'None', 'Phone-only flying and lowest cost'],
          ['[DJI Neo 2 Fly More Combo (Drone Only)](/product/dji-neo-2-fly-more-combo-drone-only)', 'Aircraft plus extra batteries', 'None', 'Longer sessions without a controller'],
          ['[DJI Neo 2 Fly More Combo (DJI RC-N3)](/product/dji-neo-2-fly-more-combo-dji-rc-n3)', 'Aircraft, RC-N3, digital transceiver, extra batteries', 'DJI RC-N3', 'The best all-round kit'],
          ['[DJI Neo 2 Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo)', 'Aircraft, Goggles N3, motion controller, extra batteries', 'Motion controller', 'Immersive hand-motion flying']
        ]
      } },
      { h2: 'Neo 2 published specifications' },
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Weight', '151 g, or 160 g with the Digital Transceiver'],
          ['Flight time', 'About 19 min, or about 17 min with the propeller guards'],
          ['Battery', '1,606 mAh, about 46 g'],
          ['Charge time', 'About 70 min in the aircraft, or about 68 min for three batteries in the Two-Way Charging Hub'],
          ['Camera', '1/2-inch CMOS, 12 MP photos, 4K at 30, 50 and 60 fps, with a 100 fps slow-motion setting that needs a motion or remote controller'],
          ['Obstacle sensing', 'Omnidirectional monocular vision, downward infrared and forward LiDAR'],
          ['Speed', '8 m/s in Normal mode, 12 m/s in Sport mode'],
          ['Maximum wind', '10.7 m/s (Level 5), about 39 km/h'],
          ['Operating temperature', '-10 to 40°C']
        ]
      } },
      'Both weights are under 250 g. At about 19 minutes per battery, a one-hour session needs four batteries, and four also covers the 17 minutes you get with the propeller guards. At 12 m/s in Sport mode against a 10.7 m/s wind limit, the Neo 2 has little speed to spare in a strong headwind, so choose calm days for your first flights. Comparing prices across the range? Our [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip) ranks six DJI drones under $600. Looking at the original? See our [DJI Neo price and Fly More Combo guide](/blog/buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2). For the Neo 2 Motion kit against the Avata drones, see our [best FPV drone guide](/blog/best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners). To compare it with the Flip, read our [DJI Flip vs Neo 2 guide](/blog/dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared).',
      { h2: 'Drone only: the simplest start' },
      'The drone-only kit gives you the aircraft and its battery, with no controller included. It is the cheapest way in and suits people who will fly with the app on their phone and only need short sessions. Be aware that one battery means a single 19-minute flight at most, so most owners add a spare [Neo 2 battery](/product/dji-neo-2-intelligent-flight-battery) soon after.',
      { h2: 'Neo 2 Fly More Combo (drone only)' },
      'The [Fly More Combo without a controller](/product/dji-neo-2-fly-more-combo-drone-only) adds extra batteries, which is the upgrade that matters most for travel, events and content days. It is a good value pick for people who already have the control method they want. If you search for a DJI Neo2 fly more combo, this is the pack that usually fits.',
      { h2: 'Neo 2 Fly More Combo with the DJI RC-N3' },
      'The [Neo 2 Fly More Combo with the DJI RC-N3](/product/dji-neo-2-fly-more-combo-dji-rc-n3) is our recommended Neo 2 kit. It includes the RC-N3 controller, a digital transceiver and extra batteries, so you get proper stick control, a stronger link and plenty of flight time in one box. The RC-N3 uses your smartphone as the screen. The digital transceiver is what connects the Neo 2 to compatible controllers and goggles, and you can also buy it separately as the [DJI Neo 2 Digital Transceiver](/product/dji-neo-2-digital-transceiver).',
      { h2: 'Neo 2 Motion Fly More Combo' },
      'The [Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo) adds Goggles N3, a motion controller and extra batteries. You steer by moving your hand, which makes immersive flying simple for beginners. Choose it if the first-person view is what attracts you to the Neo 2. See also our [FPV guide](/blog/dji-avata-360-vs-avata-2-fpv-drone-guide) for goggles and controllers.',
      { h2: 'The price sums behind each kit' },
      { table: {
        head: ['Kit', 'Price (AUD)', 'Step from the kit above'],
        rows: [
          ['Drone only', '$409', 'Starting point'],
          ['Fly More Combo (drone only)', '$549', '+$140'],
          ['Fly More Combo (RC-N3)', '$709', '+$160'],
          ['Motion Fly More Combo', '$989', '+$280']
        ]
      } },
      'Buying the parts separately shows what each step gives you. The [DJI RC-N3](/product/dji-rc-n3-remote-controller) is $165 and the [Digital Transceiver](/product/dji-neo-2-digital-transceiver) is $59, together $224, while the step from the drone-only Fly More Combo to the RC-N3 combo is $160. Check the product page that the battery sets match, but on these prices the RC-N3 combo is the cheaper way to get a controller. The Motion kit swaps the RC-N3 for [Goggles N3](/product/dji-goggles-n3) ($359) and the [RC Motion 3](/product/dji-rc-motion-3) ($139), $498 separately, and costs $280 more than the RC-N3 combo.',
      'Spare parts are priced separately: a [battery](/product/dji-neo-2-intelligent-flight-battery) is $129, which is about $6.79 per rated minute of flight, the [two-way charging hub](/product/dji-neo-2-two-way-charging-hub) is $79 and a set of [propellers](/product/dji-neo-2-propellers) is $24.',
      { h2: 'Accessories to add' },
      { ul: [
        'Spare [Neo 2 batteries](/product/dji-neo-2-intelligent-flight-battery) for longer sessions.',
        'The [two-way charging hub](/product/dji-neo-2-two-way-charging-hub) to charge several batteries at once.',
        'Spare [Neo 2 propellers](/product/dji-neo-2-propellers), because they are cheap and quick to swap.',
        'A [controller or goggles](/category/batteries/controllers-and-goggles) if your kit did not include one.'
      ] },
      'Browse everything in [DJI Neo and FPV](/category/camera-drones/dji-neo-and-fpv). Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to look after them.',
      { h2: 'Planning a flying day' },
      { table: {
        head: ['Session', 'Rated airtime needed', 'Batteries needed'],
        rows: [
          ['A short shoot', '30 minutes', '2'],
          ['A family event or an afternoon', '1 hour', '4'],
          ['A full day of content', '2 hours', '7']
        ]
      } },
      'The counts divide the airtime by the DJI rated 19 minutes per battery and round up, and they assume you recharge nothing in between. The hub charges three batteries in about 68 minutes, so a two-hour day with seven batteries needs about two and a half hub cycles. Real flights are shorter than the rated time, so add a battery to each session if you fly in wind.',
      { h2: 'Buying a Neo 2 kit from us' },
      'Every Neo 2 kit we sell is genuine Australian stock with the manufacturer warranty and Australian Consumer Law guarantees. Shipping is free across Australia, unopened hardware can be returned within 30 days and crypto payments get a 10% discount at checkout. If you are unsure which kit suits your plans, [contact us](/contact) and we will help you choose before you order.',
      { h2: 'Which Neo 2 kit should you buy?' },
      { ul: [
        '**Lowest cost:** the drone-only kit, then add a battery.',
        '**Most flying time without a controller:** the Fly More Combo (drone only).',
        '**Best all-round:** the Fly More Combo with the RC-N3.',
        '**Immersive flying:** the Motion Fly More Combo.'
      ] },
      'New to drones? Start with our guide to the [best drones for beginners in Australia](/blog/best-drones-for-beginners-australia).',
      { faq: [
        { q: 'Does the DJI Neo 2 come with a controller?', a: 'Only some kits. The drone-only and the drone-only Fly More Combo have no controller, the RC-N3 combo includes one and the Motion combo includes a motion controller and goggles.' },
        { q: 'How long does a DJI Neo 2 battery last?', a: 'Up to about 19 minutes per battery, which is why the Fly More Combos with extra batteries are popular.' },
        { q: 'Do I need the digital transceiver?', a: 'You need it to connect the Neo 2 to compatible controllers and goggles. The RC-N3 combo includes one, and you can also buy it separately.' },
        { q: 'How many Neo 2 batteries do I need for an hour of flying?', a: 'Four, at the DJI rated 19 minutes each, and four also covers the 17 minutes you get with the propeller guards. Real flights are shorter than the rated time, so many owners add a fifth.' },
        { q: 'Can the Neo 2 fly in wind?', a: 'DJI lists 10.7 m/s (Level 5), about 39 km/h, as the maximum wind. Its top speed is 12 m/s in Sport mode, so a strong headwind leaves little margin to fly back.' },
        { q: 'Is the RC-N3 combo cheaper than buying the parts?', a: 'On our prices the step from the drone-only Fly More Combo to the RC-N3 combo is $160, while the RC-N3 and Digital Transceiver cost $224 separately, provided the battery sets match.' }
      ] }
    ],
    targetKeywords: ['dji neo 2', 'dji neo 2 review', 'dji neo2 fly more combo', 'dji neo 2 motion fly more combo', 'dji neo 2 digital transceiver', 'dji neo 2 battery']
  },
  {
    id: 'post-12',
    slug: 'agricultural-drones-weed-control-seeding-crop-monitoring',
    intent: 'commercial',
    title: 'Agricultural Drones in Australia: Weed Control, Seeding and Crop Monitoring',
    metaTitle: `DJI Agriculture Australia: Weed Control Drones Guide`,
    metaDescription: `DJI agriculture drones for weed control, seeding and crop monitoring in Australia: Agras T25P, T50, T100, spreaders and multispectral cameras. Request a quote.`,
    subtitle: 'Three jobs an agriculture drone does well, and the equipment that goes with each.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '11 min read',
    author: 'Agriculture Systems Lead',
    tags: ['Agricultural Drones', 'Weed Control', 'Seeding'],
    excerpt: 'Farming and drones go together for spraying, spreading and crop health checks. We explain weed control, aerial seeding and monitoring and the equipment each needs.',
    image: '/images/blog-agricultural-drones.webp',
    imageAlt: 'DJI Agras T25P, T50 and T100 agricultural drones',
    relatedProducts: ['dji-agras-t25p', 'dji-agras-t50', 'dji-agras-t100', 'dji-mavic-3-multispectral'],
    content: [
      'An agricultural drone is a flying tool for three main jobs: applying liquids, spreading granules and checking crop health. Farming and drones now fit together on everything from small orchards to large broadacre properties, because one operator can cover ground quickly without driving over wet or uneven paddocks. This guide explains weed control, aerial seeding and crop monitoring, and the equipment each needs.',
      { h2: 'DJI agriculture drones for weed control in Australia' },
      'For drone weed control in Australia, the DJI Agras range is the usual starting point. The [Agras T25P](/product/dji-agras-t25p) suits small properties and orchards, the [Agras T50](/product/dji-agras-t50) suits larger paddocks and contractors, and the [Agras T100](/product/dji-agras-t100) is the heavy-lift flagship. Each flies a programmed route and applies product at a set rate, so you treat weeds without driving over wet or uneven ground. Commercial application still needs the right CASA accreditation and chemical-use approvals.',
      { h2: 'Agriculture drones and the jobs they do' },
      { table: {
        head: ['Job', 'What the drone does', 'Equipment'],
        rows: [
          ['Weed control', 'Applies targeted treatments over paddocks and fence lines', 'Spraying drone with nozzles or atomised sprinklers'],
          ['Aerial seeding and fertiliser', 'Spreads seed, fertiliser or other granules', 'Spreading system on a heavy-lift aircraft'],
          ['Crop monitoring', 'Maps plant health to show where to act', 'Multispectral camera and analysis software']
        ]
      } },
      { h2: 'Agriculture drone spraying for weed control' },
      'Agriculture drone spraying lets you treat weeds without driving across wet ground, and it reaches steep or awkward blocks that ground machinery struggles with. A spraying drone for drone weed control carries a tank and nozzles and flies a programmed route, applying product at a set rate. Match the tank size to the area you treat: the [DJI Agras T25P](/product/dji-agras-t25p) carries 20 kg for small properties and orchards, the [Agras T50](/product/dji-agras-t50) carries 40 kg, and the [Agras T100](/product/dji-agras-t100) is the heavy-lift flagship with a 100 L spraying tank. See our [agricultural spraying drones guide](/blog/agricultural-spraying-drones-australia-guide) for a full comparison, or our [drone weed spraying buying guide](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost) for a priced setup.',
      { h2: 'Weed control numbers from the DJI specifications' },
      'Weed control is a coverage job, so three figures matter: how wide each pass is, how much the tank holds and how fast it empties. This table sets them side by side from the DJI specification pages, with the listed price of each aircraft.',
      { table: {
        head: ['Model', 'Tank', 'Spray width', 'Max flow', 'Aircraft price (AUD)'],
        rows: [
          ['[Agras T25P](/product/dji-agras-t25p)', '20 L', '4 to 7 m', '16 to 24 L/min', '$17,530'],
          ['[Agras T50](/product/dji-agras-t50)', '40 L', '4 to 11 m', '16 to 24 L/min', '$21,999'],
          ['[Agras T70P](/product/dji-agras-t70p)', '70 L', '4 to 11 m', '30 to 40 L/min', '$20,380'],
          ['[Agras T100](/product/dji-agras-t100)', '100 L', '5 to 13 m', '30 to 40 L/min', '$30,380']
        ]
      } },
      'Spray width is measured with the aircraft 3 m above the crop on the T25P and T50, and a wider pass means fewer passes across a paddock. Droplet size on the T25P, T50 and T70P can be set between 50 and 500 µm. Smaller droplets cover a surface more evenly with less liquid but drift further, and larger droplets fall faster, so the product label and the wind decide the setting. DJI lists a wind limit of 6 m/s on every one of these aircraft.',
      'Weed problems are often patchy: a fence line, a creek bank or a few hectares of woody weeds. A compact aircraft such as the T25P suits this work because one person can fold it, carry it and treat small blocks without a crew. Larger aircraft earn their cost on whole paddocks, where the wider pass and bigger tank cut the number of loads.',
      { h2: 'Aerial seeding and fertiliser spreading' },
      'An aerial seeding drone swaps the spray tank for a spreading system that drops seed or granules over the paddock. This suits over-sowing pasture, cover crops and fertiliser top-ups, particularly where ground access is limited. The Agras range carries spreading systems as well as spray systems: the T25P has a 25 kg spreading payload, the T50 a 50 kg payload, and the T100 a 150 L spreading tank. Add the [T50 spreading system](/product/dji-agras-t50-spreading-system) or the [150L spreading system](/product/dji-150l-spreading-system) to match your aircraft.',
      { table: {
        head: ['Model', 'Spreading tank', 'Spread width', 'Max discharge'],
        rows: [
          ['Agras T25P', '30 L', '3 to 8 m', '190 kg/min (compound fertiliser)'],
          ['Agras T50', '75 L', '8 m', 'Not listed'],
          ['Agras T70P', '100 L', '3 to 10 m', '400 kg/min (compound fertiliser)'],
          ['Agras T100', '150 L', '3 to 10 m', '400 kg/min (compound fertiliser)']
        ]
      } },
      'The discharge figure is the maximum DJI quotes for compound fertiliser, not a per-hectare rate. The rate you apply depends on your flying speed, the width of each pass and the product, so test a small block and weigh what you apply before the main job. Seed and granules differ in size and weight, so calibrate for each product. The [T50 spreading system](/product/dji-agras-t50-spreading-system) is listed at $2,200 and the [150L spreading system](/product/dji-150l-spreading-system) at $3,010.',
      { h2: 'Crop monitoring with multispectral drones' },
      'Knowing where to act saves product and time. A multispectral drone captures light that the eye cannot see, such as near-infrared and red edge, to show plant vigour across a paddock. The [DJI Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) carries four 5 MP multispectral cameras plus a 4/3 RGB camera and built-in RTK. Our [multispectral cameras](/category/cameras-sensors/multispectral-cameras) and [DJI Terra Agriculture](/product/dji-terra-agriculture-1-year-3-devices) software turn the images into maps you can use to plan treatments. Combine them with a sprayer for variable-rate work.',
      'Most crop-health maps use a vegetation index. NDVI is calculated as near-infrared minus red, divided by near-infrared plus red, and runs from -1 to 1. Healthy leaves reflect strongly in near-infrared and absorb red light, so a higher value generally means more vigorous growth, while bare soil and stressed plants score lower. The map shows where plants differ, not why, so walk the low areas before you spray or spread.',
      { ul: [
        '**Fly** the paddock on a programmed route.',
        '**Process** the images in DJI Terra Agriculture to produce a crop-health map.',
        '**Plan** treatment zones from the map and check them on the ground.',
        '**Treat** only the zones that need it with a spraying or spreading drone.',
        '**Fly again** after treatment to see whether the zone has recovered.'
      ] },
      'Listed prices: the [Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) is $7,919, the [Phantom 4 Multispectral](/product/dji-phantom-4-multispectral) is $9,299 and [DJI Terra Agriculture](/product/dji-terra-agriculture-1-year-3-devices) is $490 for one year on up to three devices. Compare the other sensors in our [multispectral drone camera guide](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices).',
      { h2: 'What you need besides the aircraft' },
      { ul: [
        '**Batteries and charging:** heavy aircraft need several large batteries; see the Agras [batteries](/product/dji-agras-db1560-intelligent-flight-battery) and [C10000 power supply](/product/dji-c10000-intelligent-power-supply).',
        '**A generator** so charging continues in the field: the [D14000iE generator](/product/dji-d14000ie-multifunctional-inverter-generator).',
        '**Nozzles and spreaders** matched to the product you apply.',
        '**Training and accreditation:** CASA and chemical-use rules apply to commercial application.'
      ] },
      'Browse every [spraying drone](/category/spraying-drones/spraying-drones) and [spraying accessory](/category/spraying-drones/spraying-drone-accessories) we supply.',
      { h2: 'Running a farm or contracting business' },
      'Landholders often start with a compact drone for their own paddocks. Contractors choose larger aircraft to cover more hectares per day and add a second battery set so they never wait. Ask what regional demand looks like: operators across Victoria and other states search for drone spraying services in their area, which creates a market for contractors with the right accreditation.',
      { h2: 'Planning the season' },
      'Treatment windows are short, so plan equipment before the busy period. Order batteries and spare parts early, test the aircraft on a small block before the main job and calibrate the spray rate against the label. Set up a simple record for each flight with the product, rate, wind and area so you can show what was applied. Keep a second set of nozzles, filters and propellers on hand, because a small part can stop a whole day of work. If you contract to neighbours, agree the paddock boundaries, buffer zones and sensitive areas in advance and check the wind direction before every flight.',
      { h2: 'Rules and responsible use' },
      'Commercial spraying has CASA and state chemical-use requirements. Confirm your accreditation, keep application records and read the label of every product before you apply it. Our [quote form](/quote) bundles the aircraft, batteries, charger and set-up for your property. Questions? [Contact us](/contact).',
      { faq: [
        { q: 'What is the best agricultural drone for a small farm?', a: 'The DJI Agras T25P is the most practical for small properties and orchards because it folds and one person can handle it. Larger farms and contractors choose the T50, T70P or T100.' },
        { q: 'How does drone weed control work in Australia?', a: 'A spraying drone such as the DJI Agras T25P, T50 or T100 flies a programmed route and applies product at a set rate, treating weeds without driving over wet or steep ground. Commercial work needs the right CASA accreditation and chemical-use approvals, and you should read every product label first.' },
        { q: 'Can an agricultural drone spread seed as well as spray?', a: 'Yes. The Agras range carries spreading systems for seed and fertiliser as well as spraying systems.' },
        { q: 'How does a multispectral drone help?', a: 'It maps plant health across a paddock so you can target treatments where they are needed instead of treating everything.' },
        { q: 'How wide is a drone spray pass?', a: 'DJI lists 4 to 7 m for the Agras T25P, 4 to 11 m for the T50 and T70P and 5 to 13 m for the T100. The T25P and T50 figures are measured with the aircraft 3 m above the crop.' },
        { q: 'What is NDVI and why does it matter?', a: 'NDVI is a vegetation index calculated from near-infrared and red light, from -1 to 1. Higher values generally mean healthier, denser plants. It shows where plants differ, not the cause, so check low areas on the ground.' }
      ] }
    ],
    targetKeywords: ['agricultural drone', 'agriculture drones', 'agriculture drone spraying', 'farming and drones', 'drone weed control', 'aerial seeding drone', 'ndvi drone']
  },
  {
    id: 'post-13',
    slug: 'waterproof-drones-ip-ratings-explained',
    intent: 'informational',
    title: 'Waterproof Drones: Are Any DJI Drones Water Resistant?',
    metaTitle: `Which DJI Drones Are Waterproof? IP Ratings Explained`,
    metaDescription: `Are drones waterproof? Which DJI and FLIR drones are water resistant, what IP ratings mean, and how to protect your drone around rain and water.`,
    subtitle: 'What waterproof and water resistant really mean for a drone, and what to buy if you work in wet conditions.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '9 min read',
    author: 'Enterprise Systems Specialist',
    tags: ['Waterproof Drones', 'IP Rating', 'Enterprise Drones'],
    excerpt: 'Most drones are not waterproof. We explain IP ratings, which enterprise aircraft are water resistant and how to protect your drone near water.',
    image: '/images/blog-waterproof-drones.webp',
    imageAlt: 'DJI Matrice 30T and FLIR Vue TZ20, products with ingress protection ratings',
    relatedProducts: ['dji-matrice-30t', 'flir-vue-tz20', 'dji-matrice-4-enterprise', 'dji-mini-4-pro'],
    content: [
      'People often search for a waterproof drone, and the honest answer is that very few drones are fully waterproof. Most consumer drones, including every small DJI camera drone we sell, are not designed to get wet. A few enterprise aircraft carry an ingress protection rating that makes them water resistant. This guide explains what the ratings mean and what to buy if you fly in wet conditions.',
      { h2: 'Waterproof, water resistant and IP ratings' },
      'The terms are used loosely, so check the rating. An IP (ingress protection) rating has two digits: the first is protection against dust and solid objects, the second is protection against water. A higher second digit means better water protection, but a rating such as IP55 means protected against dust and low-pressure water jets, not that the drone can be submerged. Drones that are waterproof in the sense of floating or diving belong to a separate category and are not what we sell.',
      { table: {
        head: ['Rating', 'Dust', 'Water', 'In practice'],
        rows: [
          ['IP44', 'Protected against solid objects over 1 mm', 'Splashing water from any direction', 'Light rain or splashes only'],
          ['IP54', 'Dust protected', 'Splashing water from any direction', 'Light rain, not a sustained downpour'],
          ['IP55', 'Dust protected', 'Low-pressure water jets from any direction', 'Rain and wash-down, not submersion'],
          ['IP56', 'Dust protected', 'Powerful water jets from any direction', 'Heavy rain and driving spray'],
          ['IP67', 'Dust tight', 'Immersion up to 1 m for 30 minutes', 'Can survive a temporary dip']
        ]
      } },
      'The tests behind the numbers come from the international IEC 60529 standard. The IPX5 test uses a 6.3 mm nozzle at about 12.5 litres a minute, the IPX6 test uses a 12.5 mm nozzle at about 100 litres a minute, and IPX7 means immersion up to 1 m for 30 minutes. For dust, a 5 means limited dust that does not harm the equipment, and a 6 means none gets in.',
      { h2: 'Water resistant drone and waterproof UAV options in our range' },
      'The most capable water resistant drone we supply, and the nearest thing to a waterproof UAV for inspection work, is the [DJI Matrice 30T](/product/dji-matrice-30t), rated IP55 with a radiometric thermal camera, a 12 MP wide camera and a 48 MP zoom camera. It is built for industrial and public-safety teams who cannot wait for perfect weather. The [FLIR Vue TZ20](/product/flir-vue-tz20) thermal payload has an IP44 rating, which handles splashes but not heavy rain. Browse the [DJI Matrice range](/category/enterprise-drones/dji-matrice) for other enterprise aircraft and check each product page for its rating. Our [DJI Matrice 30T price and setup guide](/blog/buy-dji-matrice-30t-australia-price-worry-free-combos-ip55-thermal-drone-setup-cost) sets out its IP55 rating, combos and kit cost.',
      { h2: 'Ingress ratings DJI publishes for enterprise equipment' },
      { table: {
        head: ['Equipment', 'Published rating', 'Note'],
        rows: [
          ['[Matrice 30T](/product/dji-matrice-30t)', 'IP55', 'Aircraft with a radiometric thermal camera'],
          ['Matrice 350 RTK', 'IP55 aircraft, IP54 remote controller', 'Host aircraft for Zenmuse payloads'],
          ['[DJI Dock 3](/product/dji-dock-3)', 'IP56 dock, IP55 aircraft', 'Operates from -30 to 50°C'],
          ['[Zenmuse L2](/product/dji-zenmuse-l2-lidar)', 'IP54', 'LiDAR payload'],
          ['[FLIR Vue TZ20](/product/flir-vue-tz20)', 'IP44', 'Thermal payload'],
          ['[Agras T100](/product/dji-agras-t100)', 'Aircraft not listed; Relay IP55, D-RTK 3 AG IP67', 'DJI lists ratings for the accessories, not the aircraft'],
          ['[Matrice 4 Enterprise](/product/dji-matrice-4-enterprise) and [Mavic 3 Enterprise](/product/dji-mavic-3-enterprise)', 'Not listed', 'The DJI specification pages give no rating']
        ]
      } },
      'Read the table as a weakest-link rule: a payload rated IP54 on an aircraft rated IP55 gives you the protection of the lower rating, and an aircraft with no published rating should be treated as not rain-proof, whatever it carries.',
      { h2: 'Humid, coastal and dusty conditions' },
      'Water is not the only enemy. Salt air near the coast corrodes connectors and bearings, fine dust works into gimbals and fans, and humidity causes condensation inside a cold aircraft that is carried into a warm vehicle. After a coastal or dusty flight, wipe the aircraft with a slightly damp cloth, check the gimbal moves freely and let the drone dry fully before it goes back in its bag. Keep silica packs in the case and store batteries somewhere cool and dry.',
      { h2: 'Wind and temperature limits matter as much as rain' },
      'Water is only one of the conditions DJI publishes limits for. This table sets the maximum wind and the operating temperature range side by side, and these limits apply to aircraft that carry no ingress rating at all.',
      { table: {
        head: ['Aircraft', 'Maximum wind', 'Operating temperature'],
        rows: [
          ['DJI Mini 4 Pro', '10.7 m/s', '-10 to 40°C'],
          ['DJI Flip', '10.7 m/s (Level 5)', '-10 to 40°C'],
          ['DJI Neo 2', '10.7 m/s (Level 5)', '-10 to 40°C'],
          ['DJI Mini 5 Pro', '12 m/s', '-10 to 40°C'],
          ['DJI Air 3S', '12 m/s', '-10 to 40°C'],
          ['DJI Mavic 3 Pro', '12 m/s', '-10 to 40°C'],
          ['DJI Mavic 4 Pro', '12 m/s', '-10 to 40°C'],
          ['Matrice 4 series and Mavic 3 Enterprise', '12 m/s, takeoff and landing only', '-10 to 40°C'],
          ['Matrice 350 RTK', '12 m/s', '-20 to 50°C'],
          ['Dock 3', '12 m/s landing wind', 'Dock -30 to 50°C, aircraft -20 to 50°C']
        ]
      } },
      'A wind of 10.7 m/s is about 39 km/h and 12 m/s is about 43 km/h. Those are limits for the average wind, and gusts near the coast, cliffs and tall buildings can exceed them. The 40°C ceiling matters in Australia: on a hot summer day the air temperature can pass it, which is above the published limit for every consumer aircraft in this table, so plan flights for the cooler part of the day.',
      { h2: 'Choosing for emergency services and inspections' },
      'Teams that respond to incidents or inspect assets in all weather should treat an ingress rating as a requirement, not a bonus. Pair a rated aircraft with a rated payload and spare batteries so a shower does not end the mission, and keep a protective case in the vehicle. For planning a purchase, our team can match the aircraft, payload and accessories to your conditions.',
      { h2: 'Consumer drones and water' },
      'Small camera drones such as the [DJI Mini 4 Pro](/product/dji-mini-4-pro) are not waterproof, and flying them in rain, spray or fog can damage the electronics. If you fly near water for filming, the risk is not only rain: a landing on water, a gust that pushes the drone down or a sea mist can end a flight and an aircraft. Plan return-to-home heights and flight paths so that a failure does not put the drone over open water.',
      { h2: 'How to protect a drone near water' },
      { ul: [
        'Check the forecast and do not fly in rain unless the aircraft is rated for it.',
        'Avoid launching from wet ground or sand that can get into the motors and gimbal.',
        'Keep the drone and batteries dry in a [protective bag or case](/category/batteries/bags-and-covers) between flights.',
        'Wipe the aircraft down and let it dry fully after exposure to damp air.',
        'Use [propeller guards](/category/batteries/propellers-and-guards) near obstacles and keep a safe margin from water surfaces.'
      ] },
      { h2: 'Do you need a waterproof drone?' },
      'If you inspect assets outdoors regularly, such as power lines, solar farms, pipelines or emergency scenes, an IP-rated aircraft like the Matrice 30T is worth the investment, because it keeps working when the weather turns. For hobby filming and travel, a small drone and careful planning is usually enough. Not sure which suits you? Use our [quote form](/quote) and tell us where and how you fly, or read the [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide).',
      { h2: 'A note on water drones' },
      'The term water drone can mean an underwater or surface vehicle, which is a different product from a flying drone. We supply flying drones, payloads and accessories. If you need to inspect underwater, you need a specialist vehicle, and a flying drone can still help by surveying the shoreline and surrounding area from above.',
      { faq: [
        { q: 'Are DJI drones waterproof?', a: 'Most are not. Small DJI camera drones are not designed to get wet. Some enterprise aircraft, such as the Matrice 30T, carry an IP rating for water resistance.' },
        { q: 'What does IP55 mean on a drone?', a: 'It means the drone is dust protected and resists low-pressure water jets from any direction. It does not mean it can be submerged.' },
        { q: 'Can I fly my drone in light rain?', a: 'Only if the manufacturer rates it for that. Otherwise avoid rain, spray and fog, which can damage the electronics.' },
        { q: 'What wind can a DJI Mini 4 Pro fly in?', a: 'DJI lists a maximum wind of 10.7 m/s for the Mini 4 Pro, which is about 39 km/h. The Mini 5 Pro, Air 3S, Mavic 3 Pro and Mavic 4 Pro are listed at 12 m/s, about 43 km/h.' },
        { q: 'Can I fly a DJI drone in 40 degree heat?', a: 'DJI lists 40°C as the top of the operating range for the Mini 4 Pro, Mini 5 Pro, Air 3S, Mavic 3 Pro, Mavic 4 Pro, Flip, Neo 2 and the Matrice 4 series. Above that you are outside the published limits, so fly in the cooler part of the day.' },
        { q: 'Which DJI equipment has an IP rating?', a: 'DJI publishes IP55 for the Matrice 30T and the Matrice 350 RTK, IP56 for the Dock 3, IP54 for the Zenmuse L2 and IP55 for the Agras Relay. Small camera drones such as the Mini 4 Pro are not rated for rain.' }
      ] }
    ],
    targetKeywords: ['waterproof drone', 'drones that are waterproof', 'water resistant drone', 'waterproof uav', 'waterproof drones', 'water drone']
  },
  {
    id: 'post-14',
    slug: 'dji-controllers-explained-rc-n3-rc-2-rc-pro',
    intent: 'commercial',
    title: 'DJI Controller Types Explained: RC-N3, RC 2, RC Pro, RC Plus and Motion',
    metaTitle: `Best DJI Controllers: RC-N3 vs RC 2 vs RC Pro Compared`,
    metaDescription: `Which DJI controller fits your drone? RC-N3 ($165), RC 2 ($549), RC Pro ($1,529) and motion controllers compared, with the controller sold in each combo.`,
    subtitle: 'Phone-based, screen, motion and FPV controllers: how they differ and how to choose the right one.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Controllers', 'RC 2', 'FPV'],
    excerpt: 'A DJI remote controller can use your phone, a built-in screen, motion control or sticks. We explain the main options and which suits which drone and pilot.',
    image: '/images/blog-dji-controllers.webp',
    imageAlt: 'DJI RC-N3, DJI RC 2 and DJI RC Pro remote controllers',
    relatedProducts: ['dji-rc-n3-remote-controller', 'dji-rc-2-remote-controller', 'dji-rc-pro-remote-controller', 'dji-rc-motion-3'],
    content: [
      'Choosing the right controller changes how a drone feels to fly. A modern DJI remote controller can use your smartphone as the screen, have a bright screen built in, steer by hand motion or give you classic stick control for FPV. Not every controller works with every aircraft, so this guide explains the main types, what each is for and how to choose. Whether you want a remote DJI pilots can use with a phone, an RC DJI kit with a built-in screen or the DJI FPV controller 3 for manual flying, the choice depends on your aircraft. Browse the full range of [controllers and goggles](/category/batteries/controllers-and-goggles).',
      { h2: 'The four types of DJI RC controller' },
      { table: {
        head: ['Type', 'Examples', 'Screen', 'Best for'],
        rows: [
          ['Phone-based', '[DJI RC-N3](/product/dji-rc-n3-remote-controller)', 'Your smartphone', 'Light, affordable, everyday flying'],
          ['Built-in screen', '[DJI RC 2](/product/dji-rc-2-remote-controller), [DJI RC](/product/dji-rc-remote-controller)', '5.5-inch bright display on RC 2', 'No phone needed, easier in sunlight'],
          ['High-bright and professional', '[DJI RC Pro](/product/dji-rc-pro-remote-controller), [RC Plus (Inspire 3)](/product/dji-rc-plus-inspire-3), [RC Plus 2 Enterprise](/product/dji-rc-plus-2-enterprise-enhanced)', 'Large, high-bright screens', 'Cinema work and demanding field jobs'],
          ['Motion and FPV', '[RC Motion 3](/product/dji-rc-motion-3), [RC Motion 2](/product/dji-rc-motion-2), [FPV Remote Controller 3](/product/dji-fpv-remote-controller-3)', 'Goggles', 'Immersive and FPV flying']
        ]
      } },
      { h2: 'DJI RC-N3: the phone-based controller' },
      'The [DJI RC-N3](/product/dji-rc-n3-remote-controller) is a compact controller that uses your smartphone as the screen. It is light and affordable, which makes it the default in many Fly More Combos, including the [Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3), [Air 3S](/product/dji-air-3s-dji-rc-n3) and [Flip](/product/dji-flip-dji-rc-n3). If you already own a phone you like flying with, this is the most cost-effective choice. Older owners will also see the RC-N1 and RC-N2 mentioned for earlier aircraft; check compatibility before you buy.',
      { h2: 'DJI RC 2: the built-in screen' },
      'The [DJI RC 2](/product/dji-rc-2-remote-controller) has a 5.5-inch 1080p display with 700 nits of brightness, so you do not need a phone and the picture stays readable in sunlight. It suits pilots who fly often, want a tidy setup and prefer not to tie up their phone. It is offered with many aircraft, such as the [Mini 4 Pro RC 2](/product/dji-mini-4-pro-rc-2), the [Air 3S Fly More Combo](/product/dji-air-3s-fly-more-combo-dji-rc-2) and the [Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2), and is also sold on its own for compatible drones. Controllers also pair with goggles; see [DJI Goggles 3 vs N3](/blog/buy-fpv-goggles-australia-dji-goggles-3-vs-n3). The RC Plus for the Inspire 3 is covered in our [DJI Inspire 3 price guide](/blog/buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro). The Air 3 is sold with an RC 2 option; see our [DJI Air 3 price guide](/blog/buy-dji-air-3-australia-price-fly-more-combo-rc-2-battery-sums-air-3-vs-air-3s). For the RC 2 price and what it saves inside each package, see our [DJI RC 2 price guide](/blog/buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings).',
      { h2: 'DJI RC and RC Pro: the Mavic 3 family' },
      'The original [DJI RC](/product/dji-rc-remote-controller) is a screen controller with long-range support, a good match for the Mavic 3 family. The [DJI RC Pro](/product/dji-rc-pro-remote-controller) is a high-bright professional controller that stays readable in strong sun and is designed for demanding shoots. See the [Mavic 3 Pro Fly More Combo with RC Pro](/product/dji-mavic-3-pro-fly-more-combo-dji-rc-pro).',
      { h2: 'RC Plus and enterprise controllers' },
      'Enterprise and cinema aircraft use larger controllers. The [RC Plus (Inspire 3)](/product/dji-rc-plus-inspire-3) is matched to the Inspire 3, and the [RC Plus 2 Enterprise Enhanced](/product/dji-rc-plus-2-enterprise-enhanced) has a large bright display built for field work. A UAV controller for a commercial aircraft usually comes in the combo, so confirm what is included in your kit. Browse [enterprise accessories](/category/enterprise-drones/enterprise-accessories) for straps, brackets and sticks.',
      { h2: 'Motion controllers and FPV controllers' },
      'A motion controller steers the drone with hand and wrist movements, which makes immersive flying approachable. The [DJI RC Motion 3](/product/dji-rc-motion-3), [RC Motion 2](/product/dji-rc-motion-2) and [DJI Motion Controller](/product/dji-motion-controller) pair with goggles. If you prefer manual stick control for FPV, the [DJI FPV Remote Controller 3](/product/dji-fpv-remote-controller-3) is the joystick-style option. Add [Goggles 3](/product/dji-goggles-3) or the lower-cost [Goggles N3](/product/dji-goggles-n3) for the first-person view. Our [FPV guide](/blog/dji-avata-360-vs-avata-2-fpv-drone-guide) explains the kits.',
      { h2: 'Which controller comes with which DJI aircraft' },
      'A controller only works with the aircraft it is made for, so the safest guide is the controller DJI pairs with each aircraft in a combo. This table shows the controllers we sell each aircraft with. If your aircraft is not listed, [contact us](/contact) with the model and we will confirm which controller fits.',
      { table: {
        head: ['Aircraft', 'Controllers we sell it with'],
        rows: [
          ['DJI Mini 5 Pro', '[RC-N3](/product/dji-mini-5-pro-dji-rc-n3) or [RC 2](/product/dji-mini-5-pro-fly-more-combo-dji-rc-2)'],
          ['DJI Mini 4 Pro', '[RC 2](/product/dji-mini-4-pro-rc-2)'],
          ['DJI Mini 3', '[RC-N1](/product/dji-mini-3-dji-rc-n1) or [DJI RC](/product/dji-mini-3-dji-rc)'],
          ['DJI Air 3S', '[RC-N3](/product/dji-air-3s-dji-rc-n3) or [RC 2](/product/dji-air-3s-fly-more-combo-dji-rc-2)'],
          ['DJI Flip', '[RC-N3](/product/dji-flip-dji-rc-n3) or [RC 2](/product/dji-flip-dji-rc-2)'],
          ['DJI Neo 2', '[RC-N3](/product/dji-neo-2-fly-more-combo-dji-rc-n3) or the [Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo)'],
          ['DJI Avata 360', '[RC 2](/product/dji-avata-360-dji-rc-2)'],
          ['DJI Mavic 4 Pro', '[RC 2](/product/dji-mavic-4-pro-dji-rc-2)'],
          ['DJI Mavic 3 Pro', '[DJI RC](/product/dji-mavic-3-pro-fly-more-combo-dji-rc) or [RC Pro](/product/dji-mavic-3-pro-fly-more-combo-dji-rc-pro)'],
          ['DJI Lito X1', '[RC-N3](/product/dji-lito-x1-fly-more-combo-dji-rc-n3) or [RC 2](/product/dji-lito-x1-fly-more-combo-dji-rc-2)']
        ]
      } },
      'Our buying guides for the [Mini 5 Pro](/blog/buy-dji-mini-5-pro-australia-combos-prices), [Mini 4 Pro](/blog/buy-dji-mini-4-pro-australia-combos-batteries-accessories), [Air 3S](/blog/buy-dji-air-3s-australia-combos-vs-air-3), [Flip](/blog/buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro) and [Mavic 4 Pro and Mavic 3 Pro](/blog/buy-dji-mavic-australia-mavic-4-pro-vs-mavic-3-pro) compare the combos in full.',
      { h2: 'RC 2 and RC Pro: the published specifications' },
      'The two screen controllers look similar on paper, so this table sets out the figures from the DJI specification page for each.',
      { table: {
        head: ['Specification', 'DJI RC 2', 'DJI RC Pro'],
        rows: [
          ['Screen', '5.5 inch, 1920×1080, 700 nits', '5.5 inch, 1920×1080, 1,000 nits'],
          ['Maximum operating time', '3 hours (tested with an Air 3 at 25°C)', '3 hours'],
          ['Battery', '22.32 Wh (two 3,100 mAh cells)', '5,000 mAh at 7.2 V, about 36 Wh'],
          ['Charging time', '1.5 hours with a 9V/3A charger', '2 hours at 12 V, 1.5 hours at 15 V'],
          ['Weight', 'About 420 g', 'About 680 g'],
          ['Storage', '32 GB plus microSD (about 21 GB available)', '32 GB plus microSD'],
          ['Operating temperature', '-10 to 40°C', '-10 to 40°C'],
          ['Price (AUD)', '$549', '$1,529']
        ]
      } },
      'The RC Pro is 300 nits brighter, about 43% more, and about 260 g heavier, and it costs $980 more. Both run for about three hours, so the extra money buys sunlight readability, not battery life. The 36 Wh figure for the RC Pro is calculated from DJI capacity and voltage. DJI lists compatible aircraft on each controller page, and those lists can lag behind newer aircraft, so use the controller DJI pairs with your aircraft in its combo.',
      { h2: 'What upgrading to the RC 2 costs inside a combo' },
      'Several aircraft are sold with either the RC-N3 or the RC 2, which lets you see what the screen controller costs in a kit. On its own the RC 2 is $384 more than the RC-N3 ($549 against $165).',
      { table: {
        head: ['Aircraft', 'With RC-N3 (AUD)', 'With RC 2 (AUD)', 'Extra for the RC 2'],
        rows: [
          ['[Lito X1 Fly More Combo](/product/dji-lito-x1-fly-more-combo-dji-rc-n3)', '$899', '$1,069', '$170'],
          ['[Flip](/product/dji-flip-dji-rc-n3)', '$559', '$759', '$200'],
          ['[Mini 5 Pro Fly More Combo](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3)', '$1,419', '$1,699', '$280'],
          ['[Air 3S Fly More Combo](/product/dji-air-3s-fly-more-combo-dji-rc-n3)', '$2,129', '$2,429', '$300']
        ]
      } },
      'In every case the RC 2 costs $170 to $300 more inside the kit, against $384 more when you buy the two controllers separately. If you want a screen controller, choosing it with the aircraft is the cheaper route. Our [DJI Lito X1 price guide](/blog/buy-dji-lito-x1-vs-lito-1-australia-price-fly-more-combos-rc-n3-rc-2-batteries) sets out every Lito package with each controller. Check each product page, because the contents of the two versions of a kit should otherwise match.',
      { h2: 'DJI controller prices in Australia' },
      'Prices for controllers sold on their own. All prices are in Australian dollars.',
      { table: {
        head: ['Controller', 'Type', 'Price (AUD)'],
        rows: [
          ['[DJI RC Motion 3](/product/dji-rc-motion-3)', 'Motion controller', '$139'],
          ['[DJI RC-N3](/product/dji-rc-n3-remote-controller)', 'Uses your phone as the screen', '$165'],
          ['[DJI Motion Controller](/product/dji-motion-controller)', 'Motion controller', '$229'],
          ['[DJI FPV Remote Controller 3](/product/dji-fpv-remote-controller-3)', 'Joystick-style FPV controller', '$229'],
          ['[DJI RC Motion 2](/product/dji-rc-motion-2)', 'Motion controller', '$279'],
          ['[DJI RC](/product/dji-rc-remote-controller)', 'Screen controller', '$399'],
          ['[DJI RC 2](/product/dji-rc-2-remote-controller)', '5.5-inch built-in screen', '$549'],
          ['[DJI RC Pro](/product/dji-rc-pro-remote-controller)', 'High-bright professional screen', '$1,529'],
          ['[DJI RC Pro 2](/product/dji-rc-pro-2)', 'High-bright professional screen', '$1,529'],
          ['[DJI RC Plus (Inspire 3)](/product/dji-rc-plus-inspire-3)', 'Cinema and enterprise controller', '$2,170'],
          ['[DJI RC Plus 2 Enterprise Enhanced](/product/dji-rc-plus-2-enterprise-enhanced)', 'Enterprise field controller', '$2,170']
        ]
      } },
      'Spare [control sticks for the DJI RC and RC 2](/product/dji-rc-rc-2-control-sticks) are $19.',
      { h2: 'How to choose a controller for your RC drone' },
      { ul: [
        '**Check compatibility first.** Each controller works with specific aircraft; the product page lists them.',
        '**Phone or screen?** The RC-N3 is lighter and cheaper; the RC 2 and RC Pro avoid using your phone.',
        '**Sunlight.** Choose a high-bright screen if you fly outdoors in strong light.',
        '**Flying style.** Pick a motion controller for immersive flying, or sticks for manual FPV.',
        '**Spare controller.** A second controller is useful insurance on commercial jobs.'
      ] },
      'If you are buying your first aircraft, the [guide to the best drones for beginners](/blog/best-drones-for-beginners-australia) shows which kits include which controller.',
      { h2: 'Buying a remote for your DJI drone' },
      'Searching for a remote for your DJI drone? Tell us your aircraft and we will point you to the right controller. [Contact us](/contact) with your model, or browse the [shop](/shop). Buying a Mini 4 Pro? Our [Mini 4 Pro buying guide](/blog/buy-dji-mini-4-pro-australia-combos-batteries-accessories) compares the combos, controllers, batteries and accessories.',
      { faq: [
        { q: 'What is the difference between the DJI RC-N3 and the RC 2?', a: 'The RC-N3 uses your smartphone as the screen and is lighter and cheaper. The RC 2 has a built-in 5.5-inch bright screen, so you do not need a phone.' },
        { q: 'Can I use any DJI controller with any drone?', a: 'No. Each controller works with specific aircraft, so check the compatibility on the product page before you buy.' },
        { q: 'What are the types of DJI controllers?', a: 'There are four main types: phone-based controllers such as the RC-N3, controllers with a built-in screen such as the RC 2 and RC, high-bright professional controllers such as the RC Pro and RC Plus, and motion and FPV controllers used with goggles.' },
        { q: 'How do I know which DJI controller works with my drone?', a: 'Use the controller DJI pairs with your aircraft in its combo, and check the compatibility on the product page. Send us your aircraft model through the contact page and we will confirm which controller fits.' },
        { q: 'Which controller is best for FPV?', a: 'For immersive flying with goggles, a motion controller is the easiest to learn, and the FPV Remote Controller 3 gives stick control for manual flying.' },
        { q: 'How long does the DJI RC 2 battery last?', a: 'DJI lists a maximum operating time of 3 hours, tested at 25°C with an Air 3 in normal flight. The battery is 22.32 Wh and takes about 1.5 hours to charge with a 9V/3A charger.' },
        { q: 'How much brighter is the RC Pro than the RC 2?', a: 'DJI lists 1,000 nits for the RC Pro and 700 nits for the RC 2, about 43% brighter, on the same 5.5 inch 1080p screen size. The RC Pro costs $1,529 against $549 for the RC 2.' },
        { q: 'Is the RC 2 cheaper in a combo than on its own?', a: 'Yes. On our prices the RC 2 adds $170 to $300 inside a combo, against $384 more than the RC-N3 when you buy the controllers separately.' }
      ] }
    ],
    targetKeywords: ['rc drone', 'remote dji', 'rc dji', 'uav controller', 'dji fpv controller 3', 'fpv controller']
  },
  {
    id: 'post-15',
    slug: 'best-drones-for-real-estate-and-aerial-photography',
    intent: 'commercial',
    title: 'Best Drones for Real Estate and Aerial Photography in Australia',
    metaTitle: 'Best Drones for Real Estate and Aerial Photography',
    metaDescription: 'Compare the best drones for real estate photography and video in Australia: Mini 4 Pro, Air 3S, Mavic 3 Pro and Mavic 4 Pro, plus accessories and CASA basics.',
    subtitle: 'Which camera drone suits property marketing, and what to know before you take paid work.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Real Estate Drones', 'Aerial Photography', 'DJI'],
    excerpt: 'Property photography and video need sharp stills, steady footage and reliable flights. We compare the best DJI drones for real estate and aerial work.',
    image: '/images/blog-real-estate-drones.webp',
    imageAlt: 'DJI Mini 4 Pro, DJI Air 3S and DJI Mavic 4 Pro camera drones',
    relatedProducts: ['dji-mini-4-pro', 'dji-air-3s-dji-rc-n3', 'dji-mavic-3-pro', 'dji-mavic-4-pro-dji-rc-2'],
    content: [
      'Drone photography has become a standard part of marketing a property. A good aerial shot shows the block, the street, the view and the surroundings in a way that ground photos cannot, and the best drone photography starts with the right aircraft. If you have ever searched for drone photography near me, you will know many agents now expect it as standard. This guide compares the best drones for real estate photography and video in Australia, and explains the accessories and rules you need to know before you start charging for flights.',
      { h2: 'What a real estate drone needs' },
      { ul: [
        '**A large sensor.** Larger sensors give cleaner images in the low light of dawn and dusk, when properties look their best.',
        '**Good dynamic range.** Bright skies and dark roofs in one frame need a camera that holds detail.',
        '**Smooth video.** A stable gimbal and 4K video make the walk-through clips clients expect.',
        '**Reliable obstacle sensing.** Trees, wires and rooflines are close, so sensing helps keep the aircraft safe.',
        '**Portability.** You will carry the kit to many properties a week.'
      ] },
      { h2: 'Real estate drones compared' },
      { table: {
        head: ['Drone', 'Camera', 'Max flight time', 'Weight', 'Best for'],
        rows: [
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro)', '1/1.3-inch CMOS, 48 MP, 4K up to 100 fps', 'Up to 34 min', 'Under 249 g', 'Starting out and tight budgets'],
          ['[DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3)', '1-inch CMOS, 50 MP', 'Up to 36 min', 'Under 250 g', 'Best small camera drone'],
          ['[DJI Air 3S](/product/dji-air-3s-dji-rc-n3)', '1-inch 50 MP wide plus 48 MP medium tele, 4K up to 120 fps', 'Up to 45 min', 'About 724 g', 'Everyday paid work'],
          ['[DJI Mavic 3 Pro](/product/dji-mavic-3-pro)', '4/3 20 MP wide plus two tele cameras, 5.1K video', 'Up to 43 min', '958 g', 'High-end property video'],
          ['[DJI Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2)', '100 MP 4/3 Hasselblad plus two tele cameras', 'Up to 51 min', '1,063 g', 'Premium listings and developers']
        ]
      } },
      { h2: 'Published specifications and prices' },
      'These figures come from the DJI specification page for each aircraft and our current prices. Slow-motion rates are recording rates, played back slowly.',
      { table: {
        head: ['Drone', 'Cameras', 'Best video', 'Maximum wind', 'Price (AUD)'],
        rows: [
          ['[Mini 4 Pro](/product/dji-mini-4-pro)', '1/1.3-inch 48 MP', '4K up to 60 fps, 100 fps slow motion', '10.7 m/s', '$949'],
          ['[Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3)', '1-inch 50 MP', '4K up to 60 fps, 120 fps slow motion', '12 m/s', '$1,119 with RC-N3'],
          ['[Air 3S](/product/dji-air-3s-dji-rc-n3)', '1-inch 50 MP wide, 1/1.3-inch 48 MP medium tele', '4K up to 60 fps, 120 fps slow motion', '12 m/s', '$1,699 with RC-N3'],
          ['[Mavic 3 Pro](/product/dji-mavic-3-pro)', '4/3 20 MP, 48 MP medium tele, 12 MP tele', '5.1K up to 50 fps', '12 m/s', '$2,789'],
          ['[Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2)', '4/3 100 MP, 48 MP medium tele, 50 MP tele', '6K up to 60 fps', '12 m/s', '$3,099 with RC 2']
        ]
      } },
      'All five weigh under 2 kg, from under 249 g for the Mini 4 Pro to about 1,063 g for the Mavic 4 Pro, and DJI lists -10 to 40°C as the operating range for each. The wind limit is worth a look before you book a shoot: 10.7 m/s is about 39 km/h and 12 m/s is about 43 km/h, and conditions at a hilltop or coastal property can be stronger than at your car. The Mavic 3 Pro is listed without a controller choice, so check the product page for the version you want. New to camera drones? Our [guide to what a drone gimbal is](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one) explains tilt, roll and pan. For a full-frame production aircraft, see our [DJI Inspire 3 price guide](/blog/buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro). For the 100 MP Mavic 4 Pro, see our [DJI Mavic 4 Pro price guide](/blog/buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro).',
      { h2: 'DJI Air 3S: the all-round choice' },
      'For most agents and photographers, the [DJI Air 3S](/product/dji-air-3s-dji-rc-n3) is the best balance. Its 1-inch 50 MP wide camera and 48 MP medium tele camera give you a standard view and a compressed, flattering view of the property, and up to 45 minutes of flight covers a full shoot. It also shoots 4K up to 120 fps for smooth slow-motion. Choose a [Fly More Combo](/product/dji-air-3s-fly-more-combo-dji-rc-n3) for extra batteries.',
      { h2: 'Mini 4 Pro and Mini 5 Pro: small and capable' },
      'If you are starting out or fly in tight suburban blocks, the [Mini 4 Pro](/product/dji-mini-4-pro) and the [Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3) give excellent image quality in a drone that fits in a jacket pocket. The Mini 5 Pro adds a 1-inch 50 MP sensor, which is the best small camera drone in our range. Both stay under the 250 g mark, which also helps with the paperwork around lighter aircraft.',
      { h2: 'Mavic 3 Pro and Mavic 4 Pro: premium video and stills' },
      'For higher-end property marketing, the [Mavic 3 Pro](/product/dji-mavic-3-pro) offers three cameras and 5.1K video, and the [Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2) adds a 100 MP Hasselblad main camera, a rotating gimbal and up to 51 minutes of flight. They suit developers, luxury listings and anyone selling aerial work as a premium service. Our [2026 DJI buyer guide](/blog/best-drone-for-sale-australia-2026-buyers-guide) compares the whole range.',
      { h2: 'Which drone for which listing' },
      { table: {
        head: ['Listing', 'Start with', 'Why'],
        rows: [
          ['Standard suburban sale', 'Air 3S', 'Two cameras for a wide view and a compressed view, 45 minutes of rated flight'],
          ['Tight block and a quick turnaround', 'Mini 5 Pro', '1-inch sensor in a 249.9 g aircraft that fits in a bag'],
          ['First paid jobs on a small budget', 'Mini 4 Pro', '$949 with 4K at 60 fps and omnidirectional obstacle sensing'],
          ['Acreage, rural and developer work', 'Mavic 4 Pro', '51 minutes of rated flight and a 100 MP main camera'],
          ['Premium video and cinematic reveals', 'Mavic 3 Pro or Mavic 4 Pro', '5.1K and 6K video with three cameras']
        ]
      } },
      { h2: 'Real estate drone video and follow-me shots' },
      'Property videos usually use slow reveals, orbits and a flight down the street towards the front door. Practise the moves before the shoot, and keep a clear return-to-home height. If you also want a simple follow-me shot for a presenter walking the property, a small drone such as the [DJI Neo 2](/product/dji-neo-2-drone-only) can do it, and its drone follow me mode keeps the presenter in frame. A GPS drone holds position accurately for stills, and enabling the gimbal level helps keep horizons straight.',
      { h2: 'What the full kit costs' },
      { table: {
        head: ['Kit', 'Price (AUD)', 'Spare battery (AUD)'],
        rows: [
          ['[Mini 5 Pro Fly More Combo with RC-N3](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3)', '$1,419', '$99'],
          ['[Mini 4 Pro Fly More Combo](/product/dji-mini-4-pro-fly-more-combo)', '$1,449', '$99'],
          ['[Air 3S Fly More Combo with RC-N3](/product/dji-air-3s-fly-more-combo-dji-rc-n3)', '$2,129', '$219'],
          ['[Mavic 3 Pro Fly More Combo with DJI RC](/product/dji-mavic-3-pro-fly-more-combo-dji-rc)', '$3,779', 'See the product page'],
          ['[Mavic 4 Pro Fly More Combo with RC 2](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2)', '$4,039', '$279']
        ]
      } },
      'A kit for paid work is more than the aircraft. Add the [ND filters](/product/dji-air-3s-nd-filter-set-nd8-32-128) for your aircraft, which cost $159 for the Air 3S set, and a protective case, and treat a spare battery as essential: at the rated flight times above a single property is rarely a one-battery job.',
      { h2: 'Accessories that improve results' },
      { ul: [
        '[ND filters](/category/batteries/filters-and-lenses) to control shutter speed in bright light.',
        'Spare [batteries](/category/batteries/drone-batteries) and a [charging hub](/category/batteries/charging-hubs) for a full day of shoots.',
        'A [bag or cover](/category/batteries/bags-and-covers) to protect the kit between properties.',
        'A screen [controller](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro) so you can see the shot clearly in sun.'
      ] },
      { h2: 'Charging for drone photography and CASA basics' },
      'If you take drone photography work for pay, rules for commercial operators apply. Under CASA, you can operate in the excluded category for drones under 2 kg after completing the CASA operator accreditation, while heavier aircraft need a licence and operator certificate. You also need to follow the standard operating conditions, such as flying below 120 m, keeping the drone in sight and staying 30 m from people. Pricing is up to you: real estate drone photography pricing varies with the property, the deliverables and your market, so research what local agents pay. Check [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) for current rules, and see our [FAQ](/faq).',
      { faq: [
        { q: 'What is the best drone for real estate photography?', a: 'For most people the DJI Air 3S is the best balance of camera, flight time and portability. The Mini 5 Pro is the best compact option and the Mavic 4 Pro suits premium listings.' },
        { q: 'Do I need a licence to take real estate drone photos for money?', a: 'Commercial flying has CASA requirements. Drones under 2 kg can operate in the excluded category after CASA operator accreditation; heavier aircraft need a licence and certificate. Check the CASA website.' },
        { q: 'How many batteries do I need for a shoot?', a: 'Two or three is a practical minimum for a single property, so a Fly More Combo is usually the better value.' },
        { q: 'How windy is too windy for real estate drone photos?', a: 'DJI lists 10.7 m/s (about 39 km/h) for the Mini 4 Pro and 12 m/s (about 43 km/h) for the Mini 5 Pro, Air 3S, Mavic 3 Pro and Mavic 4 Pro. Conditions at a hilltop or coastal property can be stronger than at ground level, so check them on site.' },
        { q: 'Which drone gives the highest resolution stills?', a: 'The Mavic 4 Pro, with a 100 MP 4/3 Hasselblad main camera. The Mini 5 Pro and the Air 3S wide camera are 50 MP, and the Mini 4 Pro is 48 MP.' },
        { q: 'How much does a real estate drone kit cost?', a: 'On our listed prices, Fly More Combos run from $1,419 for the Mini 5 Pro with RC-N3 to $4,039 for the Mavic 4 Pro with RC 2, with the Mini 4 Pro, Air 3S and Mavic 3 Pro between them.' }
      ] }
    ],
    targetKeywords: ['best drone photography', 'real estate drone video', 'real estate drone photography pricing', 'drone photography near me', 'drone follow me', 'gps drone']
  },
  {
    id: 'post-16',
    slug: 'buying-a-new-vs-used-dji-drone-australia',
    intent: 'commercial',
    title: 'New vs Used DJI Drones in Australia: What to Check Before You Buy',
    metaTitle: `Used vs New DJI Drone: What to Check Before You Buy`,
    metaDescription: `Buying a used DJI drone? Check battery health, damage, warranty and your Australian consumer rights, and see how it compares with new stock and free shipping.`,
    subtitle: 'A practical checklist for buying a second hand drone, and when buying new is the safer choice.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Used Drones', 'Buying Guide', 'Warranty'],
    excerpt: 'Used drones for sale can look like a bargain, but condition and warranty matter. Here is what to check and when buying a new drone is the better deal.',
    image: '/images/blog-new-vs-used-drones.webp',
    imageAlt: 'DJI Mini 5 Pro and DJI Mavic 3 Pro new drones',
    relatedProducts: ['dji-mini-5-pro-dji-rc-n3', 'dji-mavic-3-pro', 'dji-air-3s-dji-rc-n3', 'dji-mini-4-pro'],
    content: [
      'A search for used drones for sale turns up plenty of tempting prices. A second hand drone can be a good way to save money, but it can also come with hidden damage, worn batteries or no warranty at all. This guide compares buying a new versus a used DJI drone in Australia, gives you a checklist for inspecting a second hand drone and explains your consumer rights.',
      { h2: 'New vs used DJI drones compared' },
      { table: {
        head: ['Factor', 'New from a retailer', 'Used or second hand'],
        rows: [
          ['Condition', 'Unused, sealed, current firmware path', 'Unknown history, wear and possible crash damage'],
          ['Warranty', 'Manufacturer warranty and Australian Consumer Law guarantees', 'Often none; private sellers are not covered the same way'],
          ['Batteries', 'Full capacity', 'May be worn, which cuts flight time'],
          ['Price', 'Higher', 'Lower, but check what you may need to replace'],
          ['Risk', 'Low', 'Higher: hidden faults, locked or stolen aircraft']
        ]
      } },
      'Listings use many labels, from second hand drones for sale and 2nd hand drones for sale to ex-demo and refurbished. The checklist below applies to all of them, because the wording does not tell you the condition. Ex-demo and refurbished units can be reasonable value when the seller is a business that offers its own warranty, but always ask exactly what that warranty covers.',
      { h2: 'Why a second hand drone is risky' },
      'Drones are flown hard, crashed and repaired. A second hand drone that looks clean may hide a bent gimbal, a cracked arm or a battery that has been over-discharged. You usually cannot see a drone\'s flight history, and a seller may not know it either. A lower price can disappear quickly if you need a new battery, gimbal or propellers.',
      { h2: 'A checklist for buying a used drone' },
      { ul: [
        '**Ask for the original receipt and serial number**, and check that the serial on the aircraft, controller and batteries matches the paperwork.',
        '**Check the drone is not locked or reported stolen**, and that you can sign in and activate it on your own account.',
        '**Inspect the body, arms and gimbal** for cracks, loose parts or a camera that does not move smoothly.',
        '**Check each battery** for swelling, damage and how many charge cycles it has had, and expect worn batteries to fly for less time.',
        '**Test fly in an open area**, watching for drift, odd noises, vibrations in the video and sensor warnings.',
        '**Ask about crashes and repairs**, and about any warranty or care coverage that remains and whether it transfers.',
        '**Update the firmware** and make sure all the accessories are included.'
      ] },
      'If anything feels wrong, walk away. A cheap second hand drone is not a bargain if it cannot fly safely.',
      { h2: 'What worn batteries cost to replace' },
      'Batteries are the hidden cost, so work out what a replacement set costs before you agree a price. This table uses our current prices for the aircraft and for two spare batteries.',
      { table: {
        head: ['Model', 'New price (AUD)', 'Spare battery (AUD)', 'Two batteries as a share of the new price'],
        rows: [
          ['[Mini 5 Pro with RC-N3](/product/dji-mini-5-pro-dji-rc-n3)', '$1,119', '$99', 'about 18%'],
          ['[Mavic 4 Pro with RC 2](/product/dji-mavic-4-pro-dji-rc-2)', '$3,099', '$279', 'about 18%'],
          ['[Mini 4 Pro](/product/dji-mini-4-pro)', '$949', '$99', 'about 21%'],
          ['[Air 3S with RC-N3](/product/dji-air-3s-dji-rc-n3)', '$1,699', '$219', 'about 26%'],
          ['[Flip with RC-N3](/product/dji-flip-dji-rc-n3)', '$559', '$99', 'about 35%'],
          ['[Neo 2](/product/dji-neo-2-drone-only)', '$409', '$129', 'about 63%']
        ]
      } },
      'If a used aircraft is priced only a little below new, replacing its batteries can wipe out the saving. As an example, a used Air 3S offered at $1,200 is $499 below the new price of $1,699, but two new batteries cost $438, which leaves a saving of $61 for an aircraft with no warranty.',
      { h2: 'What a worn battery does to flight time' },
      'Battery wear shortens flights. This illustration scales the DJI rated flight time to 80% and 70% of capacity. Flight time does not fall in exact proportion to capacity, so treat the figures as a guide.',
      { table: {
        head: ['Model', 'Rated flight time', 'At 80% of capacity', 'At 70% of capacity'],
        rows: [
          ['Mini 4 Pro', '34 min', 'about 27 min', 'about 24 min'],
          ['Air 3S', '45 min', 'about 36 min', 'about 32 min'],
          ['Mavic 4 Pro', '51 min', 'about 41 min', 'about 36 min'],
          ['Neo 2', '19 min', 'about 15 min', 'about 13 min']
        ]
      } },
      'Ask the seller to show the battery information screen in the DJI app, and test every battery in a real flight: a pack that lands on warnings after a few minutes is one to price as a replacement.',
      { h2: 'What a new Fly More Combo saves' },
      'Buying new with a combo can close the gap. On our prices the [DJI Flip Fly More Combo with RC 2](/product/dji-flip-fly-more-combo-dji-rc-2) is $919, while the Flip with RC 2 ($759), two spare batteries ($99 each) and a charging hub ($69) cost $1,026 separately, so the combo saves $107. The original [Neo Fly More Combo](/product/dji-neo-fly-more-combo) is $459 against $532 for the parts, a saving of $73.',
      { h2: 'Missing accessories add up' },
      'A used listing often leaves out the controller, the charger or the hub. This table shows what the common ones cost new, so you can add them to the used price before you compare.',
      { table: {
        head: ['Item', 'Price (AUD)'],
        rows: [
          ['[DJI RC-N3 controller](/product/dji-rc-n3-remote-controller)', '$165'],
          ['[DJI RC 2 controller](/product/dji-rc-2-remote-controller)', '$549'],
          ['[Neo 2 Digital Transceiver](/product/dji-neo-2-digital-transceiver)', '$59'],
          ['[DJI 65W portable charger](/product/dji-65w-portable-charger)', '$49'],
          ['[Air 3 series charging hub](/product/dji-air-3-series-battery-charging-hub)', '$129']
        ]
      } },
      'A used aircraft sold without its controller costs you $165 for an RC-N3 or $549 for an RC 2 on top of the price. Add that to the used price before you compare it with a new kit.',
      { h2: 'Your rights when you buy used' },
      'Under the Australian Consumer Law, consumer guarantees generally apply to goods bought from a business, but private sales are usually not covered in the same way. That means a faulty drone bought from a stranger may leave you with little recourse. Buying from a retailer gives you the manufacturer warranty and ACL guarantees. Check the ACCC website for the details that apply to your purchase.',
      { h2: 'When buying new is the better deal' },
      'Buying new makes sense when you want the warranty, the full battery life and certainty about the condition. It is especially worth it for aircraft you rely on for paid work, and for beginners who cannot yet judge a drone\'s condition. Fly More Combos include extra batteries, which often closes the price gap with a used drone and a few spare batteries. Our drones are genuine Australian stock with free shipping and a 30-day change-of-mind return on unopened hardware.',
      { h2: 'Smart ways to save without going used' },
      { ul: [
        'Choose the right model for your needs: a [DJI Mini 4 Pro](/product/dji-mini-4-pro) or [Mini 4K](/product/dji-mini-4k) costs far less than a flagship.',
        'Pay by crypto for our 10% discount at checkout.',
        'Buy a [Fly More Combo](/category/camera-drones/dji-mini-and-air) rather than adding batteries later.',
        'Look at [previous-generation aircraft](/product/dji-air-3), which can offer strong value.'
      ] },
      'Not sure which model fits? Read our [2026 DJI buyer guide](/blog/best-drone-for-sale-australia-2026-buyers-guide) or the guide to the [best drones for beginners](/blog/best-drones-for-beginners-australia). If you already own a drone, our [battery guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to keep it running well.',
      { faq: [
        { q: 'Is it safe to buy a second hand drone?', a: 'It can be, if you check the serial number, the battery condition, the gimbal and body and take a test flight. Without a warranty, the risk is higher than buying new.' },
        { q: 'Do second hand drones have a warranty in Australia?', a: 'Often not. Consumer guarantees generally apply to goods bought from a business, but private sales are usually not covered in the same way.' },
        { q: 'What is the biggest hidden cost of a used drone?', a: 'Batteries. Worn batteries cut flight time, and replacements can add a lot to the real price.' },
        { q: 'How much does a replacement drone battery cost?', a: 'On our prices a spare battery is $99 for the Mini 4 Pro and Mini 5 Pro, $219 for the Air 3S and $279 for the Mavic 4 Pro. Price two replacements before you agree a used price.' },
        { q: 'How much flight time does a worn battery lose?', a: 'It varies by battery. As an illustration, if a pack held 80% of its capacity, a Mini 4 Pro rated for 34 minutes might give roughly 27 minutes, so test every battery in the air.' },
        { q: 'Is a used Air 3S at $1,200 a good deal?', a: 'Against a new price of $1,699 the gap is $499, and two new batteries cost $438, so the real saving can be small once you allow for worn packs and no warranty. The price is an example, not a listing.' }
      ] }
    ],
    targetKeywords: ['used drones for sale', 'second hand drones for sale', 'second hand drone', '2nd hand drones for sale']
  },
  {
    id: 'post-4',
    slug: 'best-drones-for-beginners-australia',
    intent: 'commercial',
    title: 'Best Drones for Beginners in Australia: 5 Easy, Affordable Picks',
    metaTitle: 'Best Drones for Beginners in Australia (2026 Guide)',
    metaDescription: 'The best drones for beginners in Australia: five easy, affordable DJI picks compared by weight, camera and flight time, plus what to buy and the CASA basics.',
    subtitle: 'How to choose a first drone without overspending, and which DJI models suit new pilots best.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Drones for Beginners', 'Affordable Drones', 'DJI'],
    excerpt: 'Choosing your first drone? We compare five of the best drones for beginners in Australia by weight, camera, flight time and how forgiving they are to fly.',
    image: '/images/blog-beginner-drones.webp',
    imageAlt: 'DJI Mini 4K, DJI Lito 1 and DJI Neo 2 beginner drones side by side',
    relatedProducts: ['dji-mini-4k', 'dji-lito-1', 'dji-neo-2-drone-only', 'dji-flip-dji-rc-n3'],
    content: [
      'The best drones for beginners in Australia share a few traits: they are light, they avoid obstacles for you, they record sharp video without fiddly settings, and they cost little enough that a first-flight mistake does not hurt. This guide compares five affordable drones for beginners from our range and explains how to pick between them. If you are searching for the best drones for beginners Australia wide, a beginner drone with camera stabilisation and obstacle sensing is the safest place to start.',
      { h2: 'What a beginner drone needs' },
      'Ignore the spec-sheet noise and look for these basics:',
      { ul: [
        '**Low weight.** Drones under 250 g are simpler to fly under CASA rules and are easier to carry everywhere.',
        '**Obstacle sensing.** Omnidirectional sensing helps a new pilot avoid trees, walls and people.',
        '**Good flight time.** Longer flights mean more practice before you swap batteries.',
        '**A decent camera.** 4K video and a stabilised gimbal give you footage worth sharing from day one.',
        '**Room to grow.** A Fly More Combo adds spare batteries and a charging hub, which is the cheapest upgrade you can make.'
      ] },
      { h2: 'Five easy drones for beginners compared' },
      { table: {
        head: ['Drone', 'Weight', 'Camera and video', 'Flight time', 'Best for'],
        rows: [
          ['[DJI Mini 4K](/product/dji-mini-4k)', 'Under 250 g', '4K, 3-axis gimbal', 'See product page', 'Lowest-cost first drone'],
          ['[DJI Lito 1](/product/dji-lito-1)', 'Under 249 g', '1/2-inch sensor, 4K up to 60 fps', 'Up to 36 min', 'Easy flying with obstacle sensing'],
          ['[DJI Neo 2](/product/dji-neo-2-drone-only)', 'About 151 g', '4K up to 60 fps', 'Up to about 19 min', 'Selfies and follow-me shots'],
          ['[DJI Flip](/product/dji-flip-dji-rc-n3)', 'About 249 g', '1/1.3-inch 48 MP, 4K up to 60 fps', 'Up to 31 min', 'Travel and vlogging'],
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro)', 'Under 249 g', '1/1.3-inch 48 MP, 4K up to 100 fps', 'Up to 34 min', 'A first drone you will not outgrow']
        ]
      } },
      { h2: 'Published specifications for the beginner picks' },
      'These figures come from the DJI specification pages and our current prices. DJI measures flight time in a wind tunnel, so real flights are shorter. For a low-cost first kit, see the [DJI Mini 3 Fly More Combo price in Australia](/blog/buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro). Shopping on a tight budget? See our [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip) for DJI drones from $249. The palm-sized [DJI Neo](/blog/buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2) starts at $249. For a ranked list by budget and use, see our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography). To choose between the DJI Minis, read our guide to [which DJI Mini to buy](/blog/which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time).',
      { table: {
        head: ['Drone', 'Weight', 'Flight time', 'Maximum wind', 'Obstacle sensing', 'Price (AUD)'],
        rows: [
          ['[DJI Lito 1](/product/dji-lito-1)', 'About 249 g', '36 min, or 52 min with the Plus battery', '10.7 m/s', 'Forward 0.5 to 20 m, other directions 0.5 to 15 m', '$539'],
          ['[DJI Neo 2](/product/dji-neo-2-drone-only)', '151 g', '19 min', '10.7 m/s', 'Omnidirectional vision with forward LiDAR', '$409'],
          ['[DJI Flip](/product/dji-flip-dji-rc-n3)', 'Under 249 g', '31 min', '10.7 m/s', 'Forward infrared 0.3 to 8 m and downward vision', '$559 with RC-N3'],
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro)', 'Under 249 g', '34 min, or 45 min with the Plus battery', '10.7 m/s', 'Omnidirectional, forward 0.5 to 18 m', '$949'],
          ['[DJI Mini 4K](/product/dji-mini-4k)', 'Under 250 g', 'See the product page', 'See the product page', 'See the product page', '$449']
        ]
      } },
      'Every aircraft with a published figure lists 10.7 m/s, about 39 km/h, as the maximum wind, so a breezy day is a day to practise on the ground. The Flip is the one to watch for obstacles: DJI lists forward infrared sensing out to 8 m and downward vision, not the all-round sensing of the Mini 4 Pro or the Lito 1. The Lito 1 lists 0 to 40°C as its operating range, against -10 to 40°C for the others.',
      { h2: 'What the batteries cost to run' },
      { table: {
        head: ['Drone', 'Spare battery (AUD)', 'Rated flight time', 'Price per rated minute'],
        rows: [
          ['[Lito 1](/product/dji-lito-1-intelligent-flight-battery)', '$79', '36 min', 'about $2.19'],
          ['[Mini 4 Pro](/product/dji-mini-4-pro-intelligent-flight-battery)', '$99', '34 min', 'about $2.91'],
          ['[Flip](/product/dji-flip-intelligent-flight-battery)', '$99', '31 min', 'about $3.19'],
          ['[Neo 2](/product/dji-neo-2-intelligent-flight-battery)', '$129', '19 min', 'about $6.79']
        ]
      } },
      'A battery is the cost you pay again and again. The Lito 1 has the lowest cost per rated minute of the four and the Neo 2 the highest, which is the price of a palm-sized aircraft with a small battery.',
      { h2: 'DJI Mini 4K: the simplest affordable drone' },
      'The [DJI Mini 4K](/product/dji-mini-4k) is the entry point for beginners who want a real camera drone without a big spend. It stays under 250 g, records 4K video on a 3-axis gimbal, and the [Fly More Combo](/product/dji-mini-4k-fly-more-combo) adds extra batteries so you can keep flying. If budget is the main concern, start here.',
      { h2: 'DJI Lito 1: forgiving and easy to fly' },
      'The [DJI Lito 1](/product/dji-lito-1) pairs a 1/2-inch sensor with 4K video up to 60 fps, 4K slow motion at 100 fps and omnidirectional obstacle sensing in a sub-249 g body. It is built for people who want to take off, tap a mode and get a clean shot. See the full range of [DJI Lito drones](/category/camera-drones/dji-lito).',
      { h2: 'DJI Neo 2: the palm-sized drone for selfies' },
      'At about 151 g, the [DJI Neo 2](/product/dji-neo-2-drone-only) is the lightest drone on this list. It shoots 4K up to 60 fps, has omnidirectional obstacle sensing and offers up to about 19 minutes of flight. The drone-only kit has no controller, so choose a [Fly More Combo](/product/dji-neo-2-fly-more-combo-dji-rc-n3) if you want a controller and extra batteries. Read our [DJI Neo 2 vs DJI Flip vs DJI Mini 4 Pro comparison](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) for a closer look.',
      { h2: 'DJI Flip: foldable and travel ready' },
      'The [DJI Flip](/product/dji-flip-dji-rc-n3) has a 1/1.3-inch 48 MP sensor, 4K up to 60 fps and up to 31 minutes of flight at about 249 g. The foldable design suits backpacks and holiday luggage, and it comes with the DJI RC-N3 controller that uses your smartphone as the screen.',
      { h2: 'DJI Mini 4 Pro: the one you will not outgrow' },
      'If you can stretch the budget, the [DJI Mini 4 Pro](/product/dji-mini-4-pro) is the best-value step up. It records 4K up to 100 fps with 10-bit D-Log M and HLG, offers up to 34 minutes of flight, senses obstacles in every direction and transmits video with DJI O4. It is also available with the [RC 2 controller](/product/dji-mini-4-pro-rc-2) and in [Fly More Combos](/product/dji-mini-4-pro-fly-more-combo). Our [Mini 4 Pro buying guide](/blog/buy-dji-mini-4-pro-australia-combos-batteries-accessories) covers the combos, batteries and accessories in more detail.',
      { h2: 'Fly More Combo prices' },
      { table: {
        head: ['Combo', 'Price (AUD)'],
        rows: [
          ['[DJI Mini 4K Fly More Combo](/product/dji-mini-4k-fly-more-combo)', '$619'],
          ['[DJI Neo 2 Fly More Combo with RC-N3](/product/dji-neo-2-fly-more-combo-dji-rc-n3)', '$709'],
          ['[DJI Lito 1 Fly More Combo with RC-N3](/product/dji-lito-1-fly-more-combo-dji-rc-n3)', '$779'],
          ['[DJI Flip Fly More Combo with RC 2](/product/dji-flip-fly-more-combo-dji-rc-2)', '$919'],
          ['[DJI Mini 4 Pro Fly More Combo](/product/dji-mini-4-pro-fly-more-combo)', '$1,449']
        ]
      } },
      'The controller differs between these combos, so compare what is in each box on the product page before you choose by price alone.',
      { h2: 'What to buy with your first drone' },
      { ul: [
        'A **Fly More Combo** or [spare batteries](/category/batteries/drone-batteries) so a flying session is not cut short.',
        'A [charging hub](/category/batteries/charging-hubs) to charge several batteries at once.',
        '[Propellers and guards](/category/batteries/propellers-and-guards), because a spare set costs little and saves a trip.',
        'A [bag or cover](/category/batteries/bags-and-covers) to protect the drone in transit.'
      ] },
      { h2: 'Learning to fly safely' },
      'Start in an open field away from people, trees and roads, in daylight and light wind. Learn the return-to-home button before anything else, keep the drone in sight and practise slow, gentle stick movements. Update the aircraft and controller firmware after unboxing. Read our [Australian drone buying guide](/blog/best-drone-for-sale-australia-2026-buyers-guide) for the wider range once you are ready to step up.',
      { h2: 'CASA basics for new pilots' },
      'CASA standard operating conditions say to fly no higher than 120 m, keep the drone in visual line of sight, stay at least 30 m from other people, avoid crowds and fly in daylight. Drones heavier than 250 g also have to keep clear of controlled aerodromes. Rules can change, so check [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) before you fly. Our [FAQ](/faq) summarises the main points.',
      { faq: [
        { q: 'What is the best drone for a complete beginner in Australia?', a: 'For most beginners the DJI Lito 1 or DJI Mini 4K is the easiest start, and the DJI Neo 2 suits selfies and follow-me shots. If you can spend more, the DJI Mini 4 Pro is the one you will not outgrow.' },
        { q: 'Do I need to register a drone under 250 g in Australia?', a: 'Recreational flying with a drone under 250 g does not need CASA registration or a licence, but you must still follow the standard operating conditions. Check the CASA website for the latest rules.' },
        { q: 'Is a Fly More Combo worth it for a first drone?', a: 'Usually yes. The extra batteries and charging hub let you fly longer and practise more, and a combo is normally cheaper than buying the parts separately.' },
        { q: 'How windy is too windy for a beginner drone?', a: 'DJI lists 10.7 m/s, about 39 km/h, as the maximum wind for the Lito 1, Neo 2, Flip and Mini 4 Pro. As a beginner, stay well below that and practise on calm days.' },
        { q: 'Which beginner drone has the cheapest batteries?', a: 'On our prices and the DJI rated flight times, the Lito 1: its $79 battery works out at about $2.19 per rated minute, against about $2.91 for the Mini 4 Pro and about $6.79 for the Neo 2.' },
        { q: 'Does the DJI Flip have obstacle sensing?', a: 'DJI lists forward 3D infrared sensing from 0.3 to 8 m and downward vision, so it senses less than the Mini 4 Pro, which lists omnidirectional sensing. Fly it in open space.' }
      ] }
    ],
    targetKeywords: ['best drones for beginners australia', 'drones for beginners', 'affordable drones', 'beginner drone with camera']
  },
  {
    id: 'post-5',
    slug: 'dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro',
    intent: 'commercial',
    title: 'DJI Neo 2 vs DJI Flip vs DJI Mini 4 Pro: Which Should You Buy?',
    metaTitle: `DJI Neo 2 vs Flip vs Mini 4 Pro: Prices and Which to Buy`,
    metaDescription: `DJI Neo 2 ($409), Flip ($559) and Mini 4 Pro ($949) compared on weight, camera, flight time and price, so you can pick the right small DJI drone in Australia.`,
    subtitle: 'Three small DJI drones, three different jobs. Here is how they compare and who each one suits.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Neo 2', 'DJI Flip', 'DJI Mini 4 Pro'],
    excerpt: 'The DJI Neo 2, DJI Flip and DJI Mini 4 Pro are all small, easy to carry and sub-250 g class. Here is the difference in camera, flight time and use case.',
    image: '/images/blog-neo2-flip-mini4pro.webp',
    imageAlt: 'DJI Neo 2, DJI Flip and DJI Mini 4 Pro drones compared',
    relatedProducts: ['dji-neo-2-drone-only', 'dji-flip-dji-rc-n3', 'dji-mini-4-pro', 'dji-neo-2-fly-more-combo-dji-rc-n3'],
    content: [
      'The DJI Neo 2, the DJI Flip and the DJI Mini 4 Pro are three of the most popular small drones in our range, and they are easy to confuse. All three are light, travel well and shoot 4K video, but they are built for different jobs. This comparison covers the numbers that matter and who each drone suits. You can check the specifications in this guide on DJI\'s official pages for the [DJI Neo 2](https://www.dji.com/global/neo-2/specs), [DJI Flip](https://www.dji.com/global/flip/specs) and [DJI Mini 4 Pro](https://www.dji.com/global/mini-4-pro/specs).',
      { h2: 'DJI Neo 2 vs DJI Flip vs DJI Mini 4 Pro at a glance' },
      { table: {
        head: ['Specification', 'DJI Neo 2', 'DJI Flip', 'DJI Mini 4 Pro'],
        rows: [
          ['Take-off weight', 'About 151 g', 'About 249 g', 'Under 249 g'],
          ['Camera sensor', 'Compact, 4K up to 60 fps', '1/1.3-inch CMOS, 48 MP', '1/1.3-inch CMOS, 48 MP'],
          ['Best video', '4K up to 60 fps', '4K up to 60 fps', '4K up to 100 fps, 10-bit D-Log M and HLG'],
          ['Max flight time', 'Up to about 19 min', 'Up to 31 min', 'Up to 34 min'],
          ['Obstacle sensing', 'Omnidirectional', 'Forward infrared and downward vision', 'Omnidirectional'],
          ['Controller options', 'Drone only, RC-N3 or motion kits', 'DJI RC-N3 or RC 2', 'See product pages for kits']
        ]
      } },
      { h2: 'DJI Neo 2: for selfies, follow-me shots and fun' },
      'The [DJI Neo 2](/product/dji-neo-2-drone-only) is the smallest and lowest-cost of the three. At about 151 g it fits in a jacket pocket, it shoots 4K up to 60 fps and it senses obstacles in every direction. It is the easiest of the three to fly and the best choice for social video, family shots and events. The trade-off is shorter flight time and a smaller camera than the other two. Choose a [Fly More Combo](/product/dji-neo-2-fly-more-combo-dji-rc-n3) for a controller and extra batteries, or the [Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo) for hands-free control.',
      { h2: 'DJI Flip: the foldable travel drone' },
      'In the DJI Flip vs Neo question, the Flip wins on camera and flight time while the Neo 2 wins on size and simplicity. The [DJI Flip](/product/dji-flip-dji-rc-n3) sits between the two. It has the same 1/1.3-inch 48 MP class sensor as the Mini 4 Pro, a foldable body at about 249 g and up to 31 minutes of flight. It is the best match for travellers and vloggers who want a proper camera without the price of a pro drone. It is available with the [DJI RC 2](/product/dji-flip-dji-rc-2) and as a [Fly More Combo](/product/dji-flip-fly-more-combo-dji-rc-2). Prefer a folding camera drone? Compare the [DJI Air 3S price and combos](/blog/buy-dji-air-3s-australia-combos-vs-air-3) or the [DJI Mini 3 Fly More Combo](/blog/buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro). For the original and cheaper Neo, see our [DJI Neo price guide](/blog/buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2). See where all three rank in our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography). For a head-to-head of the first two, see our [DJI Flip vs Neo 2 guide](/blog/dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared).',
      { h2: 'DJI Mini 4 Pro: the most capable of the three' },
      'The [DJI Mini 4 Pro](/product/dji-mini-4-pro) is the one for people who care about image quality and range. It records 4K up to 100 fps with 10-bit D-Log M and HLG for grading, flies for up to 34 minutes, handles winds up to 10.7 m/s and transmits video with DJI O4. It stays under 249 g, so it remains easy to carry. See all [DJI Mini and Air drones](/category/camera-drones/dji-mini-and-air).',
      { h2: 'Published specifications side by side' },
      'These figures come from the DJI specification page for each aircraft and our current prices.',
      { table: {
        head: ['Specification', 'DJI Neo 2', 'DJI Flip', 'DJI Mini 4 Pro'],
        rows: [
          ['Weight', '151 g, or 160 g with the Digital Transceiver', 'Under 249 g', 'Under 249 g'],
          ['Rated flight time', '19 min, or 17 min with propeller guards', '31 min', '34 min, or 45 min with the Plus battery'],
          ['Battery', '1,606 mAh', '3,110 mAh', '2,590 mAh (Plus 3,850 mAh)'],
          ['Charge time for one battery', 'About 70 min in the aircraft', 'About 70 min in the aircraft, about 45 min in the hub', '70 min in the aircraft, 58 min in the hub'],
          ['Sensor', '1/2-inch CMOS', '1/1.3-inch CMOS', '1/1.3-inch CMOS, 48 MP'],
          ['Obstacle sensing', 'Omnidirectional vision with forward LiDAR', 'Forward infrared 0.3 to 8 m, downward vision', 'Omnidirectional binocular vision, forward 0.5 to 18 m'],
          ['Maximum wind', '10.7 m/s', '10.7 m/s', '10.7 m/s'],
          ['Top speed in Sport mode', '12 m/s', '12 m/s', '16 m/s'],
          ['Price (AUD)', '$409', '$559 with RC-N3', '$949']
        ]
      } },
      'Two sums come out of this table. The Neo 2 battery is $129 for a rated 19 minutes, about $6.79 per minute, against $99 for 34 minutes on the Mini 4 Pro, about $2.91 per minute, so the smallest drone has the dearest flying time, about 2.3 times as much. And top speed matters in wind: the Neo 2 and Flip reach 12 m/s in Sport mode against a 10.7 m/s wind limit, which would leave about 1.3 m/s over the ground flying into a limit-strength headwind, while the Mini 4 Pro at 16 m/s would still make about 5.3 m/s. Treat that as an illustration, not as a guide to flying in strong wind.',
      { table: {
        head: ['Drone', 'Fly More Combo (AUD)', 'Spare battery (AUD)', 'Charging hub (AUD)'],
        rows: [
          ['[DJI Neo 2](/product/dji-neo-2-fly-more-combo-dji-rc-n3)', '$709 with RC-N3', '$129', '$79'],
          ['[DJI Flip](/product/dji-flip-fly-more-combo-dji-rc-2)', '$919 with RC 2', '$99', '$69'],
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro-fly-more-combo)', '$1,449', '$99', '$69']
        ]
      } },
      { h2: 'Which should you buy?' },
      { ul: [
        '**Choose the DJI Neo 2** if you want the smallest, simplest and most affordable option for quick shots.',
        '**Choose the DJI Flip** if you travel often and want a foldable drone with a strong camera and long flight time.',
        '**Choose the DJI Mini 4 Pro** if image quality, range and flight time matter most and you may want to grade your footage.'
      ] },
      'If you are still deciding, read our guide to the [best drones for beginners in Australia](/blog/best-drones-for-beginners-australia) or the wider [2026 DJI buyer guide](/blog/best-drone-for-sale-australia-2026-buyers-guide).',
      'The Mini 4 Pro has an option the other two do not list: the [Plus battery](/product/dji-mini-4-pro-mini-3-series-intelligent-flight-battery-plus) is $149, which is $50 more than the standard $99 battery, and it adds 11 rated minutes (45 against 34). It also weighs about 121 g against 77.9 g, and DJI lists a higher takeoff weight with it, so check the weight rules where you fly before you choose it.',
      { h2: 'Quick answers by use case' },
      { ul: [
        '**Travel:** the Flip folds small and the Neo 2 fits in a pocket, so both travel well. The Mini 4 Pro adds the best image quality.',
        '**Vlogging and social video:** the Neo 2 is the easiest for follow-me shots, and the Flip gives a better camera for the same style of content.',
        '**Family events:** the Neo 2 is light, simple and quick to launch.',
        '**First drone:** the Neo 2 or Flip, depending on budget and how much you want to grow into.',
        '**Colour grading:** the Mini 4 Pro, because of its 10-bit D-Log M and HLG profiles.'
      ] },
      { h2: 'Accessories to add' },
      'Every one of these drones is better with a spare battery. See [DJI Neo 2 batteries](/product/dji-neo-2-intelligent-flight-battery), [DJI Flip batteries](/product/dji-flip-intelligent-flight-battery) and [DJI Mini 4 Pro batteries](/product/dji-mini-4-pro-intelligent-flight-battery), plus the matching [charging hubs](/category/batteries/charging-hubs) and [propellers](/category/batteries/propellers-and-guards).',
      { faq: [
        { q: 'Is the DJI Flip better than the DJI Neo 2?', a: 'The DJI Flip has a larger sensor and longer flight time, so it suits travel and vlogging. The DJI Neo 2 is smaller, lighter and easier to fly, so it suits quick selfies and follow-me shots.' },
        { q: 'Is the DJI Mini 4 Pro worth the extra cost over the Flip?', a: 'If you want 4K at up to 100 fps, 10-bit colour profiles, omnidirectional sensing and up to 34 minutes of flight, yes. If you mainly want a foldable travel drone, the Flip is enough.' },
        { q: 'Do these drones need registration in Australia?', a: 'Recreational flying under 250 g does not need CASA registration, but standard operating conditions still apply. Check the CASA website for current rules.' },
        { q: 'Which of the three handles wind best?', a: 'DJI lists 10.7 m/s as the maximum wind for all three. The Mini 4 Pro has the most speed in Sport mode, 16 m/s against 12 m/s for the Neo 2 and Flip, so it has more margin to fly back into a headwind.' },
        { q: 'Does the DJI Flip have all-round obstacle sensing?', a: 'No. DJI lists forward 3D infrared sensing from 0.3 to 8 m and downward vision. The Mini 4 Pro lists omnidirectional binocular vision and the Neo 2 omnidirectional vision with forward LiDAR.' },
        { q: 'Which of the three costs the least to keep flying?', a: 'On our prices and the DJI rated flight times, the Mini 4 Pro battery is about $2.91 per rated minute, the Flip about $3.19 and the Neo 2 about $6.79.' }
      ] }
    ],
    targetKeywords: ['dji neo 2', 'dji flip', 'dji mini 4 pro']
  },
  {
    id: 'post-6',
    slug: 'thermal-drones-australia-guide',
    intent: 'commercial',
    title: 'Thermal Drones in Australia: How to Choose a Thermal Imaging Drone',
    metaTitle: 'Thermal Drones Australia: Prices and Buyer Guide (2026)',
    metaDescription: 'Thermal drones in Australia from $8,249: compare the Mavic 3T, Matrice 4T, Matrice 30T and Zenmuse H30T by resolution, flight time and weather rating.',
    subtitle: 'What to look for in a thermal imaging camera for a drone, and how the DJI and FLIR options compare.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '12 min read',
    author: 'Enterprise Systems Specialist',
    tags: ['Thermal Drones', 'Thermal Imaging', 'Enterprise Drones'],
    excerpt: 'A thermal drone adds a thermal imaging camera to a flying platform. We explain the specifications that matter and compare the DJI and FLIR options we supply.',
    image: '/images/blog-thermal-drones.webp',
    imageAlt: 'DJI Matrice 4 Thermal and DJI Mavic 3 Thermal enterprise drones',
    relatedProducts: ['dji-matrice-4-thermal', 'dji-mavic-3-thermal', 'dji-matrice-30t', 'dji-zenmuse-h30t'],
    content: [
      'A thermal drone carries a thermal imaging camera that shows heat instead of visible light. That makes it useful for roof and solar inspections, electrical and mechanical checks, search and rescue, firefighting support and wildlife surveys. This guide explains what to look for in a thermal imaging camera for a drone and how the options we supply compare. A drone with thermal camera capability is a serious tool, so it pays to match the specifications to the job.',
      { h2: 'Which thermal drone should you buy in Australia?' },
      'For most thermal drones Australia buyers compare, the [DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal) is the best all-round choice for inspection and public-safety work. The [DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal) is the most portable, and the [DJI Matrice 30T](/product/dji-matrice-30t) is the most rugged at IP55. If you already own a compatible aircraft, a [Zenmuse H30T](/product/dji-zenmuse-h30t) payload may be the cheaper route.',
      { h2: 'Thermal drone prices in Australia' },
      'Prices depend on the aircraft, the care coverage and how many batteries come in the box. All prices are in Australian dollars.',
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[DJI Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', 'Portable thermal drone with Care Enterprise Basic', '$8,249'],
          ['[DJI Mavic 3T Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo)', 'The same aircraft with Care Enterprise Plus', '$10,679'],
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', 'The Matrice 4T aircraft', '$10,159'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', 'Matrice 4T with Care coverage and extra batteries', '$11,248'],
          ['[DJI Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', 'Weather-sealed thermal drone with Care Enterprise Basic', '$14,917'],
          ['[DJI Matrice 4TD Worry-Free Flagship Combo](/product/dji-matrice-4td-worry-free-flagship-combo)', 'Dock-ready thermal aircraft with care coverage', '$15,470'],
          ['[DJI Zenmuse H30T](/product/dji-zenmuse-h30t)', 'Thermal payload for a compatible Matrice you already own', '$17,335'],
          ['[FLIR VUE TZ20](/product/flir-vue-tz20)', 'Dual thermal camera payload', '$11,700'],
          ['[DJI Dock 3 Thermal Package](/product/dji-dock-3-thermal-package)', 'Dock with a thermal aircraft for automatic missions', '$34,278']
        ]
      } },
      'Enterprise aircraft are supplied by quote, so we confirm exactly what is in each combo before you pay. Use the [quote form](/quote) for a free written quote.',
      { h2: 'How a thermal imaging camera works' },
      'A thermal camera measures infrared radiation and turns the differences into an image. Hotter objects appear brighter or in different colours, so you can spot a failing solar cell, a hot connection or a person in low light without relying on visible detail. Many enterprise thermal drones pair the thermal camera with a wide visual camera and a zoom camera, so you can see the heat and the context together.',
      { h2: 'What drone thermal imaging is used for' },
      { ul: [
        '**Roof and solar inspections:** hot spots show failing cells and damaged panels from the air.',
        '**Electrical and mechanical checks:** overheating connections, motors and bearings stand out before they fail.',
        '**Search and rescue:** a person or animal shows up in low light or thick cover.',
        '**Firefighting support:** see hot spots and fire edges through smoke.',
        '**Wildlife surveys:** count and locate animals without disturbing them.'
      ] },
      'Not sure whether you need a thermal drone or just a thermal camera? Read our guide to [thermal cameras vs thermal drones](/blog/thermal-camera-vs-thermal-drone-infrared-inspections), which also covers how to get a usable thermal image: palettes, reflections, weather and timing. For roof and building work see our [roof inspection drone guide](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices), and for utilities see our [power line inspection drone guide](/blog/buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices). If the Mavic 3T is your pick, our [DJI Mavic 3T price and setup guide](/blog/buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost) sets out the combos and what a working kit costs. If you want the thermal Matrice, see our [DJI Matrice 4T price and setup guide](/blog/buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost), and for the weather-rated aircraft see our [DJI Matrice 30T price and setup guide](/blog/buy-dji-matrice-30t-australia-price-worry-free-combos-ip55-thermal-drone-setup-cost).',
      { h2: 'Which thermal drone for which job' },
      { ul: [
        '**Solar farms and roofs:** a long flight and a radiometric camera matter most. See our [solar farm inspection drone guide](/blog/buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices).',
        '**Search and rescue:** flight time, a weather rating and night aids such as a spotlight and speaker. See our [search and rescue drone guide](/blog/buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices).',
        '**Livestock and farm checks:** a wide thermal view and a strong zoom to check mobs from a distance. See our [livestock thermal drone guide](/blog/buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices).',
        '**Repeat site inspections:** a dock that launches the aircraft for you. See our [Dock 3 vs Dock 2 guide](/blog/buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box).',
        '**Heavier payloads and long-range zoom:** a thermal payload on a larger aircraft. See our [Zenmuse H30T guide](/blog/buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices) and our [thermal imaging camera guide](/blog/buy-thermal-imaging-camera-australia-flir-vs-dji-thermal-cameras).'
      ] },
      'For the full range of aircraft, see our [DJI thermal drone comparison](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) and our guide to [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained).',
      { h2: 'The specifications that matter' },
      { ul: [
        '**Thermal resolution.** More pixels mean more detail at distance. Most enterprise thermal drones use a 640×512 sensor; high-end payloads reach 1280×1024.',
        '**Thermal sensitivity (NETD).** A lower number, such as 50 mK or less, picks out smaller temperature differences.',
        '**Field of view and lens.** A wider view covers more ground; a narrower one reaches further.',
        '**Radiometric measurement.** Radiometric cameras report temperatures, which matters for inspection reports.',
        '**Visual and zoom cameras.** You still need a good visual camera to identify what you are looking at.',
        '**Flight time and weather rating.** Long flights and an ingress protection rating keep you working.'
      ] },
      { h2: 'Radiometric thermal: measuring temperature, not just seeing heat' },
      'A normal thermal picture shows which areas are warmer. A radiometric picture also stores a temperature for each pixel, so you can measure a hot spot after the flight and put a number in your report. DJI lists radiometric R-JPEG (16-bit) thermal photos for the Mavic 3T and Matrice 4T, and spot-meter and area measurement on the Mavic 3T, Matrice 4T and Matrice 30T. The high-gain temperature range is -20 to 150 °C on all three, and the low-gain mode reaches 500 °C on the Mavic 3T and Matrice 30T and 550 °C on the Matrice 4T. For the Mavic 3T and Matrice 30T, DJI lists a measurement accuracy of 2 °C or 2%, whichever is larger, in high-gain mode. Accuracy depends on distance, the surface and the weather, so treat the numbers as a way to find faults and not as a calibrated laboratory reading.',
      { h2: 'Thermal drones compared' },
      { table: {
        head: ['Model', 'Thermal camera', 'Other cameras', 'Flight time', 'Weight'],
        rows: [
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '640×512, 12 µm, uncooled VOx, 50 mK or less, 45° DFOV', '48 MP wide, 48 MP medium tele, 48 MP tele, laser rangefinder', 'Up to 49 min', '1,219 g'],
          ['[DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal)', '640×512 uncooled VOx', '48 MP wide, 12 MP tele with 56× hybrid zoom', 'Up to 45 min', '920 g'],
          ['[DJI Matrice 30T](/product/dji-matrice-30t)', '640×512, 12 µm, radiometric', '12 MP wide, 48 MP zoom (5 to 16× optical)', 'Up to 41 min', 'About 3.77 kg with batteries'],
          ['[Zenmuse H30T payload](/product/dji-zenmuse-h30t)', '1280×1024 uncooled VOx, 30 fps, -20 to 1,600°C', '48 MP wide, 40 MP zoom (34× optical), laser rangefinder 3 to 3,000 m', 'Depends on aircraft', '920 g']
        ]
      } },
      { h2: 'Weather, zoom and field of view compared' },
      'This table uses the figures on DJI specification pages for the [Mavic 3 Enterprise series](https://enterprise.dji.com/mavic-3-enterprise/specs), the [Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs) and the [Matrice 30 series](https://enterprise.dji.com/matrice-30/specs).',
      { table: {
        head: ['', 'Mavic 3T', 'Matrice 4T', 'Matrice 30T'],
        rows: [
          ['Thermal field of view (diagonal)', '61°', '45°', '61°'],
          ['Super-resolution thermal output', 'Not listed on DJI page', '1280 by 1024', '1280 by 1024'],
          ['Zoom camera', '56x hybrid zoom', '112x hybrid zoom', '48 MP zoom, 5 to 16x optical'],
          ['Wind resistance', '12 m/s', '12 m/s', '12 m/s'],
          ['Weather rating', 'None listed on DJI page', 'No standard protection level', 'IP55'],
          ['Operating temperature', '-10 to 40 °C', '-10 to 40 °C', '-20 to 50 °C']
        ]
      } },
      'A wider field of view covers more ground in each pass, which suits mapping a roof or a paddock. A narrower view with a strong zoom suits picking out a single target from a safe distance.',
      { h2: 'DJI Matrice 4 Thermal: the compact all-rounder' },
      'The [DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal) combines a 640×512 thermal camera with three 48 MP visual cameras and a laser rangefinder in a 1,219 g aircraft with up to 49 minutes of flight. For most inspection and public-safety teams it is the best balance of capability and portability. The [DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) and the [Worry-Free Flagship Combo](/product/dji-matrice-4td-worry-free-flagship-combo) add batteries and care coverage.',
      { h2: 'DJI Mavic 3 Thermal: portable and lighter' },
      'The [DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal) is the most portable thermal option. It folds small, weighs 920 g and offers up to 45 minutes of flight with a 640×512 thermal camera and a 56× hybrid zoom tele camera. See the [Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo) for the full kit.',
      { h2: 'DJI Matrice 30T: weather-resistant and rugged' },
      'The [DJI Matrice 30T](/product/dji-matrice-30t) is rated IP55, carries a radiometric 640×512 thermal camera with a 12 MP wide camera and a 48 MP zoom camera, and flies for up to 41 minutes. It suits teams that work in poor conditions and need a rugged platform.',
      { h2: 'Zenmuse H30T and FLIR payloads' },
      'If you already own a compatible aircraft, a thermal payload can be the cheaper route. The [Zenmuse H30T](/product/dji-zenmuse-h30t) has a 1280×1024 thermal sensor and a wide temperature range of -20°C to 1,600°C. The [FLIR Vue TZ20](/product/flir-vue-tz20) carries dual FLIR Boson 640×512 sensors with 95° wide and 18° narrow fields of view for compatible Matrice aircraft. Browse all [thermal cameras](/category/cameras-sensors/thermal-cameras) and [Zenmuse cameras](/category/cameras-sensors/dji-zenmuse-cameras). For prices and a side-by-side comparison of the payloads, read our [Zenmuse H30T buying guide](/blog/buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices), and for the cameras and aircraft together see our [heat camera drone guide](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads).',
      { h2: 'What a thermal drone cannot do' },
      { ul: [
        'It shows surface heat, so it cannot see through walls, glass or dense canopy.',
        'Sun-warmed ground and rock can hide a warm body in the middle of the day, so early morning is often the best time.',
        'Reflections of the sun or sky can look like hot spots, so confirm doubtful findings with the zoom camera.',
        'Rain, fog and wind reduce range and image quality.'
      ] },
      'CASA standard operating conditions say to fly in daylight and keep the drone in sight, so night thermal work needs more than the standard conditions.',
      { h2: 'Automate repeat inspections' },
      'For repeat missions, a drone dock launches, lands and charges the aircraft without an operator on site. See the [DJI Dock 3](/product/dji-dock-3) and the [Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) under [DJI Dock](/category/enterprise-drones/dji-dock).',
      { h2: 'CASA and getting a quote' },
      'Flying commercially may require CASA accreditation or a ReOC, depending on the aircraft weight and the work. Check [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and use our [quote form](/quote) to tell us your use case. We will confirm the right combo, payloads, batteries and training. Read our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) for the wider range.',
      { faq: [
        { q: 'What is the best thermal drone in Australia?', a: 'It depends on the job. The DJI Matrice 4 Thermal is the best all-rounder for most inspection and public-safety work, the DJI Mavic 3 Thermal is the most portable, and the DJI Matrice 30T is the most rugged.' },
        { q: 'What is drone thermal imaging used for?', a: 'Common uses are roof and solar inspections, electrical and mechanical checks, search and rescue, firefighting support and wildlife surveys. A thermal camera shows heat, so problems and people stand out even in low light.' },
        { q: 'Do I need CASA approval to fly a thermal drone?', a: 'Flying commercially may require CASA accreditation or a ReOC, depending on the aircraft weight and the work. Check the CASA website, and use our quote form if you want help choosing a compliant setup.' },
        { q: 'What resolution should a thermal camera have?', a: 'Most enterprise thermal drones use 640×512, which is enough for most inspections. A 1280×1024 sensor, such as the Zenmuse H30T, gives more detail at distance.' },
        { q: 'How much does a thermal drone cost in Australia?', a: 'A DJI Mavic 3T combo starts at $8,249 and a Matrice 4T is $10,159, with the Plus Combo at $11,248. A Matrice 30T combo starts at $14,917, a Zenmuse H30T payload is $17,335 and a Dock 3 Thermal Package is $34,278. All prices are in Australian dollars.' },
        { q: 'Can a thermal drone see through walls?', a: 'No. A thermal camera shows surface heat, so it cannot see through walls, glass or dense canopy. It can show heat that reaches the surface, such as a hot patch on a roof.' },
        { q: 'What is a radiometric thermal camera?', a: 'A radiometric camera stores a temperature for each pixel, so you can measure a hot spot after the flight. DJI lists radiometric R-JPEG photos for the Mavic 3T and Matrice 4T.' },
        { q: 'Can I fly a thermal drone at night in Australia?', a: 'CASA standard operating conditions say to fly in daylight, so night flying needs more than the standard conditions. Check the current requirements on the CASA website for your operation.' },
        { q: 'Can I add a thermal camera to my own drone?', a: 'Only if your aircraft supports the payload. The Zenmuse H30T and FLIR Vue TZ20 are made for specific Matrice aircraft, so tell us your drone and we will confirm compatibility.' }
      ] }
    ],
    targetKeywords: ['thermal drone', 'thermal drones', 'thermal drones australia', 'drone thermal imaging', 'drone with thermal camera']
  },
  {
    id: 'post-7',
    slug: 'dji-avata-360-vs-avata-2-fpv-drone-guide',
    intent: 'commercial',
    title: 'DJI Avata 360 vs DJI Avata 2: Which FPV Drone Should You Buy?',
    metaTitle: `DJI Avata 2 vs Avata 360: Which FPV Drone to Buy?`,
    metaDescription: `DJI Avata 2 (from $649) vs Avata 360 (from $799) compared: camera, weight, flight time, goggles and combos, plus how to build a DJI FPV kit in Australia.`,
    subtitle: 'Two cinewhoop-style DJI FPV drones with very different cameras. Here is how to choose, and what goes in the box.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Avata 360', 'DJI Avata 2', 'FPV Drones'],
    excerpt: 'The DJI Avata 360 records 8K 360-degree video, while the DJI Avata 2 is a proven 4K FPV drone. We compare them and explain the goggles and combo choices.',
    image: '/images/blog-avata-fpv.webp',
    imageAlt: 'DJI Avata 360, DJI Avata 2 and DJI Goggles 3 FPV kit',
    relatedProducts: ['dji-avata-360-drone-only', 'dji-avata-2-drone-only', 'dji-goggles-3', 'dji-avata-360-fly-more-combo-dji-rc-2'],
    content: [
      'DJI makes two of the most approachable FPV drones for pilots who want immersive flying without building a drone from parts. The DJI Avata 2 is a 4K FPV drone with a proven design, and the new DJI Avata 360 captures 360-degree video that you can reframe after the flight. This guide compares them and explains the goggles and combos.',
      { h2: 'DJI Avata 360 vs DJI Avata 2 at a glance' },
      { table: {
        head: ['Specification', 'DJI Avata 360', 'DJI Avata 2'],
        rows: [
          ['Camera', '360-degree dual-lens, 8K at 60 fps with HDR', '1/1.3-inch CMOS, 12 MP'],
          ['Video', '8K 360-degree, reframe after flight', '4K up to 60 fps'],
          ['Take-off weight', 'About 455 g', 'About 377 g'],
          ['Max flight time', 'About 23 min', 'Up to 23 min'],
          ['Obstacle sensing', 'Omnidirectional', 'Downward and backward visual positioning'],
          ['Drone-only kit', 'No controller included', 'No controller included']
        ]
      } },
      { h2: 'Published specifications compared' },
      'These figures come from the DJI specification page for each aircraft. DJI measures flight time in a wind tunnel, so real flights are shorter.',
      { table: {
        head: ['Specification', 'DJI Avata 360', 'DJI Avata 2'],
        rows: [
          ['Camera sensors', 'Two 1/1.1-inch square CMOS sensors, 64 MP each', 'One 1/1.3-inch CMOS sensor, 12 MP'],
          ['Best video', '360-degree 8K (7680×3840) up to 60 fps; single lens 4K up to 60 fps and 2.7K up to 120 fps', '4K at 30, 50, 60 and 100 fps'],
          ['Photos', '360-degree up to 120 MP, with a 30 MP option', '4000×2256 or 4000×3000'],
          ['Battery', '2,700 mAh or more, about 149 g', '2,150 mAh, about 145 g'],
          ['Charge time for one battery', 'About 47 min in the 100W hub, about 73 min in the aircraft', 'About 45 min in the hub, about 88 min in the aircraft'],
          ['Maximum wind', '10.7 m/s (Level 5)', '10.7 m/s (Level 5)'],
          ['Operating temperature', '-10 to 40°C', '-10 to 40°C'],
          ['Top speed', '18 m/s in Sport mode', '16 m/s in Sport mode, 27 m/s in Manual mode'],
          ['Video link', 'O4+, up to 20 km (FCC) or 10 km (CE)', 'See the product page'],
          ['Built-in storage', '42 GB', 'See the product page']
        ]
      } },
      'The sensing difference matters most for a first FPV purchase. DJI lists omnidirectional vision with forward LiDAR on the Avata 360, with forward detection from 0.5 to 20 m. The Avata 2 page lists downward and backward visual positioning, with a downward range of 0.3 to 20 m and a backward range of 0.5 to 20 m, and gives no separate obstacle-avoidance specification. The Avata 2 page lists no forward obstacle sensing, so keep a clear path ahead on your early flights. Both aircraft list 10.7 m/s as the maximum wind, about 39 km/h, and both are rated for 23 minutes, so a three-battery kit gives about 69 minutes of rated flying. To compare them with the Neo motion kits, read our [best FPV drone guide](/blog/best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners).',
      { h2: 'DJI Avata 360: shoot first, frame later' },
      'The [DJI Avata 360](/product/dji-avata-360-drone-only) records 360-degree video with a dual-lens system at 8K and 60 fps with HDR. Because the camera captures everything around the drone, you choose the angle in editing, so you never miss the shot. It weighs about 455 g, offers about 23 minutes of flight and senses obstacles in every direction. Choose it if you want creative freedom, action footage and 360-degree content.',
      'It comes in several kits: the [drone only](/product/dji-avata-360-drone-only), with the [DJI RC 2](/product/dji-avata-360-dji-rc-2), and as a [Fly More Combo](/product/dji-avata-360-fly-more-combo-dji-rc-2) with extra batteries and a charging hub.',
      { h2: 'DJI Avata 2: the 4K FPV drone' },
      'The [DJI Avata 2](/product/dji-avata-2-drone-only) has a 1/1.3-inch CMOS sensor and records 4K up to 60 fps. At about 377 g it is lighter than the Avata 360, with up to 23 minutes of flight. Choose it if you want a straightforward FPV drone, standard framed 4K footage and a lower weight. See the [Fly Smart Combo](/product/dji-avata-2-fly-smart-combo-single-battery) and [Fly More Combo](/product/dji-avata-2-fly-more-combo-three-batteries) kits.',
      { h2: 'Goggles and controllers' },
      'FPV flying needs goggles. The [DJI Goggles 3](/product/dji-goggles-3) are the premium option, while the [DJI Goggles N3](/product/dji-goggles-n3) is the lower-cost choice. Add a [DJI RC Motion 3](/product/dji-rc-motion-3) for intuitive motion flying or the [FPV Remote Controller 3](/product/dji-fpv-remote-controller-3) for stick control. Browse [controllers and goggles](/category/batteries/controllers-and-goggles).',
      { h2: 'What each Avata kit costs' },
      { table: {
        head: ['Kit', 'Price (AUD)', 'What is in it'],
        rows: [
          ['[Avata 2 (drone only)](/product/dji-avata-2-drone-only)', '$649', 'No controller or goggles'],
          ['[Avata 360 (drone only)](/product/dji-avata-360-drone-only)', '$799', 'The 360-degree camera adds $150 over the Avata 2 drone-only kit'],
          ['[Avata 360 with DJI RC 2](/product/dji-avata-360-dji-rc-2)', '$1,159', 'Screen controller included'],
          ['[Avata 360 Fly More Combo with RC 2](/product/dji-avata-360-fly-more-combo-dji-rc-2)', '$1,619', 'Extra batteries and a charging hub'],
          ['[Avata 2 Fly Smart Combo, single battery](/product/dji-avata-2-fly-smart-combo-single-battery)', '$1,049', 'Goggles N3 and RC Motion 3'],
          ['[Avata 2 Fly Smart Combo, three batteries](/product/dji-avata-2-fly-smart-combo-three-batteries)', '$1,279', 'Goggles N3, RC Motion 3, three batteries and a charging hub'],
          ['[Avata 2 Fly More Combo, single battery](/product/dji-avata-2-fly-more-combo-single-battery)', '$1,269', 'Goggles 3 and RC Motion 3'],
          ['[Avata 2 Fly More Combo, three batteries](/product/dji-avata-2-fly-more-combo-three-batteries)', '$1,559', 'Goggles 3, RC Motion 3 and three batteries']
        ]
      } },
      'Our [DJI Avata 2 price guide](/blog/buy-dji-avata-2-australia-price-fly-smart-vs-fly-more-combo-goggles-n3-vs-goggles-3) sets out all five Avata 2 packages. Two sums are worth doing before you choose. First, the goggles: the [Goggles 3](/product/dji-goggles-3) are $869 and the [Goggles N3](/product/dji-goggles-n3) are $359 on their own, a gap of $510. The single-battery Avata 2 Fly More Combo ($1,269) costs only $220 more than the single-battery Fly Smart Combo ($1,049), and it swaps the Goggles N3 for the Goggles 3, so the better goggles are cheaper inside a kit. Second, the batteries: a spare Avata battery is $119 and a charging hub is $79. The three-battery Fly Smart Combo is $230 above the single-battery kit, against $317 for two batteries and a hub bought separately, a saving of $87. At $119 for a rated 23 minutes, an Avata battery costs about $5.17 per rated minute, roughly 1.8 times the cost per minute of a Mini 4 Pro battery, so FPV flying costs more in batteries.',
      { h2: 'Building your DJI FPV drone kit' },
      { ul: [
        'The drone: [Avata 360](/product/dji-avata-360-drone-only) or [Avata 2](/product/dji-avata-2-drone-only).',
        'Goggles: [Goggles 3](/product/dji-goggles-3) or [Goggles N3](/product/dji-goggles-n3).',
        'A controller: motion or stick, depending on how you want to fly.',
        'Spare batteries: [Avata 360 battery](/product/dji-avata-360-intelligent-flight-battery) or [Avata 2 battery](/product/dji-avata-2-intelligent-flight-battery).',
        'A [charging hub](/product/dji-avata-360-charging-hub) and spare [propellers](/product/dji-avata-360-propellers).'
      ] },
      { h2: 'Getting started with FPV flying' },
      'If you are new to FPV, begin in a wide, open area with no people or obstacles, fly in daylight and light wind, and keep your first sessions short. Learn how the return-to-home function behaves before you rely on it, start in the gentlest flight mode and move to more manual modes only when you are comfortable. A spotter beside you keeps the drone in sight while you wear the goggles.',
      { h2: 'Editing 360-degree footage from the Avata 360' },
      'The Avata 360 records everything around the drone, so the edit is where you choose the shot. You can reframe the clip, pick the angle and the direction of travel, and export standard flat video for social platforms, or keep the full 360-degree view for immersive content. Plan extra time and storage for editing, because 8K footage creates large files.',
      { h2: 'Which kit should you choose?' },
      { ul: [
        '**First FPV drone:** an Avata 2 [Fly Smart Combo](/product/dji-avata-2-fly-smart-combo-single-battery) with goggles and a motion controller.',
        '**Content creator:** the [Avata 360 Fly More Combo](/product/dji-avata-360-fly-more-combo-dji-rc-2) for extra batteries and the reframing freedom.',
        '**Already own goggles:** the drone-only kits keep the price down.'
      ] },
      { h2: 'Flying FPV safely in Australia' },
      'FPV pilots wear goggles, so you cannot see the whole sky. CASA expects you to keep the drone within visual line of sight, which in practice means flying with a spotter beside you who watches the aircraft. Follow the standard operating conditions on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our [FAQ](/faq) for the main rules.',
      { faq: [
        { q: 'Is the DJI Avata 360 better than the DJI Avata 2?', a: 'They suit different jobs. The Avata 360 records 8K 360-degree video you can reframe, while the Avata 2 records 4K up to 60 fps in a lighter body. Choose by the footage you want.' },
        { q: 'Do I need goggles to fly the DJI Avata?', a: 'The goggles give the immersive FPV view and are part of the intended experience. Buy a combo that includes them, or add DJI Goggles 3 or Goggles N3 separately.' },
        { q: 'How long do the Avata drones fly?', a: 'Both offer about 23 minutes per battery, so a Fly More Combo with spare batteries is worth considering.' },
        { q: 'Does the DJI Avata 2 have obstacle sensing?', a: 'DJI lists downward and backward visual positioning on the Avata 2 and gives no separate obstacle-avoidance specification, so keep a clear path ahead. The Avata 360 lists omnidirectional vision with forward LiDAR.' },
        { q: 'What does the Avata 360 record in 360-degree mode?', a: 'DJI lists 8K (7680×3840) at up to 60 fps in 360-degree mode, and the aircraft has 42 GB of built-in storage.' },
        { q: 'Is it cheaper to buy FPV goggles in a combo?', a: 'On our prices, yes. The Goggles 3 cost $869 on their own against $359 for the Goggles N3, but the single-battery Avata 2 Fly More Combo with the Goggles 3 is only $220 above the single-battery Fly Smart Combo with the Goggles N3.' }
      ] }
    ],
    targetKeywords: ['dji avata 360', 'fpv drone kit']
  },
  {
    id: 'post-8',
    slug: 'lidar-vs-photogrammetry-drone-mapping-australia',
    intent: 'informational',
    title: 'LiDAR vs Photogrammetry: Choosing a Drone Mapping Payload in Australia',
    metaTitle: 'LiDAR vs Photogrammetry for Drone Mapping',
    metaDescription: 'LiDAR vs photogrammetry for drone mapping in Australia: when to use the DJI Zenmuse L2 LiDAR or the Zenmuse P1, and how each affects time and accuracy.',
    subtitle: 'When a LiDAR drone is the right tool, when a photogrammetry camera does the job, and the payloads we supply.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '10 min read',
    author: 'Enterprise Systems Specialist',
    tags: ['LiDAR Drones', 'Drone Mapping', 'Surveying'],
    excerpt: 'LiDAR and photogrammetry both map the ground from a drone, but they work differently. We compare the Zenmuse L2 and Zenmuse P1 and explain how to choose.',
    image: '/images/blog-lidar-mapping.webp',
    imageAlt: 'DJI Zenmuse L2 LiDAR and Zenmuse P1 mapping payloads',
    relatedProducts: ['dji-zenmuse-l2-lidar', 'dji-zenmuse-p1', 'dji-matrice-4-enterprise', 'dji-phantom-4-pro-rtk-se'],
    content: [
      'Drone mapping turns flights into measurable data. Two methods dominate: photogrammetry, which builds 3D models from overlapping photos, and LiDAR, which fires laser pulses and measures how long they take to return. Each has strengths, and the right choice depends on the terrain, the accuracy you need and the time you have. This guide compares them and the payloads we supply, whether you are comparing LiDAR drones, a drone LiDAR scanner for your own aircraft or a service for drone mapping near me.',
      { h2: 'How photogrammetry works' },
      'A photogrammetry drone takes hundreds or thousands of overlapping photos. Software such as DJI Terra matches features across the images and builds an orthomosaic, a point cloud and a 3D model. It captures colour and texture, works well on open ground and produces excellent visual deliverables. It struggles under dense vegetation, because the camera cannot see the ground through the canopy. Shadows and moving objects such as vehicles or water can also introduce errors, so plan flights for even light.',
      { h2: 'How LiDAR works' },
      'A LiDAR payload sends out laser pulses and records the returns. Because some pulses pass through gaps in vegetation, a LiDAR drone can capture the ground beneath trees, which makes it the better choice for forested or heavily vegetated sites. It also works in low light and produces dense point clouds quickly. Because LiDAR is an active sensor, it does not depend on sunlight, so you can fly early in the morning or late in the afternoon when photogrammetry struggles with long shadows.',
      { h2: 'LiDAR vs photogrammetry compared' },
      { table: {
        head: ['Factor', 'LiDAR drone', 'Photogrammetry drone'],
        rows: [
          ['Under vegetation', 'Captures ground through gaps in the canopy', 'Cannot see the ground under dense cover'],
          ['Colour and texture', 'Needs an RGB camera to colourise points', 'Excellent, from the photos themselves'],
          ['Processing time', 'Usually faster', 'Longer, because of image matching'],
          ['Low light', 'Works well', 'Needs good lighting'],
          ['Typical use', 'Forestry, corridors, topographic survey, complex terrain', 'Orthomosaics, volumes, construction progress, inspection models']
        ]
      } },
      { h2: 'DJI Zenmuse L2: LiDAR plus a camera' },
      'The [DJI Zenmuse L2](/product/dji-zenmuse-l2-lidar) combines a LiDAR module with a 4/3 CMOS 20 MP RGB camera. It records up to 240,000 points per second on a single return, supports up to five returns, detects objects up to 450 m away at 50% reflectivity and delivers about 4 cm vertical and 5 cm horizontal accuracy. It weighs about 905 g. See the [Worry-Free Basic Combo](/product/zenmuse-l2-worry-free-basic-combo) and [Worry-Free Plus Combo](/product/zenmuse-l2-worry-free-plus-combo) for the full kit, or browse [LiDAR sensors](/category/cameras-sensors/lidar-sensors).',
      { h2: 'Zenmuse L2 published specifications' },
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Point rate', 'Up to 240,000 points per second on a single return, up to 1,200,000 points per second with multiple returns (up to 5 returns)'],
          ['Range', '450 m at 50% reflectivity, 250 m at 10% reflectivity in strong sunlight, 500 m maximum detection'],
          ['Point cloud accuracy', '5 cm horizontal and 4 cm vertical at 150 m height; 8 cm horizontal and 4 cm vertical without the Optimize Point Cloud Accuracy option in DJI Terra'],
          ['Scan patterns', 'Non-repetitive (70° × 75° field of view) or repetitive (70° × 3°)'],
          ['RGB camera', '4/3 CMOS, 20 MP'],
          ['Weight and rating', 'About 905 g, IP54'],
          ['Aircraft', 'Matrice 400, Matrice 350 RTK and Matrice 300 RTK (DJI notes that the DJI RC Plus controller is required)']
        ]
      } },
      'Point rate tells you less than point density, which is what a surveyor specifies. As a rough sum, the L2 non-repetitive scan covers 70° across the flight line, so at 100 m height the swath is about 140 m. The table divides DJI point rates by the area covered each second. It ignores overlap between lines and the terrain, so real density varies.',
      { table: {
        head: ['Flight speed at 100 m height', 'Single return (240,000 points/s)', 'Multiple returns (1,200,000 points/s)'],
        rows: [
          ['5 m/s', 'about 343 points per m²', 'about 1,714 points per m²'],
          ['10 m/s', 'about 171 points per m²', 'about 857 points per m²'],
          ['15 m/s', 'about 114 points per m²', 'about 571 points per m²']
        ]
      } },
      'Flying faster covers more ground but thins the cloud, so set the speed from the density your deliverable needs. Note that the L2 accuracy figure applies at 150 m, while CASA standard operating conditions limit flight to 120 m, so confirm how your project is approved before you plan heights.',
      { h2: 'DJI Zenmuse P1: a full-frame mapping camera' },
      'The [DJI Zenmuse P1](/product/dji-zenmuse-p1) is a 45 MP full-frame camera with 24 mm, 35 mm and 50 mm f/2.8 lens options, a global mechanical shutter up to 1/2000 s and a minimum photo interval of 0.7 seconds. It is made for the Matrice 350 RTK and Matrice 300 RTK. Choose it when you need photogrammetry-grade imagery over open ground.',
      { h2: 'What the Zenmuse P1 resolves' },
      'DJI lists the P1 as a 35.9 × 24 mm full-frame sensor with 45 MP (8192 × 5460) and a 4.4 µm pixel size. DJI does not publish ground sample distance for each lens, so the table calculates it from those figures. GSD is the ground distance covered by one pixel. The calculation assumes the long side of the sensor lies across the flight line, with 75% front overlap and 55% side overlap as in the DJI accuracy test.',
      { table: {
        head: ['Lens', 'GSD at 100 m', 'Photo footprint at 100 m', 'Flight line spacing', 'Photo spacing along the line'],
        rows: [
          ['24 mm', 'about 1.83 cm', '150 × 100 m', 'about 67 m', 'about 25 m'],
          ['35 mm', 'about 1.26 cm', '103 × 69 m', 'about 46 m', 'about 17 m'],
          ['50 mm', 'about 0.88 cm', '72 × 48 m', 'about 32 m', 'about 12 m']
        ]
      } },
      'GSD scales with height, so at 120 m the same lenses give about 2.2 cm, 1.5 cm and 1.1 cm. DJI quotes 3 cm horizontal and 5 cm vertical absolute accuracy for the P1 on a mission flown at 3 cm GSD, 15 m/s, 75% front overlap and 55% side overlap. The 0.7 second minimum photo interval is not the limit on speed: with the 35 mm lens at 100 m, photos 17 m apart at 15 m/s are about 1.1 seconds apart.',
      { h2: 'Payload weight and cost' },
      'Both payloads suit the same aircraft family, but they load it differently. DJI lists the Matrice 350 RTK at a 960 g maximum payload with a single gimbal damper, and the L2 weighs about 905 g while the P1 weighs about 800 g. DJI measures the 55 minute flight time with no payload, so expect less with either one. These are our current prices.',
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[Zenmuse P1](/product/dji-zenmuse-p1)', '$11,400', 'Photogrammetry camera'],
          ['[Zenmuse P1 and DJI Care Plus](/product/zenmuse-p1-and-dji-care-plus)', '$13,765', 'Adds care cover'],
          ['[Zenmuse L2](/product/dji-zenmuse-l2-lidar)', '$23,880', 'LiDAR with a 4/3 RGB camera, about 2.1 times the price of the P1'],
          ['[Zenmuse L2 Worry-Free Plus Combo](/product/zenmuse-l2-worry-free-plus-combo)', '$25,870', 'Combo package, see the product page for contents'],
          ['[Zenmuse L3 Worry-Free Plus Combo](/product/zenmuse-l3-worry-free-plus-combo)', '$27,410', 'LiDAR payload combo package'],
          ['[Phantom 4 Pro RTK SE](/product/dji-phantom-4-pro-rtk-se)', '$5,700', 'Complete RTK photogrammetry aircraft'],
          ['[D-RTK 3 Multifunctional Station](/product/d-rtk-3-multifunctional-station)', '$2,320', 'RTK base station']
        ]
      } },
      'The price gap shows why many teams start with photogrammetry on open sites and add LiDAR when forest or steep terrain defeats the camera. If you map for others, price the processing computer and DJI Terra licence as part of the system.',
      { h2: 'Other mapping options' },
      'Smaller teams can start with the [DJI Phantom 4 Pro RTK SE](/product/dji-phantom-4-pro-rtk-se) for RTK photogrammetry, or the [DJI Matrice 4 Enterprise](/product/dji-matrice-4-enterprise) for a portable multi-camera platform. Add an [RTK base station](/product/d-rtk-3-multifunctional-station) for centimetre-level positioning, and consider [Livox LiDAR](/product/livox-avia-lidar) modules for custom integrations.',
      { h2: 'Planning a mapping flight' },
      'Good data starts with good planning. Set enough image overlap for photogrammetry, fly a consistent height above the ground, and use ground control points or RTK corrections so you can check accuracy against known positions. For LiDAR, plan the line spacing and flight speed to reach the point density you need, and calibrate the sensor as the manufacturer directs before each job.',
      { h2: 'Software and deliverables' },
      'The flight is only half the work. Processing software turns raw data into the outputs clients ask for: point clouds, digital elevation models, orthomosaics, contour maps and volume reports. DJI Terra processes data from DJI payloads, and many surveyors also export to third-party software. Allow for a computer with enough memory and a good graphics card, because large mapping datasets are heavy.',
      { h2: 'Which should you choose?' },
      { ul: [
        '**Choose LiDAR** if you survey forested, steep or complex ground, or you need ground points under vegetation.',
        '**Choose photogrammetry** if you work on open sites and need coloured orthomosaics and models.',
        '**Choose both** if you map for a living: many survey teams carry a LiDAR payload and a mapping camera.'
      ] },
      'Not sure which fits your work? Use the [quote form](/quote) and tell us your site type and deliverables. For more on our enterprise range, read the [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide).',
      { faq: [
        { q: 'Is LiDAR better than photogrammetry?', a: 'Neither is better in every case. LiDAR captures ground under vegetation and processes quickly, while photogrammetry gives coloured, textured models over open ground.' },
        { q: 'What is the DJI Zenmuse L2 used for?', a: 'It is a LiDAR payload with an RGB camera, used for topographic survey, forestry, corridor mapping and any site where you need ground points through vegetation.' },
        { q: 'Do I need an RTK base station for drone mapping?', a: 'For survey-grade accuracy, RTK positioning helps a lot. A base station or network RTK reduces the number of ground control points you need.' },
        { q: 'How accurate is the DJI Zenmuse L2?', a: 'DJI lists 5 cm horizontal and 4 cm vertical point cloud accuracy at 150 m height. Without the Optimize Point Cloud Accuracy option in DJI Terra, horizontal accuracy is listed as 8 cm.' },
        { q: 'What ground sample distance does the Zenmuse P1 give?', a: 'Calculated from the 4.4 µm pixel size, the 35 mm lens gives about 1.26 cm per pixel at 100 m and about 1.5 cm at 120 m. The 24 mm lens gives about 1.83 cm at 100 m and the 50 mm lens about 0.88 cm.' },
        { q: 'Which aircraft carry the Zenmuse L2 and P1?', a: 'DJI lists the Matrice 400, Matrice 350 RTK and Matrice 300 RTK for both payloads. DJI also notes that the DJI RC Plus controller is required for the Matrice 300 RTK.' }
      ] }
    ],
    targetKeywords: ['lidar drone', 'lidar drones', 'drone lidar scanner', 'drone mapping near me', 'zenmuse l2', 'ground sample distance drone']
  },
  {
    id: 'post-9',
    slug: 'dji-drone-battery-charger-propeller-guide',
    intent: 'informational',
    title: 'DJI Drone Batteries, Chargers and Propellers: A Practical Guide',
    metaTitle: 'DJI Drone Batteries, Chargers & Propellers Guide',
    metaDescription: 'How to choose and look after DJI drone batteries, charging hubs and propellers in Australia: matching parts to your model, spares and safe charging.',
    subtitle: 'Matching the right parts to your aircraft, what to carry on a flying day and how to look after your gear.',
    date: 'October 2026',
    dateISO: '2026-10-18',
    modifiedISO: '2026-11-16',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Batteries', 'Charging Hubs', 'Drone Accessories'],
    excerpt: 'Batteries, chargers and propellers are the parts you will buy most. Here is how to pick the right ones for your DJI drone and keep them in good shape.',
    image: '/images/blog-battery-guide.webp',
    imageAlt: 'DJI intelligent flight battery and charging hub accessories',
    relatedProducts: ['dji-air-3s-intelligent-flight-battery', 'dji-mini-5-pro-two-way-charging-hub', 'dji-mavic-4-pro-intelligent-flight-battery', 'dji-mini-4-pro-intelligent-flight-battery'],
    content: [
      'Batteries, chargers and propellers are the parts every drone pilot ends up buying, and getting the right ones saves money, time and frustration. This guide explains how to match parts to your DJI aircraft, what to carry on a flying day and how to look after your gear. Whether you need a DJI drone battery, a DJI battery for another model, a DJI charger or other drone parts, the same rules apply. Browse the full range of [DJI drone batteries](/category/batteries/drone-batteries), [charging hubs](/category/batteries/charging-hubs) and [propellers](/category/batteries/propellers-and-guards).',
      { h2: 'Match the battery to your exact model' },
      'DJI intelligent flight batteries are built for specific aircraft, and parts for one family are not always interchangeable. Always check the model name on the product page against your drone. Some batteries fit several aircraft in a series. For example, the [Mini 4 Pro and Mini 3 series battery plus](/product/dji-mini-4-pro-mini-3-series-intelligent-flight-battery-plus) covers more than one model.',
      { table: {
        head: ['Your drone', 'Battery', 'Charging hub'],
        rows: [
          ['DJI Mini 5 Pro', '[Mini 5 Pro battery](/product/dji-mini-5-pro-intelligent-flight-battery)', '[Two-way hub](/product/dji-mini-5-pro-two-way-charging-hub)'],
          ['DJI Mini 4 Pro', '[Mini 4 Pro battery](/product/dji-mini-4-pro-intelligent-flight-battery)', '[Two-way hub](/product/dji-mini-4-pro-mini-3-series-two-way-charging-hub)'],
          ['DJI Air 3S', '[Air 3S battery](/product/dji-air-3s-intelligent-flight-battery)', '[Air 3 series hub](/product/dji-air-3-series-battery-charging-hub)'],
          ['DJI Mavic 4 Pro', '[Mavic 4 Pro battery](/product/dji-mavic-4-pro-intelligent-flight-battery)', '[Parallel hub](/product/dji-mavic-4-pro-parallel-charging-hub)'],
          ['DJI Mavic 3 series', '[Mavic 3 series battery](/product/dji-mavic-3-series-intelligent-flight-battery)', '[100W hub](/product/dji-mavic-3-series-100w-battery-charging-hub)'],
          ['DJI Flip', '[Flip battery](/product/dji-flip-intelligent-flight-battery)', '[Parallel hub](/product/dji-flip-parallel-charging-hub)'],
          ['DJI Neo 2', '[Neo 2 battery](/product/dji-neo-2-intelligent-flight-battery)', '[Two-way hub](/product/dji-neo-2-two-way-charging-hub)']
        ]
      } },
      { h2: 'Battery capacity, flight time and cost per minute' },
      'Capacity and rated flight time come from the DJI specification page for each aircraft. The last column divides our listed battery price by the rated flight time. DJI measures flight time in a wind tunnel with constant speed and no wind, so real flights are shorter, but the ranking between batteries still holds.',
      { table: {
        head: ['Aircraft and battery', 'Capacity', 'Rated flight time', 'Price (AUD)', 'Price per rated minute'],
        rows: [
          ['Mini 5 Pro, standard', '2,788 mAh', '36 min', '$99', 'about $2.75'],
          ['Mini 5 Pro, Plus', '4,680 mAh', '52 min', '$149', 'about $2.87'],
          ['Mini 4 Pro, standard', '2,590 mAh', '34 min', '$99', 'about $2.91'],
          ['Flip', '3,110 mAh', '31 min', '$99', 'about $3.19'],
          ['Mini 4 Pro, Plus', '3,850 mAh', '45 min', '$149', 'about $3.31'],
          ['Air 3S', '4,276 mAh', '45 min', '$219', 'about $4.87'],
          ['Mavic 4 Pro', '6,654 mAh (95.3 Wh)', '51 min', '$279', 'about $5.47'],
          ['Neo 2', '1,606 mAh', '19 min', '$129', 'about $6.79']
        ]
      } },
      'The Plus batteries cost a little more per minute (about $2.87 against $2.75 on the Mini 5 Pro, and $3.31 against $2.91 on the Mini 4 Pro) but add 16 and 11 minutes of rated flight, so one pack can cover a whole shoot. They also weigh more: the Mini 5 Pro Plus pack is about 117 g against 71.2 g, and the Mini 4 Pro Plus pack is about 121 g against 77.9 g. DJI lists a higher takeoff weight with the Plus battery, so check the weight rules where you fly. DJI also notes that the Plus battery is not sold in Europe.',
      { h2: 'How many batteries do you need?' },
      'One battery is a short outing. Most pilots find two or three the practical minimum, so a Fly More Combo is usually the better value. Enterprise pilots working a full day should carry enough batteries to finish the job without waiting for a recharge. A charging hub lets you charge several batteries at once, either in sequence or in parallel depending on the model.',
      'To size a kit, divide the airtime you want by the rated flight time and round up. Two hours of rated airtime needs four Mini 4 Pro, Mini 5 Pro or Flip batteries, three Air 3S, Mavic 3 Pro or Mavic 4 Pro batteries, and seven Neo 2 batteries. That is the minimum before you land with a reserve, so add one.',
      { h2: 'How long batteries take to charge' },
      { table: {
        head: ['Aircraft', 'Charging method', 'Time listed by DJI'],
        rows: [
          ['Mini 4 Pro', 'One battery in the aircraft; one battery in the Two-Way Charging Hub with a 30 W charger', '70 min; 58 min'],
          ['Mini 5 Pro', 'One battery through the aircraft with the DJI 65W Portable Charger', 'about 69 min (Plus: about 94 min)'],
          ['Flip', 'One battery in the aircraft; one battery in the Charging Hub', 'about 70 min; about 45 min'],
          ['Neo 2', 'In the aircraft; three batteries in the Two-Way Charging Hub', 'about 70 min; about 68 min for all three'],
          ['Air 3S', '65W Portable Charger; 100W adapter with the Battery Charging Hub', 'about 80 min; about 60 min'],
          ['Mavic 3 Pro', '65W Portable Charger; 100W adapter with the Battery Charging Hub', 'about 96 min; about 70 min'],
          ['Mavic 4 Pro', 'One battery, 240W adapter; three batteries, 240W adapter; one battery, 100W adapter', 'about 51 min; about 90 min; about 80 min']
        ]
      } },
      'A hub saves real time. On the Neo 2, the hub charges three batteries in about 68 minutes, roughly the time one battery takes in the aircraft. On the Mavic 4 Pro, three batteries take about 90 minutes together, against about 153 minutes if you charge them one at a time. Hub prices range from $69 for the [Flip](/product/dji-flip-parallel-charging-hub) and [Mini 4 Pro](/product/dji-mini-4-pro-mini-3-series-two-way-charging-hub) hubs to $159 for the [Mavic 4 Pro parallel hub](/product/dji-mavic-4-pro-parallel-charging-hub).',
      { h2: 'Charging habits that protect batteries' },
      { ul: [
        'Charge on a hard, non-flammable surface and never leave batteries charging unattended.',
        'Use the charger or hub made for your battery, with the power adapter DJI specifies. The [DJI 65W portable charger](/product/dji-65w-portable-charger) is a popular travel option.',
        'Let a hot battery cool before charging it, and a cold battery warm to room temperature before flying.',
        'Do not use a battery that is swollen, damaged or leaking.',
        'Follow the manufacturer\'s storage guidance when you will not fly for a while.'
      ] },
      { h2: 'Storing and carrying batteries' },
      'Keep batteries in a cool, dry place away from heat and direct sun, and carry them in a protective case so the terminals cannot short against metal objects. If you travel with lithium batteries, check the airline and CASA dangerous-goods rules before you pack, because limits apply to what you can take in carry-on and checked luggage. A fire-resistant charging bag is a sensible extra for home charging.',
      { h2: 'Signs a battery needs replacing' },
      { ul: [
        'The battery is swollen, dented or damaged in any way.',
        'Flight time has dropped sharply compared with when it was new.',
        'The aircraft or app shows battery warnings or cell errors.',
        'The battery will not charge or loses charge quickly while idle.'
      ] },
      'Retire a battery that shows any of these signs and dispose of it at a proper battery recycling point, not in household waste.',
      { h2: 'Why genuine parts matter' },
      'Genuine DJI batteries, hubs and propellers are made to work with your aircraft\'s power management and flight controller. All items in our batteries and accessories range are genuine DJI parts, listed with the aircraft they fit, so you can order with confidence.',
      { h2: 'Propellers: replace them as a set' },
      'Propellers wear and chip. Check them for nicks, cracks or bends before every flight, and replace them as a matching set rather than one at a time. Keep a spare set in your bag. Browse the [propellers and guards](/category/batteries/propellers-and-guards) for your aircraft, such as the [Air 3 series low-noise propellers](/product/dji-air-3-series-low-noise-propellers) or the [Mavic 4 Pro propellers](/product/dji-mavic-4-pro-propellers). A [propeller guard](/product/dji-air-3-series-propeller-guard) is worth fitting if you fly near obstacles.',
      { h2: 'Spares price list' },
      { table: {
        head: ['Item', 'Price (AUD)'],
        rows: [
          ['[Neo propellers](/product/dji-neo-propellers)', '$8'],
          ['[Flip propellers](/product/dji-flip-propellers)', '$19'],
          ['[Mini 5 Pro propeller](/product/dji-mini-5-pro-propeller)', '$19'],
          ['[Neo 2 propellers](/product/dji-neo-2-propellers)', '$24'],
          ['[Mavic 4 Pro propellers](/product/dji-mavic-4-pro-propellers)', '$29'],
          ['[Air 3 series low-noise propellers](/product/dji-air-3-series-low-noise-propellers)', '$39'],
          ['[Air 3 series propeller guard](/product/dji-air-3-series-propeller-guard)', '$38'],
          ['[Mini 4 Pro 360° propeller guard](/product/dji-mini-4-pro-360-propeller-guard)', '$49'],
          ['[DJI 65W portable charger](/product/dji-65w-portable-charger)', '$49']
        ]
      } },
      'Prices are per listing, so check the product page for how many propellers each pack holds. A set of propellers costs far less than the repair bill for a drone that lost one in flight, which is why replacing worn ones early is the cheapest maintenance you can do.',
      { h2: 'Other accessories worth carrying' },
      'ND filters help you keep a cinematic shutter speed in bright light, and wide-angle lenses add flexibility. See [filters and lenses](/category/batteries/filters-and-lenses). A good [bag or cover](/category/batteries/bags-and-covers) protects the drone in transit, and a [controller](/category/batteries/controllers-and-goggles) spare saves a flying day if one fails.',
      { h2: 'Going further' },
      'New to flying? Start with our [guide to the best drones for beginners](/blog/best-drones-for-beginners-australia) and the [2026 DJI buyer guide](/blog/best-drone-for-sale-australia-2026-buyers-guide). Not sure which parts fit your drone? [Contact us](/contact) with your model and we will point you to the right ones.',
      { faq: [
        { q: 'Can I use a Mavic 3 battery in a Mavic 4 Pro?', a: 'No. Parts for different models are not interchangeable. Always match the battery to the exact aircraft model named on the product page.' },
        { q: 'How many DJI batteries should I buy?', a: 'Two or three is a practical minimum for regular flying, which is why a Fly More Combo is usually the better value than a drone on its own.' },
        { q: 'Should I replace propellers one at a time?', a: 'Replace them as a matching set. Mixing worn and new propellers can affect balance and flight behaviour.' },
        { q: 'How long does a DJI battery take to charge?', a: 'DJI lists about 45 to 115 minutes for one battery depending on the aircraft and the charger. The Mavic 4 Pro takes about 51 minutes on a 240W adapter and about 115 minutes through the aircraft, and the Air 3S takes about 60 minutes with a 100W adapter and hub.' },
        { q: 'Which DJI battery is the cheapest per minute of flight?', a: 'On our listed prices and DJI rated flight times, the Mini 5 Pro standard battery is lowest at about $2.75 per rated minute, followed by the Mini 5 Pro Plus at about $2.87 and the Mini 4 Pro at about $2.91.' },
        { q: 'Does a Plus battery change the weight of a Mini drone?', a: 'Yes. The Mini 4 Pro Plus battery weighs about 121 g against about 77.9 g for the standard pack, and DJI lists a higher takeoff weight with it. Check the weight rules where you fly before you choose it.' }
      ] }
    ],
    targetKeywords: ['dji battery', 'dji charger', 'dji drone battery', 'drone parts']
  },
  {
    id: 'post-1',
    image: '/images/blog-drone-buyers-guide.webp',
    imageAlt: 'Aerial view of a coastline at sunset, the kind of shot a camera drone captures',
    slug: 'best-drone-for-sale-australia-2026-buyers-guide',
    intent: 'commercial',
    title: '2026 Australian Guide: Finding the Best DJI Drone for Sale',
    metaTitle: 'Best DJI Drone for Sale in Australia: 2026 Guide',
    metaDescription: 'Compare DJI Mini, Air, Mavic and Inspire drones for sale in Australia: camera, weight and flight time side by side, plus accessories and CASA basics.',
    subtitle: 'From sub-250 g travel drones to professional cinema platforms: how to choose between DJI Mini, Air, Mavic and Inspire.',
    date: 'September 2026',
    dateISO: '2026-09-01',
    modifiedISO: '2026-11-16',
    readTime: '11 min read',
    author: 'Flight Operations Team',
    tags: ['Drone Sales', 'DJI Drones For Sale', 'CASA Regulations'],
    excerpt: 'Searching for the best DJI drone for sale in Australia? Here is how the Mini, Air, Mavic and Inspire families differ, and what to check before you buy.',
    relatedProducts: ['dji-mini-5-pro-dji-rc-n3', 'dji-air-3s-dji-rc-n3', 'dji-mavic-4-pro-dji-rc-2', 'dji-mavic-3-pro'],
    content: [
      'DJI\'s consumer and prosumer range covers a wide spread of budgets and uses. Choosing the right model comes down to where you will fly, what you will shoot and how much you want to carry. This guide compares the DJI drones for sale in Australia from our range and explains what to check before you buy. Our drone sales range runs from sub-250 g travel drones to cinema platforms.',
      { h2: 'How to choose a DJI drone' },
      { ul: [
        '**Portability.** Sub-250 g drones fit in a jacket pocket and are the easiest to take anywhere.',
        '**Camera.** Sensor size drives image quality, especially at dusk and in shadows.',
        '**Flight time.** Longer flights mean fewer battery swaps.',
        '**Controller.** Phone-based controllers are cheaper; screen controllers such as the RC 2 are easier in bright light.',
        '**Your use.** Casual flying, content creation and commercial work call for different aircraft.'
      ] },
      { h2: 'DJI drones compared' },
      { table: {
        head: ['Model', 'Camera', 'Max flight time', 'Weight'],
        rows: [
          ['[DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3)', '1-inch CMOS, 50 MP', 'Up to 36 min', 'Under 250 g'],
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro)', '1/1.3-inch CMOS, 48 MP', 'Up to 34 min', 'Under 249 g'],
          ['[DJI Air 3S](/product/dji-air-3s-dji-rc-n3)', '1-inch 50 MP wide plus 48 MP medium tele', 'Up to 45 min', 'About 724 g'],
          ['[DJI Mavic 3 Pro](/product/dji-mavic-3-pro)', '4/3 20 MP wide plus two tele cameras', 'Up to 43 min', '958 g'],
          ['[DJI Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2)', '100 MP 4/3 Hasselblad plus two tele cameras', 'Up to 51 min', 'About 1,063 g'],
          ['[DJI Inspire 3](/product/dji-inspire-3)', 'Full-frame Zenmuse X9-8K Air', 'Up to 28 min', 'See product page']
        ]
      } },
      { h2: 'Published specifications and prices' },
      'These figures come from the DJI specification page for each aircraft and our current prices. DJI measures flight time in a wind tunnel, so real flights are shorter.',
      { table: {
        head: ['Model', 'Maximum wind', 'Battery', 'Rated flight time', 'Price (AUD)'],
        rows: [
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro)', '10.7 m/s', '2,590 mAh', '34 min, or 45 min with the Plus battery', '$949'],
          ['[DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3)', '12 m/s', '2,788 mAh', '36 min, or 52 min with the Plus battery', '$1,119 with RC-N3'],
          ['[DJI Air 3S](/product/dji-air-3s-dji-rc-n3)', '12 m/s', '4,276 mAh', '45 min', '$1,699 with RC-N3'],
          ['[DJI Mavic 3 Pro](/product/dji-mavic-3-pro)', '12 m/s', '5,000 mAh', '43 min', '$2,789'],
          ['[DJI Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2)', '12 m/s', '6,654 mAh', '51 min', '$3,099 with RC 2']
        ]
      } },
      'All five list -10 to 40°C as the operating range, and 12 m/s is about 43 km/h. DJI lists the Mini 5 Pro takeoff weight as 249.9 g with a tolerance of 4 g, and the Mini 4 Pro as under 249 g, so check the weight rules for where you fly. The Plus batteries add flight time and weight: see our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) for the sums. For a step up from the Mini range, see the [DJI Air 3S price in Australia](/blog/buy-dji-air-3s-australia-combos-vs-air-3) and the [DJI Mini 3 Fly More Combo price](/blog/buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro). On a smaller budget, see our [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip). To compare eight DJI camera drones by use, see our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography). For the dual-camera Air 3, see our [DJI Air 3 price guide](/blog/buy-dji-air-3-australia-price-fly-more-combo-rc-2-battery-sums-air-3-vs-air-3s).',
      { h2: 'What each step up buys' },
      { table: {
        head: ['Step', 'What changes', 'Listed price difference'],
        rows: [
          ['Mini 4 Pro to Mini 5 Pro', 'A 1/1.3-inch 48 MP sensor becomes a 1-inch 50 MP sensor, 2 more rated minutes and a wind limit of 12 m/s instead of 10.7 m/s', '+$170'],
          ['Mini 5 Pro to Air 3S', 'Adds a 48 MP medium tele camera, rated flight time rises from 36 to 45 minutes and weight rises to 724 g', '+$580'],
          ['Air 3S to Mavic 3 Pro', 'A 4/3 20 MP Hasselblad main camera and 5.1K video, 958 g, rated flight time 43 minutes', '+$1,090'],
          ['Mavic 3 Pro to Mavic 4 Pro', 'A 100 MP 4/3 main camera and 6K video, rated flight time 51 minutes, about 1,063 g', '+$310']
        ]
      } },
      'The price differences are between the bundles named in the table above, and the controller differs between them (RC-N3 on the Mini 5 Pro and Air 3S, RC 2 on the Mavic 4 Pro), so compare the contents on each product page.',
      { h2: 'Compact drones: DJI Mini 5 Pro, Mini 4 Pro and Mini 4K' },
      'The [DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3) is the compact flagship. A 1-inch 50 MP sensor, up to 36 minutes of flight, omnidirectional obstacle sensing and a weight under 250 g make it the best small camera drone we stock. The [DJI Mini 4 Pro](/product/dji-mini-4-pro) remains an excellent value choice, and the [DJI Mini 4K](/product/dji-mini-4k) is the budget entry. All three sit under the CASA recreational exemption for drones below 250 g, though standard operating conditions still apply (120 m maximum height, visual line of sight, and 30 m from other people).',
      { h2: 'Easy flyers: DJI Lito, Neo 2 and Flip' },
      'If you want something simple, the [DJI Lito 1](/product/dji-lito-1) and [Lito X1](/product/dji-lito-x1) are easy, sub-249 g camera drones. The [DJI Neo 2](/product/dji-neo-2-drone-only) is a palm-sized selfie drone and the [DJI Flip](/product/dji-flip-dji-rc-n3) is a foldable travel drone. Read the [DJI Neo 2 vs Flip vs Mini 4 Pro comparison](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) or our guide to the [best drones for beginners](/blog/best-drones-for-beginners-australia).',
      { h2: 'Step up: DJI Air 3S' },
      'The [DJI Air 3S](/product/dji-air-3s-dji-rc-n3) steps up to a larger foldable airframe with a 1-inch 50 MP wide camera and a 48 MP medium tele camera, 4K video up to 120 fps and up to 45 minutes of flight. It is offered as a standalone drone, a Fly More Combo and a combo with the RC 2 controller, and suits creators who want more capability than a Mini while staying portable.',
      { h2: 'Professional cameras: Mavic 4 Pro, Mavic 3 Pro and Inspire 3' },
      'For professional photo and video work, the [DJI Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2) leads with a 100 MP 4/3 Hasselblad main camera, two tele cameras, a rotating gimbal and up to 51 minutes of flight. The [DJI Mavic 3 Pro](/product/dji-mavic-3-pro) remains a flagship triple-camera option, available standalone or as a Fly More Combo with the DJI RC or RC Pro. At the top end, the [DJI Inspire 3](/product/dji-inspire-3) is a dedicated cinema platform with a full-frame 8K camera and dual-operator control.',
      { h2: 'Accessories worth buying' },
      'Spare [batteries](/category/batteries/drone-batteries), a [charging hub](/category/batteries/charging-hubs), [ND filters and lenses](/category/batteries/filters-and-lenses) and a [bag](/category/batteries/bags-and-covers) turn a drone into a complete kit. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to match parts to your model.',
      { h2: 'Fly More Combo prices' },
      { table: {
        head: ['Kit', 'Price (AUD)'],
        rows: [
          ['[Mini 5 Pro Fly More Combo with RC-N3](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3)', '$1,419'],
          ['[Mini 4 Pro Fly More Combo](/product/dji-mini-4-pro-fly-more-combo)', '$1,449'],
          ['[Air 3S Fly More Combo with RC-N3](/product/dji-air-3s-fly-more-combo-dji-rc-n3)', '$2,129'],
          ['[Mavic 3 Pro Fly More Combo with DJI RC](/product/dji-mavic-3-pro-fly-more-combo-dji-rc)', '$3,779'],
          ['[Mavic 4 Pro Fly More Combo with RC 2](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2)', '$4,039'],
          ['[Inspire 3 (aircraft)](/product/dji-inspire-3)', '$20,469']
        ]
      } },
      'A combo adds the batteries and accessories most owners buy within weeks. The Air 3S Fly More Combo with RC-N3 is $430 above the Air 3S with RC-N3 ($2,129 against $1,699), and our listing includes extra batteries, a charging hub and a bag. Two spare batteries ($219 each) and the Air 3 series hub ($129) bought separately come to $567, so check on the product page how many batteries the combo holds before you compare.',
      { h2: 'Before you buy' },
      'Consider battery needs, controller preference, how portable the kit needs to be and whether your flying is recreational or commercial. Commercial operators have extra CASA obligations; see our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide). If you are unsure which package suits you, [contact us](/contact) and we will help you choose.',
      { faq: [
        { q: 'Which DJI drone is best for most people?', a: 'For most buyers the DJI Mini 4 Pro or DJI Mini 5 Pro offers the best mix of image quality, portability and price. The DJI Air 3S suits creators who want a bigger camera and longer flights.' },
        { q: 'Do I need a licence to fly a DJI drone in Australia?', a: 'Recreational flying under 250 g does not need registration or a licence, but standard operating conditions apply. Commercial work has additional CASA requirements, so check the CASA website.' },
        { q: 'Do your drones come with Australian warranty and free shipping?', a: 'Yes. Our drones are genuine Australian stock with Australian Consumer Law guarantees, and shipping is free across Australia.' },
        { q: 'Which DJI drone in this guide has the longest rated flight time?', a: 'With standard batteries the Mavic 4 Pro leads at 51 minutes, then the Air 3S at 45 minutes. The Mini 5 Pro is rated for 52 minutes with its Plus battery, which also adds weight.' },
        { q: 'How much more is the Mini 5 Pro than the Mini 4 Pro?', a: 'On our listed prices the Mini 5 Pro with RC-N3 is $170 above the Mini 4 Pro and has a 1-inch 50 MP sensor against a 1/1.3-inch 48 MP sensor. Check the controller in each listing, because it can differ.' },
        { q: 'Does the Mini 5 Pro stay under 250 g?', a: 'DJI lists its takeoff weight as 249.9 g with a tolerance of 4 g, so it sits right at the limit. Check the weight rules for where you fly.' }
      ] }
    ],
    targetKeywords: ['drone for sale', 'drone sales', 'dji drones for sale', 'dji drone for sale', 'dji mini 4 pro']
  },
  {
    id: 'post-2',
    image: '/images/blog-enterprise-drones-guide.webp',
    imageAlt: 'Enterprise drone flying over open land on an inspection job',
    slug: 'enterprise-drones-matrice-mavic-3-enterprise-guide',
    intent: 'commercial',
    title: 'Enterprise Drones in Australia: Matrice, Mavic 3 Enterprise and Phantom 4',
    metaTitle: 'Enterprise Drones Australia: Matrice & Mavic 3 Guide',
    metaDescription: 'How DJI Matrice, Mavic 3 Enterprise, Phantom 4 and Dock systems suit inspection, mapping, surveying and thermal work in Australia, with a comparison table.',
    subtitle: 'Choosing an enterprise drone for inspection, mapping, surveying and thermal work.',
    date: 'August 2026',
    dateISO: '2026-08-01',
    modifiedISO: '2026-11-16',
    readTime: '11 min read',
    author: 'Enterprise Systems Specialist',
    tags: ['Enterprise Drones', 'Thermal Drones', 'Surveying'],
    excerpt: 'A practical overview of the DJI Matrice, Mavic 3 Enterprise and Phantom 4 lines and the kinds of work each is typically chosen for.',
    relatedProducts: ['dji-matrice-4-enterprise', 'dji-matrice-4-thermal', 'dji-mavic-3-enterprise', 'dji-dock-3'],
    content: [
      'Enterprise drones are built for repeatable, data-driven work rather than casual flying: asset inspection, mapping, surveying, public safety and agriculture. This guide compares the DJI enterprise drones we supply in Australia and the kinds of work each is chosen for. Whether you want a thermal imaging drone, commercial drones for sale for surveying, or you have been searching for drone mapping near me, owning the aircraft may make sense if you have repeat work.',
      { h2: 'What makes a drone an enterprise drone?' },
      { ul: [
        '**Payloads.** Wide, zoom and thermal cameras, a laser rangefinder or interchangeable payloads.',
        '**Positioning.** RTK and survey-grade positioning for repeatable, accurate data.',
        '**Durability and support.** Weather ratings, care plans and spare parts.',
        '**Workflow.** Software, docks and fleet tools that fit into an operation.'
      ] },
      { h2: 'Enterprise drones compared' },
      { table: {
        head: ['Model', 'Key cameras', 'Max flight time', 'Weight', 'Typical use'],
        rows: [
          ['[DJI Matrice 4 Enterprise](/product/dji-matrice-4-enterprise)', '4/3 CMOS 20 MP wide, two 48 MP tele cameras, laser rangefinder', 'Up to 49 min', '1,219 g', 'Inspection, mapping, public safety'],
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '640×512 thermal plus three 48 MP cameras', 'Up to 49 min', '1,219 g', 'Thermal inspection, search and rescue'],
          ['[DJI Matrice 30T](/product/dji-matrice-30t)', '640×512 radiometric thermal, 48 MP zoom', 'Up to 41 min', 'About 3.77 kg', 'Rugged, IP55 operations'],
          ['[DJI Mavic 3 Enterprise](/product/dji-mavic-3-enterprise)', '4/3 20 MP mechanical shutter, 56× hybrid zoom tele', 'Up to 45 min', '915 g', 'Portable mapping and inspection'],
          ['[DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal)', '640×512 thermal, 56× zoom', 'Up to 45 min', '920 g', 'Portable thermal work'],
          ['[DJI Phantom 4 Pro RTK SE](/product/dji-phantom-4-pro-rtk-se)', '1-inch 20 MP, centimetre-level RTK', 'About 30 min', '1,391 g', 'Surveying and mapping']
        ]
      } },
      { h2: 'Published flight and camera specifications' },
      'The table above gives the headline figures. These two tables add the operating limits and camera details from the DJI specification pages, which matter when you plan work in wind, cold or at distance.',
      { table: {
        head: ['Series', 'Max flight time', 'Wind limit', 'Operating temperature', 'RTK accuracy (RTK Fix)', 'Transmission (FCC / CE)'],
        rows: [
          ['Matrice 4 series', '49 min (46 min with low-noise propellers)', '12 m/s, takeoff and landing only', '-10 to 40°C', '1 cm + 1 ppm horizontal, 1.5 cm + 1 ppm vertical', '25 km / 12 km'],
          ['Mavic 3 Enterprise series', '45 min (36 min with the EU C1 battery and low-noise propellers)', '12 m/s, takeoff and landing only', '-10 to 40°C', '1 cm + 1 ppm horizontal, 1.5 cm + 1 ppm vertical', '15 km / 8 km']
        ]
      } },
      { table: {
        head: ['Model', 'Wide camera', 'Tele camera', 'Thermal camera'],
        rows: [
          ['Matrice 4E', '4/3 CMOS, 20 MP (5280×3956)', '70 mm equivalent 48 MP and 168 mm equivalent 48 MP', 'None'],
          ['Matrice 4T', '1/1.3-inch CMOS, 48 MP (8064×6048)', '70 mm equivalent 48 MP and 168 mm equivalent 48 MP', '640×512 uncooled VOx, 1280×1024 video with super resolution, plus a near-infrared light'],
          ['Mavic 3 Enterprise', '4/3 CMOS, 20 MP, mechanical shutter 8 to 1/2000 s', '1/2-inch CMOS, 12 MP', 'None'],
          ['Mavic 3 Thermal', '1/2-inch CMOS, 48 MP (8000×6000)', '1/2-inch CMOS, 12 MP', '640×512']
        ]
      } },
      'Both Matrice 4 models also carry a laser rangefinder that DJI lists at up to 1,800 m on a 20% reflectivity target. The DJI specification pages list no ingress protection rating for the Matrice 4 series aircraft or the Mavic 3 Enterprise, so if you work in rain or dust, compare the weather rating on the [Matrice 30T](/product/dji-matrice-30t) before you buy.',
      { h2: 'What each starting point costs' },
      'This table lists our current prices, so you can see what a thermal camera, a combo or a dock adds. Prices are in Australian dollars.',
      { table: {
        head: ['Aircraft or system', 'Price (AUD)', 'What the price tells you'],
        rows: [
          ['[Mavic 3 Enterprise](/product/dji-mavic-3-enterprise)', '$6,049', 'Portable aircraft with a 4/3 mechanical-shutter camera'],
          ['[Mavic 3 Thermal](/product/dji-mavic-3-thermal)', '$8,249', 'The thermal camera adds $2,200 over the Enterprise model'],
          ['[Matrice 4 Enterprise](/product/dji-matrice-4-enterprise)', '$7,395', '168 mm equivalent tele camera and a rangefinder to 1,800 m'],
          ['[Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '$10,159', 'The thermal camera adds $2,764 over the Enterprise model'],
          ['[Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo)', '$8,360', 'The combo adds $965 to the aircraft price'],
          ['[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', '$11,248', 'The combo adds $1,089 to the aircraft price'],
          ['[Matrice 30T](/product/dji-matrice-30t)', '$14,917', 'IP55 rugged aircraft with a radiometric thermal camera'],
          ['[Phantom 4 Pro RTK SE](/product/dji-phantom-4-pro-rtk-se)', '$5,700', 'Complete aircraft with RTK positioning and a mechanical shutter'],
          ['[DJI Dock 3](/product/dji-dock-3)', '$19,999', 'The dock only: it runs the Matrice 4D series, which is priced separately'],
          ['[Dock 3 Thermal Package](/product/dji-dock-3-thermal-package)', '$34,278', 'Dock and thermal aircraft bundled'],
          ['[Matrice 4 battery](/product/dji-matrice-4-battery)', '$280', 'A spare pack for longer days']
        ]
      } },
      'Check the product page for what each combo contains before you compare, because a combo that includes extra batteries or a care plan changes the real cost of a day in the field.',
      { h2: 'DJI Matrice 4 series: the modern all-rounder' },
      'The DJI Matrice 4 series is the first stop for most new enterprise buyers. The [Matrice 4 Enterprise](/product/dji-matrice-4-enterprise) pairs a 4/3 CMOS mechanical-shutter wide camera with 48 MP medium tele and tele cameras and a laser rangefinder, while the [Matrice 4 Thermal](/product/dji-matrice-4-thermal) adds a 640×512 thermal camera. Both fly for up to 49 minutes at 1,219 g. See the [Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo) and [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo), and browse all [DJI Matrice](/category/enterprise-drones/dji-matrice) aircraft.',
      { h2: 'DJI Matrice 30 series: built for tough conditions' },
      'The [DJI Matrice 30](/product/dji-matrice-30) and [Matrice 30T](/product/dji-matrice-30t) are aimed at industrial and public-safety operators who work in rain, dust and wind. The 30T carries a radiometric thermal camera and is rated IP55. Both are available in Worry-Free combos, for example the [Matrice 30T Worry-Free Plus Combo](/product/matrice-30t-worry-free-plus-combo).',
      { h2: 'DJI Mavic 3 Enterprise family: compact and portable' },
      'The [DJI Mavic 3 Enterprise](/product/dji-mavic-3-enterprise) and [Mavic 3 Thermal](/product/dji-mavic-3-thermal) offer a portable enterprise platform that folds small and flies for up to 45 minutes. The [Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) adds four 5 MP multispectral cameras for crop monitoring and agronomy. See the whole [Mavic 3 Enterprise range](/category/enterprise-drones/dji-mavic-3-enterprise).',
      { h2: 'DJI Phantom 4: surveying workhorse' },
      'The [DJI Phantom 4 Pro RTK SE](/product/dji-phantom-4-pro-rtk-se) and the [Phantom 4 Multispectral](/product/dji-phantom-4-multispectral) remain a common choice for surveying and precision agriculture workflows, with centimetre-level RTK positioning and a mechanical shutter on the survey model.',
      { h2: 'Automate with DJI Dock' },
      'For repeat inspections, the [DJI Dock 3](/product/dji-dock-3) launches, lands and recharges an aircraft without an operator on site. It works with the Matrice 4D series, and the [Dock 3 Survey Package](/product/dji-dock-3-survey-package) and [Thermal Package](/product/dji-dock-3-thermal-package) bundle the dock for mapping and thermal work. See [DJI Dock](/category/enterprise-drones/dji-dock) and the older [DJI Dock 2](/product/dji-dock-2).',
      'Plan the site before you buy a dock. DJI lists the Dock 3 at 55 kg without the aircraft and a 10 km maximum operating radius. The dock is rated IP56 and its aircraft IP55, and the dock operates from -30 to 50°C, with a landing wind limit of 12 m/s. It needs mains power (100 to 240 V AC, up to 800 W) and a network connection: Ethernet, or 4G with the DJI Cellular Dongle 2, which is sold separately. DJI lists 27 minutes to charge the aircraft from 15% to 95%.',
      { h2: 'Payloads, batteries and accessories' },
      'Enterprise aircraft are only as useful as their kit. Browse [enterprise accessories](/category/enterprise-drones/enterprise-accessories), [Zenmuse cameras](/category/cameras-sensors/dji-zenmuse-cameras), [LiDAR sensors](/category/cameras-sensors/lidar-sensors) and [thermal cameras](/category/cameras-sensors/thermal-cameras). Read our [thermal drones guide](/blog/thermal-drones-australia-guide) and the [LiDAR vs photogrammetry guide](/blog/lidar-vs-photogrammetry-drone-mapping-australia) to choose a payload. For specific inspection work, see our guides to [roof and building inspection](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices) and [power line inspection](/blog/buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices). For the thermal Matrice on its own, see our [DJI Matrice 4T price and setup guide](/blog/buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost), and for bare LiDAR sensors see our [Livox LiDAR buying guide](/blog/buy-livox-lidar-australia-avia-2-vs-avia-tele-15-mid-70-mid-360s-prices). For heavy cargo, see our [DJI FlyCart delivery drone guide](/blog/buy-dji-flycart-100-vs-flycart-30-australia-price-delivery-drone-payload-150-kg-limit). For mapping and surveying, see our [survey drone buying guide](/blog/buy-survey-drone-australia-photogrammetry-mavic-3-enterprise-matrice-4e-zenmuse-p1-prices).',
      { h2: 'Which aircraft for which job' },
      { table: {
        head: ['Job', 'Start with', 'Why'],
        rows: [
          ['Facade, roof or tower inspection from a distance', 'Matrice 4 Enterprise', '168 mm equivalent tele camera and a rangefinder to 1,800 m'],
          ['Thermal inspection and search work, day or night', 'Matrice 4 Thermal', '640×512 thermal camera and a near-infrared light'],
          ['Portable mapping and site records', 'Mavic 3 Enterprise', '4/3 sensor with a mechanical shutter and RTK'],
          ['Portable thermal checks', 'Mavic 3 Thermal', 'Folds small and flies for up to 45 minutes'],
          ['Work in rain and dust', 'Matrice 30T', 'IP55 rating and a radiometric thermal camera'],
          ['Survey with RTK positioning', 'Phantom 4 Pro RTK SE', 'Centimetre-level RTK and a mechanical shutter'],
          ['Repeat inspections of the same site', 'Dock 3', 'Launches, lands and recharges without a person on site']
        ]
      } },
      { h2: 'How to compare enterprise drones' },
      'Start with the job, not the aircraft. Decide whether you need thermal imaging, a laser rangefinder, a mapping camera or a payload you can swap. Then compare positioning accuracy (RTK), weather rating, flight time, the software you will use and the care and training that come with the aircraft. Tell us the work you do and the sites you fly, and we will match the aircraft, payloads and accessories to your operation.',
      { h2: 'CASA obligations and getting a quote' },
      'Stock and lead times can change quickly on enterprise models. Use our [quote form](/quote) to confirm availability, discuss accessories such as spare batteries and talk through the best fit for your operation. Commercial operators should also confirm their CASA obligations, including accreditation or a ReOC where required, before flying for hire.',
      { faq: [
        { q: 'What is the best DJI enterprise drone for inspection?', a: 'For most teams the DJI Matrice 4 Enterprise or Matrice 4 Thermal is the best all-rounder. The Matrice 30T suits harsh conditions, and the Mavic 3 Enterprise suits portable work.' },
        { q: 'Do I need a licence to fly an enterprise drone commercially?', a: 'Commercial flying has CASA requirements that depend on the aircraft weight and the work. Check the CASA website, and tell us your use case so we can point you to the right setup.' },
        { q: 'How do I buy an enterprise drone from you?', a: 'Enterprise products are supplied by quote. Send a quote request, and a specialist replies with pricing, availability and delivery, usually within one business day.' },
        { q: 'How windy can an enterprise drone fly?', a: 'DJI lists 12 m/s for takeoff and landing on the Matrice 4 series and the Mavic 3 Enterprise series. Check the flight manual for in-flight limits and plan around gusts, not only the average wind.' },
        { q: 'How much more does a thermal version cost?', a: 'At our listed prices the Matrice 4 Thermal is $2,764 more than the Matrice 4 Enterprise, and the Mavic 3 Thermal is $2,200 more than the Mavic 3 Enterprise.' },
        { q: 'What does a DJI Dock 3 need on site?', a: 'Mains power of 100 to 240 V AC (up to 800 W) and a network connection by Ethernet or by 4G with the DJI Cellular Dongle 2, which is sold separately. The dock weighs 55 kg without the aircraft.' }
      ] }
    ],
    targetKeywords: ['dji enterprise drones', 'dji matrice', 'thermal drone', 'thermal imaging drone', 'commercial drones for sale', 'drone mapping near me']
  },
  {
    id: 'post-3',
    image: '/images/blog-agricultural-spraying-guide.webp',
    imageAlt: 'Agricultural spraying drone flying over crop rows',
    slug: 'agricultural-spraying-drones-australia-guide',
    intent: 'commercial',
    title: 'Agricultural Spraying Drones in Australia: What to Know Before You Buy',
    metaTitle: 'Agricultural Spraying Drones Australia: Buyer Guide',
    metaDescription: 'How to choose an agricultural spraying drone in Australia: DJI Agras T25P, T50, T70P and T100 compared, plus batteries, generators and CASA rules.',
    subtitle: 'An introduction to spraying drones and multispectral crop monitoring for Australian farms.',
    date: 'July 2026',
    dateISO: '2026-07-01',
    modifiedISO: '2026-11-16',
    readTime: '11 min read',
    author: 'Agriculture Systems Lead',
    tags: ['Spraying Drones', 'Agriculture', 'Multispectral'],
    excerpt: 'Spraying drones are changing how Australian growers cover paddocks and orchards. Here is what to consider when choosing a system.',
    relatedProducts: ['dji-agras-t25p', 'dji-agras-t50', 'dji-agras-t70p', 'dji-agras-t100'],
    content: [
      'Agricultural spraying drones let growers apply products to crops quickly and accurately, including on terrain that is difficult to cover with ground machinery. This guide explains what to look for in a spraying drone and compares the DJI Agras range with the other systems we supply in Australia. Whether you are shopping for a compact spray drone, a heavy-lift drone sprayer or a full crop spraying drone system, the same checks apply across agricultural drones.',
      { h2: 'What to consider before you buy a spraying drone' },
      { ul: [
        '**Tank size and flow rate.** Larger tanks mean fewer refills but a bigger investment. Match the system to the size of your property.',
        '**Spreading as well as spraying.** Some Agras models also spread granules such as seed and fertiliser.',
        '**Batteries and charging.** Heavy aircraft need several large batteries and a fast charging plan.',
        '**A generator.** In the field, a generator keeps chargers running.',
        '**Operator workflow.** Foldable aircraft that one person can carry suit smaller farms; larger aircraft suit contractors.'
      ] },
      { h2: 'DJI Agras spraying drones compared' },
      { table: {
        head: ['Model', 'Spraying', 'Spreading', 'Notes'],
        rows: [
          ['[DJI Agras T25P](/product/dji-agras-t25p)', '20 kg payload', '25 kg payload', 'Foldable, solo-operator friendly, quad-antenna O4'],
          ['[DJI Agras T50](/product/dji-agras-t50)', '40 kg payload, 16 L/min', '50 kg payload, 108 kg/min', '2 km O3 transmission'],
          ['[DJI Agras T70P](/product/dji-agras-t70p)', '70 L tank, 30 L/min', '100 L tank, 400 kg/min', 'Lifting up to 65 kg, max operation speed 20 m/s'],
          ['[DJI Agras T100](/product/dji-agras-t100)', '100 L tank, 30 L/min (40 L/min with optional 4 nozzles)', '150 L tank, 400 kg/min', 'Lifting up to 100 kg, LiDAR, penta-vision and radar sensing']
        ]
      } },
      { h2: 'What DJI publishes for each Agras model' },
      'The figures below come from the DJI specification page for each aircraft, so you can compare like with like before you ask for a quote. Spray width is measured with the aircraft 3 m above the crop on the T25P and T50, and flow rates depend on how many nozzles are fitted.',
      { table: {
        head: ['Model', 'Spray tank', 'Max flow rate', 'Spray width', 'Droplet size'],
        rows: [
          ['[Agras T25P](/product/dji-agras-t25p)', '20 L', '16 L/min (2 nozzles), 24 L/min (4 nozzles)', '4 to 7 m', '50 to 500 µm'],
          ['[Agras T50](/product/dji-agras-t50)', '40 L', '16 L/min (2 sprinklers), 24 L/min (4 sprinklers)', '4 to 11 m', '50 to 500 µm'],
          ['[Agras T70P](/product/dji-agras-t70p)', '70 L', '30 L/min (2 sprays), 40 L/min (4 sprays, optional)', '4 to 11 m', '50 to 500 µm'],
          ['[Agras T100](/product/dji-agras-t100)', '100 L', '30 L/min (2 nozzles), 40 L/min (4 nozzles, optional)', '5 to 13 m, depending on the scene', 'Not listed']
        ]
      } },
      { table: {
        head: ['Model', 'Spreading tank', 'Spread width', 'Battery', 'Charge time per battery'],
        rows: [
          ['T25P', '30 L', '3 to 8 m', 'DB800, 15,500 mAh', '9 to 12 min'],
          ['T50', '75 L', '8 m', 'DB1560, 30,000 mAh', '9 to 12 min'],
          ['T70P', '100 L', '3 to 10 m', 'DB1580 (30,000 mAh) or DB2160 (41,000 mAh)', '7 to 8 min (DB1580), 8 to 9 min (DB2160)'],
          ['T100', '150 L', '3 to 10 m', 'DB2160 or DB2212, 41,000 mAh', '8 to 9 min (DB2160)']
        ]
      } },
      'DJI quotes the charge times from 30% to 95% on the T25P, T70P and T100 pages, with the matching DJI charger or generator. DJI lists a wind limit of 6 m/s for all four aircraft (under 6 m/s on the T25P, T70P and T100), so the forecast decides the spray window as much as the aircraft does. The T25P, T70P and T100 pages list obstacle sensing out to 60 m under DJI Safety System 3.0.',
      { h2: 'What the aircraft cost per litre of tank' },
      'Tank size is the quickest way to compare value. This table divides the listed price of each aircraft by its spray tank.',
      { table: {
        head: ['Model', 'Price (AUD)', 'Spray tank', 'Aircraft price per litre of tank'],
        rows: [
          ['[Agras T25P](/product/dji-agras-t25p)', '$17,530', '20 L', 'about $877'],
          ['[Agras T50](/product/dji-agras-t50)', '$21,999', '40 L', 'about $550'],
          ['[Agras T70P](/product/dji-agras-t70p)', '$20,380', '70 L', 'about $291'],
          ['[Agras T100](/product/dji-agras-t100)', '$30,380', '100 L', 'about $304']
        ]
      } },
      'On our listed prices the T70P gives the most tank for the money and the T100 is close behind. The T25P costs the most per litre, but it is the compact, foldable choice for one operator. These are aircraft prices only, so ask which batteries and charger your package includes before you compare quotes.',
      { h2: 'DJI Agras T25P: the compact choice' },
      'The [DJI Agras T25P](/product/dji-agras-t25p) is foldable and designed so a single operator can handle it, with a 20 kg spraying payload and a 25 kg spreading payload. It suits smaller properties, orchards and operators who need to move between blocks.',
      { h2: 'DJI Agras T50 and T70P: the mid-size workhorses' },
      'The [DJI Agras T50](/product/dji-agras-t50) carries a 40 kg spraying payload and a 50 kg spreading payload, and the [T70P](/product/dji-agras-t70p) steps up to a 70 L spraying tank and a 100 L spreading tank. Both suit farms and contractors who cover larger areas. Add the [T50 atomized sprinkler package](/product/dji-agras-t50-atomized-sprinkler-package) or [T50 spreading system](/product/dji-agras-t50-spreading-system) to match your work.',
      { h2: 'DJI Agras T100: the heavy-lift flagship' },
      'The [DJI Agras T100](/product/dji-agras-t100) has a 100 L spraying tank, a 150 L spreading tank and can lift up to 100 kg, with LiDAR, penta-vision and millimetre-wave radar for obstacle sensing. It is aimed at large operations and contractors. See the [T100 mist nozzle package](/product/dji-agras-t100-mist-nozzle-package) and [T100 lift system kit](/product/dji-agras-t100-lift-system-kit).',
      { h2: 'XAG and BROUAV sprayers' },
      'We also supply the [XAG P30](/product/xag-p30-spraying-drone) and the BROUAV [D30L-8](/product/brouav-d30l-8-spraying-drone), [D52L-8](/product/brouav-d52l-8-spraying-drone) and [D72L-8](/product/brouav-d72l-8-spraying-drone) spraying drones for operators who want a different size or price point. Browse all [spraying drones](/category/spraying-drones/spraying-drones).',
      { h2: 'How many hectares does one tank cover?' },
      'The label of the product you apply sets the application rate in litres per hectare, so the sums below use example rates only. Divide the tank volume by the rate to see the area one load treats.',
      { table: {
        head: ['Tank', 'At 10 L/ha', 'At 15 L/ha', 'At 20 L/ha', 'At 30 L/ha'],
        rows: [
          ['20 L (T25P)', '2.0 ha', '1.3 ha', '1.0 ha', '0.7 ha'],
          ['40 L (T50)', '4.0 ha', '2.7 ha', '2.0 ha', '1.3 ha'],
          ['70 L (T70P)', '7.0 ha', '4.7 ha', '3.5 ha', '2.3 ha'],
          ['100 L (T100)', '10.0 ha', '6.7 ha', '5.0 ha', '3.3 ha']
        ]
      } },
      'A 40 ha paddock at 15 L/ha needs 600 L of mixed product, which is 30 loads with the T25P, 15 with the T50, 9 with the T70P and 6 with the T100. At full flow a tank empties quickly: 20 L at 24 L/min lasts about 50 seconds and 100 L at 40 L/min lasts 2.5 minutes. In practice the day is limited by how fast you can refill and swap batteries. DJI lists 7 to 12 minutes to charge one battery, so plan enough batteries to keep one aircraft flying while the others charge.',
      { h2: 'Batteries, chargers, generators and nozzles' },
      'Plan the whole system, not just the aircraft. See the Agras [batteries](/product/dji-agras-db1560-intelligent-flight-battery), the [C10000 power supply](/product/dji-c10000-intelligent-power-supply), the [D14000iE generator](/product/dji-d14000ie-multifunctional-inverter-generator) and the [spraying drone accessories](/category/spraying-drones/spraying-drone-accessories). Our [quote form](/quote) bundles batteries, a charger and set-up for your property.',
      { table: {
        head: ['Item', 'Price (AUD)', 'Used with'],
        rows: [
          ['[DB800 battery](/product/dji-agras-db800-intelligent-flight-battery)', '$3,190', 'Agras T25P'],
          ['[DB1560 battery](/product/dji-agras-db1560-intelligent-flight-battery)', '$3,850', 'Agras T50'],
          ['[DB2160 battery](/product/dji-agras-db2160-intelligent-flight-battery)', '$4,080', 'Agras T70P and T100'],
          ['[C8000 battery station](/product/dji-c8000-intelligent-battery-station)', '$2,310', 'DB800 charging for the T25P'],
          ['[C10000 power supply](/product/dji-c10000-intelligent-power-supply)', '$2,310', 'DB1560 charging for the T50'],
          ['[C12000 power supply](/product/dji-c12000-intelligent-power-supply)', '$2,380', 'T70P and T100 charging'],
          ['[D14000iE generator](/product/dji-d14000ie-multifunctional-inverter-generator)', '$5,190', 'Field charging for the T70P and T100']
        ]
      } },
      'Batteries are a large share of the running cost, because a day of work needs several packs. Price the battery set and the charger as part of the system before you choose the aircraft.',
      { h2: 'Monitor crops with multispectral drones' },
      'Spraying is more effective when you know where to spray. The [DJI Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) and the [multispectral cameras](/category/cameras-sensors/multispectral-cameras) we supply measure crop health from the air, and [DJI Terra Agriculture](/product/dji-terra-agriculture-1-year-3-devices) processes the data into prescription maps.',
      { h2: 'Set-up, training and running costs' },
      'Budget beyond the aircraft. A spraying system needs several batteries, a fast charger or power supply, a generator for the field, spare nozzles or spreader parts and time to learn the flight and spray settings. Train every operator before the busy season, keep a maintenance routine for nozzles, pumps and filters, and plan for battery wear over time. We can quote the aircraft, batteries, charger and set-up together so the whole system works from day one. Our [drone weed spraying buying guide](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost) puts prices on two complete setups. Buying the compact aircraft? See our [DJI Agras T25P price and setup guide](/blog/buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone) the [DJI Agras T50 price and setup guide](/blog/buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading) the [DJI Agras T70P price and setup guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading) or, for the largest aircraft, the [DJI Agras T100 price and setup guide](/blog/buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading). To compare all four Agras sizes side by side, see our [spray drone buying guide](/blog/buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost).',
      { h2: 'A quick buying checklist' },
      { ul: [
        'How many hectares do you need to cover in a day, and how often?',
        'Do you spray only, or also spread seed and fertiliser?',
        'How many batteries and what charging power do you need to keep working?',
        'Will one person carry and run the aircraft, or is a crew available?',
        'Do you hold the CASA accreditation and chemical licences your work requires?'
      ] },
      { h2: 'CASA and chemical-use rules' },
      'Commercial spraying has CASA requirements and chemical-use rules that vary by state. Confirm your accreditation, any ReOC you need and local regulations before you operate, and keep records of what you apply. For broader enterprise options, read our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide).',
      'Weight matters under CASA rules, which group aircraft by weight up to 150 kg for medium aircraft. DJI lists the T100 maximum takeoff weight for spraying as 175 kg in standard markets and 149.9 kg for Australia and Turkey, so a figure quoted from an overseas review may not match the Australian listing. Ask us for the payload limit of the exact aircraft you order. Chemical use is regulated by each state on top of CASA, and some states require a separate chemical rating or licence, so confirm yours with your state agriculture department before the first job.',
      { faq: [
        { q: 'Which DJI Agras is best for a small farm?', a: 'The DJI Agras T25P is the most practical for small properties and orchards: it folds and one operator can handle it. Larger farms and contractors move up to the T50, T70P or T100.' },
        { q: 'Can the DJI Agras spread seed and fertiliser?', a: 'Yes. The Agras range carries spreading systems for granules as well as spraying systems, with payload sizes that depend on the model.' },
        { q: 'What else do I need besides the drone?', a: 'Plan for spare batteries, a fast charger or power supply, a generator for the field and the right nozzle or spreader package. We can quote the whole system.' },
        { q: 'How many hectares does one spray drone tank cover?', a: 'Divide the tank volume by the application rate on the product label. At an example rate of 15 L/ha, a 40 L Agras T50 tank treats about 2.7 ha and a 100 L Agras T100 tank about 6.7 ha.' },
        { q: 'How windy is too windy for a spray drone?', a: 'DJI lists a wind limit of 6 m/s for the Agras T25P, T50, T70P and T100. Spray drift is also governed by the product label, so check the label as well as the forecast.' },
        { q: 'Which Agras has the lowest aircraft price per litre of tank?', a: 'On our listed prices the Agras T70P, at about $291 per litre of tank for the aircraft alone, followed by the T100 at about $304. Batteries and chargers are extra unless your package includes them.' }
      ] }
    ],
    targetKeywords: ['agricultural drones', 'crop spraying drone', 'multispectral drone']
  },
  {
    id: 'post-17',
    slug: 'buy-dji-mini-5-pro-australia-combos-prices',
    intent: 'transactional',
    title: `DJI Mini 5 Pro Price in Australia: Which Combo to Choose, What It Costs and What to Add`,
    metaTitle: `DJI Mini 5 Pro Price in Australia: From $1,119, All Combos`,
    metaDescription: `Buying the DJI Mini 5 Pro in Australia? Compare the RC-N3, Fly More and Plus combos with AUD prices from $1,119, spare batteries and free express shipping.`,
    subtitle: `Four ways to buy the 1-inch, sub-250 g camera drone, with the price of each and the spares worth ordering on day one.`,
    date: 'October 2026',
    dateISO: '2026-10-27',
    modifiedISO: '2026-10-27',
    readTime: '8 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Mini 5 Pro', 'Buying Guide', 'Camera Drones'],
    excerpt: `The DJI Mini 5 Pro comes in four packages from $1,119 to $1,799. We compare each combo, explain the 250 g rule and list the spares to buy with it.`,
    image: '/images/blog-mini-5-pro-buying-guide.webp',
    imageAlt: `DJI Mini 5 Pro with the RC-N3 and the Fly More Combo with the DJI RC 2`,
    relatedProducts: ['dji-mini-5-pro-dji-rc-n3', 'dji-mini-5-pro-fly-more-combo-dji-rc-n3', 'dji-mini-5-pro-fly-more-combo-dji-rc-2', 'dji-mini-5-pro-fly-more-combo-plus-dji-rc-2'],
    content: [
      `The DJI Mini 5 Pro is the drone most Australians ask for when they want near-professional pictures from an aircraft that is easy to carry and simple to fly. Searches for the DJI Mini Pro 5 and the wider DJI Mini Pro range show how many buyers are comparing it right now, and the decision is not only about the aircraft. There are four ways to buy it, each at a different price, and the right one depends on how long you fly, what screen you want and how much you care about staying under 250 g. This guide explains what each package includes, what it costs in Australian dollars, which pilot it suits and which spares to add so the first shoot does not end early. You can check the specifications in this guide on DJI's official page for the [DJI Mini 5 Pro](https://www.dji.com/global/mini-5-pro/specs).`,
      { h2: `What you are buying: the DJI Mini 5 Pro at a glance` },
      `The Mini 5 Pro puts a 1-inch CMOS sensor with 50 MP of resolution into a drone that weighs under 250 g, about 249.9 g with the standard battery. That is the largest camera DJI has fitted to a Mini, and for a miniature drone it is a serious amount of image quality. The lens is a 24 mm equivalent with an f/1.8 aperture and an 84° field of view, flight time is up to 36 minutes on the standard battery, and obstacle sensing is omnidirectional, so the aircraft watches in every direction while it flies. Those four facts explain why it sells to travellers, landscape shooters, real estate photographers and social creators alike.`,
      { ul: [
        `**Camera:** 1-inch CMOS, 50 MP, 24 mm equivalent, f/1.8, 84° field of view.`,
        `**Weight:** under 250 g (about 249.9 g) with the standard battery.`,
        `**Flight time:** up to 36 minutes per standard battery.`,
        `**Safety:** omnidirectional obstacle sensing.`,
        `**Controllers:** the DJI RC-N3, which uses your smartphone as the screen, or the DJI RC 2, which has a screen built in.`
      ] },
      { h2: `Four ways to buy the DJI Mini 5 Pro` },
      `Every package uses the same aircraft and the same camera. What changes is the controller, the amount of battery power and the price. Here is how the four packages compare. To see where it ranks, read our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography). To compare it with the Mini 4 Pro and Mini 3, read our guide to [which DJI Mini to buy](/blog/which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time). For what the RC 2 saves inside the Mini 5 Pro package, see our [DJI RC 2 price guide](/blog/buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings).`,
      { table: {
        head: ['Package', 'Controller', 'What is included', 'Price (AUD)'],
        rows: [
          ['[DJI Mini 5 Pro (RC-N3)](/product/dji-mini-5-pro-dji-rc-n3)', 'DJI RC-N3, uses your smartphone', 'Aircraft and controller', '$1,119'],
          ['[Fly More Combo (RC-N3)](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3)', 'DJI RC-N3, uses your smartphone', 'Extra batteries and a charging hub', '$1,419'],
          ['[Fly More Combo (RC 2)](/product/dji-mini-5-pro-fly-more-combo-dji-rc-2)', 'DJI RC 2 with built-in screen', 'Extra batteries and a charging hub', '$1,699'],
          ['[Fly More Combo Plus (RC 2)](/product/dji-mini-5-pro-fly-more-combo-plus-dji-rc-2)', 'DJI RC 2 with built-in screen', 'Plus batteries and a charging hub', '$1,799']
        ]
      } },
      { h2: `DJI Mini 5 Pro with the RC-N3: the lowest entry price` },
      `At $1,119 the [DJI Mini 5 Pro with the RC-N3](/product/dji-mini-5-pro-dji-rc-n3) is the cheapest way to own the 1-inch sensor. The RC-N3 is a compact controller without a screen of its own, so it clips your smartphone in place and uses it as the display. That keeps the price down and the kit small, and it works well if you already carry a modern phone and mostly fly short sessions. Choose this package if you want to try the Mini 5 Pro without paying for extras, and plan to add a spare battery later. Be realistic about your flying, though: one battery gives up to 36 minutes, and most shoots use several flights.`,
      { h2: `Fly More Combo with the RC-N3: the value pick` },
      `For most buyers the [Fly More Combo with the RC-N3](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3) at $1,419 is the sensible choice. It adds extra Intelligent Flight Batteries and a charging hub to the same aircraft and controller, so one outing can cover several flights. For $300 more than the basic package you get the spare power and the hub in a single order, instead of buying them one at a time. It suits holiday filmmakers, wedding guests, property photographers and anyone who flies for hours rather than minutes but is happy to use a phone as the screen.`,
      { h2: `Fly More Combo with the RC 2: the complete kit` },
      `If you would rather not mount a phone, the [Fly More Combo with the DJI RC 2](/product/dji-mini-5-pro-fly-more-combo-dji-rc-2) is the complete kit at $1,699. The RC 2 has a bright screen built in, so there is no phone to clip on, no app to open on your own device and a faster set-up in the field. You still get the extra batteries and the charging hub. Shoppers often search for this package as the DJI Mini Pro 5 or the DJI 5 Mini Pro, and this is the full-specification version of that drone. It is the best choice for pilots who want the longest day of flying from a sub-250 g aircraft with the simplest controls.`,
      { h2: `Fly More Combo Plus: maximum flight time, with a catch` },
      `The [Fly More Combo Plus with the RC 2](/product/dji-mini-5-pro-fly-more-combo-plus-dji-rc-2) costs $1,799 and swaps the standard batteries for the larger Plus batteries. They extend flight time, which makes this the endurance package. The catch is weight. With the Plus battery fitted, the Mini 5 Pro is heavier than 250 g, so it no longer sits in the sub-250 g class that makes the standard version so simple to fly. If you buy this package, check the current CASA rules for aircraft over 250 g before your first flight. If staying under 250 g matters more than a longer flight, choose one of the standard-battery combos instead.`,
      { h2: `Which DJI Mini 5 Pro package should you buy?` },
      { ul: [
        `**You want the lowest price:** the [Mini 5 Pro with the RC-N3](/product/dji-mini-5-pro-dji-rc-n3) at $1,119.`,
        `**You fly for hours and use your phone:** the [Fly More Combo with the RC-N3](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3) at $1,419.`,
        `**You want no phone and a bright screen:** the [Fly More Combo with the RC 2](/product/dji-mini-5-pro-fly-more-combo-dji-rc-2) at $1,699.`,
        `**You want maximum endurance and accept the weight:** the [Fly More Combo Plus](/product/dji-mini-5-pro-fly-more-combo-plus-dji-rc-2) at $1,799.`
      ] },
      { h2: `DJI Mini 5 Pro vs DJI Mini 4 Pro` },
      `Many buyers are also looking at the previous model, so here is a straight comparison. Both are sub-250 g camera drones with omnidirectional obstacle sensing, but the newer aircraft carries a bigger sensor and flies a little longer.`,
      { table: {
        head: ['', 'DJI Mini 5 Pro', 'DJI Mini 4 Pro'],
        rows: [
          ['Camera sensor', '1-inch CMOS, 50 MP', '1/1.3-inch CMOS, 48 MP'],
          ['Flight time per standard battery', 'Up to 36 min', 'Up to 34 min'],
          ['Weight class', 'Under 250 g', 'Under 249 g'],
          ['Obstacle sensing', 'Omnidirectional', 'Omnidirectional'],
          ['Fly More Combo', '[From $1,419](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3)', '[$1,449](/product/dji-mini-4-pro-fly-more-combo)']
        ]
      } },
      `If image quality is your priority, the larger 1-inch sensor is the reason to choose the Mini 5 Pro. If you already own a Mini 4 Pro, the batteries and accessories are listed separately for each aircraft, so check the model name before you order. Our guide to [choosing between the Neo 2, Flip and Mini 4 Pro](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) explains how the smaller models fit together.`,
      { h2: `What to add: the spares worth ordering with your Mini 5 Pro` },
      `A few small purchases make the difference between a good first day and a short one. Every item below is listed for the Mini 5 Pro, so you can order it alongside the aircraft.`,
      { ul: [
        `[DJI Mini 5 Pro Intelligent Flight Battery](/product/dji-mini-5-pro-intelligent-flight-battery), $99: the standard battery that keeps the aircraft under 250 g with up to 36 minutes of flight.`,
        `[DJI Mini 5 Pro Intelligent Flight Battery Plus](/product/dji-mini-5-pro-intelligent-flight-battery-plus), $149: the higher-capacity pack for longer flights, with the weight trade-off described above.`,
        `[DJI Mini 5 Pro Two-Way Charging Hub](/product/dji-mini-5-pro-two-way-charging-hub), $69: charges several batteries from one input, useful if you buy the basic package and add spares.`,
        `[DJI Mini 5 Pro Propeller](/product/dji-mini-5-pro-propeller), $19: a spare set keeps the drone flying after a prop strike.`
      ] },
      `Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to look after them so they last.`,
      { h2: `Flying under 250 g in Australia` },
      `The reason the standard Mini 5 Pro is so popular is its weight. At under 250 g it stays in the lightweight class that keeps CASA compliance simple, which is why travellers and first-time owners favour it. That advantage depends on the standard battery. The moment you fit the Plus battery, the aircraft is heavier than 250 g and different rules may apply. Rules also change, so always confirm the current requirements on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our [FAQ on registering a drone and CASA rules](/faq) before you fly. If you plan to use the drone for paid work, check whether you need accreditation as well.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, and we will email your payment details and confirm dispatch. If you are unsure which package suits you, send us a message through the [quote form](/quote) and a specialist will recommend one.`,
      { faq: [
        { q: `How much does the DJI Mini 5 Pro cost in Australia?`, a: `Packages start at $1,119 for the DJI Mini 5 Pro with the RC-N3 controller. The Fly More Combo with the RC-N3 is $1,419, the Fly More Combo with the RC 2 is $1,699 and the Fly More Combo Plus is $1,799. All prices are in Australian dollars with free express shipping.` },
        { q: `Is the DJI Mini 5 Pro under 250 g?`, a: `Yes, with the standard battery it weighs under 250 g, about 249.9 g. With the larger Plus battery fitted the aircraft is heavier than 250 g, so check the current CASA rules before flying.` },
        { q: `Which DJI Mini 5 Pro combo is best?`, a: `For most buyers the Fly More Combo with the RC-N3 is the best value because it adds extra batteries and a charging hub. Choose the RC 2 version if you want a built-in screen instead of using your phone.` },
        { q: `What is the difference between the RC-N3 and the RC 2?`, a: `The RC-N3 uses your smartphone as the screen and keeps the price lower. The RC 2 has a bright screen built in, so you do not need a phone and set-up is faster.` },
        { q: `How long does the DJI Mini 5 Pro fly?`, a: `Up to 36 minutes per standard battery. The Plus battery extends flight time further but makes the aircraft heavier than 250 g.` }
      ] }
    ],
    targetKeywords: ['dji mini pro 5', 'dji mini pro', 'miniature drone', 'dji 5 mini pro']
  },
  {
    id: 'post-18',
    slug: 'buy-dji-mavic-australia-mavic-4-pro-vs-mavic-3-pro',
    intent: 'transactional',
    title: `Buy a DJI Mavic in Australia: Mavic 4 Pro vs Mavic 3 Pro vs Mavic 3 Enterprise`,
    metaTitle: `Buy a DJI Mavic in Australia: 4 Pro vs 3 Pro`,
    metaDescription: `Which DJI Mavic should you buy in Australia? Compare the Mavic 4 Pro, Mavic 3 Pro and Mavic 3 Enterprise with AUD prices, Fly More combos and spares.`,
    subtitle: `The folding Pro-class drones compared by camera, flight time and price, with the combo and spares we recommend for each job.`,
    date: 'October 2026',
    dateISO: '2026-10-27',
    modifiedISO: '2026-10-27',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Mavic', 'Mavic 4 Pro', 'Mavic 3 Pro', 'Buying Guide'],
    excerpt: `Choosing a DJI Mavic in Australia? We compare the Mavic 4 Pro, Mavic 3 Pro and Mavic 3 Enterprise by camera, flight time and price, and explain each Fly More combo.`,
    image: '/images/blog-mavic-buying-guide.webp',
    imageAlt: `DJI Mavic 4 Pro, DJI Mavic 3 Pro and DJI Mavic 3 Enterprise drones`,
    relatedProducts: ['dji-mavic-4-pro-dji-rc-2', 'dji-mavic-4-pro-fly-more-combo-dji-rc-2', 'dji-mavic-3-pro', 'dji-mavic-3-pro-fly-more-combo-dji-rc-pro', 'dji-mavic-3-enterprise'],
    content: [
      `If you are shopping for a DJI Mavic in Australia, the range is wider than it looks. The folding Mavic aircraft are DJI's choice for people who need professional image quality in a drone they can carry in a bag, and there are now three distinct families: the flagship Mavic 4 Pro, the proven Mavic 3 Pro and the commercial Mavic 3 Enterprise. Buyers often search for a Mavic Pro drone or a DJI Mavic Pro 4, and the current Pro-class aircraft in our range are the Mavic 4 Pro and the Mavic 3 Pro. This guide compares them by camera, flight time and price in Australian dollars, explains the Fly More combos and lists the spares to add, so you can order the right kit first time. You can check the specifications in this guide on DJI's official page for the [DJI Mavic 4 Pro](https://www.dji.com/global/mavic-4-pro/specs).`,
      { h2: `The DJI Mavic range at a glance` },
      `All three families fold for travel, carry more than one camera and offer long flight times. They differ in what the cameras do, how long the aircraft stays up and who the aircraft is built for. This table shows the three base aircraft side by side.`,
      { table: {
        head: ['', 'Mavic 4 Pro', 'Mavic 3 Pro', 'Mavic 3 Enterprise'],
        rows: [
          ['Main camera', '100 MP 4/3 CMOS Hasselblad', '20 MP 4/3 CMOS Hasselblad', '20 MP 4/3 CMOS, mechanical shutter'],
          ['Other cameras', '48 MP 70 mm and 50 MP 168 mm tele', '48 MP 70 mm and 12 MP 166 mm tele', '12 MP tele with 56x hybrid zoom'],
          ['Max flight time', 'Up to 51 min', 'Up to 43 min', 'Up to 45 min'],
          ['Best for', 'Cinema, real estate, tourism', 'Film, real estate, photography', 'Mapping, survey, inspection'],
          ['Price (AUD)', '[From $3,099](/product/dji-mavic-4-pro-dji-rc-2)', '[From $2,789](/product/dji-mavic-3-pro)', '[From $6,049](/product/dji-mavic-3-enterprise)']
        ]
      } },
      { h2: `DJI Mavic 4 Pro: the flagship` },
      `The [DJI Mavic 4 Pro with the DJI RC 2](/product/dji-mavic-4-pro-dji-rc-2) is DJI's flagship triple-camera drone, priced at $3,099. It is built around a 100 MP Hasselblad main camera with a 4/3 sensor, plus a 48 MP 70 mm medium tele and a 50 MP 168 mm tele, and it mounts them on a 360-degree rotating Infinity Gimbal. Omnidirectional obstacle sensing is joined by front-facing LiDAR for low-light work, flight time reaches 51 minutes and the transmission range is up to 30 km. It is often searched for as the DJI Mavic Pro 4. Choose it if you are a professional creator, filmmaker or real estate and tourism shooter who needs cinema-grade imaging from a folding drone and wants the longest flight time in the range. A lighter option is the [DJI Air 3S](/blog/buy-dji-air-3s-australia-combos-vs-air-3). For a full-frame cinema aircraft, see our [DJI Inspire 3 price guide](/blog/buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro). For the Mavic 4 Pro packages, spares and specifications, see our [DJI Mavic 4 Pro price guide](/blog/buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro).`,
      { h2: `DJI Mavic 3 Pro: the proven triple-camera workhorse` },
      `The [DJI Mavic 3 Pro](/product/dji-mavic-3-pro) at $2,789 is the aircraft to buy if the Mavic 4 Pro is more than you need or more than you want to spend. It carries a Hasselblad 4/3 main camera with 20 MP, a 48 MP medium tele at 70 mm equivalent and a 12 MP tele at 166 mm equivalent, so you get three focal lengths without changing payloads. It records 5.1K video up to 50 fps and 4K up to 120 fps, flies for up to 43 minutes, weighs 958 g and has omnidirectional obstacle sensing. For film-makers, property photographers and commercial shooters it remains a very capable tool, and it costs $310 less than the Mavic 4 Pro. For the Mavic 3 Pro on its own, see our [DJI Mavic 3 Pro price guide](/blog/buy-dji-mavic-3-pro-australia-price-fly-more-combos-cine-premium-vs-mavic-4-pro).`,
      { h2: `DJI Mavic 3 Enterprise: the mapping and inspection model` },
      `The [DJI Mavic 3 Enterprise](/product/dji-mavic-3-enterprise) at $6,049 is a different kind of drone. It is built for mapping, surveying and inspection, and it pairs a 4/3 CMOS wide camera with a mechanical shutter and a 56x hybrid zoom camera. The mechanical shutter gives distortion-free images for mapping, flight time reaches 45 minutes, it weighs 915 g and it supports an optional RTK module. Small survey firms, councils and inspection contractors choose it for fast set-up and strong mapping accuracy. If you want protection included, the [Mavic 3E Worry-Free Plus Combo](/product/dji-mavic-3e-worry-free-plus-combo) at $8,279 adds DJI Care Enterprise Plus, and the [DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal) at $8,249 adds a 640×512 thermal camera for roof, solar, fire and rescue work. Our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) covers the commercial options in more depth.`,
      { h2: `DJI Mavic Fly More combos explained` },
      `If you search for a DJI Mavic Fly More kit, you are looking for the bundle that adds extra batteries, a charging hub and a bag to the aircraft. For a professional shoot that is the practical way to buy, because a single battery rarely covers a full day. These are the combos we stock for the Pro-class aircraft.`,
      { table: {
        head: ['Combo', 'Controller', 'What is included', 'Price (AUD)'],
        rows: [
          ['[Mavic 4 Pro Fly More Combo](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2)', 'DJI RC 2', 'Extra batteries, charging hub, shoulder bag', '$4,039'],
          ['[Mavic 3 Pro Fly More Combo (DJI RC)](/product/dji-mavic-3-pro-fly-more-combo-dji-rc)', 'DJI RC with built-in screen', 'Three batteries, charging hub, shoulder bag', '$3,779'],
          ['[Mavic 3 Pro Fly More Combo (DJI RC Pro)](/product/dji-mavic-3-pro-fly-more-combo-dji-rc-pro)', 'DJI RC Pro, high-bright screen', 'Three batteries, charging hub, shoulder bag', '$4,799'],
          ['[Mavic 3 Pro Cine Premium Combo](/product/dji-mavic-3-pro-cine-premium-combo-dji-rc-pro)', 'DJI RC Pro', 'Fly More kit, fast internal storage, Apple ProRes recording', '$6,239']
        ]
      } },
      `The [Mavic 4 Pro Fly More Combo](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2) makes the 51-minute flagship practical for full-day commercial and film work. For the Mavic 3 Pro, the choice between the DJI RC and the DJI RC Pro comes down to screen brightness: the RC Pro has the clearest screen in direct sun, which matters on outdoor shoots. The Cine Premium Combo adds fast internal storage and Apple ProRes recording for post-production workflows, so it suits film-makers and agencies rather than casual shooters.`,
      { h2: `Which DJI Mavic should you buy?` },
      { ul: [
        `**You want the best image quality and longest flight time:** the [Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2), or the [Fly More Combo](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2) for full days.`,
        `**You want three cameras at a lower price:** the [Mavic 3 Pro](/product/dji-mavic-3-pro).`,
        `**You shoot in strong sun and need a bright screen:** the [Mavic 3 Pro Fly More Combo with the DJI RC Pro](/product/dji-mavic-3-pro-fly-more-combo-dji-rc-pro).`,
        `**You record cinema footage:** the [Mavic 3 Pro Cine Premium Combo](/product/dji-mavic-3-pro-cine-premium-combo-dji-rc-pro).`,
        `**You map, survey or inspect:** the [Mavic 3 Enterprise](/product/dji-mavic-3-enterprise), with the thermal [Mavic 3T](/product/dji-mavic-3t-worry-free-basic-combo) if you need heat imaging.`
      ] },
      { h2: `Spares to buy with your DJI Mavic` },
      `Order the spares with the aircraft and your first big job will not be limited by one battery. For the Mavic 4 Pro, the [Intelligent Flight Battery](/product/dji-mavic-4-pro-intelligent-flight-battery) is $279, the [Parallel Charging Hub](/product/dji-mavic-4-pro-parallel-charging-hub) is $159 and a spare set of [propellers](/product/dji-mavic-4-pro-propellers) is $29. For the Mavic 3 series, the [Intelligent Flight Battery](/product/dji-mavic-3-series-intelligent-flight-battery) is a 5,000 mAh, 77 Wh pack at $219, and the [100 W charging hub](/product/dji-mavic-3-series-100w-battery-charging-hub) charges several together. You can also add [low-noise propellers](/product/dji-mavic-3-series-low-noise-propellers), an [ND filter set](/product/dji-mavic-3-pro-nd-filter-set-nd8-16-32-64) for video, a [wide-angle lens](/product/dji-mavic-3-pro-wide-angle-lens) or a [storage cover](/product/dji-mavic-3-pro-storage-cover). Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to look after them.`,
      { h2: `Choosing the right controller` },
      `Controllers change how the drone feels to fly. The DJI RC 2 is the screen controller supplied with the Mavic 4 Pro. The DJI RC and the DJI RC Pro both have built-in screens, and the RC Pro adds a high-bright display for outdoor work. If you are unsure which suits you, our [guide to DJI controllers](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro) compares the RC-N3, RC 2 and RC Pro, and the [DJI RC Pro Remote Controller](/product/dji-rc-pro-remote-controller) is listed on its own if you already own an aircraft.`,
      { h2: `Buying a DJI Mavic from Drones for Sale` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For commercial or fleet purchases, use the [quote form](/quote) and we will confirm the aircraft, combo and payload that suit your work. Read our [FAQ on registering a drone and CASA rules](/faq) before your first flight, and check [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) for the current requirements for the aircraft and the work you plan to do.`,
      { faq: [
        { q: `Which DJI Mavic is best to buy in Australia?`, a: `The Mavic 4 Pro is the best for image quality and flight time, with a 100 MP main camera and up to 51 minutes in the air. The Mavic 3 Pro is the better value for three cameras, and the Mavic 3 Enterprise is the right choice for mapping and inspection.` },
        { q: `What is the difference between the Mavic 4 Pro and the Mavic 3 Pro?`, a: `The Mavic 4 Pro has a 100 MP main camera against 20 MP, a 360-degree rotating gimbal, front-facing LiDAR, up to 51 minutes of flight time and up to 30 km transmission. The Mavic 3 Pro flies up to 43 minutes and costs less.` },
        { q: `What does the DJI Mavic Fly More Combo include?`, a: `It adds extra Intelligent Flight Batteries, a charging hub and a shoulder bag to the aircraft, so you can fly through a full day. The exact controller depends on the version you choose.` },
        { q: `Is there a DJI Mavic Pro 4?`, a: `People often search for the DJI Mavic Pro 4, and the aircraft they mean is the DJI Mavic 4 Pro, the current flagship in the Mavic range.` },
        { q: `Can I pay for a DJI Mavic with PayID or crypto?`, a: `Yes. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. We email the payment details after you place the order.` }
      ] }
    ],
    targetKeywords: ['dji mavic fly more', 'mavic pro drone', 'dji mavic pro 4', 'dji mavic']
  },
  {
    id: 'post-19',
    slug: 'buy-drone-heat-camera-australia-thermal-drones-payloads',
    intent: 'transactional',
    title: `Buy a Drone Heat Camera in Australia: Thermal Drones and Payloads Compared by Price`,
    metaTitle: `Drone Heat Camera Australia: What to Buy and Price`,
    metaDescription: `Buying a drone heat camera in Australia? Compare thermal drones and payloads with AUD prices, from the Mavic 3 Thermal to the Zenmuse H30T.`,
    subtitle: `Every thermal option we supply, from a portable Mavic 3 Thermal to a 1280×1024 Zenmuse payload, with what each costs and who it suits.`,
    date: 'October 2026',
    dateISO: '2026-10-27',
    modifiedISO: '2026-11-16',
    readTime: '12 min read',
    author: 'Enterprise Systems Specialist',
    tags: ['Thermal Drones', 'Thermal Cameras', 'Enterprise Drones', 'Buying Guide'],
    excerpt: `A drone heat camera shows what the eye cannot. We compare the thermal drones and payloads we supply, with AUD prices, so you can match the kit to the job and the budget.`,
    image: '/images/blog-drone-heat-camera-buying-guide.webp',
    imageAlt: `DJI Mavic 3 Thermal, DJI Matrice 4 Thermal and DJI Zenmuse H30T thermal drone equipment`,
    relatedProducts: ['dji-mavic-3-thermal', 'dji-matrice-4-thermal', 'dji-matrice-30t', 'dji-zenmuse-h30t', 'flir-vue-tz20'],
    content: [
      `A drone heat camera lets a pilot see temperature instead of light, which turns a routine flight into an inspection, a search or a safety check. Roof surveyors find moisture, solar crews find failing cells, and fire and rescue teams find people in the dark. If you are ready to buy, the first question is not which camera is best but which route suits your budget: a complete thermal drone, a thermal payload for an aircraft you already own, or a dock for automated missions. This guide compares every thermal option we supply, with prices in Australian dollars, so you can match the kit to the work. For the technical background, our [thermal drones guide](/blog/thermal-drones-australia-guide) explains resolution, sensitivity and field of view in detail.`,
      { h2: `What a drone heat camera actually shows` },
      `A thermal camera measures infrared radiation and turns the differences into a picture, so hotter objects look brighter or take on a different colour. That is why drone thermal vision works in complete darkness and through haze that defeats a normal camera. It is also why people search for a drone IR camera or a thermal drone camera: they want to see heat, not detail. One point causes confusion. Some aircraft also carry a near-infrared auxiliary light, such as the one on the [DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal), which helps the visual camera at night. That is a light for the normal camera and a separate feature from the thermal sensor, which sees heat on its own. If you are not sure whether you need a thermal drone or just a handheld thermal camera, read our guide to [thermal cameras vs thermal drones](/blog/thermal-camera-vs-thermal-drone-infrared-inspections).`,
      { h2: `Heat camera, IR camera, thermal camera: what the words mean` },
      `Buyers use several names for related things, and the wrong one can lead to the wrong purchase. This table separates them.`,
      { table: {
        head: ['Term', 'What it usually means', 'What to buy'],
        rows: [
          ['Drone heat camera, thermal camera, thermal imager', 'A camera that senses long-wave infrared radiation (DJI lists 8 to 14 μm for the Mavic 3T) and shows temperature differences', 'A thermal drone or payload from the table below'],
          ['Drone IR camera, infrared camera', 'Usually the same as a thermal camera. Sometimes it means a near-infrared light or a night mode on a visual camera, which does not show temperature', 'Check the specification for a thermal sensor, such as 640 by 512'],
          ['Night vision camera', 'A visual camera that amplifies low light. It needs some light and shows no temperature', 'Not a substitute for a thermal camera'],
          ['Radiometric thermal camera', 'A thermal camera that also stores a temperature for each pixel, so you can measure a hot spot after the flight. DJI lists R-JPEG photos on the Mavic 3T and Matrice 4T', 'A radiometric aircraft if your reports need numbers'],
          ['Thermal drone, drone with thermal camera', 'A complete aircraft with the thermal camera built in', 'Route 1 below']
        ]
      } },
      { h2: `Thermal drones and payloads compared` },
      `This table lists every thermal option we supply, from the most portable aircraft to the highest-resolution payload. Prices are in Australian dollars.`,
      { table: {
        head: ['Product', 'Thermal sensor', 'Type', 'Price (AUD)'],
        rows: [
          ['[DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal)', '640×512 uncooled VOx', 'Complete portable drone, up to 45 min', '$8,249'],
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '640×512, 12 µm, 50 mK or less', 'Complete drone, up to 49 min', '$10,159'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', '640×512, 12 µm, uncooled VOx', 'Plus bundle with Care coverage and extra batteries', '$11,248'],
          ['[DJI Matrice 30T](/product/dji-matrice-30t)', '640×512, 12 µm, radiometric', 'Weather-sealed drone, IP55, up to 41 min', '$14,917'],
          ['[FLIR VUE TZ20](/product/flir-vue-tz20)', 'Dual FLIR Boson 640×512', 'Payload for Matrice 200 series and Matrice 300', '$11,700'],
          ['[DJI Zenmuse H30T](/product/dji-zenmuse-h30t)', '1280×1024, 30 fps', 'Payload for Matrice 350 RTK and 300 RTK', '$17,335'],
          ['[DJI Mavic Pro FLIR Boson Thermal Ninja](/product/dji-mavic-pro-flir-boson-thermal-ninja)', 'FLIR Boson core', 'Conversion for a DJI Mavic Pro', '$6,999']
        ]
      } },
      { h2: `Route 1: buy a complete thermal drone` },
      `For most buyers a complete aircraft is the simplest route, because the thermal camera, the visual cameras and the flight controller are designed together. Three aircraft cover most budgets and jobs.`,
      `The [DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal) at $8,249 is the most portable. It adds a 640×512 thermal camera to a 48 MP wide camera and a 56x hybrid zoom camera, flies for up to 45 minutes and weighs 920 g, so a crew can carry it in one hand. It is built for roof, solar, fire and rescue work, and the [Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) bundles it with DJI Care Enterprise Basic at the same price.`,
      `The [DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal) at $10,159 is the best all-rounder. It pairs the 640×512 thermal camera, with sensitivity of 50 mK or less and a 45° diagonal field of view, with three 48 MP visual cameras and a laser rangefinder. It flies for up to 49 minutes at 1,219 g, and the near-infrared auxiliary light helps at night. It suits public safety, search and rescue and inspection crews that work day and night. The [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248 adds a Plus bundle with Care coverage and extra batteries.`,
      `The [DJI Matrice 30T](/product/dji-matrice-30t) at $14,917 is the rugged choice. It carries a radiometric 640×512 thermal camera with a 12 MP wide camera, a 48 MP zoom camera and a laser rangefinder in a weather-sealed IP55 airframe that flies for up to 41 minutes. It is built for firefighting, police, power-line and solar inspection teams that cannot stop for the weather.`,
      { h2: `Route 2: add a thermal payload to your aircraft` },
      `If you already own a compatible Matrice, a payload can be the better way to buy. The [DJI Zenmuse H30T](/product/dji-zenmuse-h30t) at $17,335 is the highest-resolution thermal option in the Zenmuse H series: a 1280×1024 uncooled microbolometer at 30 fps with a temperature range of -20°C to 1,600°C, a 48 MP wide camera, a 40 MP zoom camera with 34x optical zoom and a laser rangefinder from 3 to 3,000 m. It is for the Matrice 350 RTK and 300 RTK and suits long-range inspection, search and rescue and fire support. The [FLIR VUE TZ20](/product/flir-vue-tz20) at $11,700 carries two 640×512 Boson sensors, one wide at 95° and one narrow at 18°, so you get two thermal views in one gimbal, for DJI Matrice 200 series and Matrice 300 airframes. Browse the full range of [thermal cameras](/category/cameras-sensors/thermal-cameras) and [Zenmuse cameras](/category/cameras-sensors/dji-zenmuse-cameras), and tell us your aircraft so we can confirm compatibility before you order.`,
      { h2: `A low-cost way in: the Mavic Pro thermal conversion` },
      `If you own a DJI Mavic Pro and want thermal without buying a new aircraft, the [Mavic Pro FLIR Boson Thermal Ninja](/product/dji-mavic-pro-flir-boson-thermal-ninja) at $6,999 turns it into a thermal camera drone using a FLIR Boson core. It suits inspectors, roofers and researchers who want a small, low-cost thermal drone. The Boson resolution and lens options are confirmed on request, so contact us before you order and we will confirm the configuration for your job.`,
      { h2: `Route 3: automate thermal missions with a dock` },
      `For around-the-clock security or response, a dock launches, lands and charges the aircraft without a pilot on site. The [DJI Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) at $34,278 bundles a Dock 3 with a thermal Matrice 4TD aircraft, Care Enterprise Plus, an AS1 speaker and an AL1 spotlight for automated thermal security and response missions. It is for emergency services and security teams planning drone-in-a-box operations. Browse the full [DJI Dock range](/category/enterprise-drones/dji-dock) and use the [quote form](/quote) to scope a deployment.`,
      { h2: `What each route costs and what else you need` },
      `The price of the camera is only part of the cost. This table shows the starting price of each route and what you need besides it. Prices are in Australian dollars.`,
      { table: {
        head: ['Route', 'What you need besides the price', 'From (AUD)'],
        rows: [
          ['Complete thermal drone', 'Spare batteries for longer jobs', '[Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) $8,249'],
          ['Complete drone for long flights and night work', 'The Plus Combo includes extra batteries; a charging hub is optional', '[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) $11,248'],
          ['Weather-sealed drone', 'Care coverage and spare batteries', '[Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo) $14,917'],
          ['Thermal payload', 'A compatible Matrice you already own: a Matrice 350 RTK or 300 RTK for the Zenmuse H30T, or a Matrice 200 series or 300 for the FLIR VUE TZ20', '[Zenmuse H30T](/product/dji-zenmuse-h30t) $17,335 or [FLIR VUE TZ20](/product/flir-vue-tz20) $11,700'],
          ['Conversion', 'A DJI Mavic Pro you already own', '[Thermal Ninja](/product/dji-mavic-pro-flir-boson-thermal-ninja) $6,999'],
          ['Dock for automatic missions', 'A site with power and a network, and a planned mission', '[Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) $34,278']
        ]
      } },
      `A payload is only the cheaper route if you already own the aircraft. If you do not, add the price of a compatible aircraft to the payload before you compare. Our [Dock 3 vs Dock 2 guide](/blog/buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box) explains what the dock route involves.`,
      { h2: `A buying checklist for a drone heat camera` },
      { ul: [
        `**Define the job first:** roof and solar inspection, fire and rescue and long-range inspection need different sensors.`,
        `**Match the resolution to the distance:** a 640×512 sensor suits most inspections, and 1280×1024 gives more detail from further away.`,
        `**Check sensitivity:** a lower figure, such as 50 mK or less, shows smaller temperature differences.`,
        `**Ask about radiometric measurement:** radiometric cameras report temperatures, which matters for inspection reports.`,
        `**Confirm weather and flight time:** an IP rating and a long flight time keep you working.`,
        `**Pair it with a good visual camera:** you still need to see what the heat is.`,
        `**Budget for batteries and care coverage:** a Plus or Worry-Free bundle can protect a large investment.`
      ] },
      { h2: `Guides for specific thermal jobs` },
      `If you know what you will use the camera for, these guides compare the aircraft for that job: [solar farm inspection](/blog/buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices), [search and rescue](/blog/buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices), [livestock and farm checks](/blog/buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices), [roof and building inspection](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices) and [power line inspection](/blog/buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices). For the aircraft side by side, read our [DJI thermal drone comparison](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) and our [thermal drones guide](/blog/thermal-drones-australia-guide), and for what resolution and sensitivity mean see [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained).`,
      { h2: `Training, rules and getting a quote` },
      `Flying commercially may require CASA accreditation or a ReOC, depending on the aircraft weight and the work. Check [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our [FAQ on registering a drone and CASA rules](/faq) and tell us about your use case on the [quote form](/quote). We will confirm the right aircraft or payload, the batteries and the training you need.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. We email the payment details after you place the order.`,
      { faq: [
        { q: `How much does a drone with a heat camera cost in Australia?`, a: `Our thermal options range from $6,999 for the Mavic Pro FLIR Boson Thermal Ninja conversion and $8,249 for the DJI Mavic 3 Thermal to $10,159 for the Matrice 4 Thermal and $14,917 for the Matrice 30T. Payloads run from $11,700 for the FLIR VUE TZ20 to $17,335 for the Zenmuse H30T.` },
        { q: `What is the best drone heat camera to buy?`, a: `For most buyers the DJI Matrice 4 Thermal is the best all-rounder. The DJI Mavic 3 Thermal is the most portable, the Matrice 30T is the most rugged and the Zenmuse H30T has the highest resolution.` },
        { q: `Is a drone IR camera the same as a thermal camera?`, a: `A thermal camera sees heat. Some drones also have a near-infrared light that helps the visual camera at night, which is a separate feature. If you need to see temperature, buy a thermal camera.` },
        { q: `Can I add a thermal camera to my own drone?`, a: `Only if your aircraft supports the payload. The Zenmuse H30T is for the Matrice 350 RTK and 300 RTK, and the FLIR VUE TZ20 is for the Matrice 200 series and Matrice 300. Tell us your aircraft and we will confirm.` },
        { q: `What is the difference between a heat camera and a night vision camera?`, a: `A heat camera senses infrared radiation and shows temperature differences, so it works in complete darkness. A night vision camera amplifies available light, needs some light to work and shows no temperature.` },
        { q: `Does a drone heat camera work in the dark?`, a: `Yes, because it senses heat and not light. Flying is a separate matter: CASA standard operating conditions say to fly in daylight, so night flying needs more than the standard conditions. Check the CASA website for your operation.` },
        { q: `What is a radiometric drone camera?`, a: `A radiometric thermal camera stores a temperature for each pixel, so you can measure a hot spot after the flight. DJI lists radiometric R-JPEG photos on the Mavic 3T and Matrice 4T.` },
        { q: `Do I need CASA approval to use a thermal drone?`, a: `Commercial flying may require CASA accreditation or a ReOC, depending on the aircraft weight and the work. Check the CASA website, or ask us when you request a quote.` }
      ] }
    ],
    targetKeywords: ['drone heat camera', 'drone ir camera', 'drone thermal vision', 'thermal drone camera', 'drone with infrared camera', 'thermal imaging drone']
  },
  {
    id: 'post-20',
    slug: 'buy-dji-air-3s-australia-combos-vs-air-3',
    intent: 'transactional',
    title: `Buy the DJI Air 3S in Australia: Which Combo to Choose and How It Compares With the Air 3`,
    metaTitle: `DJI Air 3S Price Australia: From $1,699, Fly More Combo`,
    metaDescription: `DJI Air 3S price in Australia: $1,699 with RC-N3, Fly More Combo from $2,129. Compare the RC 2 combo, the Air 3, spare batteries and filters. Free shipping.`,
    subtitle: `Three ways to buy the dual-camera Air 3S, how it differs from the Air 3, and the spares worth ordering with it.`,
    date: 'October 2026',
    dateISO: '2026-10-29',
    modifiedISO: '2026-10-29',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Air 3S', 'Buying Guide', 'Camera Drones'],
    excerpt: `The DJI Air 3S starts at $1,699 and reaches $2,429 as a complete kit. We compare each combo with the Air 3 and the Mini 5 Pro and list the spares to buy with it.`,
    image: '/images/blog-air-3s-buying-guide.webp',
    imageAlt: `DJI Air 3S with the RC-N3, the DJI Air 3 and the Air 3 Fly More Combo with the RC 2`,
    relatedProducts: ['dji-air-3s-dji-rc-n3', 'dji-air-3s-fly-more-combo-dji-rc-n3', 'dji-air-3s-fly-more-combo-dji-rc-2', 'dji-air-3'],
    content: [
      `The DJI Air 3S is the drone many Australian creators choose when a Mini starts to feel limiting but a full Pro-class aircraft is more than the job needs. It carries two cameras, a 1-inch wide camera and a 3x medium tele, flies for up to 45 minutes on one battery and costs well under the price of a Mavic. Searches for the Air 3S have grown steadily, and buyers are also comparing it with the Air 3 and the DJI Air 3S accessories on offer. This guide explains the three ways to buy the Air 3S, what each includes, how it differs from the Air 3, which pilot each package suits and which spares are worth adding to the first order. You can check the specifications in this guide on DJI's official page for the [DJI Air 3S](https://www.dji.com/global/air-3s/specs).`,
      { h2: `What you are buying: the DJI Air 3S at a glance` },
      `The Air 3S is a dual-camera travel and creator drone. The main camera is a 1-inch CMOS sensor with 50 MP of resolution, and the second is a 1/1.3-inch medium tele camera of 48 MP with a 70 mm equivalent lens. Between them you can change the framing of a shot without moving the aircraft, which is why property photographers, travel filmmakers and wedding videographers like the Air series. Video records in 4K at up to 120 fps, and forward LiDAR helps the aircraft sense obstacles and capture cleaner footage in low light, alongside omnidirectional obstacle sensing.`,
      { ul: [
        `**Wide camera:** 1-inch CMOS, 50 MP.`,
        `**Medium tele camera:** 1/1.3-inch CMOS, 48 MP, 70 mm equivalent.`,
        `**Video:** 4K at up to 120 fps.`,
        `**Flight time:** up to 45 minutes per battery.`,
        `**Weight:** about 724 g, so it is well above the 250 g class.`,
        `**Sensing:** omnidirectional obstacle sensing with forward LiDAR.`
      ] },
      { h2: `Three ways to buy the DJI Air 3S` },
      `Every package uses the same aircraft and the same two cameras. What changes is the controller and how much battery power you receive. The table shows what each package includes and its price in Australian dollars. For how its three-axis gimbal works, see [what a drone gimbal is](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one). To see where it ranks against the other DJI drones, read our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography). For the Air 3 packages and prices, see our [DJI Air 3 price guide](/blog/buy-dji-air-3-australia-price-fly-more-combo-rc-2-battery-sums-air-3-vs-air-3s).`,
      { table: {
        head: ['Package', 'Controller', 'What is included', 'Price (AUD)'],
        rows: [
          ['[DJI Air 3S (RC-N3)](/product/dji-air-3s-dji-rc-n3)', 'DJI RC-N3, uses your smartphone', 'Aircraft and controller', '$1,699'],
          ['[Air 3S Fly More Combo (RC-N3)](/product/dji-air-3s-fly-more-combo-dji-rc-n3)', 'DJI RC-N3, uses your smartphone', 'Extra batteries, charging hub and shoulder bag', '$2,129'],
          ['[Air 3S Fly More Combo (RC 2)](/product/dji-air-3s-fly-more-combo-dji-rc-2)', 'DJI RC 2 with built-in screen', 'Extra batteries, charging hub and shoulder bag', '$2,429']
        ]
      } },
      { h2: `DJI Air 3S with the RC-N3: the lowest entry price` },
      `At $1,699 the [DJI Air 3S with the RC-N3](/product/dji-air-3s-dji-rc-n3) is the cheapest way to own the aircraft. The RC-N3 is a compact controller that holds your smartphone and uses it as the screen, which keeps both the price and the weight of the kit down. It is a sensible choice if you already own a modern phone, fly short sessions and plan to add a spare battery later. Be realistic about how you will use it, though. One battery gives up to 45 minutes in the air, but a day of shooting rarely fits in a single flight, so most buyers who start here add a battery within weeks.`,
      { h2: `Air 3S Fly More Combo with the RC-N3: the value pick` },
      `For most buyers the [Fly More Combo with the RC-N3](/product/dji-air-3s-fly-more-combo-dji-rc-n3) at $2,129 is the better purchase. It adds extra Intelligent Flight Batteries, a charging hub and a shoulder bag to the same aircraft and controller. That is $430 more than the basic package, and it replaces several separate purchases with one order. The shoulder bag also gives the kit a proper place to live when you travel. It suits creators who fly for hours rather than minutes and are happy to use their own phone as the screen, such as property photographers, holiday filmmakers and event videographers.`,
      { h2: `Air 3S Fly More Combo with the RC 2: the complete kit` },
      `If you would rather not clip a phone to the controller, the [Fly More Combo with the DJI RC 2](/product/dji-air-3s-fly-more-combo-dji-rc-2) is the complete Air 3S package at $2,429. The RC 2 has a bright screen built in, so there is no phone to mount, no app to open on your own device and a quicker set-up in the field. It is also easier to read in strong sun than a phone, and your phone stays free for calls, messages and the client. You still receive the extra batteries, the charging hub and the shoulder bag. Choose it if you shoot for clients, fly in bright conditions or simply want the simplest controls. Our guide to [DJI controllers explained](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro) compares the RC-N3, RC 2 and RC Pro in more detail.`,
      { h2: `DJI Air 3S vs DJI Air 3: which should you buy?` },
      `Many buyers are weighing the Air 3S against the original [DJI Air 3](/product/dji-air-3), which is available at the same $1,699 starting price. Both are dual-camera aircraft with omnidirectional obstacle sensing, and they weigh almost the same, so the real difference is the camera. The Air 3S carries a larger 1-inch sensor on its wide camera, adds forward LiDAR and records 4K at up to 120 fps.`,
      { table: {
        head: ['', 'DJI Air 3S', 'DJI Air 3'],
        rows: [
          ['Wide camera', '1-inch CMOS, 50 MP', '1/1.3-inch CMOS, 48 MP'],
          ['Medium tele camera', '1/1.3-inch CMOS, 48 MP, 70 mm eq.', '1/1.3-inch CMOS, 48 MP, 70 mm eq.'],
          ['Video', '4K up to 120 fps', '4K up to 100 fps'],
          ['Flight time per battery', 'Up to 45 min', 'Up to 46 min'],
          ['Take-off weight', 'About 724 g', '720 g'],
          ['Obstacle sensing', 'Omnidirectional with forward LiDAR', 'Omnidirectional'],
          ['Starting price', '[$1,699](/product/dji-air-3s-dji-rc-n3)', '[$1,699](/product/dji-air-3)'],
          ['Fly More Combo', '[$2,129](/product/dji-air-3s-fly-more-combo-dji-rc-n3)', '[$2,049](/product/dji-air-3-fly-more-combo)']
        ]
      } },
      `At the same entry price, the Air 3S is the better buy for most people, because the larger wide sensor is the camera you will use most often. The Air 3 remains a strong aircraft if you find it in a Fly More Combo, where the [Air 3 Fly More Combo](/product/dji-air-3-fly-more-combo) is $2,049 and the [Air 3 Fly More Combo with the RC 2](/product/dji-air-3-fly-more-combo-rc-2) is $2,349. Those are $80 below the matching Air 3S combos. If you already own an Air 3, the batteries and propellers are listed separately for each model, so check the name before you order.`,
      { h2: `DJI Air 3S vs DJI Mini 5 Pro: size or second camera?` },
      `The other common comparison is with the [DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3), which also carries a 1-inch sensor but weighs under 250 g. The two aircraft answer different questions.`,
      { table: {
        head: ['', 'DJI Air 3S', 'DJI Mini 5 Pro'],
        rows: [
          ['Main camera', '1-inch CMOS, 50 MP', '1-inch CMOS, 50 MP'],
          ['Second camera', 'Yes, 70 mm equivalent medium tele', 'No'],
          ['Flight time per battery', 'Up to 45 min', 'Up to 36 min'],
          ['Weight', 'About 724 g', 'Under 250 g'],
          ['Starting price', '$1,699', '[$1,119](/product/dji-mini-5-pro-dji-rc-n3)']
        ]
      } },
      `Choose the Mini 5 Pro if weight, portability and keeping the aircraft under 250 g matter most. Choose the Air 3S if you want the second camera for tighter framing, a longer flight time and the extra capability that comes with a larger aircraft. Our [Mini 5 Pro buying guide](/blog/buy-dji-mini-5-pro-australia-combos-prices) explains its four packages in detail. If you are considering something bigger, the [Mavic buying guide](/blog/buy-dji-mavic-australia-mavic-4-pro-vs-mavic-3-pro) compares the Pro-class folding drones.`,
      { h2: `What to add: DJI Air 3S accessories worth ordering` },
      `A few extras make a bigger difference to the quality of your footage and the length of your day than any upgrade to the aircraft. Every item below is listed for the Air 3S, so you can order it with the drone.`,
      { ul: [
        `[DJI Air 3S Intelligent Flight Battery](/product/dji-air-3s-intelligent-flight-battery), $219: a spare pack for up to 45 minutes of flight per battery.`,
        `[DJI Air 3 Series Battery Charging Hub](/product/dji-air-3-series-battery-charging-hub), $129: charges several batteries from one input. It is listed for both the Air 3 and Air 3S, and is already in the Fly More Combos.`,
        `[DJI Air 3S ND Filter Set (ND8/32/128)](/product/dji-air-3s-nd-filter-set-nd8-32-128), $159: neutral-density filters that let you hold a slower shutter speed in bright light for smooth video.`,
        `[DJI Air 3S Wide-Angle Lens](/product/dji-air-3s-wide-angle-lens), $99: a wider view for interiors and landscapes.`,
        `[DJI Air 3 Series Low-Noise Propellers](/product/dji-air-3-series-low-noise-propellers), $39: a spare set keeps the drone flying after a prop strike.`,
        `[DJI Air 3 Series Propeller Guard](/product/dji-air-3-series-propeller-guard), $38: added protection when you fly close to walls or people.`
      ] },
      `You can browse everything compatible with the Air series in our [batteries and accessories category](/category/batteries), and our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to look after the packs so they last. If you are buying with property work in mind, our guide to the [best drones for real estate and aerial photography](/blog/best-drones-for-real-estate-and-aerial-photography) explains how the Air series fits that job.`,
      { h2: `Flying a 724 g drone in Australia` },
      `At about 724 g the Air 3S sits well above the 250 g class that makes the smallest Minis so simple to fly. Rules depend on the weight of the aircraft and on whether you fly for fun or for paid work, and they change from time to time. Always confirm the current requirements on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) before your first flight, and read our [FAQ on registering a drone and CASA rules](/faq). If you plan to earn money from your footage, check whether you need accreditation, and keep a record of your flights. The aircraft's obstacle sensing is a safety aid and not a substitute for watching the drone and the airspace around it.`,
      { h2: `Should you buy new or used?` },
      `Used Air 3S drones appear from time to time, but a new aircraft arrives with a full warranty, genuine batteries and the current firmware. If a used price looks too good to be true, read our guide to [buying a new or used DJI drone](/blog/buying-a-new-vs-used-dji-drone-australia) before you commit. A new Fly More Combo costs more up front, but the cost of replacing a worn battery on a used aircraft can close the gap quickly.`,
      { h2: `Which DJI Air 3S package should you buy?` },
      { ul: [
        `**You want the lowest price and will add batteries later:** the [Air 3S with the RC-N3](/product/dji-air-3s-dji-rc-n3) at $1,699.`,
        `**You fly for hours and use your phone as the screen:** the [Fly More Combo with the RC-N3](/product/dji-air-3s-fly-more-combo-dji-rc-n3) at $2,129.`,
        `**You want a built-in screen and the complete kit:** the [Fly More Combo with the RC 2](/product/dji-air-3s-fly-more-combo-dji-rc-2) at $2,429.`,
        `**You want to spend less and accept the older camera:** the [Air 3 Fly More Combo](/product/dji-air-3-fly-more-combo) at $2,049.`
      ] },
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, and we will email your payment details and confirm dispatch. If you are unsure which package suits your work, send us a message through the [quote form](/quote) and a specialist will recommend one. You can also compare every model in our [DJI Mini and Air range](/category/camera-drones/dji-mini-and-air).`,
      { faq: [
        { q: `How much does the DJI Air 3S cost in Australia?`, a: `The DJI Air 3S with the RC-N3 is $1,699. The Fly More Combo with the RC-N3 is $2,129 and the Fly More Combo with the RC 2 is $2,429. All prices are in Australian dollars with free express shipping.` },
        { q: `What is the difference between the DJI Air 3S and the Air 3?`, a: `The Air 3S has a larger 1-inch sensor on its wide camera, forward LiDAR and records 4K at up to 120 fps. Both have a 70 mm equivalent medium tele camera, omnidirectional obstacle sensing and flight times of 45 minutes (Air 3S) and 46 minutes (Air 3).` },
        { q: `Which DJI Air 3S combo is best?`, a: `For most buyers the Fly More Combo with the RC-N3 is the best value because it adds extra batteries, a charging hub and a shoulder bag. Choose the RC 2 version if you want a built-in screen and no phone.` },
        { q: `How long does the DJI Air 3S fly?`, a: `Up to 45 minutes per battery, so a Fly More Combo gives you several flights in a day.` },
        { q: `Is the DJI Air 3S under 250 g?`, a: `No. It weighs about 724 g, so check the current CASA rules for your type of flying before you take off.` }
      ] }
    ],
    targetKeywords: ['air 3s', 'dji air 3s', 'dji air 3s accessories', 'dji air 3s price', 'dji air 3s fly more combo', 'dji air 3s price in australia']
  },
  {
    id: 'post-21',
    slug: 'buy-dji-mini-4k-vs-mini-3-australia-prices',
    intent: 'transactional',
    title: `Buy a DJI Mini 4K or Mini 3 in Australia: Which Budget Mini Is Worth It?`,
    metaTitle: `Buy DJI Mini 4K or Mini 3 in Australia: Prices`,
    metaDescription: `DJI Mini 4K vs Mini 3: compare every package with AUD prices, controllers, Fly More Combos and spare batteries, with free express shipping in Australia.`,
    subtitle: `Two sub-250 g camera drones for a first purchase, compared by price, controller and kit, with the spares we recommend.`,
    date: 'October 2026',
    dateISO: '2026-10-29',
    modifiedISO: '2026-10-29',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Mini 4K', 'DJI Mini 3', 'Buying Guide'],
    excerpt: `The DJI Mini 4K starts at $449 and the DJI Mini 3 at $509. We compare every package, explain which one suits a first drone and list the spares to add.`,
    image: '/images/blog-mini-4k-mini-3-buying-guide.webp',
    imageAlt: `DJI Mini 4K with controller, DJI Mini 3 with the RC-N1 and the Mini 3 Fly More Combo`,
    relatedProducts: ['dji-mini-4k', 'dji-mini-4k-fly-more-combo', 'dji-mini-3-dji-rc-n1', 'dji-mini-3-fly-more-combo-dji-rc'],
    content: [
      `Not everyone needs a 1-inch sensor, and not everyone should spend over a thousand dollars on a first drone. The DJI Mini 4K and the DJI Mini 3 are the two budget Minis that Australians search for most often, with the DJI Mini 4K drone alone attracting more than two thousand searches a month. Both weigh under 250 g, both fold small enough for a jacket pocket or a daypack and both record sharp video at a price that makes sense for a beginner. The decision between them is not obvious, because the Mini 4K is cheaper while the Mini 3 offers more ways to buy. This guide compares every package with Australian prices, explains which pilot each suits, and lists the spares and accessories worth adding to your first order.`,
      { h2: `DJI Mini 4K and Mini 3 at a glance` },
      `The DJI Mini 4K is an entry-level sub-250 g 4K camera drone with a 3-axis gimbal. It is built to be simple: a lightweight aircraft that records stable 4K video and is easy to fly for beginners. The DJI Mini 3 is a compact sub-249 g camera drone with a 1/1.3-inch sensor. It folds small, gives sharp 4K video and is offered with a phone-based controller or a screen controller, so you can choose how much to spend.`,
      { ul: [
        `**DJI Mini 4K:** 4K video, 3-axis gimbal, under 250 g, from $449.`,
        `**DJI Mini 3:** 1/1.3-inch CMOS sensor, 4K video, under 249 g, from $509.`,
        `**Both:** sub-250 g designs that keep flying simple, suit beginners and travel easily.`
      ] },
      { h2: `Every way to buy: DJI Mini 4K and Mini 3 packages` },
      `Here is every budget Mini package we supply, with its controller, what is included and its price in Australian dollars.`,
      { table: {
        head: ['Package', 'Controller', 'What is included', 'Price (AUD)'],
        rows: [
          ['[DJI Mini 4K](/product/dji-mini-4k)', 'See the product page', 'The aircraft', '$449'],
          ['[DJI Mini 4K Fly More Combo](/product/dji-mini-4k-fly-more-combo)', 'Included in the combo', 'Extra batteries and a controller', '$619'],
          ['[DJI Mini 3 (RC-N1)](/product/dji-mini-3-dji-rc-n1)', 'DJI RC-N1, uses your smartphone', 'Aircraft and controller', '$509'],
          ['[DJI Mini 3 (DJI RC)](/product/dji-mini-3-dji-rc)', 'DJI RC with built-in screen', 'Aircraft and screen controller', '$659'],
          ['[DJI Mini 3 Fly More Combo (DJI RC)](/product/dji-mini-3-fly-more-combo-dji-rc)', 'DJI RC with built-in screen', 'Extra batteries, charging hub and shoulder bag', '$839']
        ]
      } },
      { h2: `DJI Mini 4K: the cheapest way into 4K video` },
      `At $449 the [DJI Mini 4K](/product/dji-mini-4k) is the lowest-priced aircraft in this guide, and it is aimed squarely at people who have never flown before. The 3-axis gimbal keeps footage steady even when your piloting is not, and the sub-250 g weight keeps the aircraft in the lightweight class that makes CASA compliance simple. There is little to configure and little to go wrong, which is exactly what a first drone should offer. It suits beginners, travellers, families and hobbyists who want 4K holiday video, simple aerial photos of the house or a way to learn the basics before they commit to something larger. For every DJI drone under $600, see our [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip). Both aircraft have a three-axis gimbal; see [what a drone gimbal does](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one). To compare the Mini 3 with the Mini 4 Pro and Mini 5 Pro, read our guide to [which DJI Mini to buy](/blog/which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time).`,
      { h2: `DJI Mini 4K Fly More Combo: the starter pick` },
      `If you can stretch the budget, the [DJI Mini 4K Fly More Combo](/product/dji-mini-4k-fly-more-combo) at $619 is the better way to buy. It is sold with extra batteries and a controller, for $170 more than the aircraft on its own. Batteries are the first thing a new pilot runs out of, and a single charge goes quickly when you are learning, so having spares ready is worth more than almost any other accessory. We list the Mini 4K as the aircraft and this combo, so if you want extra power on day one, this is the package to buy. It is the best-value starter drone for beginners and travellers who want 4K without the cost of a Mini 4 Pro.`,
      { h2: `DJI Mini 3 with the RC-N1: the capable all-rounder` },
      `The [DJI Mini 3 with the DJI RC-N1](/product/dji-mini-3-dji-rc-n1) at $509 is the lowest-priced Mini 3. Its 1/1.3-inch sensor is larger than you would expect at the price, and it gives sharp 4K video from an aircraft that weighs under 249 g. The RC-N1 is a phone-based controller, so you clip your smartphone in place and fly with the screen of your own device. That keeps the price and the weight of the kit low. It suits buyers who want a capable camera drone and are happy to use a phone as the display, such as travellers and beginners who care about image quality.`,
      { h2: `DJI Mini 3 with the DJI RC: the no-phone option` },
      `The [DJI Mini 3 with the DJI RC](/product/dji-mini-3-dji-rc) at $659 is the same aircraft with a screen controller included. The built-in screen means there is no phone to mount, no app to open on your own device and a quicker set-up when the light is changing. It is the best choice for Mini 3 buyers who want a screen controller from the start, and it pairs naturally with the Fly More Combo if you plan to fly often.`,
      { h2: `DJI Mini 3 Fly More Combo: the travel kit` },
      `The [DJI Mini 3 Fly More Combo with the DJI RC](/product/dji-mini-3-fly-more-combo-dji-rc) at $839 adds extra Intelligent Flight Batteries, a charging hub and a shoulder bag to the screen-controller package. The extra batteries make the compact Mini 3 practical for a full day of travel flying, and the bag keeps everything together in a small footprint. It is ideal for travellers who want spare power and a screen controller in a single, light kit. Our [DJI Mini 3 Fly More Combo price guide](/blog/buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro) sets out the battery sums, flight times and how the Mini 3 compares with the Mini 4 Pro, and our [DJI Lito X1 price guide](/blog/buy-dji-lito-x1-vs-lito-1-australia-price-fly-more-combos-rc-n3-rc-2-batteries) covers the newer Lito line.`,
      { h2: `DJI Mini 4K vs DJI Mini 3: which should you buy?` },
      `The two aircraft are close enough that the right choice comes down to your budget and how much you care about the camera. The table sets out what we can tell you about each.`,
      { table: {
        head: ['', 'DJI Mini 4K', 'DJI Mini 3'],
        rows: [
          ['Video', '4K', '4K'],
          ['Take-off weight', 'Under 250 g', 'Under 249 g'],
          ['Camera sensor', 'Entry-level 4K camera with 3-axis gimbal', '1/1.3-inch CMOS'],
          ['Controller options', 'Controller included in the Fly More Combo', 'RC-N1 (phone) or DJI RC (screen)'],
          ['Lowest price', '[$449](/product/dji-mini-4k)', '[$509](/product/dji-mini-3-dji-rc-n1)'],
          ['Fly More Combo', '[$619](/product/dji-mini-4k-fly-more-combo)', '[$839](/product/dji-mini-3-fly-more-combo-dji-rc)']
        ]
      } },
      `Choose the Mini 4K if price is the priority and you want the simplest possible start. Choose the Mini 3 if you care about the larger 1/1.3-inch sensor, want the option of a screen controller, or expect to fly often enough that a Fly More Combo with a charging hub and bag will pay for itself. The gap between the two lowest-priced packages is only $60, so many buyers find the Mini 3 with the RC-N1 a better long-term purchase.`,
      { h2: `A specification-based DJI Mini 3 review` },
      `People often search for a DJI Mini 3 review before they buy, so here is what the specifications tell you, rather than first-hand flight impressions. The Mini 3 combines a sub-249 g take-off weight with a 1/1.3-inch sensor, which is a rare pairing at this price. The weight keeps CASA compliance simple for the lightweight class, and the sensor gives more detail in the shadows and highlights than the smallest sensors found on cheaper drones. The two controller options matter too. The phone-based RC-N1 suits pilots who want to save money, while the DJI RC with its built-in screen suits those who want a simpler set-up in the field. The trade-off is that the Mini 3 is an older design, so it lacks features found on newer aircraft, which is why the next section matters.`,
      { h2: `Should you step up to the Mini 4 Pro or Mini 5 Pro?` },
      `If your budget stretches further, the newer Minis add a lot. The [DJI Mini 4 Pro](/product/dji-mini-4-pro) starts at $949, the [Mini 4 Pro with the RC 2](/product/dji-mini-4-pro-rc-2) is $1,209 and the [Mini 4 Pro Fly More Combo](/product/dji-mini-4-pro-fly-more-combo) is $1,449. The [DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3) starts at $1,119 and carries a 1-inch sensor with up to 36 minutes of flight. If image quality is your priority and you can afford it, those aircraft are worth the extra money. Our [Mini 5 Pro buying guide](/blog/buy-dji-mini-5-pro-australia-combos-prices) explains its four packages, and our comparison of the [Neo 2, Flip and Mini 4 Pro](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) helps you choose between the smaller models. If you are still undecided, our list of the [best drones for beginners](/blog/best-drones-for-beginners-australia) covers five easy, affordable picks.`,
      { h2: `What to add: spares and accessories for the Mini 3` },
      `The Mini 3 has a full range of spares, and every item below is listed for it. Buy at least one extra battery if you are not choosing a Fly More Combo.`,
      { ul: [
        `[DJI Mini 3 Series Intelligent Flight Battery](/product/dji-mini-3-series-intelligent-flight-battery), $99: the standard pack that keeps the Mini 3 under 250 g.`,
        `[DJI Mini 4 Pro/Mini 3 Series Intelligent Flight Battery Plus](/product/dji-mini-4-pro-mini-3-series-intelligent-flight-battery-plus), $149: the higher-capacity pack. It extends flight time but makes the aircraft heavier than 250 g.`,
        `[DJI Mini 4 Pro/Mini 3 Series Two-Way Charging Hub](/product/dji-mini-4-pro-mini-3-series-two-way-charging-hub), $69: charges several batteries in one place.`,
        `[DJI Mini 3/Lito Series Propellers](/product/dji-mini-3-lito-series-propellers), $19: a spare set keeps you flying after a prop strike.`
      ] },
      `Browse every Mini accessory in the [batteries and accessories category](/category/batteries), and read our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) to make the packs last. For the Mini 4K, the Fly More Combo is the route to extra batteries, so choose it on day one if you can.`,
      { h2: `Flying under 250 g in Australia` },
      `The reason both aircraft sell so well to first-time owners is their weight. Staying under 250 g keeps the aircraft in the lightweight class, which is why travellers and beginners favour it. That advantage holds only while you use the standard battery, because the Plus battery on the Mini 3 pushes the aircraft above 250 g. Rules also change, so always confirm the current requirements on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and read our [FAQ on registering a drone and CASA rules](/faq) before you fly. Keep clear of people, airports and restricted areas, and keep the aircraft in sight.`,
      { h2: `Which budget Mini should you buy?` },
      { ul: [
        `**You want the lowest possible price:** the [Mini 4K](/product/dji-mini-4k) at $449.`,
        `**You want a first drone with spare batteries:** the [Mini 4K Fly More Combo](/product/dji-mini-4k-fly-more-combo) at $619.`,
        `**You want the larger sensor and a phone as the screen:** the [Mini 3 with the RC-N1](/product/dji-mini-3-dji-rc-n1) at $509.`,
        `**You want a screen controller and no phone:** the [Mini 3 with the DJI RC](/product/dji-mini-3-dji-rc) at $659.`,
        `**You fly often or travel:** the [Mini 3 Fly More Combo](/product/dji-mini-3-fly-more-combo-dji-rc) at $839.`
      ] },
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, and we will email your payment details and confirm dispatch. If you cannot decide between the two Minis, send us a message through the [quote form](/quote) and a specialist will recommend one. You can also see every model together in our [DJI Mini and Air range](/category/camera-drones/dji-mini-and-air).`,
      { faq: [
        { q: `How much does the DJI Mini 4K cost in Australia?`, a: `The DJI Mini 4K is $449, and the DJI Mini 4K Fly More Combo is $619. Both prices are in Australian dollars with free express shipping.` },
        { q: `How much does the DJI Mini 3 cost in Australia?`, a: `The DJI Mini 3 with the RC-N1 is $509, the Mini 3 with the DJI RC screen controller is $659 and the Mini 3 Fly More Combo with the DJI RC is $839.` },
        { q: `What is the difference between the DJI Mini 4K and Mini 3?`, a: `The Mini 4K is the cheaper, simpler aircraft with a 3-axis gimbal and 4K video. The Mini 3 has a 1/1.3-inch sensor and is available with a phone-based or a screen controller, with a Fly More Combo that includes a charging hub and a shoulder bag.` },
        { q: `Are the DJI Mini 4K and Mini 3 under 250 g?`, a: `Yes. The Mini 4K weighs under 250 g and the Mini 3 under 249 g. With the Plus battery fitted, the Mini 3 is heavier than 250 g, so check the current CASA rules before flying.` },
        { q: `Which is the best first drone, the Mini 4K or the Mini 3?`, a: `The Mini 4K Fly More Combo is the best-value starter for most beginners. Choose the Mini 3 if you want the larger sensor or the option of a screen controller.` }
      ] }
    ],
    targetKeywords: ['dji mini 4k drone', 'dji mini 3 vs mini 4k', 'dji mini 3 review', 'dj1 mini 4k drone']
  },
  {
    id: 'post-22',
    slug: 'buy-fpv-goggles-australia-dji-goggles-3-vs-n3',
    intent: 'transactional',
    title: `Buy FPV Goggles in Australia: DJI Goggles 3 vs Goggles N3, Controllers and Kits`,
    metaTitle: `DJI Goggles 3 vs N3: Price in Australia and Which to Buy`,
    metaDescription: `Buying FPV goggles in Australia? Compare DJI Goggles 3 and Goggles N3 with controllers, Avata 2 combos and O4 Air Units, with AUD prices and free shipping.`,
    subtitle: `Which goggles, which controller and which kit to buy first, with the real price gap between the premium and entry-level headsets.`,
    date: 'October 2026',
    dateISO: '2026-10-29',
    modifiedISO: '2026-10-29',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['FPV Goggles', 'DJI Goggles 3', 'Buying Guide'],
    excerpt: `DJI Goggles 3 cost $869 and the Goggles N3 cost $359, but inside an Avata 2 combo the gap is only $220. We compare both with controllers and kits.`,
    image: '/images/blog-fpv-goggles-buying-guide.webp',
    imageAlt: `DJI Goggles 3, DJI Goggles N3 and the DJI Avata 2 FPV drone`,
    relatedProducts: ['dji-goggles-3', 'dji-goggles-n3', 'dji-avata-2-fly-more-combo-single-battery', 'dji-rc-motion-3'],
    content: [
      `FPV flying puts you in the pilot's seat. Instead of watching a small aircraft in the sky, you wear goggles and see what the drone sees, with the horizon tilting as it banks and the ground rushing past as it dives. It is the most immersive way to fly, and it is why searches for FPV goggles, the DJI FPV controller and the DJI O4 Air Unit Pro keep rising in Australia. It is also a confusing market to enter, because goggles, controllers and aircraft are sold in several combinations at very different prices. This guide explains the difference between the DJI Goggles 3 and the Goggles N3, which controller to pair with them, which complete kits are worth buying and when a custom build with an O4 Air Unit makes sense, all with Australian prices.`,
      { h2: `What FPV goggles actually do` },
      `FPV stands for first-person view. The aircraft sends a live video feed to the goggles, so the picture fills your vision instead of appearing on a phone or a controller screen. A good headset gives a clear, low-latency image, because the delay between what the drone sees and what you see decides how precisely you can fly. DJI goggles also work with a controller you choose, which is the second part of the decision. In practice you are buying three things: goggles, a controller and an aircraft that works with both.`,
      { h2: `DJI Goggles 3 vs DJI Goggles N3 at a glance` },
      `DJI sells two current headsets, and the right one depends on how much you want to spend and how much image quality matters to you. For which FPV drone to pair them with, see our [best FPV drone guide](/blog/best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners).`,
      { table: {
        head: ['', 'DJI Goggles 3', 'DJI Goggles N3'],
        rows: [
          ['Position', 'Premium FPV goggles', 'Entry-level FPV goggles'],
          ['Display', 'Micro-OLED, 1080p, up to 100 Hz', 'Immersive FPV view for compatible aircraft'],
          ['Best for', 'FPV and Avata pilots who want the flagship experience', 'Beginners who want goggles at a lower price'],
          ['Price (AUD)', '[$869](/product/dji-goggles-3)', '[$359](/product/dji-goggles-n3)']
        ]
      } },
      `The Goggles 3 are DJI's premium headset, with micro-OLED displays that give a sharp, low-latency first-person view. The [DJI Goggles N3](/product/dji-goggles-n3) bring the same immersive view to the Avata 2 and similar aircraft at a much lower price. For a first headset, the N3 is a sensible choice. For a pilot who expects to fly often, the sharper display of the Goggles 3 is the upgrade people usually regret not buying.`,
      { h2: `The real price gap: why the combo changes the maths` },
      `Looking at the headsets alone, the Goggles 3 cost $510 more than the Goggles N3. That is a lot to pay for a first headset. The picture changes when you buy a kit, because DJI sells the Avata 2 with either set of goggles, and the difference between the combos is much smaller than the difference between the headsets.`,
      { table: {
        head: ['Avata 2 kit', 'Goggles', 'Controller', 'Batteries', 'Price (AUD)'],
        rows: [
          ['[Fly Smart Combo (Single Battery)](/product/dji-avata-2-fly-smart-combo-single-battery)', 'Goggles N3', 'RC Motion 3', 'One', '$1,049'],
          ['[Fly More Combo (Single Battery)](/product/dji-avata-2-fly-more-combo-single-battery)', 'Goggles 3', 'RC Motion 3', 'One', '$1,269'],
          ['[Fly Smart Combo (Three Batteries)](/product/dji-avata-2-fly-smart-combo-three-batteries)', 'Goggles N3', 'RC Motion 3', 'Three, with charging hub', '$1,279'],
          ['[Fly More Combo (Three Batteries)](/product/dji-avata-2-fly-more-combo-three-batteries)', 'Goggles 3', 'RC Motion 3', 'Three, with charging hub', '$1,559']
        ]
      } },
      `Inside the single-battery kits the step up to the Goggles 3 costs $220, and inside the three-battery kits it costs $280. If you already know you want an Avata 2, buying the Fly More Combo with the Goggles 3 is a far better deal than buying the Fly Smart Combo now and the premium headset later. If your budget is tight or you are not sure FPV is for you, the Fly Smart Combo is the cheaper entry, and the [DJI Goggles N3](/product/dji-goggles-n3) are good enough to learn on.`,
      { h2: `The DJI Avata 2: the aircraft these goggles are made for` },
      `The [DJI Avata 2](/product/dji-avata-2-drone-only) is an immersive FPV drone with a 1/1.3-inch 12 MP camera, 4K video at up to 60 fps and a 155° field of view. Its propellers are protected, it takes off at about 377 g and it flies for up to 23 minutes per battery. The drone alone costs $649, and the goggles and controller are sold in the kits above. It is the easiest way to learn FPV, because the protected props make a bump into a wall or a tree far less costly than on an open-frame racing quad. Our guide to the [DJI Avata 360 vs the Avata 2](/blog/dji-avata-360-vs-avata-2-fpv-drone-guide) explains how the newer model compares.`,
      { h2: `A cheaper first step: the Neo 2 Motion Fly More Combo` },
      `If a full FPV drone feels like too big a jump, the [DJI Neo 2 Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo) at $989 is a gentle introduction. It pairs the palm-sized Neo 2, about 151 g with 4K video up to 60 fps, with the Goggles N3, a motion controller and extra batteries. The motion controller steers the aircraft with simple hand movements while the goggles give you a first-person view. It suits beginners who want a fun, immersive first flight. Our guide to the [Neo 2 Fly More Combo](/blog/dji-neo-2-fly-more-combo-guide) explains which Neo 2 kit to buy.`,
      { h2: `Which controller should you buy?` },
      `The controller is the most personal choice in FPV, because it decides how the aircraft feels in your hands. DJI offers two styles that work with its goggles, and we stock both.`,
      { table: {
        head: ['Controller', 'Style', 'Best for', 'Price (AUD)'],
        rows: [
          ['[DJI RC Motion 3](/product/dji-rc-motion-3)', 'One-handed motion control', 'Beginners and Avata 2 pilots who want simple, intuitive flying', '$139'],
          ['[DJI FPV Remote Controller 3](/product/dji-fpv-remote-controller-3)', 'Joystick-style sticks', 'Pilots who want precise manual control', '$229'],
          ['[DJI RC Motion 2](/product/dji-rc-motion-2)', 'Motion control', 'Compatible DJI drones; check the product page', '$279'],
          ['[DJI Motion Controller](/product/dji-motion-controller)', 'One-handed motion control', 'Compatible DJI drones; check the product page', '$229']
        ]
      } },
      `Motion controllers feel natural because you steer by moving your hand and wrist. That makes them the easiest way to start, and they are included in every Avata 2 kit above. The FPV Remote Controller 3 gives you the familiar stick feel that many experienced pilots prefer for manual flying. Before you buy a controller on its own, check the product page to confirm that it works with your aircraft, because compatibility varies between the models. Our guide to [DJI controllers explained](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro) covers the screen controllers as well.`,
      { h2: `DJI O4 Air Unit and O4 Air Unit Pro for custom FPV builds` },
      `Not every FPV pilot buys a ready-to-fly aircraft. Builders who assemble their own drone need a video link, and DJI sells that as a compact module. The [DJI O4 Air Unit](/product/dji-o4-air-unit) at $189 is a compact digital video transmission unit that gives a custom build a DJI digital FPV video link. The [DJI O4 Air Unit Pro](/product/dji-o4-air-unit-pro) at $349 adds a higher-grade camera for experienced builders and racers who want the best DJI digital FPV image on their airframe. These are components for people who are comfortable building and tuning an aircraft, so most beginners should start with a ready-to-fly kit.`,
      { h2: `Goggles accessories worth ordering` },
      `Goggles are a piece of equipment you carry and wear, so a few accessories are worth adding.`,
      { ul: [
        `[DJI Goggles Carry More Backpack](/product/dji-goggles-carry-more-backpack), $169: a backpack designed to carry goggles, a drone and accessories together.`,
        `[DJI FPV Goggles Battery](/product/dji-fpv-goggles-battery), $49: a battery for the original DJI FPV goggles.`,
        `[DJI FPV Goggles Antenna (Dual Band)](/product/dji-fpv-goggles-antenna-dual-band), $29: an antenna for the original DJI FPV goggles.`,
        `[DJI Avata 2 Intelligent Flight Battery](/product/dji-avata-2-intelligent-flight-battery), $119: a spare battery for the Avata 2.`,
        `[DJI Avata 2 Two-Way Charging Hub](/product/dji-avata-2-two-way-charging-hub), $79: charges several batteries together.`,
        `[DJI Avata 2 Propellers](/product/dji-avata-2-propellers), $19: a spare set for the inevitable bump.`
      ] },
      `You can browse every headset and controller in the [controllers and goggles category](/category/batteries/controllers-and-goggles), and the [bags and covers category](/category/batteries/bags-and-covers) lists more ways to carry them. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to look after the packs.`,
      { h2: `Flying FPV safely and legally in Australia` },
      `FPV adds a responsibility that normal flying does not, because you cannot see the airspace around the aircraft while wearing goggles. Australian rules generally require you to keep the aircraft in sight, and goggles block that view, so plan your flying with a friend watching the drone. Check the current requirements on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our [FAQ on registering a drone and CASA rules](/faq), stay clear of people, buildings and airports, and set your return-to-home altitude before you fly. A spotter, a clear field and a sensible battery warning level matter more than any piece of equipment.`,
      { h2: `Which FPV goggles and kit should you buy?` },
      { ul: [
        `**You want the best headset and are buying a kit:** the [Avata 2 Fly More Combo with the Goggles 3](/product/dji-avata-2-fly-more-combo-three-batteries), $1,559 with three batteries.`,
        `**You want the cheapest way into FPV:** the [Avata 2 Fly Smart Combo](/product/dji-avata-2-fly-smart-combo-single-battery) with the Goggles N3, $1,049.`,
        `**You want a gentler, lighter start:** the [Neo 2 Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo), $989.`,
        `**You already own an aircraft and need only a headset:** the [Goggles N3](/product/dji-goggles-n3) at $359 or the [Goggles 3](/product/dji-goggles-3) at $869.`,
        `**You are building your own drone:** the [O4 Air Unit](/product/dji-o4-air-unit) at $189 or the [O4 Air Unit Pro](/product/dji-o4-air-unit-pro) at $349.`
      ] },
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, and we will email your payment details and confirm dispatch. If you are unsure which goggles and controller match your aircraft, send us a message through the [quote form](/quote) and a specialist will confirm the right combination before you order. You can also see the whole [DJI Neo and FPV range](/category/camera-drones/dji-neo-and-fpv).`,
      { faq: [
        { q: `How much do DJI FPV goggles cost in Australia?`, a: `The DJI Goggles N3 are $359 and the DJI Goggles 3 are $869. Both prices are in Australian dollars with free express shipping.` },
        { q: `What is the difference between the DJI Goggles 3 and Goggles N3?`, a: `The Goggles 3 are DJI's premium headset with micro-OLED displays, while the Goggles N3 are the entry-level option that brings the same immersive view to the Avata 2 and similar aircraft at a lower price.` },
        { q: `Which Avata 2 combo should I buy?`, a: `The Fly More Combo includes the Goggles 3 and RC Motion 3, from $1,269. The Fly Smart Combo includes the Goggles N3 and RC Motion 3, from $1,049. Inside a kit, the Goggles 3 upgrade costs $220 to $280.` },
        { q: `Which DJI FPV controller should I buy?`, a: `The DJI RC Motion 3 at $139 is the easiest to learn, with one-handed motion control. The DJI FPV Remote Controller 3 at $229 gives stick control for precise manual flying.` },
        { q: `Do I need a spotter to fly FPV in Australia?`, a: `Australian rules generally require you to keep the aircraft in sight, and goggles block your view of the airspace, so a second person acting as a spotter is the safe approach. Check the current CASA rules before you fly.` }
      ] }
    ],
    targetKeywords: ['fpv goggles', 'dji fpv controller', 'dji o4 air unit pro', 'dji goggles 3 vs n3', 'dji goggles 3', 'dji goggles']
  },
  {
    id: 'post-23',
    slug: 'buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro',
    intent: 'transactional',
    title: `Buy the DJI Flip in Australia: Which Combo to Choose, What It Costs and How It Compares`,
    metaTitle: `Buy DJI Flip Australia: Combos and Prices`,
    metaDescription: `Buying the DJI Flip in Australia? Compare the RC-N3, RC 2 and Fly More Combo with AUD prices, spares, and the Neo 2 and Mini 4 Pro, with free shipping.`,
    subtitle: `Three ways to buy the foldable vlog drone with built-in propeller guards, what each costs and the spares to order on day one.`,
    date: 'October 2026',
    dateISO: '2026-10-30',
    modifiedISO: '2026-10-30',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Flip', 'Buying Guide', 'Camera Drones'],
    excerpt: `The DJI Flip starts at $559 and reaches $919 as a complete kit. We compare each package, set the Flip against the Neo 2 and Mini 4 Pro, and list the spares to buy with it.`,
    image: '/images/blog-dji-flip-buying-guide.webp',
    imageAlt: `DJI Flip with the RC-N3, with the RC 2 and the Fly More Combo with two extra batteries`,
    relatedProducts: ['dji-flip-dji-rc-n3', 'dji-flip-dji-rc-2', 'dji-flip-fly-more-combo-dji-rc-2', 'dji-flip-intelligent-flight-battery'],
    content: [
      `The DJI Flip is the drone people search for when they want to start filming from the air without worrying about the propellers. It is a foldable vlog drone with the guards built in, a 1/1.3-inch camera, 4K video at up to 60 fps and a take-off weight of about 249 g. With thousands of Australians searching for the DJI Flip every month, the most common question is no longer what it is, but which package to buy. There are three, they cost between $559 and $919, and the difference is the controller and the amount of battery power you receive. This guide explains each package, what it includes, who it suits, how the Flip compares with the Neo 2 and the Mini 4 Pro, and which spares are worth adding to the first order. You can check the specifications in this guide on DJI's official page for the [DJI Flip](https://www.dji.com/global/flip/specs).`,
      { h2: `What you are buying: the DJI Flip at a glance` },
      `The Flip is built around one idea: a camera drone that feels safe to fly near people, walls and furniture. The propeller guards are part of the aircraft, so there is nothing to clip on or lose. That makes it a natural first drone for vloggers, families and travellers, and a friendlier choice for flying in tight spaces than an open-propeller aircraft.`,
      { ul: [
        `**Camera:** 1/1.3-inch CMOS sensor, 48 MP.`,
        `**Video:** 4K at up to 60 fps.`,
        `**Weight:** about 249 g with built-in propeller guards.`,
        `**Flight time:** up to 31 minutes per battery.`,
        `**Controllers:** the DJI RC-N3, which uses your smartphone as the screen, or the DJI RC 2, which has a 5.5-inch screen built in.`
      ] },
      { h2: `Three ways to buy the DJI Flip` },
      `Every package uses the same aircraft and the same camera. The table shows what each includes and its price in Australian dollars. Want goggles for FPV flying? See [DJI Goggles 3 vs N3 prices in Australia](/blog/buy-fpv-goggles-australia-dji-goggles-3-vs-n3). Our [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip) compares the Flip with the cheaper Neo, Mini and Lito drones. For the RC 2 and what it saves in each package, see our [DJI RC 2 price guide](/blog/buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings). To compare it with the Neo 2, read our [DJI Flip vs Neo 2 guide](/blog/dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared).`,
      { table: {
        head: ['Package', 'Controller', 'What is included', 'Price (AUD)'],
        rows: [
          ['[DJI Flip (RC-N3)](/product/dji-flip-dji-rc-n3)', 'DJI RC-N3, uses your smartphone', 'Aircraft and controller', '$559'],
          ['[DJI Flip (RC 2)](/product/dji-flip-dji-rc-2)', 'DJI RC 2 with built-in screen', 'Aircraft and screen controller', '$759'],
          ['[DJI Flip Fly More Combo (RC 2)](/product/dji-flip-fly-more-combo-dji-rc-2)', 'DJI RC 2 with built-in screen', 'Two additional batteries, charging hub and shoulder bag', '$919']
        ]
      } },
      { h2: `DJI Flip with the RC-N3: the lowest entry price` },
      `At $559 the [DJI Flip with the RC-N3](/product/dji-flip-dji-rc-n3) is the cheapest way into the Flip. The RC-N3 is a compact controller that holds your smartphone and uses it as the display, which keeps the price and the weight of the kit down. It is a great first camera drone for vloggers, families and travellers who want an easy, safer-feeling aircraft and already own a modern phone. The thing to plan for is battery life. One battery gives up to 31 minutes, which sounds generous until you spend a few of those minutes learning the controls, so most buyers who start here add a spare battery within the first month.`,
      { h2: `DJI Flip with the RC 2: no phone required` },
      `The [DJI Flip with the RC 2](/product/dji-flip-dji-rc-2) at $759 adds $200 for the screen controller. The RC 2 has a bright 5.5-inch display built in, so there is no phone to clip on, no app to open on your own device and a faster set-up in the field. That matters more than it sounds when you fly outdoors often, because a phone on a controller can be hard to read in sun and can run flat in the middle of a shoot. Choose this package if you fly regularly and want a bright screen from day one. Our guide to [DJI controllers explained](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro) compares the RC-N3 and the RC 2 in more detail.`,
      { h2: `DJI Flip Fly More Combo: the complete kit` },
      `The [DJI Flip Fly More Combo with the RC 2](/product/dji-flip-fly-more-combo-dji-rc-2) at $919 is the most complete way to buy. It adds two additional Intelligent Flight Batteries, a charging hub and a shoulder bag to the Flip and RC 2. That is $160 more than the RC 2 package, and it gives you three batteries in total, so one outing can cover several flights. It is ideal for vloggers and families who want several flights per outing and a bag to carry it all, and it is the package we recommend to most buyers because the alternative is buying those pieces one at a time.`,
      { h2: `Which DJI Flip package should you buy?` },
      { ul: [
        `**You want the lowest price and will use your phone:** the [Flip with the RC-N3](/product/dji-flip-dji-rc-n3) at $559.`,
        `**You want a built-in screen:** the [Flip with the RC 2](/product/dji-flip-dji-rc-2) at $759.`,
        `**You want several flights per outing and a bag:** the [Fly More Combo](/product/dji-flip-fly-more-combo-dji-rc-2) at $919.`
      ] },
      `If you cannot decide, work out how long you will fly in a typical outing. If it is more than half an hour, the Fly More Combo is the only package that does not leave you waiting for a charge.`,
      { h2: `DJI Flip vs DJI Neo 2 vs DJI Mini 4 Pro` },
      `Three small DJI drones compete for the same buyer, so here is how they differ. The [DJI Neo 2](/product/dji-neo-2-drone-only) is smaller and cheaper, weighing about 151 g and recording 4K at up to 60 fps. The [DJI Mini 4 Pro](/product/dji-mini-4-pro) is the step up for image quality, with a 1/1.3-inch 48 MP camera, up to 34 minutes of flight and a weight under 249 g.`,
      { table: {
        head: ['', 'DJI Neo 2', 'DJI Flip', 'DJI Mini 4 Pro'],
        rows: [
          ['Weight', 'About 151 g', 'About 249 g', 'Under 249 g'],
          ['Video', '4K up to 60 fps', '4K up to 60 fps', '4K, 48 MP camera'],
          ['Flight time', 'See product page', 'Up to 31 min', 'Up to 34 min'],
          ['Propeller guards', 'See product page', 'Built in', 'Optional guard accessory'],
          ['Starting price', '[$409](/product/dji-neo-2-drone-only)', '[$559](/product/dji-flip-dji-rc-n3)', '[$949](/product/dji-mini-4-pro)']
        ]
      } },
      `The Flip sits in the middle. Choose the Neo 2 if you want the smallest, lowest-priced aircraft and love flying close to the action. Choose the Mini 4 Pro if image quality and flight time matter most and you are happy to fly without built-in guards. Choose the Flip if you want a proper camera drone with guards that cannot fall off. Our full comparison of the [Neo 2, Flip and Mini 4 Pro](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) goes deeper, and our guide to the [Neo 2 Fly More Combo](/blog/dji-neo-2-fly-more-combo-guide) explains which Neo 2 kit to buy. If your budget stretches, our [Mini 5 Pro buying guide](/blog/buy-dji-mini-5-pro-australia-combos-prices) covers the 1-inch sensor option, and the [Mini 4K and Mini 3 guide](/blog/buy-dji-mini-4k-vs-mini-3-australia-prices) covers the lowest-priced Minis.`,
      { h2: `What to add: spares worth ordering with your Flip` },
      `A few small purchases make the first day easier. Every item below is listed for the Flip, so you can order it with the aircraft.`,
      { ul: [
        `[DJI Flip Intelligent Flight Battery](/product/dji-flip-intelligent-flight-battery), $99: a spare pack for up to 31 minutes of flight, the first accessory most buyers add.`,
        `[DJI Flip Parallel Charging Hub](/product/dji-flip-parallel-charging-hub), $69: charges several batteries together, useful if you start with the basic package and add spares.`,
        `[DJI Flip Propellers](/product/dji-flip-propellers), $19: a spare set keeps the drone flying after a knock.`
      ] },
      `You can browse everything for the Flip and the other small models in the [DJI Mini and Air range](/category/camera-drones/dji-mini-and-air) and the [drone batteries category](/category/batteries/drone-batteries). Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to look after the packs so they last, and our list of the [best drones for beginners](/blog/best-drones-for-beginners-australia) shows how the Flip fits among the easy options.`,
      { h2: `Flying a 249 g drone in Australia` },
      `At about 249 g the Flip is close to the 250 g limit that makes small drones simple to fly, which is one reason the weight is such a selling point. Rules depend on the weight of the aircraft and on whether you fly for fun or for paid work, and they change from time to time. Always confirm the current requirements on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) before your first flight, read our [FAQ on registering a drone and CASA rules](/faq) and keep clear of people, airports and restricted areas. Built-in guards reduce the risk of a collision, but they do not replace careful flying and keeping the aircraft in sight.`,
      { h2: `Should you buy a new or used Flip?` },
      `A new Flip arrives with a full warranty, genuine batteries and current firmware. A used one may be cheaper, but a worn battery or a cracked guard can erase the saving quickly, so read our guide to [buying a new or used DJI drone](/blog/buying-a-new-vs-used-dji-drone-australia) before you commit. If you want a drone for paid work rather than a hobby, our [enterprise drone category](/category/enterprise-drones) lists the commercial aircraft.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, and we will email your payment details and confirm dispatch. If you are unsure which package suits you, send us a message through the [quote form](/quote) and a specialist will recommend one.`,
      { faq: [
        { q: `How much does the DJI Flip cost in Australia?`, a: `The DJI Flip with the RC-N3 is $559, the Flip with the RC 2 is $759 and the Flip Fly More Combo with the RC 2 is $919. All prices are in Australian dollars with free express shipping.` },
        { q: `Which DJI Flip combo is best?`, a: `For most buyers the Fly More Combo is the best value because it adds two extra batteries, a charging hub and a shoulder bag to the RC 2 package. Choose the RC-N3 version if you want the lowest price and are happy to use your phone as the screen.` },
        { q: `Does the DJI Flip have propeller guards?`, a: `Yes. The guards are built in, which makes the Flip friendlier around people and objects than an open-propeller drone.` },
        { q: `How long does the DJI Flip fly?`, a: `Up to 31 minutes per battery. A Fly More Combo gives you three batteries for several flights in a day.` },
        { q: `Is the DJI Flip better than the DJI Neo 2 or Mini 4 Pro?`, a: `The Neo 2 is smaller and cheaper, the Mini 4 Pro offers more flight time and a higher-end camera, and the Flip adds built-in propeller guards at a price between the two.` }
      ] }
    ],
    targetKeywords: ['dji flip', 'dji flip fly more combo', 'dji flip price', 'dji flip drone']
  },
  {
    id: 'post-24',
    slug: 'buy-dji-matrice-australia-matrice-4-30-400-compared-by-price',
    intent: 'transactional',
    title: `Buy a DJI Matrice in Australia: Matrice 4, Matrice 30 and Matrice 400 Compared by Price and Job`,
    metaTitle: `Buy a DJI Matrice in Australia: 4, 30 and 400`,
    metaDescription: `Which DJI Matrice should you buy in Australia? Compare the Matrice 4E, 4T, 30, 30T and 400 with AUD prices, Care bundles, docks and a fast quote.`,
    subtitle: `Match the aircraft to the job: mapping, thermal, inspection or heavy-lift, with the price of each bundle and what to budget on top.`,
    date: 'October 2026',
    dateISO: '2026-10-30',
    modifiedISO: '2026-10-30',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Matrice', 'Enterprise Drones', 'Buying Guide'],
    excerpt: `DJI Matrice aircraft in our range start at $7,395 and reach $18,550. We match the Matrice 4E, 4T, 30, 30T and 400 to the job, price each bundle and explain how to get a fleet quote.`,
    image: '/images/blog-dji-matrice-buying-guide.webp',
    imageAlt: `DJI Matrice 4 Enterprise, DJI Matrice 30 and the DJI Matrice 400 enterprise drones`,
    relatedProducts: ['dji-matrice-4-enterprise', 'dji-matrice-4-thermal', 'dji-matrice-30', 'dji-matrice-400-worry-free-plus-combo'],
    content: [
      `Choosing a DJI Matrice is a business decision, not a hobby purchase. The aircraft you buy decides which jobs you can quote for, how long a crew stays in the field and how much you spend on batteries, payloads and cover for the next several years. Searches for the DJI Matrice and for commercial drones in Australia keep growing as utilities, councils, surveyors, emergency services and farms replace manual inspection with aircraft. This guide matches each Matrice in our range to the work it does best, lists the price of every bundle in Australian dollars, shows what to budget on top of the aircraft, and explains how to get a written quote for a fleet. You can check the specifications in this guide on DJI's official page for the [DJI Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs).`,
      { h2: `The DJI Matrice range at a glance` },
      `Four families cover most commercial work. The Matrice 4 series is the newest and lightest, built for mapping and fast inspection. The Matrice 30 series is the weather-resistant all-rounder. The Matrice 400 is the heavy-lift platform for crews who carry more than one payload. All of them carry cameras and a laser rangefinder, and the thermal versions add a radiometric thermal camera for night and heat work.`,
      { table: {
        head: ['Aircraft', 'Best for', 'Flight time', 'Price (AUD)'],
        rows: [
          ['[DJI Matrice 4 Enterprise](/product/dji-matrice-4-enterprise)', 'Mapping and fast inspection', 'Up to 49 min', '$7,395'],
          ['[DJI Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo)', 'Mapping with Care Enterprise cover', 'Up to 49 min', '$8,360'],
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', 'Thermal, public safety, night work', 'Up to 49 min', '$10,159'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', 'Thermal with Care Enterprise cover', 'Up to 49 min', '$11,248'],
          ['[DJI Matrice 30](/product/dji-matrice-30)', 'IP55 inspection, portable', 'Up to 41 min', '$10,989'],
          ['[DJI Matrice 30T](/product/dji-matrice-30t)', 'IP55 thermal inspection', 'Up to 41 min', '$14,917'],
          ['[DJI Matrice 400 Worry-Free Plus Combo](/product/dji-matrice-400-worry-free-plus-combo)', 'Heavy-lift, multi-payload', 'See product page', '$18,550']
        ]
      } },
      { h2: `DJI Matrice 4 series: mapping and thermal in a 1.2 kg airframe` },
      `The [Matrice 4 Enterprise](/product/dji-matrice-4-enterprise) at $7,395 is built around a 4/3 CMOS wide camera with a mechanical shutter, which matters for mapping because the shutter avoids the distortion that rolling-shutter cameras introduce on a fast pass. Two telephoto cameras and a laser rangefinder sit beside it, and the whole aircraft weighs about 1.2 kg and flies for up to 49 minutes. It is lighter and quicker to deploy than the Matrice 30 series, which makes it the natural choice for surveyors and for emergency teams who need to launch in minutes. If you want it with protection included, the [Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo) at $8,360 adds Care Enterprise coverage.`,
      `The thermal version, the [Matrice 4 Thermal](/product/dji-matrice-4-thermal) at $10,159, adds a 640×512 thermal camera with a sensitivity of 50 mK or better, plus a near-infrared auxiliary light for night work. It suits public safety, search and rescue and inspection crews who work day and night. The [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248 adds Care Enterprise coverage and extra batteries.`,
      { h2: `DJI Matrice 30 series: the weather-resistant all-rounder` },
      `The [Matrice 30](/product/dji-matrice-30) at $10,989 is the aircraft to choose when the weather will not cooperate. It carries an IP55 rating, operates from -20°C to 50°C and folds into a backpack case, with a 12 MP wide camera, a 48 MP zoom camera (5–16× optical) and a laser rangefinder that reaches 1,200 m. Flight time is up to 41 minutes with hot-swappable batteries, and it takes off at about 3.77 kg with batteries. The [Matrice 30T](/product/dji-matrice-30t) at $14,917 adds a 640×512 radiometric thermal camera, which makes it a favourite for firefighting, police, power-line and solar inspection. Both are also sold as Worry-Free combos, covered below.`,
      { h2: `DJI Matrice 400: heavy-lift for crews with several payloads` },
      `The [Matrice 400 Worry-Free Plus Combo](/product/dji-matrice-400-worry-free-plus-combo) at $18,550 is DJI's heavy-lift Matrice 400 platform with a Worry-Free Plus bundle and Care coverage. It carries multiple payloads, with dual and third gimbal connectors available, for demanding inspection and survey work. It suits specialist operators and public safety agencies who need more than one sensor on the same flight. If you plan to add a second or third gimbal, budget for the connectors: the [dual gimbal connector](/product/dji-matrice-400-dual-gimbal-connector) is $390 and the [third gimbal connector](/product/dji-matrice-400-third-gimbal-connector) is $230.`,
      { h2: `Which DJI Matrice for which job?` },
      { ul: [
        `**Mapping and surveying:** the Matrice 4 Enterprise or 4E Plus Combo, for the mechanical-shutter wide camera.`,
        `**Search and rescue, police and fire at night:** the Matrice 4 Thermal or Matrice 30T, for the thermal camera and light.`,
        `**Inspection in poor weather:** the Matrice 30 or 30T, for IP55 and a wide temperature range.`,
        `**Multiple sensors on one aircraft:** the Matrice 400, for its heavy-lift capacity and extra gimbal connectors.`,
        `**Heavy thermal payloads and long-range zoom:** a Matrice 350 RTK with a Zenmuse H30T. Ask us about the aircraft and read our guide to [thermal imaging cameras](/blog/buy-thermal-imaging-camera-australia-flir-vs-dji-thermal-cameras).`
      ] },
      { h2: `Worry-Free and Care Enterprise: what the bundles add` },
      `Enterprise aircraft are expensive to repair, so most commercial buyers choose a bundle with DJI Care Enterprise coverage. The Basic and Plus levels differ in how much they cover, and you should read DJI's terms before you buy. Here is how the bundles are priced.`,
      { table: {
        head: ['Bundle', 'Cover', 'Price (AUD)'],
        rows: [
          ['[Matrice 30 Worry-Free Basic Combo](/product/matrice-30-worry-free-basic-combo)', 'Care Enterprise Basic', '$10,989'],
          ['[Matrice 30 Worry-Free Plus Combo](/product/matrice-30-worry-free-plus-combo)', 'Care Enterprise Plus', '$11,363'],
          ['[Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', 'Care Enterprise Basic', '$14,917'],
          ['[Matrice 30T Worry-Free Plus Combo](/product/matrice-30t-worry-free-plus-combo)', 'Care Enterprise Plus', '$15,473']
        ]
      } },
      `For the Matrice 30T, the step from Basic to Plus costs $556. For a crew that flies daily, that is a small price for the higher level of cover.`,
      { h2: `Budget for more than the aircraft` },
      `The aircraft price is only part of the cost. Commercial crews should plan for batteries, charging, extra payload hardware and training. These items are listed for the Matrice 4 series.`,
      { ul: [
        `[DJI Matrice 4 Battery](/product/dji-matrice-4-battery), $280: spare packs keep a crew flying through a shift.`,
        `[DJI Matrice 4 Series Charging Hub (200W)](/product/dji-matrice-4-series-charging-hub-200w), $140: charges batteries together.`,
        `[DJI Matrice 4 Obstacle Sensing Module](/product/dji-matrice-4-obstacle-sensing-module), $2,380: added obstacle sensing for demanding sites.`,
        `[DJI Matrice 4 Series Carrying Case Strap](/product/dji-matrice-4-series-carrying-case-strap), $80: easier transport.`
      ] },
      `Our [enterprise accessories category](/category/enterprise-drones/enterprise-accessories) lists everything for the Matrice range, and our [thermal and mapping payloads](/category/cameras-sensors) are in the cameras and sensors category.`,
      { h2: `Automate it: the DJI Dock 3` },
      `Once a crew has proven the value of a drone, the next step is often to stop sending a pilot to site. The [DJI Dock 3](/product/dji-dock-3) at $19,999 is an automated dock that launches, lands, charges and houses a compatible Matrice 4D series aircraft for remote operations through DJI FlightHub 2. If you need thermal for night security, the [DJI Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) at $34,278 includes a Matrice 4TD thermal aircraft, Care Enterprise Plus, a speaker and a spotlight. Browse the full [DJI Dock range](/category/enterprise-drones/dji-dock) to compare. These systems are quoted with training and accessories, so use the [quote form](/quote) for fleet pricing.`,
      { h2: `Rules, training and getting a quote` },
      `Flying commercially may require CASA accreditation or an operator certificate, depending on the aircraft weight and the work. Check [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our [FAQ on registering a drone and CASA rules](/faq) and plan training before the aircraft arrives. For a deeper look at how the Matrice family sits beside the Mavic 3 Enterprise and Phantom 4, read our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide), and for the mapping decision, our comparison of [LiDAR and photogrammetry](/blog/lidar-vs-photogrammetry-drone-mapping-australia).`,
      `Tell us the job, the sites, the number of aircraft and your budget through the [quote form](/quote). We will confirm the right aircraft, bundle and accessories and send a written quotation with the price per unit, warranty, availability and delivery to your location, usually within one business day.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, and we will email your payment details and confirm dispatch. Browse the whole [enterprise and thermal drone range](/category/enterprise-drones) or the [DJI Matrice range](/category/enterprise-drones/dji-matrice).`,
      { faq: [
        { q: `How much does a DJI Matrice cost in Australia?`, a: `In our range, the Matrice 4 Enterprise is $7,395, the Matrice 4 Thermal is $10,159, the Matrice 30 is $10,989, the Matrice 30T is $14,917 and the Matrice 400 Worry-Free Plus Combo is $18,550. All prices are in Australian dollars with free express shipping.` },
        { q: `Which DJI Matrice is best for thermal work?`, a: `The Matrice 4 Thermal is the lightest and most affordable, with a 640×512 thermal camera and up to 49 minutes of flight. The Matrice 30T adds an IP55 rating for poor weather and up to 41 minutes of flight.` },
        { q: `What is the difference between Worry-Free Basic and Plus?`, a: `Both bundle DJI Care Enterprise coverage with the aircraft. Plus is the higher level of cover. For the Matrice 30T the Plus bundle is $556 more than the Basic bundle.` },
        { q: `Can I buy several Matrice drones for a fleet?`, a: `Yes. Send the number of aircraft, the job and your budget through the quote form and we will send a written quotation with unit and total prices, warranty, availability and delivery.` },
        { q: `Do I need CASA approval to fly a Matrice?`, a: `Commercial flying may require CASA accreditation or an operator certificate, depending on the aircraft weight and the work. Check the CASA website, or ask us for guidance.` }
      ] }
    ],
    targetKeywords: ['dji matrice', 'commercial drones', 'dji matrice 4', 'matrice 30']
  },
  {
    id: 'post-25',
    slug: 'buy-thermal-imaging-camera-australia-flir-vs-dji-thermal-cameras',
    intent: 'transactional',
    title: `Buy a Thermal Imaging Camera in Australia: FLIR vs DJI Thermal Cameras for Drones, Compared by Price`,
    metaTitle: `Buy a Thermal Imaging Camera: FLIR vs DJI Prices`,
    metaDescription: `Buying a thermal imaging camera in Australia? Compare FLIR and DJI Zenmuse thermal cameras and thermal drones by resolution and AUD price, with a quote.`,
    subtitle: `What resolution you really need, how FLIR and DJI thermal cameras differ, and when to buy a thermal camera or a whole thermal drone.`,
    date: 'October 2026',
    dateISO: '2026-10-30',
    modifiedISO: '2026-10-30',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Imaging', 'FLIR', 'Buying Guide'],
    excerpt: `Thermal imaging cameras for drones range from $6,999 to $17,335 in our range, and thermal drones from $10,159. We compare FLIR and DJI by resolution, price and use, and explain how to choose.`,
    image: '/images/blog-thermal-imaging-camera-buying-guide.webp',
    imageAlt: `DJI Zenmuse H30T thermal camera, FLIR VUE TZ20 thermal camera and the DJI Matrice 30T thermal drone`,
    relatedProducts: ['dji-zenmuse-h30t', 'flir-vue-tz20', 'dji-mavic-pro-flir-boson-thermal-ninja', 'dji-matrice-4-thermal'],
    content: [
      `A thermal imaging camera shows heat instead of light. That single difference lets a crew find a missing person in a paddock at night, spot a failing connector on a power line, locate a leak under a roof or see which solar panels in a row are underperforming. It is why searches for thermal cameras, thermal imaging cameras and FLIR thermal cameras run into the thousands every month in Australia. It is also why buyers get confused, because the same words cover a handheld camera, a payload that bolts under a drone and a complete thermal drone. This guide explains what separates one thermal camera from another, compares the FLIR and DJI options in our range with Australian prices, and shows how to decide between buying a camera for an aircraft you own and buying a complete thermal drone.`,
      { h2: `How a thermal imaging camera works, in plain terms` },
      `Every object above absolute zero gives off infrared radiation. A thermal camera measures it with a sensor called a microbolometer and turns the readings into a picture, with warmer areas shown brighter or in colour. Unlike a normal camera it needs no light, so it works at night and through light smoke. It does not see through glass or walls, and it shows surface temperature, so the picture depends on what is in front of the lens. Reading it well is a skill, but choosing one comes down to four numbers.`,
      { ul: [
        `**Resolution:** the number of thermal pixels. 640×512 is 327,680 pixels. 1280×1024 is 1,310,720, exactly four times as many.`,
        `**Sensitivity:** how small a temperature difference the camera can show, quoted in millikelvin (mK). A lower number is better.`,
        `**Radiometric measurement:** whether the camera reports a temperature for each pixel, which matters for inspection reports.`,
        `**Lens and zoom:** a wide view finds the problem, and a narrow view or zoom lets you inspect it from a safe distance.`
      ] },
      { h2: `Thermal imaging cameras for drones: the options we supply` },
      `Our range covers three kinds of buyer: crews who already own a compatible aircraft, owners of an older airframe who want to convert it, and teams who want a ready-to-fly thermal drone. The table compares the payloads first.`,
      { table: {
        head: ['Thermal camera', 'Thermal sensor', 'Fits', 'Price (AUD)'],
        rows: [
          ['[DJI Zenmuse H30T](/product/dji-zenmuse-h30t)', '1280×1024 uncooled VOx, 30 fps', 'Matrice 350 RTK and 300 RTK', '$17,335'],
          ['[FLIR VUE TZ20](/product/flir-vue-tz20)', 'Dual FLIR Boson 640×512, 12 µm', 'DJI Matrice 200 series and Matrice 300', '$11,700'],
          ['[DJI Mavic Pro FLIR Boson Thermal Ninja](/product/dji-mavic-pro-flir-boson-thermal-ninja)', 'FLIR Boson core, 12 µm VOx', 'Conversion for the DJI Mavic Pro', '$6,999']
        ]
      } },
      { h2: `DJI Zenmuse H30T: the highest-resolution option` },
      `The [Zenmuse H30T](/product/dji-zenmuse-h30t) at $17,335 is the highest-resolution thermal option in the Zenmuse H series. Its 1280×1024 thermal sensor records at 30 fps and measures from -20°C to 1,600°C, and the same gimbal carries a 48 MP wide camera, a 40 MP zoom camera with 34× optical zoom and a laser rangefinder that reaches 3,000 m. A near-infrared auxiliary light helps in low light. It weighs 920 g and is designed for the Matrice 350 RTK and 300 RTK. This is the payload for long-range thermal inspection, search and rescue and fire support, where a bigger sensor shows detail from a greater distance. If you want the same gimbal without the thermal sensor, the [Zenmuse H30](/product/dji-zenmuse-h30) is $8,495, and the [H30T infrared density filter](/product/zenmuse-h30t-infrared-density-filter) at $230 is an accessory for hot targets.`,
      { h2: `FLIR VUE TZ20: two thermal views in one gimbal` },
      `The [FLIR VUE TZ20](/product/flir-vue-tz20) at $11,700 is built around two FLIR Boson 640×512 thermal sensors with 12 µm pixels. One gives a wide 95° view and the other a narrow 18° view, with 5× optical zoom and 4× digital zoom, so an operator can scan wide and then zoom without changing payloads. It weighs about 640 g, carries an IP44 rating and fits the DJI Matrice 200 series and Matrice 300. It is a trusted choice for firefighting and public safety teams who want two thermal views in one gimbal. The radiometric version is the TZ20-R, so ask us for details if you need temperature measurement.`,
      { h2: `FLIR Boson conversion: thermal on a small airframe` },
      `The [DJI Mavic Pro FLIR Boson Thermal Ninja](/product/dji-mavic-pro-flir-boson-thermal-ninja) at $6,999 turns a DJI Mavic Pro into a thermal drone using a FLIR Boson core. It is a compact, lower-cost way to add thermal to a small, familiar platform, and it suits inspectors, roofers and researchers. The Boson resolution and lens options are confirmed on request, so contact us before you buy to make sure the specification matches your job.`,
      { h2: `Or buy the whole thing: thermal drones with the camera built in` },
      `If you do not own a compatible aircraft, buying a complete thermal drone is often cheaper and simpler than buying a payload and an aircraft separately. The thermal camera is integrated, calibrated and covered by one warranty.`,
      { table: {
        head: ['Thermal drone', 'Thermal sensor', 'Flight time', 'Price (AUD)'],
        rows: [
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '640×512, 12 µm, 50 mK or better', 'Up to 49 min', '$10,159'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', '640×512 with Care Enterprise cover', 'Up to 49 min', '$11,248'],
          ['[DJI Matrice 30T](/product/dji-matrice-30t)', '640×512 radiometric, IP55', 'Up to 41 min', '$14,917'],
          ['[DJI Dock 3 Thermal Package](/product/dji-dock-3-thermal-package)', 'Matrice 4TD thermal with automated dock', 'See product page', '$34,278'],
          ['[FLIR ION M440 Tactical Drone](/product/flir-ion-m440-tactical-drone)', 'FLIR Boson 320 thermal, dual 12 MP visible', 'About 35 min', '$27,500']
        ]
      } },
      `Notice what the first row tells you. The Matrice 4 Thermal, at $10,159, includes the aircraft, a 640×512 thermal camera, three visual cameras and a laser rangefinder. A thermal payload alone, such as the Zenmuse H30T, costs $17,335 before you buy an aircraft to carry it. For most crews the complete thermal drone is the better first purchase, and the payload route makes sense when you already own the aircraft or need the extra resolution.`,
      { h2: `How much resolution do you need?` },
      `The right resolution depends on how far you are from the target and how small the fault is. Here is a practical guide.`,
      { ul: [
        `**Searching for people, animals or vehicles:** 640×512 is enough for most crews, because the target is large and warm against its background.`,
        `**Roofs, solar panels and building envelopes:** 640×512 works at close range, and a higher resolution lets you fly higher and cover more ground.`,
        `**Power-line hardware and substations:** the extra detail of a 1280×1024 sensor such as the H30T helps you identify a hot connector from a safe distance.`,
        `**Industrial and firefighting work:** look for radiometric measurement and a wide temperature range.`
      ] },
      `As a rule, pay for resolution only if distance is part of the job. If you can fly close to the target, a 640×512 camera does the work at a much lower price. Our [thermal drones guide](/blog/thermal-drones-australia-guide) walks through the selection process step by step.`,
      { h2: `Buy or hire a thermal camera?` },
      `Thermal camera hire is a common search because a one-off job does not always justify a purchase. The decision is simple arithmetic. Divide the purchase price by your hire day rate to find the number of days at which buying becomes cheaper. If you expect to work more days than that within the life of the equipment, buy. If you work a handful of days a year, hiring costs less. Buying also gives you control over scheduling, the ability to respond to urgent jobs and a camera you can learn deeply, which usually improves your results. If you would rather compare the cost of a camera and a whole drone before you decide, use the [quote form](/quote) and we will price both.`,
      { h2: `Thermal camera or thermal drone? A short decision guide` },
      { ul: [
        `**You already own a Matrice 350 RTK or 300 RTK:** buy the [Zenmuse H30T](/product/dji-zenmuse-h30t).`,
        `**You own a Matrice 200 series or 300:** consider the [FLIR VUE TZ20](/product/flir-vue-tz20).`,
        `**You own a Mavic Pro and want thermal cheaply:** the [Boson Thermal Ninja](/product/dji-mavic-pro-flir-boson-thermal-ninja).`,
        `**You own nothing yet:** the [Matrice 4 Thermal](/product/dji-matrice-4-thermal) or [Matrice 30T](/product/dji-matrice-30t).`,
        `**You need around-the-clock automation:** the [Dock 3 Thermal Package](/product/dji-dock-3-thermal-package).`
      ] },
      `Our guide to [choosing between a thermal camera and a thermal drone](/blog/thermal-camera-vs-thermal-drone-infrared-inspections) explains this decision in more depth, and our guide to [buying a drone heat camera](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads) compares more aircraft. For the full line-up of aircraft, read our guide to [buying a DJI Matrice](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price).`,
      { h2: `Rules, training and warranty` },
      `Flying a thermal drone commercially may require CASA accreditation or an operator certificate, depending on the aircraft weight and the work. Check [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and read our [FAQ on registering a drone and CASA rules](/faq). Thermal interpretation also needs training, because a wrong reading can send a crew to the wrong place. Every product is genuine Australian stock backed by manufacturer warranty and Australian Consumer Law guarantees, and the Care Enterprise bundles protect the aircraft itself.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, or tell us the job, the aircraft you own and your budget through the [quote form](/quote) and a specialist will confirm the right thermal camera or drone. Browse the full [thermal camera range](/category/cameras-sensors/thermal-cameras), the [Zenmuse camera range](/category/cameras-sensors/dji-zenmuse-cameras) and the [Autel and FLIR drones](/category/enterprise-drones/autel-and-flir-drones).`,
      { faq: [
        { q: `How much does a thermal imaging camera for a drone cost in Australia?`, a: `In our range, the FLIR Boson conversion for the Mavic Pro is $6,999, the FLIR VUE TZ20 is $11,700 and the DJI Zenmuse H30T is $17,335. Complete thermal drones start at $10,159 for the Matrice 4 Thermal. All prices are in Australian dollars.` },
        { q: `Is FLIR or DJI better for thermal imaging?`, a: `Neither is better for every job. DJI offers the higher-resolution sensor in the Zenmuse H30T at 1280×1024 and integrates tightly with the Matrice aircraft. FLIR offers dual 640×512 Boson sensors in the VUE TZ20 for wide and narrow views, and conversion options for older airframes.` },
        { q: `What resolution thermal camera do I need?`, a: `A 640×512 sensor is enough for most search, rescue and close-range inspection. Choose 1280×1024 when you need to identify small faults from a distance.` },
        { q: `Should I buy a thermal camera or a thermal drone?`, a: `If you already own a compatible aircraft, buy the camera. If not, a complete thermal drone such as the Matrice 4 Thermal usually costs less than a payload plus an aircraft.` },
        { q: `Can I hire a thermal camera instead of buying?`, a: `Hiring suits a few days of work a year. Divide the purchase price by the hire day rate to find the point at which buying becomes cheaper.` }
      ] }
    ],
    targetKeywords: ['thermal imaging camera', 'thermal camera', 'flir thermal cameras', 'infrared camera']
  },
  {
    id: 'post-26',
    slug: 'do-i-need-to-register-a-drone-in-australia-casa-rules',
    intent: 'informational',
    title: `Do You Need to Register a Drone in Australia? CASA Rules, Accreditation and Where You Can Fly`,
    metaTitle: `Register a Drone in Australia: CASA Rules Explained`,
    metaDescription: `Do you need to register a drone in Australia? Plain-English CASA rules for hobby and work flying, the 250 g limit, accreditation, height, airports and people.`,
    subtitle: `A plain-English guide to when you must register, when you need accreditation or a licence, and the rules every pilot follows.`,
    date: 'October 2026',
    dateISO: '2026-10-31',
    modifiedISO: '2026-10-31',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['CASA Rules', 'Drone Registration', 'Beginner Guide'],
    excerpt: `Flying for fun needs no registration. Flying for work does, at any weight. This guide explains the 250 g line, accreditation, the standard flying rules and how to choose a drone that fits.`,
    image: '/images/blog-register-drone-australia-guide.webp',
    imageAlt: `DJI Mini 5 Pro, DJI Flip and DJI Air 3S drones, shown as examples of light and heavier aircraft`,
    relatedProducts: ['dji-mini-5-pro-dji-rc-n3', 'dji-flip-dji-rc-n3', 'dji-air-3s-dji-rc-n3', 'dji-mini-4k'],
    content: [
      `Almost every new drone owner asks the same question before the first flight: do I need to register this thing? The honest answer is that it depends on why you are flying, not only on the drone. Searches for how to register a drone in Australia are rising because the rules changed over the last few years, the recreational registration scheme was announced and then paused, and a lot of older advice online is out of date. This guide explains, in plain English, when registration applies, when accreditation or a licence applies, what the 250 g weight line really means, which rules every pilot follows whatever the weight, and how to choose a drone that fits the way you want to fly. It is general information based on the Civil Aviation Safety Authority (CASA) guidance available when we wrote it. Rules change, so always check [casa.gov.au](https://www.casa.gov.au/drones) before you fly.`,
      { h2: `The short answer: hobby flying vs flying for work` },
      `The deciding question is whether you fly for fun or for work. Flying for fun, as a hobby, does not currently require registration, a licence or accreditation, including for drones under 250 g. The Australian Government decided to pause the planned registration scheme for recreational drones over 250 g, and the recreational accreditation scheme was paused with it. Flying at or for work is different. If you use a drone in a business, you need to register the drone whatever it weighs, and you need an operator accreditation or a remote pilot licence. The table summarises it.`,
      { table: {
        head: ['Situation', 'Register the drone?', 'Accreditation or licence?'],
        rows: [
          ['Flying for fun, any weight', 'No, not currently', 'No, not currently'],
          ['Flying for work, micro drone (250 g or less)', 'Yes', 'Operator accreditation or a remote pilot licence'],
          ['Flying for work, heavier drone', 'Yes', 'Depends on the weight and the work: accreditation, a remote pilot licence or an operator certificate'],
          ['Any flying, any weight', 'Not applicable', 'Standard operating conditions always apply']
        ]
      } },
      `CASA says [operator accreditation](https://www.casa.gov.au/drones/operator-accreditation-certificate/get-or-renew-your-operator-accreditation) is free, online and valid for three years, and you must be 16 or older to hold it. Registration fees and renewal periods depend on the weight of the drone, so check [CASA's registration page](https://www.casa.gov.au/drones/drone-registration/registration-requirements) for the current figures rather than relying on an old article. If you are not sure which side of the line you are on, our [FAQ on CASA rules and registration](/faq) is a good first stop, and you can ask us through the [quote form](/quote).`,
      { h2: `What the 250 g line actually means` },
      `The 250 g figure is the weight that separates a micro drone from a heavier one. A micro drone is simpler in several ways, which is why light aircraft sell so well to beginners and travellers. The weight that counts is the take-off weight, with the battery fitted, so a lighter battery or a heavier one can change which side of the line the aircraft sits on. Here is how some popular aircraft in our range compare, using the weights from their product pages.`,
      { table: {
        head: ['Drone', 'Take-off weight', 'Side of the 250 g line', 'Price (AUD)'],
        rows: [
          ['[DJI Neo 2](/product/dji-neo-2-drone-only)', 'About 151 g', 'Under 250 g', '$409'],
          ['[DJI Mini 4K](/product/dji-mini-4k)', 'Under 250 g', 'Under 250 g', '$449'],
          ['[DJI Mini 3](/product/dji-mini-3-dji-rc-n1)', 'Under 249 g', 'Under 250 g', '$509'],
          ['[DJI Flip](/product/dji-flip-dji-rc-n3)', 'About 249 g', 'Just under 250 g', '$559'],
          ['[DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3)', 'Under 250 g with the standard battery', 'Under 250 g', '$1,119'],
          ['[DJI Avata 2](/product/dji-avata-2-drone-only)', 'About 377 g', 'Over 250 g', '$649'],
          ['[DJI Air 3S](/product/dji-air-3s-dji-rc-n3)', 'About 724 g', 'Over 250 g', '$1,699'],
          ['[DJI Matrice 4 Enterprise](/product/dji-matrice-4-enterprise)', '1,219 g', 'Over 250 g', '$7,395']
        ]
      } },
      `Notice the footnote on the Mini 5 Pro. The standard battery keeps it under 250 g, but the larger Plus battery makes the aircraft heavier than 250 g. The same is true for the Mini 3 and Mini 4 Pro, where the Plus battery adds weight. If staying under the line matters to you, buy the standard battery and read our guides to the [Mini 5 Pro](/blog/buy-dji-mini-5-pro-australia-combos-prices) and the [Mini 4K and Mini 3](/blog/buy-dji-mini-4k-vs-mini-3-australia-prices).`,
      { h2: `The standard operating conditions every pilot follows` },
      `Whatever the weight, and whether you fly for fun or for work, [CASA's standard operating conditions](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) apply. They are the baseline rules for micro and excluded category flying, and they are short enough to memorise.`,
      { ul: [
        `**Height:** stay at or below 120 m (400 ft) above the ground.`,
        `**Line of sight:** keep the drone within visual line of sight at all times, which means you can see it with your own eyes and not only on a screen.`,
        `**People:** keep at least 30 m away from people who are not part of your flight, and never fly over anyone.`,
        `**Populous areas:** do not fly over crowded or populous areas, such as a beach, a sports ground or a festival.`,
        `**One at a time:** fly only one drone at a time.`,
        `**Restricted areas:** do not fly in prohibited or restricted airspace, or interfere with an emergency or public safety operation.`
      ] },
      `Our [flight rules answer in the FAQ](/faq) covers the same list in short form. Built-in guards help protect people, but they do not change the rules, so a drone like the [DJI Flip](/product/dji-flip-dji-rc-n3) still has to stay 30 m from people.`,
      { h2: `Flying near airports and helipads` },
      `Airspace is where beginners get into the most trouble, because you cannot see it. For drones heavier than 250 g, CASA says you must not fly within 5.5 km of a controlled aerodrome, or in the approach and departure paths of a runway. For drones of 250 g or less, there is more room: you may fly up to 45 m above the ground within 5.5 km of an aerodrome, but not inside the aerodrome boundary, not in the approach and departure paths, and not in a way that creates a collision hazard. At aerodromes without a control tower, the rule is about awareness: if you become aware of an aircraft, you must not launch, or you must move the drone away from the aircraft's path and land as soon as possible. Use a map of controlled airspace before every new location, and never assume a quiet field is a safe one.`,
      { h2: `When you fly for work: what changes` },
      `Using a drone to earn money turns a hobby into an operation, and the rules follow. Photographers who sell aerial images, real estate agents who shoot listings, farmers who spray their own crops for a fee, roof inspectors and surveyors all count as flying for work, and the registration and accreditation requirements apply. Heavier aircraft and more complex tasks, such as flying near people or beyond line of sight, may need a remote pilot licence or an operator certificate. Check CASA's weight categories page for your aircraft, and plan training before the aircraft arrives, not after.`,
      `Choosing the right tool for the job also affects the rules you work under. Our guides explain the options for common commercial work: the [best drones for real estate and aerial photography](/blog/best-drones-for-real-estate-and-aerial-photography), the [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide), [buying a DJI Matrice](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) and the [agricultural spraying guide](/blog/agricultural-spraying-drones-australia-guide). If you are unsure which aircraft and training path suits your business, send the details through the [quote form](/quote) and a specialist will help.`,
      { h2: `Five myths about drone rules` },
      { ul: [
        `**"Under 250 g means no rules."** Wrong. The standard operating conditions still apply, and flying for work still needs registration and accreditation.`,
        `**"My drone has guards, so it is safe over people."** Wrong. You still must not fly over people and must keep 30 m away.`,
        `**"The screen is enough to keep it in sight."** Wrong. Visual line of sight means you can see the drone with your own eyes.`,
        `**"No one will notice a hobby flight near an airport."** Wrong. Airspace rules protect passenger aircraft, and breaking them can carry serious penalties.`,
        `**"A used drone has no rules attached."** Wrong. The rules follow the pilot and the weight, not the age of the aircraft. Read our guide to [buying a new or used DJI drone](/blog/buying-a-new-vs-used-dji-drone-australia) before you buy second-hand.`
      ] },
      { h2: `A pre-flight checklist for new pilots` },
      { ul: [
        `Check whether you are flying for fun or for work, and register or accredit first if it is for work.`,
        `Look at a map of controlled airspace and restricted areas for your location.`,
        `Check the weather, the wind and your battery levels. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to keep packs healthy.`,
        `Walk the site and note people, roads, power lines and trees.`,
        `Set your return-to-home height above the tallest obstacle, and keep the aircraft in sight.`,
        `Fly in a clear space for the first few flights. Our list of the [best drones for beginners](/blog/best-drones-for-beginners-australia) shows the easiest aircraft to learn on.`
      ] },
      { h2: `Choosing a drone that fits the rules you want to fly under` },
      `If you want the simplest hobby flying, a light aircraft keeps life easy. The [Neo 2](/product/dji-neo-2-drone-only), [Mini 4K](/product/dji-mini-4k) and [Mini 3](/product/dji-mini-3-dji-rc-n1) are the lowest-priced under-250 g options, and the [Flip](/blog/buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro) adds built-in guards at about 249 g. If you want more camera and flight time and are happy to fly a heavier aircraft, the [Air 3S](/blog/buy-dji-air-3s-australia-combos-vs-air-3) is the step up. You can compare the whole range in the [DJI Mini and Air category](/category/camera-drones/dji-mini-and-air) or browse every [camera drone](/category/camera-drones). For commercial buyers, our [enterprise drone category](/category/enterprise-drones) lists the aircraft built for work.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, or ask a question through the [contact page](/contact) or the [quote form](/quote) and a specialist will help you choose an aircraft that suits how you plan to fly.`,
      { faq: [
        { q: `Do I need to register my drone in Australia?`, a: `Not for flying purely for fun, at any weight, under the rules CASA currently applies. If you fly at or for work, you must register the drone whatever its weight. Check casa.gov.au for the current requirements and fees.` },
        { q: `Do I need a licence to fly a drone in Australia?`, a: `Not for hobby flying. For work, you need an operator accreditation or a remote pilot licence, depending on the aircraft and the work. Operator accreditation is free, online and valid for three years, and you must be 16 or older.` },
        { q: `Can I fly a drone under 250 g anywhere?`, a: `No. The standard operating conditions still apply: stay under 120 m, keep the drone in sight, stay 30 m from people and out of restricted areas. Near airports, lighter drones get more room but still have limits.` },
        { q: `How high can I fly my drone in Australia?`, a: `The limit is 120 m (400 ft) above the ground.` },
        { q: `Does a bigger battery change the weight class?`, a: `Yes. On aircraft such as the Mini 5 Pro, the larger Plus battery makes the drone heavier than 250 g, so check the weight with the battery you actually fly.` }
      ] }
    ],
    targetKeywords: ['register drone australia', 'registering drones', 'register drones', 'register drone']
  },
  {
    id: 'post-27',
    slug: 'buy-dji-mini-4-pro-australia-combos-batteries-accessories',
    intent: 'transactional',
    title: `Buy the DJI Mini 4 Pro in Australia: Price, Combos, Batteries and Accessories Compared`,
    metaTitle: `Buy DJI Mini 4 Pro Australia: Price, Combos, Batteries`,
    metaDescription: `Buying the DJI Mini 4 Pro in Australia? Compare the four packages, battery and Plus battery prices, accessories and the Mini 5 Pro, with free express shipping.`,
    subtitle: `Four ways to buy the sub-249 g camera drone, what each costs, which battery to choose and the accessories worth adding.`,
    date: 'November 2026',
    dateISO: '2026-11-02',
    modifiedISO: '2026-11-02',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Mini 4 Pro', 'Buying Guide', 'Camera Drones'],
    excerpt: `The DJI Mini 4 Pro starts at $949 and reaches $1,529 with the Plus battery kit. We compare the four packages, the batteries and the accessories, and set it against the Mini 5 Pro.`,
    image: '/images/blog-dji-mini-4-pro-buying-guide.webp',
    imageAlt: `DJI Mini 4 Pro, the Mini 4 Pro Fly More Combo and a Mini 4 Pro battery`,
    relatedProducts: ['dji-mini-4-pro', 'dji-mini-4-pro-rc-2', 'dji-mini-4-pro-fly-more-combo', 'dji-mini-4-pro-intelligent-flight-battery'],
    content: [
      `The DJI Mini 4 Pro is the drone many Australians land on when they want a serious camera in an aircraft that stays under 249 g. It has a 1/1.3-inch 48 MP camera, 4K video at up to 100 fps, omnidirectional obstacle sensing and up to 34 minutes of flight on the standard battery. Search for the DJI Mini 4 Pro price in Australia and you will find one aircraft sold in four different packages, plus a long list of batteries and add-ons, which makes it hard to know what you actually need. This guide explains each package and what it costs, the difference between the standard and Plus batteries, the accessories worth buying on day one, and how the Mini 4 Pro compares with the Mini 5 Pro and the older Minis. You can check the specifications in this guide on DJI's official page for the [DJI Mini 4 Pro](https://www.dji.com/global/mini-4-pro/specs).`,
      { h2: `The DJI Mini 4 Pro at a glance` },
      `Every package uses the same aircraft, so the camera and the flight performance are identical whichever you choose. What changes is the controller and the amount of battery power in the box.`,
      { ul: [
        `**Camera:** 1/1.3-inch CMOS sensor, 48 MP.`,
        `**Video:** 4K up to 100 fps, with 10-bit D-Log M and HLG for colour grading.`,
        `**Weight:** under 249 g with the standard battery.`,
        `**Flight time:** up to 34 minutes on the standard battery, up to 45 minutes with the Plus battery.`,
        `**Sensing:** omnidirectional obstacle sensing.`,
        `**Transmission:** DJI O4, up to 20 km (FCC) or 10 km (CE).`
      ] },
      { h2: `Four ways to buy the DJI Mini 4 Pro` },
      `The table shows each package and its price in Australian dollars. Click a package to see exactly what is in the box.`,
      { table: {
        head: ['Package', 'What it adds', 'Price (AUD)'],
        rows: [
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro)', 'The aircraft with the standard battery', '$949'],
          ['[DJI Mini 4 Pro with RC 2](/product/dji-mini-4-pro-rc-2)', 'The DJI RC 2 screen controller, so no phone is needed', '$1,209'],
          ['[DJI Mini 4 Pro Fly More Combo](/product/dji-mini-4-pro-fly-more-combo)', 'Three batteries, a two-way charging hub and a shoulder bag', '$1,449'],
          ['[DJI Mini 4 Pro Fly More Combo Plus](/product/dji-mini-4-pro-fly-more-combo-plus)', 'The Plus battery for up to 45 minutes, extra batteries, hub and bag', '$1,529']
        ]
      } },
      { h2: `DJI Mini 4 Pro: the lowest entry price` },
      `At $949 the [DJI Mini 4 Pro](/product/dji-mini-4-pro) is the cheapest way to own this camera. It is the right choice if you want the aircraft itself, already own a compatible controller, or plan to add batteries as you go. It suits travel, real estate and social creators who want 4K at 100 fps and obstacle sensing without a heavy aircraft. The catch is the same as with every small drone: one battery gives up to 34 minutes, and the first few minutes of any outing go on checking the area and the settings, so most buyers who start here order a spare battery within a few weeks. Want a bigger sensor? See the [DJI Air 3S price guide](/blog/buy-dji-air-3s-australia-combos-vs-air-3) or the [DJI Mavic 3 Pro price guide](/blog/buy-dji-mavic-3-pro-australia-price-fly-more-combos-cine-premium-vs-mavic-4-pro). To compare it with the Mini 5 Pro and Mini 3, read our guide to [which DJI Mini to buy](/blog/which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time).`,
      { h2: `DJI Mini 4 Pro with RC 2: no phone required` },
      `The [Mini 4 Pro with the RC 2](/product/dji-mini-4-pro-rc-2) costs $1,209, which is $260 more than the aircraft package. The [DJI RC 2](/product/dji-rc-2-remote-controller) has a 5.5-inch 1080p screen with 700 nits of brightness, so you fly without a phone clipped to the sticks, the picture stays readable in sunlight and set-up is quicker. Choose it if you fly outdoors often. Our guide to [DJI controllers explained](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro) compares the RC 2 with the phone-based RC-N3.`,
      { h2: `DJI Mini 4 Pro Fly More Combo: the best value for most pilots` },
      `The [Fly More Combo](/product/dji-mini-4-pro-fly-more-combo) at $1,449 lists the aircraft, three Intelligent Flight Batteries, a two-way charging hub and a shoulder bag. Three batteries mean roughly three times the flying time, which turns a single short flight into a proper shoot, and the hub keeps all three topped up. If you search for the DJI Mini 4 Pro Fly More Combo best price, this is the package most people are looking for. Check the product page for the controller supplied before you order, so you know whether you also need an RC 2 or RC-N3.`,
      { h2: `Fly More Combo Plus: the longest flight time` },
      `The [Fly More Combo Plus](/product/dji-mini-4-pro-fly-more-combo-plus) at $1,529 is $80 more than the standard combo and adds the high-capacity Plus battery, which gives up to 45 minutes in the air. It suits scenic and long-line shots where you do not want to land mid-take. There is one important trade-off. With the Plus battery fitted, the aircraft is heavier than 250 g, so the simple sub-250 g treatment no longer applies, and you should check what that means for your flying on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) before you take off. If you do not need the extra minutes, the standard combo keeps the aircraft under 249 g.`,
      { h2: `Which DJI Mini 4 Pro package should you buy?` },
      { ul: [
        `**You want the lowest price and will add accessories later:** the [Mini 4 Pro](/product/dji-mini-4-pro) at $949.`,
        `**You want a built-in screen:** the [Mini 4 Pro with RC 2](/product/dji-mini-4-pro-rc-2) at $1,209.`,
        `**You want several flights per outing and a bag:** the [Fly More Combo](/product/dji-mini-4-pro-fly-more-combo) at $1,449.`,
        `**You want the longest flight time and accept a heavier aircraft:** the [Fly More Combo Plus](/product/dji-mini-4-pro-fly-more-combo-plus) at $1,529.`
      ] },
      `If you cannot decide, estimate how long you fly in a typical outing. Past half an hour, buy a combo, because every other route involves buying batteries and a hub separately.`,
      { h2: `DJI Mini 4 Pro battery: standard, Plus and charging` },
      `The Mini 4 Pro battery is the most-searched accessory for this drone, and there are two choices. The standard pack keeps the aircraft under 249 g. The Plus pack gives up to 45 minutes but takes the aircraft over 250 g.`,
      { table: {
        head: ['Battery', 'Flight time', 'Weight note', 'Price (AUD)'],
        rows: [
          ['[DJI Mini 4 Pro Intelligent Flight Battery](/product/dji-mini-4-pro-intelligent-flight-battery)', 'Up to 34 min', 'Aircraft stays under 249 g', '$99'],
          ['[Mini 4 Pro/Mini 3 Series Battery Plus](/product/dji-mini-4-pro-mini-3-series-intelligent-flight-battery-plus)', 'Up to 45 min', 'Aircraft exceeds 250 g', '$149'],
          ['[Mini 4 Pro/Mini 3 Series Two-Way Charging Hub](/product/dji-mini-4-pro-mini-3-series-two-way-charging-hub)', 'Charges several batteries', 'Not applicable', '$69']
        ]
      } },
      `A sensible kit for a full day of flying is three batteries and the hub, which is what the Fly More Combo already includes. If you started with the basic package, buy two spare standard batteries and the hub. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to store and charge packs so they last, and you can browse every pack in the [drone batteries category](/category/batteries/drone-batteries) and the [charging hubs category](/category/batteries/charging-hubs).`,
      { h2: `DJI Mini 4 Pro accessories worth buying` },
      `Two small add-ons make a difference to how the Mini 4 Pro is used day to day, and both are listed for this aircraft.`,
      { ul: [
        `[DJI Mini 4 Pro 360° Propeller Guard](/product/dji-mini-4-pro-360-propeller-guard), $49: a guard that protects the propellers in tight spaces, useful for flying near walls and furniture.`,
        `[DJI Mini 4 Pro Wide-Angle Lens](/product/dji-mini-4-pro-wide-angle-lens), $49: a clip-on lens that widens the view for real estate and travel shots.`
      ] },
      `A guard adds protection, but it does not replace careful flying and keeping the aircraft in sight. Browse more in the [propellers and guards category](/category/batteries/propellers-and-guards) and the [filters and lenses category](/category/batteries/filters-and-lenses).`,
      { h2: `DJI Mini 4 Pro vs Mini 5 Pro, Mini 4K and Mini 3` },
      `Buyers often compare the Mini 4 Pro with the models either side of it. The Mini 3 Pro does not appear in our range, so the practical choices are these.`,
      { table: {
        head: ['', 'DJI Mini 4K', 'DJI Mini 3', 'DJI Mini 4 Pro', 'DJI Mini 5 Pro'],
        rows: [
          ['Camera', '4K, 3-axis gimbal', '1/1.3-inch sensor', '1/1.3-inch, 48 MP', '1-inch, 50 MP'],
          ['Weight', 'Under 250 g', 'Under 249 g', 'Under 249 g', 'Under 250 g'],
          ['Starting price', '[$449](/product/dji-mini-4k)', '[$509](/product/dji-mini-3-dji-rc-n1)', '[$949](/product/dji-mini-4-pro)', '[$1,119](/product/dji-mini-5-pro-dji-rc-n3)']
        ]
      } },
      `The Mini 4 Pro sits in the middle of the range: a clear step up in image quality and sensing from the Mini 3 and Mini 4K, and about $170 less than the Mini 5 Pro. Choose the Mini 5 Pro if the 1-inch sensor matters to you, and read our [Mini 5 Pro buying guide](/blog/buy-dji-mini-5-pro-australia-combos-prices) for the packages. Choose the Mini 4K or Mini 3 if budget comes first, and read our [Mini 4K vs Mini 3 guide](/blog/buy-dji-mini-4k-vs-mini-3-australia-prices). If you want built-in propeller guards, the [DJI Flip guide](/blog/buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro) explains that option, and our [Neo 2, Flip and Mini 4 Pro comparison](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) puts all three side by side.`,
      { h2: `Flying a sub-249 g drone in Australia` },
      `Rules depend on the weight of the aircraft and on whether you fly for fun or for paid work, and they change from time to time. Always confirm the current requirements on the CASA website before your first flight. Our guide on [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) summarises the rules in plain language, and the [FAQ](/faq) answers the common questions. Remember that the weight class changes when you fit the Plus battery.`,
      { h2: `Should you buy a new or used Mini 4 Pro?` },
      `A new Mini 4 Pro arrives with a full warranty, genuine batteries and current firmware. A used one may look cheaper, but a worn battery or a cracked guard can wipe out the saving, so read our guide to [buying a new or used DJI drone](/blog/buying-a-new-vs-used-dji-drone-australia) before you commit. If this is your first drone, our list of the [best drones for beginners](/blog/best-drones-for-beginners-australia) shows how the Mini 4 Pro fits among the easier options, and the wider [DJI Mini and Air range](/category/camera-drones/dji-mini-and-air) lists every size.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, unopened hardware can be returned within 30 days and Australian Consumer Law guarantees apply. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, and we will email your payment details and confirm dispatch. If you are unsure which package suits you, send us a message through the [quote form](/quote) or the [contact page](/contact) and a specialist will recommend one.`,
      { faq: [
        { q: `How much does the DJI Mini 4 Pro cost in Australia?`, a: `The DJI Mini 4 Pro is $949, the Mini 4 Pro with the RC 2 is $1,209, the Fly More Combo is $1,449 and the Fly More Combo Plus is $1,529. All prices are in Australian dollars with free express shipping.` },
        { q: `Which DJI Mini 4 Pro package is best value?`, a: `For most pilots the Fly More Combo, because it lists three batteries, a charging hub and a shoulder bag. Choose the basic aircraft if you only want the lowest price.` },
        { q: `How much is a DJI Mini 4 Pro battery?`, a: `The standard Intelligent Flight Battery is $99, giving up to 34 minutes. The Plus battery is $149 and gives up to 45 minutes, but the aircraft is then heavier than 250 g.` },
        { q: `Does the Plus battery change the weight class?`, a: `Yes. With the Plus battery fitted the Mini 4 Pro is heavier than 250 g, so check the current CASA requirements for your flying before you use it.` },
        { q: `Is the DJI Mini 4 Pro better than the Mini 5 Pro?`, a: `The Mini 5 Pro has a larger 1-inch sensor and costs more, starting at $1,119. The Mini 4 Pro starts at $949 and remains a strong camera drone under 249 g.` }
      ] }
    ],
    targetKeywords: ['dji mini 4 pro price australia', 'dji mini 4 pro australia', 'dji mini 4 pro battery', 'dji mini 4 pro accessories', 'dji mini 4 pro fly more combo best price', 'dji mini 3 pro vs mini 4 pro']
  },
  {
    id: 'post-28',
    slug: 'black-friday-drone-sale-australia-how-to-buy-a-dji-drone-2026',
    intent: 'transactional',
    title: `Black Friday Drone Sale in Australia: How to Buy a DJI Drone Smartly in 2026`,
    metaTitle: `Black Friday Drone Sale Australia: DJI Buying Guide 2026`,
    metaDescription: `Shopping a Black Friday drone sale in Australia? See current DJI prices by budget, how to compare packages, spares to add and delivery and returns to check.`,
    subtitle: `Current AUD prices by budget, five checks before any drone deal, and why the package matters more than the headline price.`,
    date: 'November 2026',
    dateISO: '2026-11-02',
    modifiedISO: '2026-11-16',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Black Friday', 'Buying Guide', 'Camera Drones'],
    excerpt: `Black Friday 2026 is on 27 November. Here are current DJI drone prices from $249, five checks that protect you in any sale, and how to compare combos so a deal really is one.`,
    image: '/images/blog-black-friday-drone-buying-guide.webp',
    imageAlt: `DJI Mini 4K, DJI Neo 2 Fly More Combo and DJI Mavic 4 Pro, a range of drones across budgets`,
    relatedProducts: ['dji-mini-4k', 'dji-flip-dji-rc-n3', 'dji-mini-4-pro', 'dji-mini-5-pro-dji-rc-n3'],
    content: [
      `Black Friday falls on Friday 27 November 2026, and Cyber Monday follows on 30 November. Every year, thousands of Australians search for a Black Friday drone sale hoping to buy a DJI for less, and every year some of them end up with the wrong package, a missing controller or a seller they cannot reach when something goes wrong. This guide does not announce a discount, and it does not invent a "was" price. What it gives you is more useful: the current listed price of the drones people buy most, shown in Australian dollars, a method for judging any drone deal you meet this month, and the spares and checks that stop a bargain turning into a headache.`,
      { h2: `When is Black Friday 2026, and does it matter for drones?` },
      `Black Friday is the day after United States Thanksgiving, which is why it lands on 27 November this year. Australian retailers have adopted it, and many run offers across the whole week, ending on Cyber Monday. For drones, the sale period is a sensible time to buy if you are already planning a purchase, because it is also the lead-up to Christmas and the summer flying season. It is a poor reason to buy a drone you have not decided on. A price that looks low is only a good price if the package is the right one, so work out what you need first.`,
      { h2: `DJI drone prices today, by budget` },
      `Use this table as a yardstick. Every price is the current listed price in Australian dollars with free express shipping, and you can click through for the full specification.`,
      { table: {
        head: ['Budget', 'Drone', 'Price (AUD)', 'Why people buy it'],
        rows: [
          ['Under $500', '[DJI Neo (drone only)](/product/dji-neo-drone-only)', '$249', 'Palm-sized follow-me drone, about 135 g'],
          ['Under $500', '[DJI Mini 4K](/product/dji-mini-4k)', '$449', 'Sub-250 g 4K drone with a 3-axis gimbal'],
          ['$500 to $1,000', '[DJI Flip with RC-N3](/product/dji-flip-dji-rc-n3)', '$559', 'Built-in propeller guards, up to 31 minutes'],
          ['$500 to $1,000', '[DJI Neo 2 Fly More Combo with RC-N3](/product/dji-neo-2-fly-more-combo-dji-rc-n3)', '$709', 'Palm-sized 4K drone with obstacle sensing and extra batteries'],
          ['$500 to $1,000', '[DJI Mini 4 Pro](/product/dji-mini-4-pro)', '$949', '48 MP camera, 4K at 100 fps, up to 34 minutes'],
          ['$1,000 to $2,000', '[DJI Mini 5 Pro with RC-N3](/product/dji-mini-5-pro-dji-rc-n3)', '$1,119', '1-inch 50 MP camera under 250 g'],
          ['$1,000 to $2,000', '[DJI Air 3S with RC-N3](/product/dji-air-3s-dji-rc-n3)', '$1,699', 'Dual camera, up to 45 minutes'],
          ['Premium', '[DJI Mavic 4 Pro with RC 2](/product/dji-mavic-4-pro-dji-rc-2)', '$3,099', '100 MP Hasselblad camera, up to 51 minutes']
        ]
      } },
      `We checked every price in this table against our catalogue on 16 November 2026. Prices can change, so always check the product page on the day you order. If you want help choosing between these, our [best drone for sale in Australia buyer's guide](/blog/best-drone-for-sale-australia-2026-buyers-guide) and our list of the [best drones for beginners](/blog/best-drones-for-beginners-australia) narrow it down in plain language.`,
      { h2: `Five checks before you buy any drone deal` },
      { ul: [
        `**Read exactly what is in the box.** The same drone is sold as drone only, with a basic controller, with a screen controller or as a Fly More Combo. A low headline price is often the drone-only listing.`,
        `**Confirm the controller.** If the listing does not name one, ask. A drone without a controller cannot fly.`,
        `**Check the seller.** An Australian business with an ABN, a contact page and clear returns terms is easier to deal with than an anonymous listing. Drones for Sale trades under ABN 91 658 710 173.`,
        `**Read the returns and warranty terms before you pay,** not after. Australian Consumer Law guarantees apply to goods bought here.`,
        `**Ignore false urgency.** A countdown timer is not a reason to skip the checks above. A good price on the right package is still good tomorrow.`
      ] },
      { h2: `Compare the package, not the headline price` },
      `A discount on the aircraft means little if you then buy batteries one at a time. Two examples from our own listed prices show how to do the sum. The [DJI Flip Fly More Combo with RC 2](/product/dji-flip-fly-more-combo-dji-rc-2) is $919. Buying the [Flip with RC 2](/product/dji-flip-dji-rc-2) at $759, two [spare batteries](/product/dji-flip-intelligent-flight-battery) at $99 each and a [charging hub](/product/dji-flip-parallel-charging-hub) at $69 comes to $1,026, so the combo is $107 cheaper and also includes a shoulder bag.`,
      `The same applies to the original Neo. The [DJI Neo Fly More Combo](/product/dji-neo-fly-more-combo) is $459 with an RC-N3 controller and three batteries. Buying the [Neo](/product/dji-neo-drone-only) at $249, an [RC-N3](/product/dji-rc-n3-remote-controller) at $165 and two [batteries](/product/dji-neo-intelligent-flight-battery) at $59 each comes to $532, which is $73 more. Whenever you see a combo, add up the parts and compare. Our guides to the [Flip](/blog/buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro) and the [Neo 2 Fly More Combo](/blog/dji-neo-2-fly-more-combo-guide) do this for the most popular kits.`,
      { h2: `Spares to add to the basket` },
      `The most useful accessory is nearly always a second battery, because one battery rarely covers a whole outing. Current prices for popular packs:`,
      { ul: [
        `[DJI Neo Intelligent Flight Battery](/product/dji-neo-intelligent-flight-battery), $59.`,
        `[DJI Flip Intelligent Flight Battery](/product/dji-flip-intelligent-flight-battery), $99.`,
        `[DJI Mini 4 Pro Intelligent Flight Battery](/product/dji-mini-4-pro-intelligent-flight-battery), $99.`,
        `[DJI Mini 5 Pro Intelligent Flight Battery](/product/dji-mini-5-pro-intelligent-flight-battery), $99.`
      ] },
      `Browse every pack in the [drone batteries category](/category/batteries/drone-batteries), and read our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) for how to charge and store them. If you are choosing between sizes, our [Mini 4 Pro buying guide](/blog/buy-dji-mini-4-pro-australia-combos-batteries-accessories) and [Mini 5 Pro buying guide](/blog/buy-dji-mini-5-pro-australia-combos-prices) list the matching spares.`,
      { h2: `Delivery, returns and warranty in the sale period` },
      `Busy weeks put pressure on couriers, so order early rather than at the last minute if you need a drone for a particular date. Our shipping policy says metro capital city orders typically arrive within 1 to 2 business days, and regional and Western Australia addresses within 2 to 4 business days. Every order ships free by express courier with signature on delivery and transit insurance. We cannot promise arrival on a specific day, so read the [shipping policy](/shipping) before you order for a gift. Unopened hardware in its original packaging can be returned within 30 days of receipt, and the [refund policy](/refund) explains how.`,
      { h2: `How to pay` },
      `You can pay by cryptocurrency and receive a 10% discount, or by bank transfer, PayID or Osko. Use the [order form](/order) to place an order, and we will email your payment details and confirm dispatch. If you want a price for several drones or a business purchase, send the details through the [quote form](/quote) and a specialist will reply by email.`,
      { h2: `Should you wait for Black Friday to buy a drone?` },
      `It depends on the reason you are buying. If you are buying for a date, such as a holiday, a wedding or a gift, do not wait: delivery, set-up and a first practice flight all take time. If you are buying with no deadline, it is reasonable to watch prices across the week, as long as you compare the package each time and do not rely on any promise that a price will fall. Whatever you decide, buy the package that fits how you will fly rather than the lowest number on the page. If your needs are commercial, such as thermal inspection or spraying, our [enterprise drones](/category/enterprise-drones) and [agricultural spraying drones](/category/spraying-drones) are quoted individually, so [ask for a quote](/quote).`,
      { h2: `Check the rules before your first flight` },
      `A new drone does not come with permission to fly anywhere. Rules depend on the weight of the aircraft and on whether you fly for fun or for paid work, and they change from time to time. Read our guide on [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules), confirm the current requirements on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and see the [FAQ](/faq) for common questions. If you are buying used, read our guide to [buying a new or used DJI drone](/blog/buying-a-new-vs-used-dji-drone-australia) first.`,
      { h2: `Not sure which drone? Ask us` },
      `If you are comparing two models, tell us what you want to film, your budget and where you will fly, and we will recommend a package. Use the [contact page](/contact) or browse the full [DJI Mini and Air range](/category/camera-drones/dji-mini-and-air), the [camera drones category](/category/camera-drones) and the [shop](/shop).`,
      { faq: [
        { q: `When is Black Friday 2026 in Australia?`, a: `Black Friday is on Friday 27 November 2026, the day after United States Thanksgiving. Cyber Monday is on Monday 30 November.` },
        { q: `Is there a Black Friday sale on DJI drones?`, a: `This guide does not announce a discount. It lists current Australian dollar prices on each product page and shows how to compare packages. Check the product page on the day you order, because prices can change.` },
        { q: `What is the cheapest DJI drone you sell?`, a: `The DJI Neo (drone only) is $249 and the DJI Mini 4K is $449. Both prices are in Australian dollars with free express shipping.` },
        { q: `Is a Fly More Combo worth it?`, a: `Often, yes. Add up the aircraft, controller, spare batteries and hub bought separately and compare. For the DJI Flip, the Fly More Combo is $107 cheaper than buying the parts one by one and also includes a shoulder bag.` },
        { q: `Can I return a drone I bought in a sale?`, a: `Unopened, sealed hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply. Read the refund policy before you order.` }
      ] }
    ],
    targetKeywords: ['black friday drone sale', 'dji black friday sale', 'drones for sale black friday', 'black friday sales drones', 'drone sale black friday']
  },
  {
    id: 'post-29',
    slug: 'buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices',
    intent: 'transactional',
    title: `Buy a DJI Thermal Drone in Australia: Mavic 3T vs Matrice 4T vs Matrice 30T, Prices and Which to Choose`,
    metaTitle: `DJI Thermal Drone Australia: Mavic 3T, M4T, M30T Prices`,
    metaDescription: `Buying a DJI thermal drone in Australia? Compare the Mavic 3T from $8,249, Matrice 4T and 30T with Autel and FLIR options, AUD prices and what is included.`,
    subtitle: `Every thermal aircraft in our range with its price, camera and flight time, and how to match one to your job.`,
    date: 'November 2026',
    dateISO: '2026-11-03',
    modifiedISO: '2026-11-03',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Thermal Drones', 'Buying Guide', 'Enterprise Drones'],
    excerpt: `Thermal drones in our range start at $8,249 for the DJI Mavic 3 Thermal and run to $27,500 for the FLIR ION M440. We compare each by price, thermal camera, flight time and use.`,
    image: '/images/blog-dji-thermal-drone-buying-guide.webp',
    imageAlt: `DJI Mavic 3 Thermal, DJI Matrice 4 Thermal and DJI Matrice 30T thermal drones`,
    relatedProducts: ['dji-mavic-3-thermal', 'dji-matrice-4-thermal', 'dji-matrice-30t', 'autel-evo-max-4t-drone'],
    content: [
      `A thermal drone shows you what a normal camera cannot: heat. That is why they are used to find a hot spot on a solar array, a roof leak, a missing person at night or the source of a fire. If you are searching for a DJI thermal drone in Australia, the question is rarely whether to buy one, but which of the half-dozen aircraft to choose, because they range from about $8,000 to more than $27,000 and differ in size, weather sealing, flight time and what comes in the box. This guide lists every thermal aircraft in our range with its listed price in Australian dollars, explains what you are paying for, and matches each one to the job it suits. It is a buying guide, so if you are new to the technology, start with our explanation of [thermal drones in Australia](/blog/thermal-drones-australia-guide). You can check the specifications in this guide on DJI's official page for the [DJI Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs).`,
      { h2: `What you are paying for in a thermal drone` },
      `Most of the price difference comes from a handful of features. Knowing them makes the table below easy to read.`,
      { ul: [
        `**Thermal camera:** the DJI Mavic 3, Matrice 4 and Matrice 30 thermal aircraft all use a 640x512 thermal camera. The Matrice 4 Thermal adds a sensitivity of 50 mK or better and a near-infrared auxiliary light for night work.`,
        `**Visible cameras:** every thermal drone also carries normal cameras so you can overlay heat on a clear picture. The Mavic 3 Thermal has 48 MP wide and 56x hybrid zoom cameras, and the Matrice 4 Thermal has 48 MP wide, medium tele and tele cameras and a laser rangefinder.`,
        `**Size and weather sealing:** the Matrice 30T is rated IP55, which matters if you fly in rain or dust. The smaller aircraft trade that for portability.`,
        `**Flight time:** up to 45 minutes on the Mavic 3 Thermal, up to 49 minutes on the Matrice 4 series and up to 41 minutes on the Matrice 30T.`,
        `**Care coverage:** the Worry-Free combos bundle DJI Care Enterprise with the aircraft. Basic and Plus levels differ, and so does the price.`
      ] },
      { h2: `Thermal drone prices in Australia` },
      `Prices are the current listed prices in Australian dollars. Click any aircraft for its full specification.`,
      { table: {
        head: ['Aircraft', 'Thermal camera', 'Flight time', 'Price (AUD)'],
        rows: [
          ['[DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal)', '640x512', 'Up to 45 min', '$8,249'],
          ['[DJI Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', '640x512', 'Up to 45 min', '$8,249'],
          ['[DJI Mavic 3T Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo)', '640x512', 'Up to 45 min', '$10,679'],
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '640x512, 50 mK or better', 'Up to 49 min', '$10,159'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', '640x512', 'Up to 49 min', '$11,248'],
          ['[DJI Matrice 30T](/product/dji-matrice-30t)', '640x512 radiometric', 'Up to 41 min', '$14,917'],
          ['[Matrice 30T Worry-Free Plus Combo](/product/matrice-30t-worry-free-plus-combo)', '640x512 radiometric', 'Up to 41 min', '$15,473'],
          ['[Autel EVO Max 4T](/product/autel-evo-max-4t-drone)', 'Thermal, wide and zoom cameras', 'Up to 42 min', '$14,999'],
          ['[DJI Matrice 4TD Worry-Free Flagship Combo](/product/dji-matrice-4td-worry-free-flagship-combo)', 'Thermal, dock-ready', 'See product page', '$15,470'],
          ['[FLIR ION M440 Tactical Drone](/product/flir-ion-m440-tactical-drone)', 'FLIR Boson 320 (320x256)', 'About 35 min', '$27,500']
        ]
      } },
      { h2: `DJI Mavic 3 Thermal: the portable choice from $8,249` },
      `The [DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal) is the lowest-priced thermal aircraft in our range. It adds a 640x512 uncooled thermal camera to a 48 MP wide camera and a 56x hybrid zoom camera, flies for up to 45 minutes and weighs 920 g. DJI positions it for roof, solar, fire and rescue work, and it is small enough to carry in one hand. The [Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) is listed at the same $8,249 and includes DJI Care Enterprise Basic. The [Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo) at $10,679 includes DJI Care Enterprise Plus. Browse the full [Mavic 3 Enterprise range](/category/enterprise-drones/dji-mavic-3-enterprise).`,
      { h2: `DJI Matrice 4 Thermal and 4T: the all-round day and night aircraft` },
      `The [DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal) at $10,159 pairs a 640x512 thermal camera with 48 MP wide, medium tele and tele cameras, a laser rangefinder and a near-infrared auxiliary light. It flies for up to 49 minutes and weighs 1,219 g. DJI aims it at public safety, search and rescue, and inspection crews working day and night. The [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248 adds a Plus bundle with Care coverage and extra batteries. For most buyers comparing thermal drones this is the best balance of capability and price, and our [DJI Matrice buying guide](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) shows where it sits against the rest of the range.`,
      { h2: `DJI Matrice 30T: the weather-sealed workhorse` },
      `The [DJI Matrice 30T](/product/dji-matrice-30t) at $14,917 has a 640x512 radiometric thermal camera, a wide camera, a zoom camera and a laser rangefinder on one payload, and it is rated IP55 with up to 41 minutes of flight. It is the larger, tougher choice for firefighting, police, power-line and solar inspection teams who work in poor weather. The [Basic Combo](/product/matrice-30t-worry-free-basic-combo) is the same $14,917 with DJI Care Enterprise Basic, and the [Plus Combo](/product/matrice-30t-worry-free-plus-combo) is $15,473. If weather sealing is your priority, read our guide to [waterproof drones and IP ratings](/blog/waterproof-drones-ip-ratings-explained).`,
      { h2: `Autel EVO Max 4T and FLIR ION M440: the alternatives` },
      `The [Autel EVO Max 4T](/product/autel-evo-max-4t-drone) at $14,999 carries wide, zoom and thermal cameras and a laser rangefinder, flies for up to 42 minutes and weighs about 1.6 kg with its battery. It suits buyers who want an alternative to the DJI range. The [FLIR ION M440](/product/flir-ion-m440-tactical-drone) at $27,500 is a small tactical drone with dual 12 MP visible cameras and a FLIR Boson 320 thermal camera, about 35 minutes of flight and a weight near 1.8 kg, aimed at defence and public-safety buyers who need a backpack-portable system. Browse the [Autel and FLIR drones category](/category/enterprise-drones/autel-and-flir-drones).`,
      { h2: `Basic or Plus: what the Worry-Free upgrade costs` },
      { table: {
        head: ['Aircraft', 'Basic combo', 'Plus combo', 'Plus costs'],
        rows: [
          ['Mavic 3T', '[$8,249](/product/dji-mavic-3t-worry-free-basic-combo)', '[$10,679](/product/dji-mavic-3t-worry-free-plus-combo)', '$2,430 more'],
          ['Matrice 30T', '[$14,917](/product/matrice-30t-worry-free-basic-combo)', '[$15,473](/product/matrice-30t-worry-free-plus-combo)', '$556 more']
        ]
      } },
      `The upgrade is small on the Matrice 30T and large on the Mavic 3T, so compare the Care Enterprise terms on each product page before you decide, especially if the aircraft will be used heavily or by several crew.`,
      { h2: `Which thermal drone should you buy?` },
      { ul: [
        `**Roof, solar, fire and rescue with a portable aircraft:** the [Mavic 3 Thermal](/product/dji-mavic-3-thermal) from $8,249.`,
        `**Public safety and search and rescue, day and night:** the [Matrice 4 Thermal](/product/dji-matrice-4-thermal) from $10,159.`,
        `**Wet or dusty conditions and heavier use:** the [Matrice 30T](/product/dji-matrice-30t) from $14,917.`,
        `**A non-DJI option:** the [Autel EVO Max 4T](/product/autel-evo-max-4t-drone) at $14,999.`,
        `**Automated thermal patrols from a dock:** the [Matrice 4TD Flagship Combo](/product/dji-matrice-4td-worry-free-flagship-combo) at $15,470 or the [Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) at $34,278. See the [DJI Dock category](/category/enterprise-drones/dji-dock).`,
        `**Thermal on an aircraft you already own:** the [Zenmuse H30T](/product/dji-zenmuse-h30t) at $17,335 is a thermal camera payload with a wide camera, a zoom camera and a laser rangefinder. Confirm compatibility with your aircraft first.`
      ] },
      { h2: `Thermal drone or thermal camera?` },
      `If you only need to scan a switchboard or a wall, a handheld thermal camera may be enough and costs far less. If you need to see a roof, an array, a line or a paddock from above, a drone is the right tool. Our guides explain the trade-off: [thermal camera vs thermal drone](/blog/thermal-camera-vs-thermal-drone-infrared-inspections), [buying a thermal imaging camera](/blog/buy-thermal-imaging-camera-australia-flir-vs-dji-thermal-cameras) and [drone heat cameras and payloads](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads). You can also browse the [thermal cameras category](/category/cameras-sensors/thermal-cameras) and the wider [DJI Matrice range](/category/enterprise-drones/dji-matrice).`,
      { h2: `Rules and training before you fly` },
      `Flying a thermal drone for work is commercial flying. You will need the right accreditation or licence and an operator certificate where required, and night or beyond-line-of-sight flying may need extra approval. Rules change, so confirm what applies to your work on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules). Our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how these aircraft fit into a professional workflow.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we suggest asking for a written quote so we can confirm the configuration, availability and delivery: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is a DJI thermal drone in Australia?`, a: `The DJI Mavic 3 Thermal is $8,249, the Matrice 4 Thermal is $10,159, the Matrice 4T Plus Combo is $11,248 and the Matrice 30T is $14,917. All prices are in Australian dollars.` },
        { q: `What is the cheapest thermal drone?`, a: `The DJI Mavic 3 Thermal and the Mavic 3T Worry-Free Basic Combo, both at $8,249, are the lowest-priced thermal aircraft in our range.` },
        { q: `What is the difference between the Mavic 3T and the Matrice 4T?`, a: `Both use a 640x512 thermal camera. The Matrice 4 Thermal adds a laser rangefinder, a near-infrared auxiliary light for night work and up to 49 minutes of flight, against up to 45 minutes for the Mavic 3 Thermal. It also costs $1,910 more.` },
        { q: `Which thermal drone is weatherproof?`, a: `The DJI Matrice 30T and its Worry-Free combos are rated IP55, which means protection against dust and water jets. Check each product page for the rating of the other aircraft.` },
        { q: `Do I need a licence to fly a thermal drone?`, a: `Flying for work normally needs registration, accreditation or a licence and may need an operator certificate, depending on the aircraft and the job. Check the current CASA requirements for your operation.` }
      ] }
    ],
    targetKeywords: ['dji thermal drone', 'dji mavic 3 thermal drone', 'thermal drones for sale', 'enterprise thermal drone', 'thermal drone price', 'commercial drone with thermal camera']
  },
  {
    id: 'post-30',
    slug: 'buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices',
    intent: 'transactional',
    title: `Buy a DJI Agras Spray Drone in Australia: T25P vs T50 vs T100 Prices and Which Farm Needs What`,
    metaTitle: `DJI Agras Spray Drones Australia: T25P, T50, T100 Prices`,
    metaDescription: `Spray drones for sale in Australia: DJI Agras T25P $17,530, T50 $21,999 and T100 $30,380, plus T70P, XAG and BROUAV, with batteries, chargers and spreaders.`,
    subtitle: `What each agricultural spray drone costs, how the tanks and payloads compare, and the batteries and extras to budget for.`,
    date: 'November 2026',
    dateISO: '2026-11-03',
    modifiedISO: '2026-11-03',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Agras', 'Buying Guide', 'Spraying Drones'],
    excerpt: `Spray drones in our range start at $17,530 for the DJI Agras T25P and reach $54,800 for the BROUAV D72L-8. We compare tanks, payloads and prices, and list the batteries and spreaders you will also need.`,
    image: '/images/blog-dji-agras-buying-guide.webp',
    imageAlt: `DJI Agras T25P, DJI Agras T50 and DJI Agras T100 agricultural spray drones`,
    relatedProducts: ['dji-agras-t25p', 'dji-agras-t50', 'dji-agras-t100', 'xag-p30-spraying-drone'],
    content: [
      `An agricultural spray drone applies chemicals and spreads seed and fertiliser from the air, so there is no wheel traffic on the crop and no need to drive the paddock. That is the appeal for farmers and contract sprayers. It also makes buying one more complicated than buying a camera drone: the aircraft costs from $17,530 to $54,800, the right choice depends on the size of your tank and your fields, and the batteries, chargers and spreading systems you need can add tens of thousands of dollars. This guide lists the spray drones in our range with their listed prices in Australian dollars, compares the DJI Agras T25P, T50, T70P and T100 with the XAG and BROUAV alternatives, and sets out the extras to budget for. For the bigger picture on how spray drones fit into a farm, read our [agricultural spraying drone guide](/blog/agricultural-spraying-drones-australia-guide). You can check the specifications in this guide on DJI's official pages for the [Agras T25P](https://ag.dji.com/t25p/specs), [T50](https://ag.dji.com/t50/specs), [T70P](https://ag.dji.com/t70p/specs) and [T100](https://ag.dji.com/t100/specs).`,
      { h2: `Spray drone prices in Australia` },
      `Prices are current listed prices in Australian dollars. Capacities come from the product specifications.`,
      { table: {
        head: ['Spray drone', 'Capacity', 'Price (AUD)'],
        rows: [
          ['[DJI Agras T25P](/product/dji-agras-t25p)', '20 kg spraying, 25 kg spreading, foldable', '$17,530'],
          ['[DJI Agras T70P](/product/dji-agras-t70p)', '70 L spray tank, 100 L spreading tank, up to 70 kg', '$20,380'],
          ['[DJI Agras T50](/product/dji-agras-t50)', '40 kg spraying, 50 kg spreading, 16 L/min', '$21,999'],
          ['[XAG P30](/product/xag-p30-spraying-drone)', 'Four rotary atomiser nozzles', '$24,000'],
          ['[DJI Agras T100](/product/dji-agras-t100)', '100 L spray tank, 150 L spreading tank, 30 to 40 L/min', '$30,380'],
          ['[BROUAV D30L-8](/product/brouav-d30l-8-spraying-drone)', '30 L tank, eight rotors', '$32,000'],
          ['[BROUAV D52L-8](/product/brouav-d52l-8-spraying-drone)', '52 L tank, eight rotors', '$44,800'],
          ['[BROUAV D72L-8](/product/brouav-d72l-8-spraying-drone)', '72 L tank, 72 kg payload, eight rotors', '$54,800']
        ]
      } },
      { h2: `DJI Agras T25P: the compact option from $17,530` },
      `The [DJI Agras T25P](/product/dji-agras-t25p) is a compact, foldable agricultural drone built for solo operators, with 20 kg of spraying capacity and 25 kg of spreading capacity. It uses quad-antenna O4 transmission, millimetre-wave radars and a tri-vision system for automatic, one-click operation, and Safety System 3.0 with a night-vision FPV camera. DJI aims it at smaller farms and solo operators who want a sprayer that is easy to transport and set up. It is the lowest-priced Agras in our range.`,
      { h2: `DJI Agras T50: the proven all-rounder at $21,999` },
      `The [DJI Agras T50](/product/dji-agras-t50) is a coaxial twin-rotor drone that carries a 40 kg spraying load or a 50 kg spreading load. A dual atomising spray system and a 16 L/min spray rate make it a workhorse for field and orchard work, and it supports orchard mode and variable rate application. It is the model most buyers mean when they search for the DJI Agras T50 price, and a good default for farmers and contractors who want one capable machine. Accessories include the [T50 Spreading System](/product/dji-agras-t50-spreading-system) at $2,200 for seed and fertiliser and the [T50 Atomized Sprinkler Package](/product/dji-agras-t50-atomized-sprinkler-package) at $1,100.`,
      { h2: `DJI Agras T70P: more tank for $20,380` },
      `The [DJI Agras T70P](/product/dji-agras-t70p) is an upgraded Agras for spraying, spreading and lifting. It has a 70 L spray tank with a 30 L/min flow rate, a 100 L spreading tank with a 400 kg/min flow rate and dual atomisation centrifugal sprinklers, carries up to 70 kg and operates at up to 20 m/s. DJI cites about a 20% increase in operating efficiency. It suits farms and contractors covering fields and orchards who want a larger tank than the T50.`,
      { h2: `DJI Agras T100: the flagship from $30,380` },
      `The [DJI Agras T100](/product/dji-agras-t100) is DJI's flagship agricultural drone, with a 100 L spray tank and a 150 L spreading tank. It combines a spray flow of 30 L/min (40 L/min with the optional four-nozzle set) with LiDAR, a penta-vision system and millimetre-wave radar for round-the-clock operation, lifts up to 100 kg and operates at up to 20 m/s. It is the highest-capacity aircraft in the Agras range, so it suits large farms and spraying contractors. Search for the DJI Agras T100 price and you will also find its dedicated extras: the [150L Spreading System](/product/dji-150l-spreading-system) at $3,010, the [Mist Nozzle Package](/product/dji-agras-t100-mist-nozzle-package) at $2,170 and the [Lift System Kit](/product/dji-agras-t100-lift-system-kit) at $1,460.`,
      { h2: `XAG P30 and BROUAV: the alternatives` },
      `The [XAG P30](/product/xag-p30-spraying-drone) at $24,000 uses four rotary atomiser nozzles for crop protection and spot spraying across broadacre, orchards and vineyards. BROUAV makes three heavier eight-rotor sprayers: the [D30L-8](/product/brouav-d30l-8-spraying-drone) with a 30 L tank, the [D52L-8](/product/brouav-d52l-8-spraying-drone) with 52 L and the [D72L-8](/product/brouav-d72l-8-spraying-drone) with a 72 L tank and 72 kg payload, aimed at large farms and contractors who want fewer refill trips. For these models we recommend asking for a [quote](/quote), because freight, set-up and training are arranged individually.`,
      { h2: `Batteries, chargers and spreaders: what else to budget for` },
      `The aircraft is only part of the cost. Spare batteries keep a spray drone working while the others charge, and a charger or generator matters on remote properties.`,
      { table: {
        head: ['Item', 'Works with', 'Price (AUD)'],
        rows: [
          ['[DJI Agras DB800 Battery](/product/dji-agras-db800-intelligent-flight-battery)', 'Agras T30, T25 and T20P class', '$3,190'],
          ['[DJI Agras DB1560 Battery](/product/dji-agras-db1560-intelligent-flight-battery)', 'Agras T50 and T40', '$3,850'],
          ['[DJI Agras DB2160 Battery](/product/dji-agras-db2160-intelligent-flight-battery)', 'Agras T100', '$4,080'],
          ['[DJI C10000 Intelligent Power Supply](/product/dji-c10000-intelligent-power-supply)', 'Agras T50, T40 and compatible', '$2,310'],
          ['[DJI C12000 Intelligent Power Supply](/product/dji-c12000-intelligent-power-supply)', 'Agras T100', '$2,380'],
          ['[DJI D14000iE Inverter Generator](/product/dji-d14000ie-multifunctional-inverter-generator)', 'Agras charging stations', '$5,190']
        ]
      } },
      `As an illustration, a T50 with two additional DB1560 batteries, a C10000 power supply and the spreading system lists at $21,999 plus $7,700 plus $2,310 plus $2,200, which is $34,209. How many batteries you need depends on your tank size, field size and refill routine, so treat this as an example and ask us to size a kit. Browse the full [spraying drone accessories category](/category/spraying-drones/spraying-drone-accessories).`,
      { h2: `Which spray drone should you buy?` },
      { ul: [
        `**A smaller farm or a solo operator:** the [DJI Agras T25P](/product/dji-agras-t25p) at $17,530.`,
        `**One capable all-round machine, including orchards:** the [DJI Agras T50](/product/dji-agras-t50) at $21,999.`,
        `**A larger tank for fields and orchards:** the [DJI Agras T70P](/product/dji-agras-t70p) at $20,380.`,
        `**Large farms and contractors who want the most capacity:** the [DJI Agras T100](/product/dji-agras-t100) at $30,380.`,
        `**A non-DJI option or the biggest tanks:** the [XAG P30](/product/xag-p30-spraying-drone) or a [BROUAV](/category/spraying-drones/spraying-drones) sprayer, by quote.`
      ] },
      { h2: `Spraying, spreading and mapping your fields` },
      `The Agras T25P, T50, T70P and T100 are all listed with spreading capacity, which turns the same drone into a seeding and fertilising tool. If you want to map crop health before you spray, see our guide to [agricultural drones for weed control, seeding and crop monitoring](/blog/agricultural-drones-weed-control-seeding-crop-monitoring) and the [multispectral cameras category](/category/cameras-sensors/multispectral-cameras), which runs from $4,900 to $28,999. Our [LiDAR vs photogrammetry guide](/blog/lidar-vs-photogrammetry-drone-mapping-australia) explains the mapping options.`,
      { h2: `Rules, licences and training` },
      `Spraying with a drone is commercial flying and also involves chemical application, which is regulated and varies by state. You will normally need the right drone accreditation or licence and an operator certificate, and you may need a chemical application licence for your state or territory. Rules change, so confirm what applies on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and with your state regulator, and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules). We can discuss training and set-up when you ask for a quote. If the T25P is your pick, our [DJI Agras T25P price and setup guide](/blog/buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone) sets out the tank sums and the cost of a working kit, and our [DJI Agras T50 price and setup guide](/blog/buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading) does the same for the T50 and our [DJI Agras T70P price and setup guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading) covers the 70 L aircraft, and our [DJI Agras T100 price and setup guide](/blog/buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading) covers the 100 L aircraft and Australia's 149.9 kg limit.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a spray drone we recommend a written quote so we confirm the aircraft, batteries, charging and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply. Browse all [spraying drones](/category/spraying-drones).`,
      { faq: [
        { q: `How much is a DJI Agras drone in Australia?`, a: `The DJI Agras T25P is $17,530, the T70P is $20,380, the T50 is $21,999 and the T100 is $30,380. All prices are in Australian dollars.` },
        { q: `What is the cheapest agricultural spray drone?`, a: `The DJI Agras T25P at $17,530 is the lowest-priced spray drone in our range. It is a compact, foldable drone with 20 kg spraying and 25 kg spreading capacity.` },
        { q: `What is the difference between the Agras T50 and T100?`, a: `The T50 carries a 40 kg spraying load or a 50 kg spreading load. The T100 has a 100 L spray tank and a 150 L spreading tank, LiDAR and a penta-vision system, and costs $8,381 more.` },
        { q: `Can a spray drone also spread seed and fertiliser?`, a: `Many can with a spreading system, such as the T50 Spreading System at $2,200 or the 150L Spreading System for the T100 at $3,010.` },
        { q: `What else do I need to buy with a spray drone?`, a: `Spare batteries, a charger or power supply, and a generator if you work away from the mains. Batteries start at $3,190 and power supplies at $2,310.` }
      ] }
    ],
    targetKeywords: ['dji agras t50', 'dji agras t100 price', 'agras t100', 'dji agras t50 price', 'agriculture spraying drone', 'ag drone sprayer', 'dji agricultural drones']
  },
  {
    id: 'post-31',
    slug: 'buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices',
    intent: 'transactional',
    title: `Buy a Multispectral Drone or Camera in Australia: Mavic 3 Multispectral, Phantom 4, MicaSense and SlantRange Prices`,
    metaTitle: `Multispectral Drone Australia: Mavic 3M, MicaSense Prices`,
    metaDescription: `Buying a multispectral drone or camera in Australia? Compare the Mavic 3 Multispectral from $7,919, Phantom 4, MicaSense, SlantRange and Agrowing, AUD prices.`,
    subtitle: `Complete crop-monitoring drones, sensors for your own aircraft, kits and software, with what each one costs and who it suits.`,
    date: 'November 2026',
    dateISO: '2026-11-06',
    modifiedISO: '2026-11-06',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Precision Agriculture', 'Buying Guide', 'Multispectral'],
    excerpt: `Multispectral crop monitoring starts at $4,900 for a sensor and $7,919 for a complete DJI drone. We compare every option in our range by price, bands and aircraft, and say who each suits.`,
    image: '/images/blog-multispectral-buying-guide.webp',
    imageAlt: `DJI Mavic 3 Multispectral, DJI Phantom 4 Multispectral and MicaSense RedEdge-P sensor`,
    relatedProducts: ['dji-mavic-3-multispectral', 'dji-phantom-4-multispectral', 'micasense-rededge-p', 'dji-terra-agriculture-1-year-3-devices'],
    content: [
      `Spraying drones deal with a problem after you have found it. A multispectral drone helps you find it first. By recording near-infrared and red-edge light, which plants reflect differently depending on how healthy they are, a multispectral camera produces NDVI-style crop health maps that show stress, patchy growth and uneven emergence before they are obvious from the ground. If you are searching for precision agriculture drones in Australia, you will meet three kinds of product: complete multispectral drones that fly out of the box, multispectral sensors that fit your existing aircraft, and the kits and software that connect them. They range from $4,900 to $28,999. This guide compares every option in our range by price, spectral bands and aircraft, and tells you which suits an agronomist, a grower or a spray contractor. If you plan to treat what you find, read it alongside our [DJI Agras spray drone buying guide](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices). You can check the specifications in this guide on DJI's official page for the [DJI Mavic 3 Multispectral](https://ag.dji.com/mavic-3-m).`,
      { h2: `Multispectral drone and camera prices in Australia` },
      `Prices are current listed prices in Australian dollars. Click any item for its full specification.`,
      { table: {
        head: ['Product', 'Type', 'Spectral detail', 'Price (AUD)'],
        rows: [
          ['[Sony A6000 Multispectral Dual Agrowing Camera](/product/sony-a6000-multispectral-dual-agrowing-camera)', 'Sensor', 'Dual-lens system on a Sony A6000', '$4,900'],
          ['[SlantRange 4P Multispectral Sensor](/product/slantrange-4p-multispectral-sensor)', 'Sensor', 'Six channels, NDVI and NDRE', '$7,900'],
          ['[DJI Mavic 3 Multispectral](/product/dji-mavic-3-multispectral)', 'Complete drone', 'Four 5 MP bands plus 20 MP RGB', '$7,919'],
          ['[SlantRange 3PX Multispectral Sensor](/product/slantrange-3px-multispectral-sensor)', 'Sensor', 'Four channels, 410 to 950 nm', '$8,199'],
          ['[DJI Phantom 4 Multispectral](/product/dji-phantom-4-multispectral)', 'Complete drone', 'Five bands plus RGB', '$9,299'],
          ['[MicaSense RedEdge-P](/product/micasense-rededge-p)', 'Sensor', 'Five bands plus panchromatic', '$13,999'],
          ['[DJI Phantom 4 Multispectral DRTK2](/product/dji-phantom-4-multispectral-drtk2)', 'Complete drone with base station', 'Five bands plus RGB, D-RTK 2', '$14,299'],
          ['[Sony A7R Multispectral Quad Agrowing Camera](/product/sony-a7r-multispectral-quad-agrowing-camera)', 'Sensor', 'Four lenses on a Sony A7R', '$16,000'],
          ['[ADTI Agrowing Multispectral for Matrice 300](/product/adti-agrowing-multispectral-matrice-300)', 'Sensor system', 'Designed for the Matrice 300', '$20,850'],
          ['[Sony A7R Multispectral Sextuple Agrowing Camera](/product/sony-a7r-multispectral-sextuple-agrowing-camera)', 'Sensor', 'Six lenses on a Sony A7R', '$21,000'],
          ['[MicaSense Altum-PT](/product/micasense-altum-pt)', 'Sensor', 'Five bands, panchromatic and thermal', '$28,999']
        ]
      } },
      { h2: `DJI Mavic 3 Multispectral: the compact all-in-one at $7,919` },
      `The [DJI Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) is the lowest-priced complete multispectral drone in our range. It carries four 5 MP multispectral cameras (green, red, red edge and near-infrared) and a 20 MP RGB camera, with built-in RTK for positioning and a sunlight sensor for consistent data. It flies for up to 43 minutes and weighs 951 g. DJI aims it at agronomists, growers and ag service providers who want a compact drone for field scouting and NDVI-style mapping across large properties. It is a good first model to look at. You will find it in the [Mavic 3 Enterprise range](/category/enterprise-drones/dji-mavic-3-enterprise).`,
      { h2: `DJI Phantom 4 Multispectral: five bands, ready to fly` },
      `The [DJI Phantom 4 Multispectral](/product/dji-phantom-4-multispectral) at $9,299 is a farming drone with six sensors: one RGB camera and five multispectral cameras covering blue, green, red, red edge and near-infrared, at 2 MP each. It has an integrated sunlight sensor and RTK, flies for about 27 minutes and weighs 1,487 g. It suits agronomists and growers who want field-level NDVI and crop stress maps from a single, ready-to-fly aircraft. The [Phantom 4 Multispectral DRTK2](/product/dji-phantom-4-multispectral-drtk2) at $14,299 adds the D-RTK 2 mobile station for centimetre-level accuracy, which matters for repeat surveys. Ask for a quote to confirm the current bundle contents. Browse the [Phantom 4 range](/category/enterprise-drones/dji-phantom-4).`,
      { h2: `Multispectral sensors for your own aircraft` },
      `If you already own a Matrice or another compatible aircraft, buying a sensor can cost less than buying a drone. The main options in our range are:`,
      { ul: [
        `**[MicaSense RedEdge-P](/product/micasense-rededge-p), $13,999:** five narrow bands (blue 475 nm, green 560 nm, red 668 nm, red edge 717 nm, NIR 842 nm) plus a 5.1 MP panchromatic band for pan-sharpened imagery, with a DLS 2 light sensor.`,
        `**[MicaSense Altum-PT](/product/micasense-altum-pt), $28,999:** the same five bands plus panchromatic and a FLIR thermal band, so you can look at crop stress and water use in one flight. It weighs about 460 g with the light sensor.`,
        `**[SlantRange 3PX](/product/slantrange-3px-multispectral-sensor), $8,199:** four vegetation channels plus ambient illumination sensors covering 410 to 950 nm, powered by DJI Skyport, with a crop analytics workflow.`,
        `**[SlantRange 4P](/product/slantrange-4p-multispectral-sensor), $7,900:** six channels supporting both NDVI and NDRE. Pricing varies by option, so ask for a quote.`,
        `**Agrowing on Sony bodies:** the [dual-lens A6000 system](/product/sony-a6000-multispectral-dual-agrowing-camera) at $4,900 is the lowest-cost entry, the [quad-lens A7R](/product/sony-a7r-multispectral-quad-agrowing-camera) at $16,000 adds bands, and the [sextuple A7R](/product/sony-a7r-multispectral-sextuple-agrowing-camera) at $21,000 adds more again.`,
        `**[ADTI Agrowing for the Matrice 300](/product/adti-agrowing-multispectral-matrice-300), $20,850:** a complete system for large-scale crop and environmental monitoring on that airframe.`
      ] },
      `Always confirm that a sensor suits your aircraft before you buy. Ask us with your aircraft model and we will check. Browse the full [multispectral cameras category](/category/cameras-sensors/multispectral-cameras).`,
      { h2: `Integration kits and software` },
      `Two small purchases often decide whether a multispectral set-up works. Integration kits mount a sensor on an aircraft you already own: the [Phantom 4 Integration Kit for Parrot Sequoia](/product/phantom-4-integration-kit-parrot-sequoia) is $649, and the [Phantom 4 Integration Kit for RedEdge-MX](/product/phantom-4-integration-kit-rededge-mx) is $930. Software turns the imagery into maps: [DJI Terra Agriculture](/product/dji-terra-agriculture-1-year-3-devices) is a one-year licence for up to three devices at $490, used to process crop maps and field data. See the [integration kits category](/category/cameras-sensors/integration-kits) and the [enterprise software category](/category/enterprise-drones/enterprise-software).`,
      { h2: `Which multispectral option should you buy?` },
      { ul: [
        `**One compact drone that flies out of the box:** the [Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) at $7,919.`,
        `**Five bands in a ready-to-fly aircraft:** the [Phantom 4 Multispectral](/product/dji-phantom-4-multispectral) at $9,299, or the [DRTK2 package](/product/dji-phantom-4-multispectral-drtk2) at $14,299 for repeat surveys.`,
        `**A sensor for the aircraft you already own:** start with the [MicaSense RedEdge-P](/product/micasense-rededge-p) at $13,999 or the [SlantRange 3PX](/product/slantrange-3px-multispectral-sensor) at $8,199.`,
        `**The lowest-cost entry:** the [Sony A6000 dual Agrowing camera](/product/sony-a6000-multispectral-dual-agrowing-camera) at $4,900.`,
        `**Crop stress, water use and thermal in one flight:** the [MicaSense Altum-PT](/product/micasense-altum-pt) at $28,999.`
      ] },
      { h2: `From map to spray: using multispectral data` },
      `The value of a crop health map is in what you do with it. Many operators map a paddock, mark the weak zones and then spot-treat or vary the application rate. Our guide to [agricultural drones for weed control, seeding and crop monitoring](/blog/agricultural-drones-weed-control-seeding-crop-monitoring) explains the workflow, our [agricultural spraying drone guide](/blog/agricultural-spraying-drones-australia-guide) covers the spraying side, and our [Agras battery and charging guide](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) helps you plan the power for a full day. If your work is mapping rather than crop health, read our comparison of [LiDAR vs photogrammetry](/blog/lidar-vs-photogrammetry-drone-mapping-australia).`,
      { h2: `Rules and training before you fly for work` },
      `Flying a drone to monitor crops for clients is commercial flying. You will normally need the right accreditation or licence and an operator certificate where required. Rules change, so confirm what applies to your work on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for common questions.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For sensors and enterprise drones we recommend a written quote so we confirm compatibility, availability and delivery: use the [quote form](/quote), the [order form](/order) or the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is a multispectral drone in Australia?`, a: `The DJI Mavic 3 Multispectral is $7,919, the Phantom 4 Multispectral is $9,299 and the Phantom 4 Multispectral DRTK2 package is $14,299. All prices are in Australian dollars.` },
        { q: `What is the cheapest multispectral camera?`, a: `The Sony A6000 Multispectral Dual Agrowing Camera at $4,900 is the lowest-priced multispectral sensor in our range, followed by the SlantRange 4P at $7,900.` },
        { q: `What is the difference between a multispectral drone and a multispectral camera?`, a: `A multispectral drone, such as the Mavic 3 Multispectral, includes the sensors and flies out of the box. A multispectral camera is a sensor you fit to an aircraft you already own, so you must check compatibility.` },
        { q: `What does a multispectral camera show?`, a: `It records near-infrared and red-edge light that plants reflect differently according to their health. Software turns this into NDVI-style maps that show crop stress and uneven growth.` },
        { q: `Do I need software to use multispectral data?`, a: `Yes. You need software to process the imagery into maps. DJI Terra Agriculture is a one-year licence for up to three devices at $490.` }
      ] }
    ],
    targetKeywords: ['precision agriculture drones', 'multispectral camera', 'dji mavic 3 multispectral', 'dji phantom 4 multispectral', 'micasense rededge p', 'ndvi drone']
  },
  {
    id: 'post-32',
    slug: 'buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices',
    intent: 'transactional',
    title: `Buy a DJI Zenmuse Thermal Payload in Australia: H30T vs H30 Prices and Which Matrice Camera to Choose`,
    metaTitle: `DJI Zenmuse H30T vs H30 Price in Australia: Thermal Payload`,
    metaDescription: `Buying a Zenmuse thermal payload in Australia? The H30T is $17,335 and the H30 is $8,495. Compare thermal, zoom and rangefinder specs, bundles and filters.`,
    subtitle: `What the thermal camera adds to the Zenmuse H30, what it costs, and how the H30T compares with the H30, P1 and L2.`,
    date: 'November 2026',
    dateISO: '2026-11-06',
    modifiedISO: '2026-11-06',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Zenmuse H30T', 'Buying Guide', 'Thermal Drones'],
    excerpt: `The DJI Zenmuse H30T thermal payload is $17,335 and the H30 is $8,495. We compare the two, their bundles and the filter, and set them against the P1 and L2 payloads.`,
    image: '/images/blog-zenmuse-h30t-buying-guide.webp',
    imageAlt: `DJI Zenmuse H30T, DJI Zenmuse H30 and DJI Zenmuse P1 payloads`,
    relatedProducts: ['dji-zenmuse-h30t', 'dji-zenmuse-h30', 'zenmuse-h30t-infrared-density-filter', 'dji-zenmuse-p1'],
    content: [
      `If you already fly a Matrice 350 RTK or 300 RTK, the quickest way to add thermal imaging is a payload, not a new aircraft. That is the idea behind the DJI Zenmuse H30T, a thermal camera payload that combines a 1280x1024 thermal camera with a wide camera, a 34x optical zoom camera and a laser rangefinder on one gimbal. It sits beside the Zenmuse H30, which has the same visual cameras and the rangefinder but no thermal camera, at less than half the price. This guide explains what the thermal camera adds, what each payload costs in Australian dollars, how the bundles differ, and how the H30T and H30 compare with the P1 and L2 payloads. If you are choosing between a thermal payload and a thermal aircraft, our guide to [buying a DJI thermal drone](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) sets out the aircraft options. You can check the specifications in this guide on DJI's official page for the [Zenmuse H30 series](https://enterprise.dji.com/zenmuse-h30-series/specs).`,
      { h2: `DJI Zenmuse payload prices in Australia` },
      `Prices are current listed prices in Australian dollars. The Worry-Free combos bundle the payload with DJI Care Enterprise.`,
      { table: {
        head: ['Payload', 'What it is', 'Price (AUD)'],
        rows: [
          ['[Zenmuse H20 and DJI Care Plus](/product/zenmuse-h20-and-dji-care-plus)', 'Zoom, wide and laser rangefinder, with Care Plus', '$7,246'],
          ['[DJI Zenmuse H30](/product/dji-zenmuse-h30)', 'Wide, 34x zoom and laser rangefinder', '$8,495'],
          ['[Zenmuse H30 Worry-Free Basic Combo](/product/zenmuse-h30-worry-free-basic-combo)', 'H30 with DJI Care Enterprise Basic', '$8,495'],
          ['[Zenmuse H30 Worry-Free Plus Combo](/product/zenmuse-h30-worry-free-plus-combo)', 'H30 with DJI Care Enterprise Plus', '$9,215'],
          ['[DJI Zenmuse P1](/product/dji-zenmuse-p1)', '45 MP full-frame mapping camera', '$11,400'],
          ['[DJI Zenmuse H30T](/product/dji-zenmuse-h30t)', 'H30 plus a 1280x1024 thermal camera', '$17,335'],
          ['[DJI Zenmuse L2 LiDAR](/product/dji-zenmuse-l2-lidar)', 'LiDAR with a 20 MP RGB camera', '$23,880']
        ]
      } },
      { h2: `Zenmuse H30T vs H30: what the thermal camera adds` },
      `Both payloads carry a 48 MP wide camera, a 40 MP zoom camera with 34x optical zoom, a laser rangefinder measuring from 3 to 3,000 m and a near-infrared auxiliary light, and both weigh 920 g. The H30T adds one thing, and it is a big one: a thermal camera.`,
      { table: {
        head: ['', 'DJI Zenmuse H30', 'DJI Zenmuse H30T'],
        rows: [
          ['Thermal camera', 'None', '1280x1024 uncooled VOx, 30 fps'],
          ['Thermal range', 'Not applicable', '-20 C to 1,600 C'],
          ['Wide camera', '48 MP', '48 MP'],
          ['Zoom camera', '40 MP, 34x optical', '40 MP, 34x optical'],
          ['Laser rangefinder', '3 to 3,000 m', '3 to 3,000 m'],
          ['Weight', '920 g', '920 g'],
          ['Compatible aircraft', 'Matrice 350 RTK, Matrice 300 RTK', 'Matrice 350 RTK, Matrice 300 RTK; ask us to confirm'],
          ['Price', '[$8,495](/product/dji-zenmuse-h30)', '[$17,335](/product/dji-zenmuse-h30t)']
        ]
      } },
      `The H30T costs $8,840 more than the H30. DJI describes it as the highest-resolution thermal option in the Zenmuse H series, for long-range thermal inspection, search and rescue and fire support.`,
      { h2: `Is the thermal camera worth $8,840 more?` },
      `Choose the [H30T](/product/dji-zenmuse-h30t) if your work depends on seeing heat: finding a person at night, spotting a hot joint on a power line, checking a solar array, or monitoring a fire. Choose the [H30](/product/dji-zenmuse-h30) if your jobs are visual, such as utility inspection and emergency services work where zoom and a rangefinder are enough, and you want the saving. If you are unsure, think about the questions your clients ask. If any of them start with how hot, or where is the warm spot, the thermal camera pays for itself. Our guide to [thermal drones in Australia](/blog/thermal-drones-australia-guide) explains what thermal imaging can and cannot show.`,
      { h2: `Basic or Plus: the H30 bundles` },
      { table: {
        head: ['Bundle', 'Coverage', 'Price (AUD)'],
        rows: [
          ['[H30 payload only](/product/dji-zenmuse-h30)', 'Payload only', '$8,495'],
          ['[H30 Worry-Free Basic Combo](/product/zenmuse-h30-worry-free-basic-combo)', 'DJI Care Enterprise Basic', '$8,495'],
          ['[H30 Worry-Free Plus Combo](/product/zenmuse-h30-worry-free-plus-combo)', 'DJI Care Enterprise Plus', '$9,215']
        ]
      } },
      `The Basic combo is listed at the same price as the payload alone, and the Plus combo costs $720 more. Compare the terms of each Care Enterprise level on the product pages before you decide, especially if the payload will be used heavily or by several crews.`,
      { h2: `Zenmuse H30T infrared density filter` },
      `The [Zenmuse H30T Infrared Density Filter](/product/zenmuse-h30t-infrared-density-filter) at $230 is an accessory that protects and conditions the thermal camera for demanding scenes. If you plan to point the H30T at very hot subjects, ask us whether you should order it with the payload.`,
      { h2: `Other Zenmuse payloads: P1 and L2` },
      `The H30T and H30 are inspection and public safety payloads. If you are choosing for mapping, there are two more options. The [Zenmuse P1](/product/dji-zenmuse-p1) at $11,400 is a 45 MP full-frame photogrammetry camera with a global mechanical shutter and a choice of 24, 35 or 50 mm lenses, and it is also available with DJI Care Plus at [$13,765](/product/zenmuse-p1-and-dji-care-plus). The [Zenmuse L2](/product/dji-zenmuse-l2-lidar) at $23,880 is a LiDAR payload with a frame-based LiDAR and a 20 MP RGB camera, also sold as a [Worry-Free Plus combo](/product/zenmuse-l2-worry-free-plus-combo) at $25,870. Our guide to [LiDAR vs photogrammetry](/blog/lidar-vs-photogrammetry-drone-mapping-australia) explains which suits which job. Browse all [Zenmuse cameras](/category/cameras-sensors/dji-zenmuse-cameras).`,
      { h2: `Thermal payload or thermal aircraft?` },
      `A payload and an aircraft can solve the same problem at very different prices, so it is worth doing the sum. The H30T costs $17,335 and needs a compatible Matrice, which we price individually. The [Matrice 4 Thermal](/product/dji-matrice-4-thermal) is a complete aircraft with a thermal camera for $10,159, and the [Mavic 3 Thermal](/product/dji-mavic-3-thermal) is $8,249. The difference is the thermal sensor: the H30T has a 1280x1024 thermal camera, while the thermal cameras on the Mavic 3 Thermal, Matrice 4 Thermal and Matrice 30T are 640x512. If you need the highest thermal resolution and the long-range zoom and rangefinder on one gimbal, the payload is the right route. If you need a thermal camera in the air quickly and at the lowest cost, a thermal aircraft is. Our [thermal drone buying guide](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) lists every option with its price.`,
      { h2: `Where the H30T and H30 are used` },
      `DJI positions the H30T for long-range thermal inspection, search and rescue and fire support, and the H30 for utility inspection, emergency services and enterprise operators who need a multi-sensor payload. In practice that means power-line and substation inspection, checking solar arrays and roofs, locating people in low light, and keeping an eye on a fire from a safe distance. The laser rangefinder, which measures from 3 to 3,000 m, is what lets an operator put a distance and a position on what the cameras are looking at. Both payloads also include a near-infrared auxiliary light for working in low light.`,
      { h2: `Which Zenmuse payload should you buy?` },
      { ul: [
        `**Thermal inspection, search and rescue and fire support:** the [Zenmuse H30T](/product/dji-zenmuse-h30t) at $17,335.`,
        `**Visual inspection with zoom and a rangefinder, at a lower price:** the [Zenmuse H30](/product/dji-zenmuse-h30) at $8,495, or the [Plus combo](/product/zenmuse-h30-worry-free-plus-combo) at $9,215.`,
        `**Survey-grade mapping:** the [Zenmuse P1](/product/dji-zenmuse-p1) at $11,400.`,
        `**Drone LiDAR:** the [Zenmuse L2](/product/dji-zenmuse-l2-lidar) at $23,880.`,
        `**No Matrice yet:** consider a thermal aircraft instead. See the [DJI Matrice buying guide](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) and our [thermal camera vs thermal drone](/blog/thermal-camera-vs-thermal-drone-infrared-inspections) comparison.`
      ] },
      { h2: `Check compatibility before you order` },
      `Payloads are designed for specific aircraft. The H30 and H30T are listed for the Matrice 350 RTK and Matrice 300 RTK, and we recommend confirming compatibility with your aircraft and firmware before you buy. Send us your aircraft model through the [quote form](/quote) and we will confirm. You can also read our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) and browse the [DJI Matrice range](/category/enterprise-drones/dji-matrice) and [thermal cameras](/category/cameras-sensors/thermal-cameras).`,
      { h2: `Rules and training before you fly` },
      `Thermal inspection and search work is commercial flying. You will normally need the right accreditation or licence and an operator certificate, and night or beyond-line-of-sight flying may need extra approval. Rules change, so confirm what applies to your work on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for common questions.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For payloads we recommend a written quote so we confirm compatibility, availability and delivery: use the [quote form](/quote), the [order form](/order) or the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Zenmuse H30T in Australia?`, a: `The DJI Zenmuse H30T is $17,335 in Australian dollars. The H30 without the thermal camera is $8,495, which makes the H30T $8,840 more.` },
        { q: `What is the difference between the Zenmuse H30 and H30T?`, a: `Both have a 48 MP wide camera, a 40 MP camera with 34x optical zoom, a laser rangefinder and a near-infrared light. The H30T adds a 1280x1024 thermal camera.` },
        { q: `Which aircraft does the Zenmuse H30T fit?`, a: `It is listed for the Matrice 350 RTK and Matrice 300 RTK. Ask us to confirm compatibility with your aircraft before you order.` },
        { q: `Is the H30 Worry-Free combo worth it?`, a: `The Basic combo is priced the same as the payload alone and adds DJI Care Enterprise Basic. The Plus combo is $720 more and adds Care Enterprise Plus. Compare the terms on the product pages.` },
        { q: `Do I need a licence to fly a thermal payload for work?`, a: `Flying for work normally needs registration, accreditation or a licence and may need an operator certificate, depending on the aircraft and job. Check the current CASA requirements.` }
      ] }
    ],
    targetKeywords: ['zenmuse h30t', 'dji zenmuse h30t price', 'zenmuse thermal payload', 'dji zenmuse h30 price', 'thermal payload drone', 'matrice 350 rtk payload']
  },
  {
    id: 'post-33',
    slug: 'buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100',
    intent: 'transactional',
    title: `Buy DJI Agras Batteries, Chargers and Power Supplies in Australia: What to Order for the T30, T40, T50 and T100`,
    metaTitle: `DJI Agras Battery and Charger Prices in Australia`,
    metaDescription: `DJI Agras batteries from $3,190, chargers from $2,310 and a $5,190 generator. See which battery fits the T30, T40, T50 and T100, with prices and kit examples.`,
    subtitle: `Which Agras battery fits which aircraft, what chargers and generators cost, and how to budget the power for a spraying season.`,
    date: 'November 2026',
    dateISO: '2026-11-06',
    modifiedISO: '2026-11-06',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Agras', 'Buying Guide', 'Spraying Drones'],
    excerpt: `Agras batteries start at $3,190, power supplies at $2,310 and a field generator is $5,190. We match each battery to its aircraft and show what a T50 or T100 power kit costs.`,
    image: '/images/blog-agras-battery-buying-guide.webp',
    imageAlt: `DJI Agras T50 battery, DJI C10000 power supply and DJI Agras T100 battery`,
    relatedProducts: ['dji-agras-db1560-intelligent-flight-battery', 'dji-agras-db2160-intelligent-flight-battery', 'dji-c10000-intelligent-power-supply', 'dji-d14000ie-multifunctional-inverter-generator'],
    content: [
      `A spray drone is only as productive as its batteries. When the pack runs flat, the aircraft is on the ground until another one is ready, and on a busy spraying day the number of batteries and the speed of your charging decide how many hectares you cover. That is why experienced operators budget for power as carefully as for the aircraft. If you are searching for a DJI Agras battery or an Agras T30 battery charger, the difficulty is knowing which pack fits which aircraft and what else you need to charge in the field. This guide matches every Agras battery in our range to its aircraft, lists the chargers, power supplies, generator and cables with their prices in Australian dollars, and shows two worked examples of what a power kit costs. If you have not chosen an aircraft yet, start with our [DJI Agras spray drone buying guide](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices).`,
      { h2: `DJI Agras battery prices and compatibility` },
      `Each battery below is made for specific Agras aircraft. Prices are current listed prices in Australian dollars.`,
      { table: {
        head: ['Battery', 'Works with', 'Price (AUD)'],
        rows: [
          ['[DJI Agras DB800 Intelligent Flight Battery](/product/dji-agras-db800-intelligent-flight-battery)', 'Agras T30, T25 and T20P class', '$3,190'],
          ['[DJI Agras T30 Battery](/product/dji-agras-t30-battery)', 'Agras T30', '$3,600'],
          ['[DJI Agras T40 Battery](/product/dji-agras-t40-battery)', 'Agras T40 (30,000 mAh, 52.22 V, 1,567 Wh)', '$3,699'],
          ['[DJI Agras DB1560 Intelligent Flight Battery](/product/dji-agras-db1560-intelligent-flight-battery)', 'Agras T50 and T40', '$3,850'],
          ['[DJI Agras DB2160 Intelligent Flight Battery](/product/dji-agras-db2160-intelligent-flight-battery)', 'Agras T100', '$4,080']
        ]
      } },
      `A note on aircraft: our range lists the [Agras T25P](/product/dji-agras-t25p), [T70P](/product/dji-agras-t70p), [T50](/product/dji-agras-t50) and [T100](/product/dji-agras-t100) as aircraft. The T30 and T40 appear here because we list batteries and chargers for them. If you fly a T25P or T70P, tell us your aircraft through the [quote form](/quote) and we will confirm the correct battery before you order, because compatibility depends on the exact model.`,
      { h2: `Chargers and power supplies` },
      `Batteries need a charger fast enough to keep up with your refill routine.`,
      { table: {
        head: ['Charger or power supply', 'Works with', 'Price (AUD)'],
        rows: [
          ['[DJI C10000 Intelligent Power Supply](/product/dji-c10000-intelligent-power-supply)', 'Agras T50, T40 and compatible aircraft; used with DB1560 and DB800 batteries', '$2,310'],
          ['[DJI C12000 Intelligent Power Supply](/product/dji-c12000-intelligent-power-supply)', 'Agras T100', '$2,380'],
          ['[DJI Agras T30 Battery Charger](/product/dji-agras-t30-battery-charger)', 'Agras T30', '$3,200']
        ]
      } },
      `The C10000 and C12000 are intelligent power supplies that charge Agras flight batteries and speed up battery turnaround on busy spraying days. The T30 charger charges T30 batteries, and operators often add a second charging point so spare packs are always ready between runs.`,
      { h2: `Generators and cables for remote properties` },
      `Many properties have no convenient mains power near the paddock. The [DJI D14000iE Multifunctional Inverter Generator](/product/dji-d14000ie-multifunctional-inverter-generator) at $5,190 supplies the power to charge Agras batteries away from the mains. Two cables complete a field charging set-up: the [Agras D12000i Charging Extension Cable](/product/dji-agras-d12000i-charging-extension-cable) at $399 extends the reach between the generator and the charging station, and the [DB2100 Battery Adapter Cable](/product/dji-db2100-battery-adapter-cable) at $327 adapts the battery connection for T100-class set-ups. Browse everything in the [spraying drone accessories category](/category/spraying-drones/spraying-drone-accessories).`,
      { h2: `What a power kit costs: two worked examples` },
      `These examples use current listed prices. The number of batteries you need depends on your tank size, field size and refill routine, so treat them as illustrations and ask us to size a kit for your operation.`,
      { table: {
        head: ['Kit', 'Items', 'Total (AUD)'],
        rows: [
          ['Agras T50 with spares', '[T50](/product/dji-agras-t50) $21,999 + two [DB1560](/product/dji-agras-db1560-intelligent-flight-battery) batteries $7,700 + [C10000](/product/dji-c10000-intelligent-power-supply) $2,310', '$32,009'],
          ['Agras T50 with generator', 'The kit above + [D14000iE generator](/product/dji-d14000ie-multifunctional-inverter-generator) $5,190', '$37,199'],
          ['Agras T100 with spares', '[T100](/product/dji-agras-t100) $30,380 + two [DB2160](/product/dji-agras-db2160-intelligent-flight-battery) batteries $8,160 + [C12000](/product/dji-c12000-intelligent-power-supply) $2,380', '$40,920'],
          ['Agras T100 with generator', 'The kit above + [D14000iE generator](/product/dji-d14000ie-multifunctional-inverter-generator) $5,190', '$46,110']
        ]
      } },
      `Power is a meaningful share of the investment: the batteries, power supply and generator add $15,200 to $15,730 to the aircraft prices above. It is far better to budget for this at the start than to find out in the middle of a spraying window that one battery is not enough.`,
      { h2: `Which battery and charger should you order?` },
      { ul: [
        `**Agras T50 or T40:** the [DB1560 battery](/product/dji-agras-db1560-intelligent-flight-battery) at $3,850 with the [C10000 power supply](/product/dji-c10000-intelligent-power-supply) at $2,310.`,
        `**Agras T100:** the [DB2160 battery](/product/dji-agras-db2160-intelligent-flight-battery) at $4,080 with the [C12000 power supply](/product/dji-c12000-intelligent-power-supply) at $2,380.`,
        `**Agras T30:** the [T30 battery](/product/dji-agras-t30-battery) at $3,600 and [T30 charger](/product/dji-agras-t30-battery-charger) at $3,200, or the [DB800](/product/dji-agras-db800-intelligent-flight-battery) at $3,190 for the T30, T25 and T20P class.`,
        `**Agras T40:** the [T40 battery](/product/dji-agras-t40-battery) at $3,699, or the DB1560 at $3,850.`,
        `**Remote paddocks with no mains power:** add the [D14000iE generator](/product/dji-d14000ie-multifunctional-inverter-generator) at $5,190 and the [extension cable](/product/dji-agras-d12000i-charging-extension-cable) at $399.`
      ] },
      { h2: `Questions to settle before you order batteries` },
      `Because each battery is made for specific aircraft and costs from $3,190 to $4,080, it pays to settle a few questions first, so you order the right quantity once.`,
      { ul: [
        `**Which exact aircraft do you fly?** The T25P, T70P, T30, T40, T50 and T100 do not all share batteries. Tell us the model and we will confirm the pack.`,
        `**How many aircraft will you run?** Several aircraft multiply the batteries and the charging capacity you need. Ask for fleet pricing, because the product pages invite a quote for fleet orders.`,
        `**How long is your refill routine?** If you refill the tank quickly, the batteries and the charger set the pace, so a second power supply or extra packs may be worth more than they appear.`,
        `**Is mains power near the paddock?** If not, the generator and the extension cable become part of the kit.`,
        `**What happens if a battery fails mid-season?** A spare pack means one fault does not stop a spraying window.`
      ] },
      `All the batteries in our range are genuine DJI packs. For a spraying contractor, the cost of a day lost waiting for a charge usually exceeds the price of a spare battery, so we suggest erring on the side of one pack more than you think you need.`,
      { h2: `Looking after Agras batteries` },
      `High-capacity batteries are expensive, so treat them carefully: keep them cool and dry, charge them with the correct charger, and follow DJI's guidance for storage and transport. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) covers the principles for DJI batteries, and our [agricultural spraying drone guide](/blog/agricultural-spraying-drones-australia-guide) explains how power planning fits into a spraying operation. If you also plan to map crop health before you spray, see our [multispectral buying guide](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices). Our shipping policy states that high-capacity batteries are shipped in line with Australian IATA air cargo regulations.`,
      { h2: `Rules and training` },
      `Spraying with a drone is commercial flying and involves chemical application, which varies by state. You will normally need the right drone accreditation or licence and an operator certificate, and you may need a chemical application licence for your state or territory. Rules change, so confirm what applies on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and with your state regulator, and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for common questions. For a priced T25P setup with batteries and a charger, see our [DJI Agras T25P guide](/blog/buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone), and for the DB2160 battery and the power the C12000 charger needs, see our [DJI Agras T70P guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading), and for the same charger on the largest aircraft see our [DJI Agras T100 guide](/blog/buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading).`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For batteries and charging equipment we recommend a written quote so we confirm compatibility, quantities and freight together: use the [quote form](/quote), the [order form](/order) or the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply. Browse all [spraying drones](/category/spraying-drones).`,
      { faq: [
        { q: `How much is a DJI Agras battery in Australia?`, a: `Agras batteries range from $3,190 for the DB800 to $4,080 for the DB2160. The DB1560 for the T50 and T40 is $3,850, and the T30 battery is $3,600. All prices are in Australian dollars.` },
        { q: `Which battery fits the Agras T50?`, a: `The DJI Agras DB1560 Intelligent Flight Battery at $3,850 is made for the Agras T50 and T40.` },
        { q: `Which battery fits the Agras T100?`, a: `The DJI Agras DB2160 Intelligent Flight Battery at $4,080 is made for the Agras T100. The C12000 power supply at $2,380 charges the T100 batteries.` },
        { q: `How much is the Agras T30 battery charger?`, a: `The DJI Agras T30 Battery Charger is $3,200. The T30 battery is $3,600.` },
        { q: `Do I need a generator for field charging?`, a: `If you work on properties without convenient mains power, yes. The DJI D14000iE Inverter Generator at $5,190 supplies power for charging Agras batteries in the field.` }
      ] }
    ],
    targetKeywords: ['dji agras t30 battery', 'dji agras t30 battery charger', 'dji agras battery', 'agras t40 battery', 'dji agras t50 battery', 'dji agras charger']
  },
  {
    id: 'post-34',
    slug: 'buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost',
    intent: 'transactional',
    title: `Drone Weed Spraying in Australia: Which DJI Agras to Buy and What a Weed Control Setup Costs`,
    metaTitle: `Drone Weed Spraying Australia: Agras Setup Cost and Prices`,
    metaDescription: `Buying a drone for weed spraying in Australia? Compare the Agras T25P from $17,530 and the T50, add mapping and batteries, and see full setup costs in AUD.`,
    subtitle: `The sprayer, the mapping drone, the software and the power kit: what each part costs and two complete setups priced from our range.`,
    date: 'November 2026',
    dateISO: '2026-11-07',
    modifiedISO: '2026-11-07',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Weed Control', 'Buying Guide', 'Spraying Drones'],
    excerpt: `A drone weed spraying setup starts at $25,939 for an Agras T25P with a Mavic 3 Multispectral and mapping software, and $40,418 for a T50 contractor kit. We break down every part.`,
    image: '/images/blog-weed-spraying-drone-buying-guide.webp',
    imageAlt: `DJI Agras T25P, DJI Agras T50 and DJI Mavic 3 Multispectral for drone weed spraying`,
    relatedProducts: ['dji-agras-t25p', 'dji-agras-t50', 'dji-mavic-3-multispectral', 'dji-terra-agriculture-1-year-3-devices'],
    content: [
      `Weeds rarely grow evenly across a paddock. They come up in patches, along fence lines, around dams and in the thin spots where the crop is weakest, which is why spraying the whole field to treat a few hectares of weeds wastes chemical and money. A drone weed spraying setup works in two steps. First a mapping drone finds the weeds. Then a spray drone treats them, either across the affected area or only where the map says they are. If you are searching for a drone for weed spraying in Australia, the question is what the complete setup costs, because the spray drone is only part of it. This guide breaks down the sprayer, the mapping drone, the software and the batteries, prices every part in Australian dollars, and totals two complete setups: one for a smaller farm and one for a contractor. You can check the specifications in this guide on DJI's official pages for the [Agras T25P](https://ag.dji.com/t25p/specs) and the [T50](https://ag.dji.com/t50/specs).`,
      { h2: `What a drone weed control setup includes` },
      `A working weed control operation has four parts, and leaving one out is the most common budgeting mistake.`,
      { ul: [
        `**A spray drone** to apply the herbicide: the [DJI Agras T25P](/product/dji-agras-t25p), [T50](/product/dji-agras-t50), [T70P](/product/dji-agras-t70p) or [T100](/product/dji-agras-t100).`,
        `**A mapping drone** to find the weeds. A multispectral drone such as the [DJI Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) records near-infrared and red-edge light, which shows plant stress and patchy growth that the eye misses.`,
        `**Software** to turn the imagery into maps you can act on: [DJI Terra Agriculture](/product/dji-terra-agriculture-1-year-3-devices) is a one-year licence for up to three devices.`,
        `**Power:** spare batteries and a charger, and a generator if you work away from the mains. Our [Agras battery and charging guide](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) covers this in detail.`
      ] },
      { h2: `Spray drone prices for weed work` },
      `Prices are current listed prices in Australian dollars. Capacities come from the product specifications.`,
      { table: {
        head: ['Spray drone', 'Capacity', 'Suits', 'Price (AUD)'],
        rows: [
          ['[DJI Agras T25P](/product/dji-agras-t25p)', '20 kg spraying, 25 kg spreading, foldable', 'Smaller farms and solo operators', '$17,530'],
          ['[DJI Agras T50](/product/dji-agras-t50)', '40 kg spraying, 50 kg spreading, 16 L/min', 'All-round field and orchard work', '$21,999'],
          ['[DJI Agras T70P](/product/dji-agras-t70p)', '70 L spray tank, 100 L spreading tank', 'Larger fields and contractors', '$20,380'],
          ['[DJI Agras T100](/product/dji-agras-t100)', '100 L spray tank, 150 L spreading tank', 'Large farms and contractors', '$30,380']
        ]
      } },
      `Our [Agras spray drone buying guide](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices) compares all four in more detail, and the [spraying drones category](/category/spraying-drones/spraying-drones) lists the XAG and BROUAV alternatives.`,
      { h2: `Which sprayer suits weed spraying?` },
      `For most weed control work the choice is between the T25P and the T50. The [Agras T25P](/product/dji-agras-t25p) is a compact, foldable drone with 20 kg of spraying capacity, designed for solo operators and easy to transport between paddocks, and it is the lowest-priced Agras in our range. The [Agras T50](/product/dji-agras-t50) carries a 40 kg spraying load at 16 L/min, supports orchard mode and variable rate application, and costs $4,469 more. Variable rate application is the feature that matters for weeds: it lets the drone change how much it applies across the field, rather than applying one rate everywhere. If you contract to several farms, the larger tanks on the [T70P](/product/dji-agras-t70p) and [T100](/product/dji-agras-t100) cut the number of refills.`,
      { h2: `Finding the weeds: multispectral mapping` },
      `You cannot spray a weed patch you have not found. The [DJI Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) at $7,919 carries four 5 MP multispectral cameras (green, red, red edge and near-infrared) and a 20 MP RGB camera, has built-in RTK and a sunlight sensor, flies for up to 43 minutes and weighs 951 g. Fly it over a paddock and the imagery shows where growth is weak or uneven. [DJI Terra Agriculture](/product/dji-terra-agriculture-1-year-3-devices) at $490 processes that imagery into crop maps used for prescriptions and field analysis. Together they cost $8,409, a small share of the total, and they are what makes the spraying targeted. If you already own an aircraft, our [multispectral buying guide](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices) lists the sensors that fit it.`,
      { h2: `Two complete weed control setups, priced` },
      `These use current listed prices. They exclude chemicals, training and any licences. Treat them as starting points and ask us to size a kit for your property.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Smaller farm', '[Agras T25P](/product/dji-agras-t25p) $17,530 + [Mavic 3 Multispectral](/product/dji-mavic-3-multispectral) $7,919 + [Terra Agriculture](/product/dji-terra-agriculture-1-year-3-devices) $490', '$25,939'],
          ['Contractor', '[Agras T50](/product/dji-agras-t50) $21,999 + two [DB1560 batteries](/product/dji-agras-db1560-intelligent-flight-battery) $7,700 + [C10000 power supply](/product/dji-c10000-intelligent-power-supply) $2,310 + Mavic 3 Multispectral $7,919 + Terra Agriculture $490', '$40,418'],
          ['Contractor with generator', 'The contractor setup + [D14000iE generator](/product/dji-d14000ie-multifunctional-inverter-generator) $5,190', '$45,608']
        ]
      } },
      `The smaller-farm setup does not include batteries, because the right pack depends on the exact aircraft: ask us to confirm the battery and charger for a T25P before you order. How many batteries you need depends on your tank size, the size of your paddocks and how quickly you refill.`,
      { h2: `Accessories that matter for weed work` },
      `Two T50 accessories are worth knowing about. The [Agras T50 Atomized Sprinkler Package](/product/dji-agras-t50-atomized-sprinkler-package) at $1,100 provides atomised nozzles that refine droplet size for better coverage on crops that need fine droplets. The [Agras T50 Spreading System](/product/dji-agras-t50-spreading-system) at $2,200 lets the T50 spread seed, fertiliser and other granular material, so the same drone can handle weed control in spring and fertiliser or seed later in the season. Browse everything in the [spraying drone accessories category](/category/spraying-drones/spraying-drone-accessories).`,
      { h2: `Which weed spraying setup should you buy?` },
      { ul: [
        `**A smaller farm or one operator:** the T25P setup at $25,939.`,
        `**Several properties, orchards or paid contract work:** the T50 contractor setup at $40,418, or $45,608 with a generator.`,
        `**Large paddocks and fewer refills:** a T70P or T100 as the sprayer, with the same mapping drone and software.`,
        `**You already own a mapping aircraft or sensor:** start with the sprayer and ask us what to add.`
      ] },
      { h2: `Rules, chemical licences and drift` },
      `Spraying with a drone is commercial flying and involves applying chemicals, which is regulated and varies by state. You will normally need the right drone accreditation or licence and an operator certificate, and you may need a chemical application licence for your state or territory. Always follow the chemical label and local drift rules. Rules change, so confirm what applies on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and with your state regulator, and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for common questions.`,
      { h2: `Get a free quote for your weed control setup` },
      `Tell us your property size, the weeds you are treating and your budget, and we will recommend a setup and send a written quote. There is no charge for a quote. Use the [quote form](/quote), the buttons on each product above or the form below. You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact).`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply. For spray drones we recommend a written quote so we confirm the aircraft, batteries, charging and freight together. Browse all [spraying drones](/category/spraying-drones), or read our guides to [agricultural drones for weed control and crop monitoring](/blog/agricultural-drones-weed-control-seeding-crop-monitoring) and [agricultural spraying drones](/blog/agricultural-spraying-drones-australia-guide).`,
      { faq: [
        { q: `How much does a drone for weed spraying cost in Australia?`, a: `A smaller-farm setup with an Agras T25P ($17,530), a Mavic 3 Multispectral ($7,919) and Terra Agriculture software ($490) totals $25,939. A T50 contractor setup with batteries and a power supply totals $40,418. All prices are in Australian dollars.` },
        { q: `What is the best drone for weed spraying?`, a: `For most operators the DJI Agras T25P or T50. The T25P is compact and suits solo operators. The T50 carries 40 kg, supports orchard mode and variable rate application, and suits contractors.` },
        { q: `How do I find weeds before I spray?`, a: `A multispectral drone such as the Mavic 3 Multispectral records near-infrared and red-edge light, and software such as DJI Terra Agriculture turns the imagery into maps that show where growth is weak or uneven.` },
        { q: `Do I need a licence to spray with a drone in Australia?`, a: `Spraying is commercial flying, so you will normally need drone accreditation or a licence and an operator certificate, and you may need a chemical application licence for your state. Check CASA and your state regulator.` },
        { q: `Can I get a quote before I buy?`, a: `Yes. Quotes are free. Tell us your property size and what you are treating through the quote form and we will recommend a setup and reply with a written quote.` }
      ] }
    ],
    targetKeywords: ['drone weed spraying', 'drone spraying', 'weed spraying drone', 'spot spraying drone australia', 'drone sprayer for sale', 'agricultural drone spraying']
  },
  {
    id: 'post-35',
    slug: 'how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained',
    intent: 'informational',
    title: `How Does a Thermal Imager Work? Thermal Drone Camera Resolution, Sensitivity and Zoom Explained`,
    metaTitle: `How a Thermal Imager Works: Camera Resolution Explained`,
    metaDescription: `How does a thermal imager work? Learn what 320x256, 640x512 and 1280x1024 resolution, sensitivity in mK and radiometric mean on a thermal drone camera.`,
    subtitle: `What the numbers on a thermal camera spec sheet mean, and how to choose the resolution a job really needs.`,
    date: 'November 2026',
    dateISO: '2026-11-07',
    modifiedISO: '2026-11-07',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Imaging', 'Explainer', 'Thermal Drones'],
    excerpt: `A thermal imager sees heat, not light. We explain resolution (320x256 to 1280x1024), sensitivity in mK, radiometric readings and field of view, with real drone examples.`,
    image: '/images/blog-thermal-imager-explained.webp',
    imageAlt: `DJI Zenmuse H30T, DJI Matrice 4 Thermal and FLIR VUE TZ20 thermal imagers`,
    relatedProducts: ['dji-mavic-3-thermal', 'dji-matrice-4-thermal', 'dji-zenmuse-h30t', 'flir-vue-tz20'],
    content: [
      `A thermal imager is a camera that detects the heat objects give off, rather than the light they reflect. That is why it can show a person in the dark, a hot joint on a power line or a leaking section of roof, none of which an ordinary camera can see. On a drone, the thermal camera is the most expensive part of the aircraft, and its spec sheet is full of numbers that decide what you can and cannot see: resolution, sensitivity, field of view, radiometric or not. This guide explains what each number means, in plain language, using real thermal drones and payloads as examples, so that you can read a spec sheet and choose the camera a job genuinely needs. You can check the specifications quoted here on DJI's official pages for the [Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs) and the [Zenmuse H30 series](https://enterprise.dji.com/zenmuse-h30-series/specs).`,
      { h2: `How does a thermal imager work?` },
      `Every object above absolute zero gives off infrared radiation, and the warmer it is, the more it gives off. A thermal imager has a lens that focuses long-wave infrared onto a sensor made of thousands of tiny heat-sensitive elements. Each element warms slightly depending on how much infrared lands on it, and the camera converts that into a temperature value for that pixel. The result is an image where every pixel represents a temperature, shown in a colour palette that makes differences easy to see.`,
      { ul: [
        `**It needs no visible light.** A thermal camera works the same in daylight, at night and in smoke, because it is reading heat, not brightness.`,
        `**Most drone thermal cameras are uncooled.** The DJI Mavic 3 Thermal and Matrice 4 Thermal list an uncooled VOx sensor, a type that is compact, light and does not need a cooling system.`,
        `**It shows temperature differences, not colour.** A hot object and a cold object look different, even when they look identical to the eye.`
      ] },
      { h2: `What the resolution numbers mean` },
      `Thermal resolution is the number of pixels the sensor records, written as width by height. More pixels mean more detail, and the difference between sizes is bigger than the numbers suggest.`,
      { table: {
        head: ['Resolution', 'Pixels', 'Compared with 320x256', 'Examples in our range'],
        rows: [
          ['320×256', '81,920', 'Baseline', '[FLIR ION M440](/product/flir-ion-m440-tactical-drone) (FLIR Boson 320), [MicaSense Altum-PT](/product/micasense-altum-pt) thermal band'],
          ['640×512', '327,680', '4 times the pixels', '[DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal), [Matrice 4 Thermal](/product/dji-matrice-4-thermal), [Matrice 30T](/product/dji-matrice-30t), [FLIR VUE TZ20](/product/flir-vue-tz20) (two sensors)'],
          ['1280×1024', '1,310,720', '16 times the pixels', '[DJI Zenmuse H30T](/product/dji-zenmuse-h30t)']
        ]
      } },
      `In practice, higher resolution lets you recognise smaller targets from further away. At a given height, a 640×512 camera records four times as many pixels on the same patch of ground as a 320×256 camera, and the 1280×1024 camera in the Zenmuse H30T records four times as many again. That is why long-range search and rescue and fine inspection work favour the highest resolution, and why it costs more.`,
      { h2: `Thermal sensitivity: what mK means` },
      `Sensitivity, often written as NETD and measured in millikelvin (mK), is the smallest temperature difference the camera can tell apart. A lower number is better. The DJI Matrice 4 Thermal lists a sensitivity of 50 mK or better, which means it can distinguish differences of about five hundredths of a degree. A more sensitive camera shows faint differences, such as a slightly warm patch of roof, that a less sensitive one would blend into the background. Not every listing states sensitivity, so when two cameras share a resolution, ask us for the figure.`,
      { h2: `Radiometric or not?` },
      `A non-radiometric thermal camera gives you a picture: you can see that one area is hotter than another. A radiometric camera stores a temperature reading for every pixel, so you can measure it: this joint is 78 degrees, that panel is 12 degrees hotter than its neighbour. The [Matrice 30T](/product/dji-matrice-30t) has a 640×512 radiometric thermal camera. The [Zenmuse H30T](/product/dji-zenmuse-h30t) lists a measurable thermal range from -20 °C to 1,600 °C at 30 frames per second. If your job needs a number, such as in an electrical or solar inspection report, choose a radiometric camera. If you only need to see where the heat is, such as in a search, you may not.`,
      { h2: `Field of view and zoom` },
      `Field of view tells you how much of the scene the thermal lens takes in. A wide view covers more ground in a pass, and a narrow view shows distant detail. The Matrice 4 Thermal lists a 45° diagonal field of view. The [FLIR VUE TZ20](/product/flir-vue-tz20) gives two thermal views from two 640×512 sensors, a wide 95° and a narrow 18°, with 5× optical zoom and 4× digital zoom. Most thermal drones instead pair a fixed thermal camera with a zooming visible camera: the [Mavic 3 Thermal](/product/dji-mavic-3-thermal) has a 56× hybrid zoom camera, and the Zenmuse H30T has a 34× optical zoom camera and a laser rangefinder that measures from 3 to 3,000 m. You find the heat with the thermal camera, then zoom in with the visible camera to see what it is.`,
      { h2: `What a thermal imager cannot do` },
      `Thermal imaging is powerful but it has limits, and knowing them prevents bad decisions.`,
      { ul: [
        `**It cannot see through glass.** Glass blocks long-wave infrared, so a thermal camera sees the glass surface, not the room behind it.`,
        `**It cannot see through walls.** It shows the surface temperature of the wall, which can reveal hidden problems behind it, but not what is inside.`,
        `**Shiny surfaces reflect heat.** Bare metal can mirror the sky or a nearby hot object, and the reading can mislead unless the camera is set up for the surface.`,
        `**Conditions matter.** Sun on a roof, wind and recent rain all change the picture, which is why inspections are often flown at particular times of day.`
      ] },
      { h2: `Where thermal drones are used` },
      `The spec sheets above translate into a handful of common jobs. The Mavic 3 Thermal is positioned for roof, solar, fire and rescue work. The Matrice 4 Thermal for public safety, search and rescue and inspection crews working day and night. The Matrice 30T for firefighting, police, power-line and solar inspection in an IP55 aircraft. The H30T for long-range thermal inspection, search and rescue and fire support. Our [thermal drones guide](/blog/thermal-drones-australia-guide) explains these jobs in more depth.`,
      { h2: `How much resolution do you need?` },
      { table: {
        head: ['If your job is', 'Look for', 'Example', 'Price (AUD)'],
        rows: [
          ['Basic spotting of warm objects', '320×256', '[FLIR ION M440 Tactical Drone](/product/flir-ion-m440-tactical-drone)', '$27,500'],
          ['Roof, solar and general inspection', '640×512', '[DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal)', '$8,249'],
          ['Day and night public safety work', '640×512, 50 mK or better', '[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '$10,159'],
          ['Measured temperatures in bad weather', '640×512 radiometric, IP55', '[DJI Matrice 30T](/product/dji-matrice-30t)', '$14,917'],
          ['Two thermal views in one gimbal', 'Dual 640×512', '[FLIR VUE TZ20](/product/flir-vue-tz20)', '$11,700'],
          ['Long-range, fine detail', '1280×1024', '[DJI Zenmuse H30T](/product/dji-zenmuse-h30t)', '$17,335']
        ]
      } },
      `Resolution is not the only thing that sets the price: the aircraft, the visible cameras and the bundled Care coverage all count. Our [thermal drone buying guide](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) compares every thermal aircraft by price, and our [Zenmuse thermal payload guide](/blog/buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices) covers the H30T against the H30. If you only need to scan a switchboard or a wall, a handheld camera may be enough: see our guides to [thermal camera vs thermal drone](/blog/thermal-camera-vs-thermal-drone-infrared-inspections) and [buying a thermal imaging camera](/blog/buy-thermal-imaging-camera-australia-flir-vs-dji-thermal-cameras). If you are comparing heat camera, IR camera and night vision terms, our [drone heat camera guide](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads) sets out what each one means.`,
      { h2: `Not sure which thermal camera you need? Ask for a free quote` },
      `Tell us what you want to inspect or find, how far away it will be and whether you need measured temperatures, and we will recommend a camera and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on the products above or the [contact page](/contact), or place an order through the [order form](/order). Every order ships free by express courier across Australia, and our [FAQ](/faq) answers common questions about delivery and returns.`,
      { h2: `Rules before you fly for work` },
      `Flying a thermal drone for paid work is commercial flying, and night or beyond-line-of-sight flying may need extra approval. Rules change, so confirm what applies on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules).`,
      { faq: [
        { q: `How does a thermal imager work?`, a: `It detects the long-wave infrared heat that objects give off and converts it into a temperature value for each pixel. The result is an image that shows temperature differences, and it works in darkness and smoke because it does not need visible light.` },
        { q: `What does 640x512 mean on a thermal camera?`, a: `It is the sensor resolution: 640 pixels wide by 512 high, which is 327,680 pixels, four times as many as a 320x256 sensor. More pixels give more detail at a distance.` },
        { q: `What is thermal sensitivity in mK?`, a: `It is the smallest temperature difference the camera can distinguish, in millikelvin. A lower number is better. The DJI Matrice 4 Thermal lists 50 mK or better.` },
        { q: `What is the difference between radiometric and non-radiometric thermal cameras?`, a: `A radiometric camera records a measurable temperature for every pixel. A non-radiometric camera shows a picture of relative heat without measured values. The Matrice 30T has a radiometric thermal camera.` },
        { q: `Can a thermal camera see through glass or walls?`, a: `No. Glass blocks long-wave infrared and walls are opaque to it, so a thermal camera shows the surface temperature, which can still reveal problems behind a wall.` }
      ] }
    ],
    targetKeywords: ['thermal imager', 'thermal image camera', 'thermal camera resolution', 'radiometric thermal camera', 'thermal sensitivity', 'how thermal imaging works']
  },
  {
    id: 'post-36',
    slug: 'buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices',
    intent: 'transactional',
    title: `Buy a LiDAR Drone in Australia: DJI Zenmuse L2 vs L3, Matrice 400 and Livox Sensors Compared by Price`,
    metaTitle: `LiDAR Drone Australia: Zenmuse L2 vs L3 Prices and Setup`,
    metaDescription: `Buying a LiDAR drone in Australia? Compare the Zenmuse L2 from $23,880, the L3, the Matrice 400 and Livox sensors, with full AUD setup costs and free quotes.`,
    subtitle: `The payload, the aircraft, the positioning kit and the software: what each part costs and two complete LiDAR setups priced from our range.`,
    date: 'November 2026',
    dateISO: '2026-11-10',
    modifiedISO: '2026-11-10',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['LiDAR Drones', 'Buying Guide', 'Surveying'],
    excerpt: `A complete DJI LiDAR drone setup costs from $44,420: a Zenmuse L2 Plus combo on a Matrice 400. We compare the L2 and L3, the aircraft and Livox sensors, with every price.`,
    image: '/images/blog-lidar-drone-buying-guide.webp',
    imageAlt: `DJI Zenmuse L2, DJI Zenmuse L3 and DJI Matrice 400 LiDAR drone equipment`,
    relatedProducts: ['dji-zenmuse-l2-lidar', 'zenmuse-l3-worry-free-plus-combo', 'dji-matrice-400-worry-free-plus-combo', 'livox-avia-2-lidar'],
    content: [
      `A LiDAR drone measures the shape of the ground and everything on it by firing laser pulses and timing their return, producing a 3D point cloud that survey, forestry, mining and construction teams can measure directly. Unlike photogrammetry, it works through gaps in vegetation and does not depend on good light. If you are searching for a drone with LiDAR in Australia, you will find that you are not buying one product. You are putting together a LiDAR payload, an aircraft that can carry it, a positioning system and software, and the choices interact. This guide prices every LiDAR option in our range in Australian dollars, compares the DJI Zenmuse L2 and L3, covers the aircraft and the Livox sensors for integrators, and totals two complete setups. You can check DJI's figures on its official specification pages for the [Zenmuse L2](https://enterprise.dji.com/zenmuse-l2/specs) and the [Zenmuse L3](https://enterprise.dji.com/zenmuse-l3/specs). If you are not yet sure whether you need LiDAR at all, read our comparison of [LiDAR vs photogrammetry](/blog/lidar-vs-photogrammetry-drone-mapping-australia) first.`,
      { h2: `What a LiDAR drone setup includes` },
      `Four parts decide whether a LiDAR job produces usable data, and leaving one out is the usual budgeting mistake.`,
      { ul: [
        `**The LiDAR payload:** the [Zenmuse L2](/product/dji-zenmuse-l2-lidar) or the newer [Zenmuse L3](/product/zenmuse-l3-worry-free-plus-combo).`,
        `**The aircraft:** a Matrice that carries it. The L2 lists the Matrice 400, Matrice 350 RTK and Matrice 300 RTK. The L3 lists the Matrice 400.`,
        `**Positioning:** an RTK base station such as the [D-RTK 3 Multifunctional Station](/product/d-rtk-3-multifunctional-station), and a [survey pole and tripod kit](/product/d-rtk-3-survey-pole-and-tripod-kit) to set it up accurately on site.`,
        `**Software and training:** DJI states that its LiDAR accuracy figures are measured with DJI Terra post-processing, so plan for the processing software and for training. Ask us for the current licence and options.`
      ] },
      { h2: `LiDAR drone prices in Australia` },
      `Prices are current listed prices in Australian dollars. Click any item for its full specification.`,
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[Livox Mid-360S LiDAR](/product/livox-mid-360s-lidar)', 'Livox sensor, 360-degree horizontal view', '$899'],
          ['[Livox Mid-70 LiDAR](/product/livox-mid-70-lidar)', 'Livox sensor, 70.4-degree circular view', '$1,699'],
          ['[Livox TELE-15 LiDAR](/product/livox-tele-15-lidar)', 'Livox sensor, long range, narrow view', '$2,099'],
          ['[Livox Avia LiDAR](/product/livox-avia-lidar)', 'Livox sensor, up to 240,000 points a second', '$2,499'],
          ['[Livox Avia 2 LiDAR](/product/livox-avia-2-lidar)', 'Next-generation Livox Avia sensor', '$4,720'],
          ['[DJI Zenmuse L2 LiDAR](/product/dji-zenmuse-l2-lidar)', 'LiDAR payload with a 20 MP RGB camera', '$23,880'],
          ['[Zenmuse L2 Worry-Free Basic Combo](/product/zenmuse-l2-worry-free-basic-combo)', 'L2 with DJI Care Enterprise Basic', '$23,880'],
          ['[Zenmuse L2 Worry-Free Plus Combo](/product/zenmuse-l2-worry-free-plus-combo)', 'L2 with DJI Care Enterprise Plus', '$25,870'],
          ['[Zenmuse L3 Worry-Free Plus Combo](/product/zenmuse-l3-worry-free-plus-combo)', 'Newer DJI LiDAR payload with Care coverage', '$27,410'],
          ['[DJI Matrice 400 Worry-Free Plus Combo](/product/dji-matrice-400-worry-free-plus-combo)', 'Heavy-lift multi-payload aircraft', '$18,550'],
          ['[D-RTK 3 Multifunctional Station](/product/d-rtk-3-multifunctional-station)', 'RTK station for centimetre-level corrections', '$2,320'],
          ['[D-RTK 3 Survey Pole and Tripod Kit](/product/d-rtk-3-survey-pole-and-tripod-kit)', 'Pole and tripod for the station', '$460']
        ]
      } },
      { h2: `Zenmuse L2 vs L3: how they compare` },
      `Both are DJI LiDAR payloads for the Matrice series. The L3 is the newer one, and it is more capable and works with fewer aircraft. The figures below are DJI's published specifications. DJI measured them in laboratory conditions that differ between the two payloads, so use them to compare capability, not as promises for your site.`,
      { table: {
        head: ['', 'Zenmuse L2', 'Zenmuse L3'],
        rows: [
          ['Supported aircraft', 'Matrice 400, Matrice 350 RTK, Matrice 300 RTK', 'Matrice 400 only'],
          ['Weight', '905 g', '1.60 kg'],
          ['Point rate', 'Up to 240,000 points a second (single return), 1,200,000 (multiple returns)', 'See DJI specifications'],
          ['Accuracy (DJI lab tests)', 'Vertical 4 cm, horizontal 5 cm at 150 m', 'Vertical 3 cm, horizontal 4 cm at 120 m; 5 cm and 7.5 cm at 300 m'],
          ['Detection range', '450 m at 50% reflectivity', '2,000 m at 80% reflectivity (100 kHz)'],
          ['Camera', '4/3 CMOS, 20 MP RGB', 'Dual RGB mapping cameras, 107 degrees combined view'],
          ['Ingress protection', 'IP54', 'IP54'],
          ['Price in our range', '[$23,880](/product/dji-zenmuse-l2-lidar), or [$25,870](/product/zenmuse-l2-worry-free-plus-combo) with Care Plus', '[$27,410](/product/zenmuse-l3-worry-free-plus-combo) with Care Plus']
        ]
      } },
      `Compared like for like, with Care Enterprise Plus on both, the L3 costs $1,540 more than the L2. That buys a tighter accuracy figure, a much longer detection range and wider camera coverage, in exchange for a heavier payload and a single supported aircraft.`,
      { h2: `Zenmuse L2: the proven choice from $23,880` },
      `The [Zenmuse L2](/product/dji-zenmuse-l2-lidar) integrates a frame-based LiDAR with up to five returns, a 4/3 CMOS RGB camera and a high-accuracy IMU to produce colourised point clouds. It weighs about 905 g and is rated IP54. Because it runs on three aircraft, including the Matrice 350 RTK and Matrice 300 RTK that many operators already own, it is the natural choice if you have a Matrice and want to add LiDAR. DJI aims it at survey, forestry and construction teams. It is also sold as a [Worry-Free Basic Combo](/product/zenmuse-l2-worry-free-basic-combo) at the same $23,880 with DJI Care Enterprise Basic, and a [Plus Combo](/product/zenmuse-l2-worry-free-plus-combo) at $25,870.`,
      { h2: `Zenmuse L3: the newer payload at $27,410` },
      `The [Zenmuse L3 Worry-Free Plus Combo](/product/zenmuse-l3-worry-free-plus-combo) is DJI's newer LiDAR payload for high-accuracy surveying and mapping. DJI lists vertical accuracy of 3 cm and horizontal accuracy of 4 cm at a 120 m flight altitude, a detection range of 2,000 m at 80% reflectivity, a weight of 1.60 kg and an IP54 rating. It lists one supported aircraft, the Matrice 400, which needs the Zenmuse L3 single gimbal connector. Choose it if you are buying a new Matrice 400 and want the highest capability, or if your work needs the extra range.`,
      { h2: `The aircraft: Matrice 400, 350 RTK or 300 RTK` },
      `The [DJI Matrice 400 Worry-Free Plus Combo](/product/dji-matrice-400-worry-free-plus-combo) at $18,550 is DJI's heavy-lift enterprise platform. It carries multiple payloads, with [dual](/product/dji-matrice-400-dual-gimbal-connector) and [third](/product/dji-matrice-400-third-gimbal-connector) gimbal connectors available at $390 and $230, and it is the only aircraft that carries both the L2 and the L3. The Matrice 350 RTK and Matrice 300 RTK carry the L2 only. We quote those individually, so ask us for a price and availability. Our [DJI Matrice buying guide](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) compares the wider range, and you can browse the [DJI Matrice category](/category/enterprise-drones/dji-matrice).`,
      { h2: `Two complete LiDAR setups, priced` },
      `These use current listed prices. They exclude software licences, training and any extras, so treat them as starting points and ask for a quote that matches your work.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['L2 on a Matrice 400', '[Zenmuse L2 Plus Combo](/product/zenmuse-l2-worry-free-plus-combo) $25,870 + [Matrice 400 Plus Combo](/product/dji-matrice-400-worry-free-plus-combo) $18,550', '$44,420'],
          ['L2 setup with RTK station', 'The L2 setup + [D-RTK 3 station](/product/d-rtk-3-multifunctional-station) $2,320', '$46,740'],
          ['L3 on a Matrice 400', '[Zenmuse L3 Plus Combo](/product/zenmuse-l3-worry-free-plus-combo) $27,410 + [Matrice 400 Plus Combo](/product/dji-matrice-400-worry-free-plus-combo) $18,550', '$45,960'],
          ['L3 setup with RTK station', 'The L3 setup + D-RTK 3 station $2,320', '$48,280']
        ]
      } },
      `If you already own a Matrice 350 RTK or 300 RTK, the L2 on its own is $23,880, or $25,870 with Care Plus. Add the [survey pole and tripod kit](/product/d-rtk-3-survey-pole-and-tripod-kit) at $460 for the RTK station.`,
      { h2: `Livox sensors for integrators and developers` },
      `The five Livox LiDAR sensors in our range are bare sensors for developers and integrators building their own payloads, not turnkey survey systems. The [Mid-360S](/product/livox-mid-360s-lidar) at $899 has a 360-degree horizontal field of view for mobile mapping and robotics. The [Mid-70](/product/livox-mid-70-lidar) at $1,699 has a 70.4-degree circular field of view for drone mapping. The [TELE-15](/product/livox-tele-15-lidar) at $2,099 has a long-range, narrow field of view for corridor mapping such as power lines. The [Avia](/product/livox-avia-lidar) at $2,499 records up to 240,000 points a second, and the [Avia 2](/product/livox-avia-2-lidar) at $4,720 is its next-generation successor. Browse the [LiDAR sensors category](/category/cameras-sensors/lidar-sensors), and ask us if you need help matching a sensor to an aircraft. Our [Livox LiDAR buying guide](/blog/buy-livox-lidar-australia-avia-2-vs-avia-tele-15-mid-70-mid-360s-prices) compares all five sensors by range, weight and power and costs one unit or ten. For mapping without LiDAR, see our [survey drone buying guide](/blog/buy-survey-drone-australia-photogrammetry-mavic-3-enterprise-matrice-4e-zenmuse-p1-prices).`,
      { h2: `Which LiDAR option should you buy?` },
      { ul: [
        `**You already own a Matrice 350 RTK or 300 RTK:** the [Zenmuse L2](/product/dji-zenmuse-l2-lidar) at $23,880.`,
        `**A new complete setup with the proven payload:** the L2 on a Matrice 400, from $44,420.`,
        `**A new complete setup with the highest capability:** the L3 on a Matrice 400, from $45,960.`,
        `**You build your own payloads:** one of the five [Livox sensors](/category/cameras-sensors/lidar-sensors), from $899.`,
        `**You are not sure LiDAR is the right tool:** read [LiDAR vs photogrammetry](/blog/lidar-vs-photogrammetry-drone-mapping-australia), or look at the [Zenmuse P1](/product/dji-zenmuse-p1) mapping camera in our [Zenmuse payload guide](/blog/buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices).`
      ] },
      { h2: `Rules, training and accuracy in the real world` },
      `Flying a LiDAR drone for survey work is commercial flying, so you will normally need the right accreditation or licence and an operator certificate. Rules change, so confirm what applies on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for common questions. DJI's accuracy figures come from controlled tests, so accuracy on your site depends on your flight plan, your RTK set-up and your processing. Plan control points and training, and read our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) for how these aircraft fit a professional workflow.`,
      { h2: `Get a free quote for your LiDAR setup` },
      `Tell us what you will survey, the area, the accuracy you need and whether you already own a Matrice, and we will recommend a setup and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below. You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact).`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply. For LiDAR we recommend a written quote so we confirm compatibility, availability and delivery of the whole setup together. Browse all [enterprise drones](/category/enterprise-drones) and the [Zenmuse cameras and payloads](/category/cameras-sensors/dji-zenmuse-cameras).`,
      { faq: [
        { q: `How much does a LiDAR drone cost in Australia?`, a: `A DJI Zenmuse L2 with a Matrice 400 costs from $44,420 in our range. The L2 payload alone is $23,880, the Zenmuse L3 Plus combo is $27,410 and the Matrice 400 Plus combo is $18,550. All prices are in Australian dollars.` },
        { q: `What is the difference between the Zenmuse L2 and L3?`, a: `The L3 is the newer payload. DJI lists tighter accuracy and a much longer detection range for it, but it is heavier at 1.60 kg and supports only the Matrice 400, while the L2 supports the Matrice 400, 350 RTK and 300 RTK. Like for like with Care Plus, the L3 costs $1,540 more.` },
        { q: `Which drone carries the Zenmuse L2?`, a: `DJI lists the Matrice 400, Matrice 350 RTK and Matrice 300 RTK. The Matrice 300 RTK requires the DJI RC Plus controller.` },
        { q: `Can I buy a LiDAR sensor without a drone?`, a: `Yes. We sell five Livox LiDAR sensors from $899 for developers and integrators. They are bare sensors, not complete survey systems.` },
        { q: `Do I need RTK for drone LiDAR?`, a: `DJI measures its LiDAR accuracy with an RTK base station, so for survey-grade work you should plan for one. The D-RTK 3 Multifunctional Station is $2,320.` }
      ] }
    ],
    targetKeywords: ['drone lidar', 'drone with lidar', 'lidar 3d scanner', 'zenmuse l3', 'dji zenmuse l2', 'livox lidar']
  },
  {
    id: 'post-37',
    slug: 'buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box',
    intent: 'transactional',
    title: `DJI Dock 3 vs Dock 2: Price, Packages and Which Drone-in-a-Box to Buy in Australia`,
    metaTitle: `DJI Dock 3 vs Dock 2: Price and Packages in Australia`,
    metaDescription: `Buying a DJI dock in Australia? Dock 3 is $19,999 and Dock 2 is $12,850. Compare the Survey and Thermal packages, what is included and how to choose.`,
    subtitle: `What a drone docking station costs, which aircraft each dock works with, and when a package beats buying the parts.`,
    date: 'November 2026',
    dateISO: '2026-11-10',
    modifiedISO: '2026-11-10',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['DJI Dock', 'Buying Guide', 'Enterprise Drones'],
    excerpt: `The DJI Dock 3 is $19,999 and the Dock 2 is $12,850, with the aircraft sold separately. The Dock 3 Survey and Thermal packages bundle the aircraft for $30,828 and $34,278. We compare them.`,
    image: '/images/blog-dji-dock-buying-guide.webp',
    imageAlt: `DJI Dock 3, the DJI Dock 3 vehicle-mounted gimbal mount and DJI Dock 2 automated drone docks`,
    relatedProducts: ['dji-dock-3', 'dji-dock-2', 'dji-dock-3-survey-package', 'dji-dock-3-thermal-package'],
    content: [
      `A drone docking station turns a drone into something closer to a security camera or a sensor on a pole: it launches on a schedule or on command, flies the mission, lands, recharges and waits for the next one, with nobody on site. The idea is often called drone-in-a-box, and it suits site security, inspection, mapping and emergency response. If you have searched for the DJI Dock 3 price or the DJI Dock 2 price in Australia, you have found that there are four listings and a few important details: each dock works with a specific aircraft, the aircraft is sold separately unless you choose a package, and the packages differ by hundreds of dollars from buying the parts. This guide sets out what each dock costs, how the Dock 3 compares with the Dock 2, what the two packages contain, and how to decide. You can check the Dock 3 specifications on DJI's official [Dock 3 specifications page](https://enterprise.dji.com/dock-3/specs).`,
      { h2: `What a DJI dock does` },
      `A dock is a base station that houses a compatible aircraft. DJI describes both models in the same terms, and the benefits are the same whichever you pick.`,
      { ul: [
        `**Automated launch, landing and charging:** the aircraft takes off from the dock, returns to it and recharges inside it.`,
        `**Remote operation:** missions are planned and monitored through DJI FlightHub 2, so a pilot can run flights from an office.`,
        `**Repeat missions:** the same route can be flown again and again, which suits patrols, inspections and change detection over time.`
      ] },
      { h2: `DJI dock prices in Australia` },
      `Four dock listings and one accessory cover the range. Prices are in Australian dollars.`,
      { table: {
        head: ['Product', 'Aircraft', 'What is included', 'Price (AUD)'],
        rows: [
          ['[DJI Dock 2](/product/dji-dock-2)', 'Matrice 3D series', 'Dock only, aircraft sold separately', '$12,850'],
          ['[DJI Dock 3](/product/dji-dock-3)', 'Matrice 4D series', 'Dock only, aircraft sold separately', '$19,999'],
          ['[DJI Dock 3 Survey Package](/product/dji-dock-3-survey-package)', 'Matrice 4D', 'Dock, aircraft, Care Enterprise Plus, DJI Terra Pro for one year, controller and spares', '$30,828'],
          ['[DJI Dock 3 Thermal Package](/product/dji-dock-3-thermal-package)', 'Matrice 4TD (thermal)', 'Dock, aircraft, Care Enterprise Plus, speaker, spotlight, controller and spares', '$34,278'],
          ['[DJI Dock 3 Vehicle-Mounted Gimbal Mount](/product/dji-dock-3-vehicle-mounted-gimbal-mount)', 'Dock 3', 'Mount for vehicle-based deployments', '$490']
        ]
      } },
      { h2: `DJI Dock 3 vs DJI Dock 2` },
      `The choice between the two docks starts with the aircraft, because each one is built around a specific series. The [Dock 2](/product/dji-dock-2) is designed for the Matrice 3D and 3TD. The [Dock 3](/product/dji-dock-3) is designed for the Matrice 4D and 4TD. You cannot mix them, so decide which aircraft you want first.`,
      { table: {
        head: ['', 'DJI Dock 2', 'DJI Dock 3'],
        rows: [
          ['Designed for', 'Matrice 3D and 3TD', 'Matrice 4D and 4TD'],
          ['Positioning', 'The more affordable DJI dock for routine inspection, mapping and patrols', 'For security, inspection and response teams planning autonomous drone-in-a-box programs'],
          ['Remote operation', 'DJI FlightHub 2', 'DJI FlightHub 2'],
          ['Dock price', '[$12,850](/product/dji-dock-2)', '[$19,999](/product/dji-dock-3)'],
          ['Packages in our range', 'Dock only', 'Survey and Thermal packages']
        ]
      } },
      `The Dock 3 costs $7,149 more than the Dock 2. That gap buys you the Matrice 4D series and the choice of ready-made packages. Choose the Dock 2 if your budget is the deciding factor and the Matrice 3D series suits the job. Choose the Dock 3 if you want the Matrice 4D series, or the thermal and survey packages below. If you are unsure which aircraft you need, our [DJI Matrice buying guide](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) compares the Matrice range by price.`,
      { h2: `DJI Dock 3 Survey Package: for mapping and inspection` },
      `The [Dock 3 Survey Package](/product/dji-dock-3-survey-package) at $30,828 is built for survey and mapping teams starting automated missions. In the box:`,
      { ul: [
        `DJI Dock 3 and a DJI Matrice 4D aircraft.`,
        `DJI Care Enterprise Plus for the Matrice 4D.`,
        `DJI Terra Pro for one year.`,
        `A Matrice 4D series battery, low-noise anti-ice propellers and a 256 GB microSD card.`,
        `A DJI RC Plus 2 Enterprise Enhanced controller with strap and bracket kit.`
      ] },
      `It suits survey, mapping and inspection organisations that want the dock, an aircraft, mapping software and a controller from a single purchase. If you compare mapping methods first, our guide to [LiDAR vs photogrammetry](/blog/lidar-vs-photogrammetry-drone-mapping-australia) explains which suits which job.`,
      { h2: `DJI Dock 3 Thermal Package: for security and emergency response` },
      `The [Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) at $34,278 pairs the dock with a thermal Matrice 4TD, which makes it the choice for around-the-clock security and public safety work. In the box:`,
      { ul: [
        `DJI Dock 3 and a DJI Matrice 4TD thermal aircraft.`,
        `DJI Care Enterprise Plus for the Matrice 4TD.`,
        `A DJI AS1 speaker and an AL1 spotlight.`,
        `A Matrice 4D series battery, low-noise anti-ice propellers and a 256 GB microSD card.`,
        `A DJI RC Plus 2 Enterprise controller with strap and bracket kit.`
      ] },
      `The thermal camera, loudspeaker and spotlight are what separate this package from the survey one. To understand how thermal imaging compares with a thermal camera on a stick, read our guide to [thermal drones in Australia](/blog/thermal-drones-australia-guide) and our comparison of a [thermal camera vs a thermal drone](/blog/thermal-camera-vs-thermal-drone-infrared-inspections).`,
      { h2: `Package or parts: which costs less?` },
      `You can also buy the Dock 3 and an aircraft separately. The matching Matrice 4 Worry-Free Flagship Combos are listed in our range, so here is the arithmetic from current listed prices.`,
      { table: {
        head: ['', 'Dock 3 plus aircraft separately', 'Package price', 'Difference'],
        rows: [
          ['Survey', '[Dock 3](/product/dji-dock-3) $19,999 plus [Matrice 4D Flagship Combo](/product/dji-matrice-4d-worry-free-flagship-combo) $12,040 = $32,039', '[$30,828](/product/dji-dock-3-survey-package)', '$1,211 less'],
          ['Thermal', '[Dock 3](/product/dji-dock-3) $19,999 plus [Matrice 4TD Flagship Combo](/product/dji-matrice-4td-worry-free-flagship-combo) $15,470 = $35,469', '[$34,278](/product/dji-dock-3-thermal-package)', '$1,191 less']
        ]
      } },
      `The packages are about $1,200 cheaper in both cases, but the kits are not identical. The packages add items such as the speaker and spotlight or DJI Terra Pro, while the combos include their own extras. Compare the contents on the product pages before you decide, and ask us if you need a mixed configuration.`,
      { h2: `Which DJI dock should you buy?` },
      { ul: [
        `**Lowest entry price:** the [Dock 2](/product/dji-dock-2) at $12,850, with a Matrice 3D series aircraft.`,
        `**The Matrice 4D series, configured your way:** the [Dock 3](/product/dji-dock-3) at $19,999.`,
        `**Mapping and survey:** the [Dock 3 Survey Package](/product/dji-dock-3-survey-package) at $30,828.`,
        `**Security, patrol and emergency response:** the [Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) at $34,278.`,
        `**A dock on a vehicle:** add the [vehicle-mounted gimbal mount](/product/dji-dock-3-vehicle-mounted-gimbal-mount) at $490.`
      ] },
      { h2: `Before you buy: rules, planning and training` },
      `A dock is only useful if the operation behind it is lawful and planned. Remote, unattended flying usually means flying beyond visual line of sight, which needs approval from the Civil Aviation Safety Authority, and commercial flying needs an operator certificate. Rules change, so confirm what applies to your work on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for the basics. Plan the installation site, power, network and the missions you will fly, and check the requirements on each product page. Our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how docks fit alongside piloted aircraft.`,
      { h2: `Spares and related equipment` },
      `Browse the full [DJI Dock category](/category/enterprise-drones/dji-dock), the [enterprise accessories](/category/enterprise-drones/enterprise-accessories) and the wider [enterprise drones range](/category/enterprise-drones). If a piloted aircraft suits the job better than a dock, see the [DJI Matrice range](/category/enterprise-drones/dji-matrice) and the [thermal cameras](/category/cameras-sensors/thermal-cameras).`,
      { h2: `Get a free quote on a dock or dock package` },
      `Tell us the site, the missions you want to automate and whether you already own a Matrice, and we will recommend a dock or package and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm compatibility and availability before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a dock we recommend asking for a written quote first, so we confirm the configuration, availability and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Dock 3 in Australia?`, a: `The DJI Dock 3 is $19,999 as a dock only, with the aircraft sold separately. The Dock 3 Survey Package is $30,828 and the Dock 3 Thermal Package is $34,278. All prices are in Australian dollars.` },
        { q: `How much is the DJI Dock 2?`, a: `The DJI Dock 2 is $12,850 as a dock only. It is designed for the Matrice 3D series, which is sold separately.` },
        { q: `What is the difference between the DJI Dock 3 and Dock 2?`, a: `They work with different aircraft. The Dock 2 is designed for the Matrice 3D and 3TD, and the Dock 3 for the Matrice 4D and 4TD. The Dock 3 costs $7,149 more and has two ready-made packages.` },
        { q: `Does the dock include a drone?`, a: `Not on its own. The Dock 3 and Dock 2 are sold without an aircraft. The Dock 3 Survey and Thermal packages include a Matrice 4D or 4TD.` },
        { q: `Do I need CASA approval to use a drone dock?`, a: `Remote, unattended flying usually involves flying beyond visual line of sight, which needs approval from CASA, and commercial flying needs an operator certificate. Check the current requirements on the CASA website for your operation.` }
      ] }
    ],
    targetKeywords: ['dji dock 3 price', 'dji dock 2 price', 'drone docking station', 'dji drone in a box', 'drone with docking station', 'dji dock 3 australia']
  },
  {
    id: 'post-38',
    slug: 'buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared',
    intent: 'transactional',
    title: `Buy a Spreader Drone in Australia: DJI Agras Seeding and Fertiliser Spreading Systems Compared`,
    metaTitle: `DJI Agras Spreader Drones: Seeding and Fertiliser Prices`,
    metaDescription: `Compare DJI Agras spreader drones for seeding and fertiliser in Australia: T25P, T50, T70P and T100 tank sizes, spread widths and prices, with a free quote.`,
    subtitle: `What each DJI Agras spreading system holds, how wide it spreads, what it costs and which one suits your acreage.`,
    date: 'November 2026',
    dateISO: '2026-11-12',
    modifiedISO: '2026-11-12',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Agricultural Drones', 'Buying Guide', 'Spreading Systems'],
    excerpt: `A DJI Agras spreading system lets a spray drone broadcast seed, fertiliser and other dry granules. We compare the T25P, T50, T70P and T100 by tank size, spread width and price, with worked examples.`,
    image: '/images/blog-dji-agras-spreader-drone-guide.webp',
    imageAlt: `DJI Agras T25P, T50 and T100 agricultural drones used for seeding and fertiliser spreading`,
    relatedProducts: ['dji-agras-t25p', 'dji-agras-t50-spreading-system', 'dji-agras-t70p', 'dji-150l-spreading-system'],
    content: [
      `A spreader drone does the job of a ute with a broadcast spreader, without the tracks, the compaction or the wait for a paddock to dry. It carries dry granules such as seed and fertiliser, flies a planned route and throws the material out over a set width. If you have searched for an aerial seeding drone or a drone fertiliser spreader in Australia, the practical question is which DJI Agras model carries enough, spreads wide enough and fits your budget. Every Agras drone in our range sprays liquids, and each one adds a granular spreading system for dry material, but the hopper sizes differ by a factor of five between the smallest and the largest. This guide sets out what each system holds, what it costs and how to match it to the area you cover. You can check the figures on DJI's official specification pages for the [Agras T25P](https://ag.dji.com/t25p/specs), [Agras T50](https://ag.dji.com/t50/specs), [Agras T70P](https://ag.dji.com/t70p/specs) and [Agras T100](https://ag.dji.com/t100/specs).`,
      { h2: `What a DJI Agras spreading system does` },
      `A spreading system replaces the liquid tank with a hopper and a centrifugal disc. Material drops from the hopper onto the spinning disc, which throws it out to either side of the aircraft while the drone follows a route planned in the DJI Agras app. The same basics apply across the range.`,
      { ul: [
        `**Dry granules from fine to coarse:** the T25P and T50 systems take 0.5 to 5 mm granules. The T70P and T100 list a standard extra-large auger for 0.5 to 10 mm material, with optional augers for smaller or larger granules.`,
        `**Planned, repeatable passes:** the aircraft flies a mapped route with terrain following, so each pass is laid out the same way.`,
        `**One aircraft, two jobs:** the same drone sprays liquids with a spray tank, so a contractor can seed in autumn and spray in spring with one aircraft.`
      ] },
      `If you are new to agricultural drones, our overview of [agricultural drones for weed control, seeding and crop monitoring](/blog/agricultural-drones-weed-control-seeding-crop-monitoring) explains the whole field before you start comparing models.`,
      { h2: `DJI Agras spreader prices in Australia` },
      `Four aircraft and five spreading products cover the range. Prices are in Australian dollars. The T50 and T100 take a separate spreading system, which we list alongside the aircraft.`,
      { table: {
        head: ['Setup', 'What DJI lists for spreading', 'Price (AUD)'],
        rows: [
          ['[DJI Agras T25P](/product/dji-agras-t25p)', '30 L spreading tank, 25 kg load', '$17,530'],
          ['[DJI Agras T50](/product/dji-agras-t50) plus [T50 Spreading System](/product/dji-agras-t50-spreading-system)', '75 L spreading tank, 50 kg load', '$21,999 plus $2,200 = $24,199'],
          ['[DJI Agras T70P](/product/dji-agras-t70p)', '100 L spreading tank, 70 kg load', '$20,380'],
          ['[DJI Agras T100](/product/dji-agras-t100) plus [150L Spreading System](/product/dji-150l-spreading-system)', '150 L spreading tank, 100 kg load', '$30,380 plus $3,010 = $33,390'],
          ['[DJI Agras T30 Spreading System 3.0](/product/dji-agras-t30-spreading-system-3-0)', 'Add-on for an Agras T30 you already own', '$1,800']
        ]
      } },
      `The prices for the T25P and T70P are for the aircraft. DJI lists a spreading system on each aircraft's specification page, and we confirm exactly which spreading hardware is in the box when you ask for a quote, so there is no surprise on delivery.`,
      { h2: `DJI Agras spreading specifications compared` },
      `This table uses the figures on DJI's own specification pages. Spread width depends on the material and how even you want the coverage, and the DJI Agras app recommends a payload for the conditions on the day, so treat the load as a maximum and not a target.`,
      { table: {
        head: ['', 'Agras T25P', 'Agras T50 with spreading system', 'Agras T70P', 'Agras T100'],
        rows: [
          ['Spreading tank volume', '30 L', '75 L', '100 L', '150 L'],
          ['Maximum load in the hopper', '25 kg', '50 kg', '70 kg', '100 kg'],
          ['Effective spread width', '3 to 8 m', '8 m', '3 to 10 m', '3 to 10 m'],
          ['Maximum discharge rate (compound fertiliser)', '190 kg/min', 'Not listed on DJI page', '400 kg/min', '400 kg/min'],
          ['Granule size', '0.5 to 5 mm', '0.5 to 5 mm', '0.5 to 10 mm (standard auger)', '0.5 to 10 mm (standard auger)'],
          ['Spray tank for liquids', '20 L', '40 L', '70 L', '100 L']
        ]
      } },
      `Two things stand out. The T70P and T100 spread up to 400 kg a minute, so the limit on a big job is the number of refills, not the throw rate. And the T70P sits between the T50 and the T100 on hopper size and its listed aircraft price is lower than the T50 with its system added, so it is worth asking about if you spread as much as you spray.`,
      { h2: `How much ground does one load cover?` },
      `Coverage depends on how much material you apply per hectare, so here is the arithmetic for two common rates on a full hopper. These are simple sums, not field results: wind, material density, battery turnaround and flight speed all change what you achieve in a day.`,
      { table: {
        head: ['Aircraft (full load)', 'Area per load at 50 kg/ha', 'Area per load at 100 kg/ha'],
        rows: [
          ['T25P (25 kg)', '0.5 ha', '0.25 ha'],
          ['T50 (50 kg)', '1.0 ha', '0.5 ha'],
          ['T70P (70 kg)', '1.4 ha', '0.7 ha'],
          ['T100 (100 kg)', '2.0 ha', '1.0 ha']
        ]
      } },
      `Read it the other way and you can size a drone to a job. A 200 ha pasture sown at 25 kg/ha needs 5,000 kg of seed, which is 50 full loads on a T100 or 200 on a T25P. If you spread small areas or fussy material, a smaller aircraft is easier to move and refill. If you spread hundreds of hectares, hopper size saves hours.`,
      { h2: `What you can spread with a DJI Agras drone` },
      `The spreading systems are built for dry granules. DJI's specification pages for the T70P and T100 list the augers and the material each one suits.`,
      { ul: [
        `**Seed and fertiliser:** the standard extra-large auger takes 0.5 to 10 mm granules including fertiliser, wheat and feed.`,
        `**Rice-sized grain:** a medium auger for 4 to 6 mm granules is fitted as standard, and a large auger for 4 to 10 mm is optional.`,
        `**Fine seed and granular chemicals:** an optional small auger for 0.5 to 4 mm material is listed for rapeseed and for granular herbicides and insecticides.`
      ] },
      `Always follow the product label and the rules in your state for whatever you apply. If your main interest is controlling weeds, read our [drone weed spraying buying guide](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost), and for liquid spraying our [Agras T25P, T50 and T100 comparison](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices).`,
      { h2: `Which spreader drone should you buy?` },
      { ul: [
        `**Small acreage or a solo operator:** the [Agras T25P](/product/dji-agras-t25p) at $17,530, with a 30 L hopper in a foldable aircraft.`,
        `**Most mixed farms and small contractors:** the [Agras T50](/product/dji-agras-t50) with its [spreading system](/product/dji-agras-t50-spreading-system) at $24,199 and a 75 L hopper.`,
        `**Contractors who spread as much as they spray:** the [Agras T70P](/product/dji-agras-t70p) at $20,380, with a 100 L hopper and up to 400 kg/min.`,
        `**Broadacre seeding and fertilising:** the [Agras T100](/product/dji-agras-t100) with the [150L Spreading System](/product/dji-150l-spreading-system) at $33,390.`,
        `**Already own a T30:** the [T30 Spreading System 3.0](/product/dji-agras-t30-spreading-system-3-0) at $1,800 adds dry spreading to the aircraft you have.`
      ] },
      { h2: `Batteries, power and refilling` },
      `Heavier loads mean more battery cycles in a day, so plan the power with the aircraft, not after it. Our guide to [Agras batteries, chargers and power supply](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) covers what each model needs, including generators and fast chargers for a day in the paddock. A second person to load the hopper keeps the aircraft flying while you refill.`,
      { h2: `Before you buy: rules and training` },
      `Commercial drone work and large aircraft carry requirements, and spreading chemicals adds state-level rules on top. Check what applies to your operation on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for the basics. Our [agricultural spraying drone guide](/blog/agricultural-spraying-drones-australia-guide) explains how the work is planned and what a first season looks like.`,
      { h2: `Spares and related equipment` },
      `Browse the full [agricultural spraying drones category](/category/spraying-drones), the [spraying drone accessories](/category/spraying-drones/spraying-drone-accessories) and the [enterprise drones](/category/enterprise-drones) if you also need thermal or mapping aircraft. For crop health before you spread, our [multispectral drone buying guide](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices) compares the cameras.`,
      { h2: `Get a free quote on a spreader drone or spreading system` },
      `Tell us your area, the material you spread and whether you already own an Agras drone, and we will recommend a model and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm the spreading hardware, compatibility and availability before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an agricultural drone we recommend asking for a written quote first, so we confirm the configuration, availability and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `Can a DJI Agras drone spread seed and fertiliser?`, a: `Yes. DJI's Agras T25P, T50, T70P and T100 can carry a granular spreading system that broadcasts dry granules such as seed and fertiliser. The T25P and T50 systems take 0.5 to 5 mm granules, and the T70P and T100 list augers for 0.5 to 10 mm material.` },
        { q: `How much does a spreader drone cost in Australia?`, a: `A DJI Agras T25P is $17,530 and a T70P is $20,380. The T50 with its spreading system is $24,199 and the T100 with the 150L spreading system is $33,390. The T30 Spreading System 3.0 add-on is $1,800. All prices are in Australian dollars.` },
        { q: `How much can a DJI Agras spreading system carry?`, a: `DJI lists a maximum hopper load of 25 kg for the T25P, 50 kg for the T50, 70 kg for the T70P and 100 kg for the T100. The DJI Agras app recommends the actual payload for the conditions.` },
        { q: `How wide does a DJI Agras drone spread?`, a: `DJI lists an effective spread width of 3 to 8 m for the T25P, 8 m for the T50 and 3 to 10 m for the T70P and T100. The width depends on the material and the evenness you want.` },
        { q: `Do I need CASA approval to spread with a drone?`, a: `Commercial drone work and heavy drones carry requirements, and spreading chemicals adds state rules. Check the current requirements on the CASA website and with your state authority for your operation.` }
      ] }
    ],
    targetKeywords: ['aerial seeding drone', 'drone spreader', 'fertiliser spreading drone', 'dji agras spreading system', 'drone seeding australia', 'dji agras t70p']
  },
  {
    id: 'post-39',
    slug: 'buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices',
    intent: 'transactional',
    title: `Buy a Search and Rescue Drone in Australia: Thermal Drones, Spotlights and Speakers Compared by Price`,
    metaTitle: `Search and Rescue Drone Australia: Thermal Drone Prices`,
    metaDescription: `Buying a search and rescue drone in Australia? Compare the Matrice 4T, Matrice 30T and Mavic 3T thermal drones by price, flight time and weather rating.`,
    subtitle: `Which thermal drone to buy for night searches, what a spotlight and speaker add, and what a complete setup costs.`,
    date: 'November 2026',
    dateISO: '2026-11-12',
    modifiedISO: '2026-11-12',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Drones', 'Buying Guide', 'Search and Rescue'],
    excerpt: `A search and rescue drone needs a thermal camera, long flight time and, for night work, a spotlight and speaker. We compare the Mavic 3T, Matrice 4T and Matrice 30T by price and specification.`,
    image: '/images/blog-search-and-rescue-drone-guide.webp',
    imageAlt: `DJI Matrice 4 Thermal, Matrice 30T and Mavic 3 Thermal drones for search and rescue`,
    relatedProducts: ['dji-matrice-4t-plus-combo', 'matrice-30t-worry-free-basic-combo', 'dji-mavic-3t-worry-free-basic-combo', 'dji-al1-spotlight'],
    content: [
      `When someone is missing in bush, farmland or water, the search is a race against light, weather and body heat. A thermal drone changes that race: it sees warmth, so a person, a vehicle engine or a large animal stands out against cooler ground in the dark, where a normal camera sees nothing. If you have searched for a search and rescue drone in Australia, you will have found that the choice comes down to three DJI thermal aircraft at very different prices, plus two accessories, a spotlight and a speaker, that turn a thermal drone into a night search tool. This guide sets out what each aircraft costs, how they compare on the figures that matter in a search, and which setup suits which team. You can check the specifications on DJI's official pages for the [Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs), the [Matrice 30 series](https://enterprise.dji.com/matrice-30/specs) and the [Mavic 3 Enterprise series](https://enterprise.dji.com/mavic-3-enterprise/specs).`,
      { h2: `What a search and rescue drone needs` },
      `A search drone is judged on a short list of things, and not all of them are about the thermal camera.`,
      { ul: [
        `**A thermal camera with enough resolution and sensitivity:** all three aircraft below have a 640 by 512 thermal sensor with a sensitivity of 50 mK or better. Our explainer on [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained) covers what those numbers mean.`,
        `**Flight time:** a longer flight means more search time before a battery swap.`,
        `**Weather tolerance:** searches happen in rain, dust and cold, so an aircraft with a weather rating can keep flying when the weather turns.`,
        `**Night aids:** a spotlight lights the scene for the crew on the ground and a speaker lets you call out to a person you have found.`,
        `**Portability:** the aircraft has to reach the search area and launch in minutes.`
      ] },
      { h2: `Search and rescue drone prices in Australia` },
      `Three aircraft and two accessories make up the range. Prices are in Australian dollars.`,
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[DJI Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', 'Portable thermal drone with Care Enterprise Basic', '$8,249'],
          ['[DJI Mavic 3T Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo)', 'The same aircraft with Care Enterprise Plus', '$10,679'],
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', 'The Matrice 4T aircraft', '$10,159'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', 'The Matrice 4T with Care coverage and extra batteries', '$11,248'],
          ['[DJI Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', 'Weather-sealed thermal drone with Care Enterprise Basic', '$14,917'],
          ['[DJI Matrice 30T Worry-Free Plus Combo](/product/matrice-30t-worry-free-plus-combo)', 'The same aircraft with Care Enterprise Plus', '$15,473'],
          ['[DJI AL1 Spotlight](/product/dji-al1-spotlight)', 'Spotlight for compatible enterprise aircraft', '$460'],
          ['[DJI AS1 Speaker](/product/dji-as1-speaker)', 'Loudspeaker that broadcasts messages from the air', '$340']
        ]
      } },
      { h2: `Mavic 3T vs Matrice 4T vs Matrice 30T for search work` },
      `This table uses the figures on DJI's own specification pages. Flight times are DJI's no-wind laboratory figures, so expect less in a real search.`,
      { table: {
        head: ['', 'Mavic 3T', 'Matrice 4T', 'Matrice 30T'],
        rows: [
          ['Thermal sensor', '640 by 512, 12 μm', '640 by 512, 12 μm', '640 by 512, 12 μm'],
          ['Thermal sensitivity (NETD)', '50 mK or better', '50 mK or better', '50 mK or better'],
          ['Thermal field of view (diagonal)', '61°', '45°', '61°'],
          ['Maximum flight time', '45 min', '49 min', '41 min'],
          ['Wind resistance', '12 m/s', '12 m/s', '12 m/s'],
          ['Weather rating', 'None listed on DJI page', 'No standard protection level', 'IP55'],
          ['Operating temperature', '-10 to 40 °C', '-10 to 40 °C', '-20 to 50 °C'],
          ['Weight', '920 g', '1,219 g', 'About 3.77 kg']
        ]
      } },
      `The sensors are close in specification, so the choice comes down to everything around them. The Matrice 30T is the only one of the three with an IP55 rating and the widest temperature range, which makes it the aircraft to pick for a team that flies in the rain or the heat. The Matrice 4T has the longest flight time and a near-infrared auxiliary light for night work, with a laser rangefinder that DJI lists at 1,800 m on a target with 20% reflectivity. The Mavic 3T is the lightest of the three and the cheapest.`,
      { h2: `Night aids: spotlight and speaker` },
      `Two accessories matter once a search moves into the dark. The [AL1 Spotlight](/product/dji-al1-spotlight) at $460 lights the scene below the aircraft: DJI lists it at a maximum of 32 W, with 17 lux at 50 m and 4.3 lux at 100 m measured in a laboratory. It lets the ground crew see what the thermal camera has found. The [AS1 Speaker](/product/dji-as1-speaker) at $340 broadcasts messages from the aircraft, so you can reassure a person, give directions or call out to a team that is out of radio range. We confirm that each accessory fits your aircraft when we quote, and the [DJI Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) shows how DJI bundles the two with a thermal aircraft.`,
      { h2: `What a search setup costs` },
      `Two worked examples from current listed prices show the range.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Night search kit', '[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) $11,248, [AL1 Spotlight](/product/dji-al1-spotlight) $460 and [AS1 Speaker](/product/dji-as1-speaker) $340', '$12,048'],
          ['Weather-sealed team aircraft', '[Matrice 30T Worry-Free Plus Combo](/product/matrice-30t-worry-free-plus-combo) with Care Enterprise Plus', '$15,473']
        ]
      } },
      `If you want to add spare batteries and a faster charger to the Matrice 4T kit, the [Matrice 4 battery](/product/dji-matrice-4-battery) is $280 and the [Matrice 4 series charging hub](/product/dji-matrice-4-series-charging-hub-200w) is $140.`,
      { h2: `Which thermal drone should you buy?` },
      { ul: [
        `**Lowest price and a pack you can carry:** the [Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) at $8,249.`,
        `**Longest flight time and night tools:** the [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248, with the spotlight and speaker added.`,
        `**Rain, dust and extreme temperatures:** the [Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo) at $14,917 for the IP55 rating; our [DJI Matrice 30T price and setup guide](/blog/buy-dji-matrice-30t-australia-price-worry-free-combos-ip55-thermal-drone-setup-cost) covers it in detail.`,
        `**A fixed base with automatic launch:** the Matrice 4TD, the dock-ready thermal aircraft, in the [Worry-Free Flagship Combo](/product/dji-matrice-4td-worry-free-flagship-combo) at $15,470. Our [Dock 3 vs Dock 2 guide](/blog/buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box) explains the dock.`
      ] },
      { h2: `What thermal can and cannot do in a search` },
      `Thermal is a strong tool but not a magic one, and knowing the limits keeps expectations realistic.`,
      { ul: [
        `It shows heat, not detail: a person is a warm shape, so a visible camera is still needed to identify what you have found.`,
        `It does not see through walls or glass, and dense canopy can hide a person from above.`,
        `Sun-warmed rock and ground can mask a body in the middle of the day, so the best contrast is usually at night and in the cool of the morning.`,
        `Rain, fog and wind reduce range and image quality, so a weather rating and a good wind margin matter.`
      ] },
      `Our guides to [thermal drones in Australia](/blog/thermal-drones-australia-guide) and to [choosing a thermal drone](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) go deeper on the cameras and the aircraft. For the buying routes (a complete drone, a payload, a conversion or a dock), see our [drone heat camera guide](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads).`,
      { h2: `Before you buy: rules and training` },
      `Emergency services work under their own arrangements, so a private operator should not assume the same freedoms. Check what applies to your flying on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for the basics. Our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how these aircraft fit into a team.`,
      { h2: `Spares and related equipment` },
      `Browse the full [DJI Matrice range](/category/enterprise-drones/dji-matrice), the [Mavic 3 Enterprise aircraft](/category/enterprise-drones/dji-mavic-3-enterprise), the [enterprise accessories](/category/enterprise-drones/enterprise-accessories) and the [thermal cameras](/category/cameras-sensors/thermal-cameras). If you want a thermal payload for a larger aircraft, see the [Zenmuse H30T guide](/blog/buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices).`,
      { h2: `Get a free quote on a search and rescue drone` },
      `Tell us how your team searches, the weather you fly in and the budget, and we will recommend an aircraft and the accessories and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm compatibility and availability before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we recommend asking for a written quote first, so we confirm the configuration, availability and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is the best drone for search and rescue in Australia?`, a: `It depends on the team. The Matrice 4T has the longest flight time at 49 minutes and a near-infrared light for night work. The Matrice 30T has an IP55 weather rating. The Mavic 3T is the lightest and cheapest. All three have a 640 by 512 thermal camera.` },
        { q: `How much does a search and rescue drone cost?`, a: `A Mavic 3T combo starts at $8,249, a Matrice 4T Plus Combo is $11,248 and a Matrice 30T combo starts at $14,917. A spotlight is $460 and a speaker is $340. All prices are in Australian dollars.` },
        { q: `Can a thermal drone find a person at night?`, a: `A thermal camera shows body heat against cooler ground, so a person is often visible in the dark where a normal camera sees nothing. Results depend on terrain, canopy, weather and the time of day.` },
        { q: `Do I need a spotlight and speaker on a search drone?`, a: `They are optional. A spotlight helps the ground crew see what the thermal camera has found, and a speaker lets you speak to a person from the air. We confirm that each accessory fits your aircraft when we quote.` },
        { q: `Do I need CASA approval to fly a search drone?`, a: `Commercial and organisational flying carries requirements, and emergency services work under their own arrangements. Check the current requirements on the CASA website for your operation.` }
      ] }
    ],
    targetKeywords: ['search and rescue drone', 'search and rescue drones', 'thermal drone for search and rescue', 'drone with spotlight and speaker', 'dji matrice 4t price', 'thermal drone night search']
  },
  {
    id: 'post-40',
    slug: 'buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices',
    intent: 'transactional',
    title: `Buy a Solar Farm Inspection Drone in Australia: Thermal Drones, Radiometric Cameras and Setup Costs Compared`,
    metaTitle: `Solar Inspection Drone Australia: Thermal Drone Prices`,
    metaDescription: `Buying a solar inspection drone in Australia? Compare the Mavic 3T, Matrice 4T and Matrice 30T thermal drones by price, resolution and weather rating.`,
    subtitle: `Which thermal drone finds hot cells and failed strings fastest, what each costs and what a complete inspection setup adds up to.`,
    date: 'November 2026',
    dateISO: '2026-11-14',
    modifiedISO: '2026-11-14',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Drones', 'Buying Guide', 'Solar Inspection'],
    excerpt: `A solar inspection drone needs a radiometric thermal camera, a visible camera to confirm what the thermal image shows, and enough flight time to cover rows of panels. We compare the Mavic 3T, Matrice 4T, Matrice 30T and Zenmuse H30T by price and specification.`,
    image: '/images/blog-solar-farm-inspection-drone-guide.webp',
    imageAlt: `DJI Mavic 3 Thermal, Matrice 4 Thermal and Zenmuse H30T used for solar farm inspection`,
    relatedProducts: ['dji-mavic-3t-worry-free-basic-combo', 'dji-matrice-4t-plus-combo', 'matrice-30t-worry-free-basic-combo', 'dji-zenmuse-h30t'],
    content: [
      `A failing solar panel rarely looks different to the eye. A cracked cell, a failed bypass diode or a loose connection shows up as heat, and that is exactly what a thermal camera is built to see. Walking a large array with a handheld imager takes days. A thermal drone flies the rows in a fraction of the time and records every panel as a picture you can measure and send to a client. If you have searched for a solar inspection drone in Australia, the real question is which thermal aircraft gives you clear enough images, enough flight time and enough weather tolerance for the sites you work on, at a price that pays back. This guide sets out what each aircraft costs, how they compare on the figures that matter and what a complete setup adds up to. You can check the figures on DJI's official specification pages for the [Mavic 3 Enterprise series](https://enterprise.dji.com/mavic-3-enterprise/specs), the [Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs), the [Matrice 30 series](https://enterprise.dji.com/matrice-30/specs) and the [Zenmuse H30 series](https://enterprise.dji.com/zenmuse-h30-series/specs).`,
      { h2: `What a thermal drone shows on a solar array` },
      `A panel that is working turns sunlight into current. A panel that is not working properly often runs warmer or cooler than its neighbours, and a thermal camera shows that difference as a picture. The most common things inspectors look for are listed here.`,
      { ul: [
        `**Hot spots on a single cell:** a damaged or shaded cell can heat up compared with the cells around it.`,
        `**A warm strip across a module:** this can point to a bypass diode that has stopped working.`,
        `**Whole modules or strings that look different:** a module or string that is not delivering power often shows a different temperature from the ones beside it.`,
        `**Hot connectors and combiner boxes:** a poor connection heats up under load, which a visible camera cannot show.`
      ] },
      `A thermal image tells you where to look, not what the fault is. Findings are then checked on the ground, usually by an electrician with proper test gear. If you are weighing a drone against a handheld imager for the ground work, our guide to [thermal cameras and thermal drones for inspections](/blog/thermal-camera-vs-thermal-drone-infrared-inspections) compares the two.`,
      { h2: `When to fly a solar inspection` },
      `Panels only show faults clearly when current is flowing, so the weather matters more than the drone. Inspection guidance for large solar plants commonly calls for strong, steady sunlight (around 600 watts per square metre or more, measured at the plane of the panels), a mostly clear sky and light wind. Cloud breaks, strong wind and reflections off glass can all create false patterns. Your client's contract may name the standard it wants you to follow, so confirm that before you quote for a job. Because the sun has to be up, this work also fits the daylight rule in CASA's standard operating conditions.`,
      { h2: `What to look for in a solar inspection drone` },
      { ul: [
        `**A radiometric thermal camera:** the Mavic 3T and Matrice 4T save R-JPEG thermal photos (16-bit) that carry temperature data, so you can measure a hot spot after the flight and not only see it. All three aircraft below measure temperature with a spot meter and an area tool.`,
        `**Thermal resolution and sensitivity:** all three have a 640 by 512 sensor with sensitivity of 50 mK or better. The Matrice 4T and Matrice 30T add a super-resolution mode that outputs 1280 by 1024. Our explainer on [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained) covers what those numbers mean.`,
        `**A visible zoom camera:** the thermal photo shows the heat and the zoom photo shows the cause, such as a cracked glass, a shadow from a post or bird droppings.`,
        `**Flight time:** a longer flight means more rows per battery, and fewer swaps on a big site.`,
        `**Weather tolerance:** wind, dust and heat are normal on solar sites in Australia, so a weather rating can keep you working.`
      ] },
      { h2: `Solar inspection drone prices in Australia` },
      `Four thermal options cover most solar work. Prices are in Australian dollars.`,
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[DJI Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', 'Portable thermal drone with Care Enterprise Basic', '$8,249'],
          ['[DJI Mavic 3T Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo)', 'The same aircraft with Care Enterprise Plus', '$10,679'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', 'Matrice 4T with Care coverage and extra batteries', '$11,248'],
          ['[DJI Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', 'Weather-sealed thermal drone with Care Enterprise Basic', '$14,917'],
          ['[DJI Zenmuse H30T](/product/dji-zenmuse-h30t)', 'Thermal payload for a Matrice 350 RTK or 300 RTK you already own', '$17,335']
        ]
      } },
      { h2: `Mavic 3T vs Matrice 4T vs Matrice 30T for solar work` },
      `This table uses the figures on DJI's own specification pages. Flight times are DJI's no-wind laboratory figures, so plan on less on a hot, windy site.`,
      { table: {
        head: ['', 'Mavic 3T', 'Matrice 4T', 'Matrice 30T'],
        rows: [
          ['Thermal sensor', '640 by 512, 12 μm', '640 by 512, 12 μm', '640 by 512, 12 μm'],
          ['Super-resolution thermal output', 'Not listed on DJI page', '1280 by 1024', '1280 by 1024'],
          ['Thermal sensitivity (NETD)', '50 mK or better', '50 mK or better', '50 mK or better'],
          ['Thermal field of view (diagonal)', '61°', '45°', '61°'],
          ['Temperature range (high gain)', '-20 to 150 °C', '-20 to 150 °C', '-20 to 150 °C'],
          ['Zoom camera', '56x hybrid zoom', '112x hybrid zoom', 'See DJI page'],
          ['Maximum flight time', '45 min', '49 min', '41 min'],
          ['Weather rating', 'None listed on DJI page', 'No standard protection level', 'IP55'],
          ['Weight', '920 g', '1,219 g', 'About 3.77 kg']
        ]
      } },
      `The sensors are close, so the choice comes down to the aircraft around them. The Matrice 4T has the longest flight time, the highest zoom and the super-resolution mode, which helps when you want to pick out a single cell from a safe height. The Matrice 30T is the one to buy if heat, dust and rain are part of the job, because it has an IP55 rating. The Mavic 3T is the lightest and cheapest, and a good start for a smaller site or a first thermal drone.`,
      { h2: `What a solar inspection setup costs` },
      `Three worked examples from current listed prices show the range. Spare batteries matter on a large site, so we include them.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Small site starter', '[Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) $8,249 and [Mavic 3 Enterprise Battery Kit](/product/dji-mavic-3-enterprise-battery-kit) $990', '$9,239'],
          ['Long-flight inspection kit', '[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) $11,248, two extra [Matrice 4 batteries](/product/dji-matrice-4-battery) at $280 each and a [Matrice 4 series charging hub](/product/dji-matrice-4-series-charging-hub-200w) $140', '$11,948'],
          ['Weather-sealed team aircraft', '[Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', '$14,917']
        ]
      } },
      `If you already own a Matrice 350 RTK, the [Zenmuse H30T](/product/dji-zenmuse-h30t) at $17,335 adds a 1280 by 1024 thermal sensor to it. We confirm that a payload fits your aircraft when we quote. Our [Zenmuse H30T guide](/blog/buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices) compares it with the visible-only H30.`,
      { h2: `Which solar inspection drone should you buy?` },
      { ul: [
        `**One site or a first thermal drone:** the [Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) at $8,249.`,
        `**Larger sites and a long day in the field:** the [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248, with spare batteries.`,
        `**Hot, dusty or wet sites:** the [Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo) at $14,917 for the IP55 rating.`,
        `**A site you inspect every month:** a fixed base with automatic launch. The [DJI Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) is $34,278, and our [Dock 3 vs Dock 2 guide](/blog/buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box) explains how it works.`
      ] },
      { h2: `What a thermal drone cannot do on a solar site` },
      `Thermal is a strong tool with limits, and knowing them keeps your reports credible.`,
      { ul: [
        `It cannot see electrical faults that do not produce heat, so a clean thermal image is not a clean bill of health.`,
        `Reflections of the sun or sky in the glass can look like hot spots, so plan the camera angle and confirm doubtful findings with the zoom camera.`,
        `Dirt, shading and soiling change panel temperature, so a hot patch is not always a failed cell.`,
        `Strong wind cools the panels and reduces the contrast between a fault and its surroundings.`
      ] },
      `Our guides to [thermal drones in Australia](/blog/thermal-drones-australia-guide) and to [choosing a thermal drone](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) go deeper on the cameras and the aircraft. For the buying routes (a complete drone, a payload, a conversion or a dock), see our [drone heat camera guide](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads).`,
      { h2: `Before you buy: rules and training` },
      `Flying for a client is commercial work, and large solar sites often have their own site rules and electrical safety requirements. Check what applies to your flying on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for the basics. Our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how these aircraft fit into a business, and our [Matrice comparison](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) covers the bigger platforms.`,
      { h2: `Spares and related equipment` },
      `Browse the full [DJI Matrice range](/category/enterprise-drones/dji-matrice), the [Mavic 3 Enterprise aircraft](/category/enterprise-drones/dji-mavic-3-enterprise), the [enterprise accessories](/category/enterprise-drones/enterprise-accessories) and the [thermal cameras](/category/cameras-sensors/thermal-cameras). If you also search for people or animals with the same aircraft, see our [search and rescue drone guide](/blog/buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices). The same aircraft also inspect [roofs and buildings](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices) and [power lines and substations](/blog/buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices). For the portable aircraft on its own, see our [DJI Mavic 3T price and setup guide](/blog/buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost).`,
      { h2: `Get a free quote on a solar inspection drone` },
      `Tell us the size of the sites you inspect, how often and the weather you fly in, and we will recommend an aircraft and the spare batteries and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm compatibility and availability before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we recommend asking for a written quote first, so we confirm the configuration, availability and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is the best drone for solar panel inspection in Australia?`, a: `It depends on the site. The Matrice 4T has the longest flight time at 49 minutes and the highest zoom. The Matrice 30T has an IP55 weather rating. The Mavic 3T is the lightest and cheapest. All three have a 640 by 512 thermal camera.` },
        { q: `How much does a solar inspection drone cost?`, a: `A Mavic 3T combo starts at $8,249, a Matrice 4T Plus Combo is $11,248 and a Matrice 30T combo starts at $14,917. A Zenmuse H30T thermal payload is $17,335. All prices are in Australian dollars.` },
        { q: `Can a drone find faulty solar panels?`, a: `A thermal camera shows panels that run warmer or cooler than their neighbours, which often points to a damaged cell, a failed bypass diode or a connection fault. The drone shows where to look, and the fault is then confirmed on the ground.` },
        { q: `What is the best time to inspect solar panels with a drone?`, a: `In strong, steady sunlight with a mostly clear sky and light wind, because panels show faults most clearly when current is flowing. Inspection guidance commonly calls for around 600 watts per square metre or more at the panel plane. Confirm the standard your client requires.` },
        { q: `Do I need CASA approval to inspect a solar farm with a drone?`, a: `Commercial flying carries requirements, and solar sites have their own site rules. Check the current requirements on the CASA website for your operation.` }
      ] }
    ],
    targetKeywords: ['solar inspection drone', 'solar panel inspection drone', 'thermal drone for solar panels', 'drone solar farm inspection', 'solar panel thermal camera', 'dji matrice 4t solar']
  },
  {
    id: 'post-41',
    slug: 'buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices',
    intent: 'transactional',
    title: `Buy an Orchard Spray Drone in Australia: DJI Agras T25P, T50, T70P and T100 Compared for Tree Crops`,
    metaTitle: `Orchard Spray Drone Australia: DJI Agras Prices`,
    metaDescription: `Compare DJI Agras orchard spray drones in Australia: T25P, T50, T70P and T100 tank sizes, spray widths, mist options and prices, with a free quote.`,
    subtitle: `What an orchard asks of a spray drone, which DJI Agras model fits which block and what a complete setup costs.`,
    date: 'November 2026',
    dateISO: '2026-11-14',
    modifiedISO: '2026-11-14',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Agricultural Drones', 'Buying Guide', 'Orchard Spraying'],
    excerpt: `Orchards ask more of a spray drone than open paddocks do: canopy, slopes, posts and tight rows. We compare the DJI Agras T25P, T50, T70P and T100 by tank size, spray width, mist options and price.`,
    image: '/images/blog-orchard-spray-drone-guide.webp',
    imageAlt: `DJI Agras T25P, T50 and T70P agricultural drones for orchard spraying`,
    relatedProducts: ['dji-agras-t25p', 'dji-agras-t50', 'dji-agras-t70p', 'dji-agras-t100-mist-nozzle-package'],
    content: [
      `Spraying an orchard from the ground means a tractor, an air-blast sprayer, wet tracks between the rows and a lot of hours. A spray drone flies above the trees, follows a planned route and covers sloping or soft ground that a tractor struggles with. But an orchard is a harder job for a drone than an open paddock. The trees are tall, the canopy is dense, there are posts, poles and wires, and the blocks are often small and irregular. If you have searched for an orchard spray drone in Australia, the practical question is which DJI Agras model carries enough, sprays wide enough, copes with your canopy and fits your budget. This guide sets out what each model offers for tree crops, what it costs and how to match it to your blocks. You can check the figures on DJI's official specification pages for the [Agras T25P](https://ag.dji.com/t25p/specs), [Agras T50](https://ag.dji.com/t50/specs), [Agras T70P](https://ag.dji.com/t70p/specs) and [Agras T100](https://ag.dji.com/t100/specs).`,
      { h2: `What an orchard asks of a spray drone` },
      `Five things separate orchard work from open-field work, and each one points to a feature on the spec sheet.`,
      { ul: [
        `**Canopy penetration:** the spray has to reach the leaves inside the canopy. DJI offers optional mist sprinklers on the T70P and T100 that produce droplets as small as 50 μm to carry through dense foliage.`,
        `**A route that follows the trees:** DJI lists an Orchard Mode on the Agras range, and on the T50 an orchard survey that identifies fruit trees and obstacles and builds a 3D flight route automatically. DJI notes that RTK positioning is required for that survey, and lists orchard surveys on slopes up to 20°.`,
        `**Obstacle awareness:** the T25P and T50 carry radar and vision systems for poles and trees. DJI advises marking thin wires and guy wires as obstacles in the plan, because radar can miss them.`,
        `**Small, fragmented blocks:** the T25P and T70P list free flight paths for planning several small plots in one go, in fields or orchards.`,
        `**Easy transport:** the aircraft has to fit on a ute or trailer and move between blocks. The T25P folds to 1,120 by 700 by 850 mm and the T50 to 1,115 by 750 by 900 mm.`
      ] },
      `If you are new to agricultural drones, our overview of [agricultural drones for weed control, seeding and crop monitoring](/blog/agricultural-drones-weed-control-seeding-crop-monitoring) explains the whole field before you compare models.`,
      { h2: `Orchard spray drone prices in Australia` },
      `Four DJI Agras aircraft cover the range, and two optional packages suit orchard work. Prices are in Australian dollars.`,
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[DJI Agras T25P](/product/dji-agras-t25p)', '20 L spray tank, foldable, built for solo operators', '$17,530'],
          ['[DJI Agras T50](/product/dji-agras-t50)', '40 L spray tank, Orchard Mode, variable rate application', '$21,999'],
          ['[DJI Agras T70P](/product/dji-agras-t70p)', '70 L spray tank, 30 L/min flow rate', '$20,380'],
          ['[DJI Agras T100](/product/dji-agras-t100)', '100 L spray tank, 30 L/min flow rate', '$30,380'],
          ['[DJI Agras T50 Atomized Sprinkler Package](/product/dji-agras-t50-atomized-sprinkler-package)', 'Sprinkler package for the Agras T50', '$1,100'],
          ['[DJI Agras T100 Mist Nozzle Package](/product/dji-agras-t100-mist-nozzle-package)', 'Fine-mist nozzles for canopy coverage on the Agras T100', '$2,170']
        ]
      } },
      `The T70P is priced below the T50 in our range while carrying a larger tank, which makes it worth asking about if your blocks are big enough. DJI lists a mist sprinkler set as optional for the T70P, and we confirm what is available for your aircraft when you ask for a quote.`,
      { h2: `DJI Agras spraying specifications compared` },
      `This table uses the figures on DJI's own specification pages. Effective spray width depends on the working scene and the height above the crop, and the DJI Agras app recommends a payload for the conditions, so treat the tank size as a maximum.`,
      { table: {
        head: ['', 'Agras T25P', 'Agras T50', 'Agras T70P', 'Agras T100'],
        rows: [
          ['Spray tank volume', '20 L', '40 L', '70 L', '100 L'],
          ['Flow rate, standard two sprinklers', '16 L/min', '16 L/min', '30 L/min', '30 L/min'],
          ['Flow rate, optional four sprinklers', '24 L/min', '24 L/min', '40 L/min', '40 L/min'],
          ['Effective spray width', '4 to 7 m', '4 to 11 m', '4 to 11 m', '5 to 13 m'],
          ['Droplet size (centrifugal sprinklers)', '50 to 500 μm', '50 to 500 μm', '50 to 500 μm', '50 to 500 μm'],
          ['Optional mist sprinklers', 'Not listed on DJI page', 'Not listed on DJI page', 'Yes', 'Yes'],
          ['Folded size', '1,120 by 700 by 850 mm', '1,115 by 750 by 900 mm', 'See DJI page', 'See DJI page']
        ]
      } },
      `Two things stand out. The T70P and T100 carry a large tank and a high flow rate, so they suit big blocks and tall trees where a small tank empties quickly. And the T25P is the only one built around solo transport, which matters if you work alone across several small properties.`,
      { h2: `How much ground does one tank cover?` },
      `Coverage depends on how much liquid you apply per hectare, which comes from the product label and your spray plan. Here is the arithmetic for three example rates on a full tank. These are simple sums, not field results: wind, canopy density, route spacing and battery turnaround all change what you achieve in a day.`,
      { table: {
        head: ['Aircraft (full tank)', 'Area at 20 L/ha', 'Area at 40 L/ha', 'Area at 80 L/ha'],
        rows: [
          ['T25P (20 L)', '1.0 ha', '0.5 ha', '0.25 ha'],
          ['T50 (40 L)', '2.0 ha', '1.0 ha', '0.5 ha'],
          ['T70P (70 L)', '3.5 ha', '1.75 ha', '0.9 ha'],
          ['T100 (100 L)', '5.0 ha', '2.5 ha', '1.25 ha'],
        ]
      } },
      `Read it the other way and you can size a drone to a block. A 10 ha orchard sprayed at 40 L/ha needs 400 L, which is 20 full tanks on a T25P and 4 on a T100. Orchard rates are often higher than field rates because the liquid has to reach through the canopy, so the larger tanks save more refills than they do in open paddocks.`,
      { h2: `Which orchard spray drone should you buy?` },
      { ul: [
        `**Small blocks and a solo operator:** the [Agras T25P](/product/dji-agras-t25p) at $17,530, foldable and easy to move between properties.`,
        `**Mixed farms and contract work:** the [Agras T50](/product/dji-agras-t50) at $21,999, with Orchard Mode and variable rate application.`,
        `**Larger orchards and tall trees:** the [Agras T70P](/product/dji-agras-t70p) at $20,380, with a 70 L tank and an optional mist sprinkler set.`,
        `**Large estates and heavy canopy:** the [Agras T100](/product/dji-agras-t100) at $30,380 with the [Mist Nozzle Package](/product/dji-agras-t100-mist-nozzle-package) at $2,170, a combined $32,550.`
      ] },
      { h2: `Batteries, RTK and power for orchard days` },
      `Orchard work is battery-hungry because a refill and a battery swap come around often. Budget for spares. The [DJI Agras DB800 battery](/product/dji-agras-db800-intelligent-flight-battery) for the T25P class is $3,190, the [DB1560](/product/dji-agras-db1560-intelligent-flight-battery) for the T50 is $3,850 and the [DB2160](/product/dji-agras-db2160-intelligent-flight-battery) for the T100 is $4,080. A T25P with two extra batteries comes to $23,910 in aircraft and batteries. Because DJI requires RTK for orchard surveys, plan the positioning too: a base station such as the [D-RTK 3 Multifunctional Station](/product/d-rtk-3-multifunctional-station) is $2,320. We confirm which batteries, chargers and RTK option are included with each aircraft when we quote. Our guide to [Agras batteries, chargers and power supply](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) covers what each model needs for a day in the block.`,
      { h2: `What to know before you spray` },
      `The product label and your state regulator set the rules for applying chemicals from the air, and some labels do not allow aerial application. Drift near neighbours, waterways and public areas matters as much as coverage. Commercial drone work and large aircraft also carry CASA requirements. Check what applies to your operation on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for the basics. Our [agricultural spraying drone guide](/blog/agricultural-spraying-drones-australia-guide) explains how the work is planned and what a first season looks like.`,
      { h2: `Spares and related equipment` },
      `Browse the full [agricultural spraying drones category](/category/spraying-drones), the [spraying drone accessories](/category/spraying-drones/spraying-drone-accessories) and the [enterprise accessories](/category/enterprise-drones/enterprise-accessories) for RTK. For liquid spraying across open paddocks, read our [Agras T25P, T50 and T100 comparison](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices). If you also spread seed or fertiliser, see the [spreader drone guide](/blog/buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared), and for weeds the [weed spraying buying guide](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost). To check crop health before you spray, see our [multispectral drone buying guide](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices).`,
      { h2: `Get a free quote on an orchard spray drone` },
      `Tell us the crop, the size of your blocks, the slope and whether you work alone, and we will recommend a model with the batteries, charger and RTK option and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm the configuration, compatibility and availability before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an agricultural drone we recommend asking for a written quote first, so we confirm the configuration, availability and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `Can a drone spray an orchard?`, a: `Yes. DJI's Agras T25P, T50, T70P and T100 are used for orchard spraying. DJI lists an Orchard Mode, an orchard survey on the T50 that builds a 3D flight route, and optional mist sprinklers on the T70P and T100 for canopy coverage.` },
        { q: `What is the best drone for spraying orchards in Australia?`, a: `For small blocks and one operator, the T25P. For mixed farms and contract work, the T50. For larger orchards and tall trees, the T70P or the T100 with a mist nozzle package.` },
        { q: `How much does an orchard spray drone cost?`, a: `A DJI Agras T25P is $17,530, a T50 is $21,999, a T70P is $20,380 and a T100 is $30,380. The T100 Mist Nozzle Package is $2,170. All prices are in Australian dollars.` },
        { q: `Do I need RTK to spray an orchard with a drone?`, a: `DJI lists RTK as required for the T50 orchard survey that builds the 3D route. We confirm the RTK option that suits your aircraft and blocks when we quote.` },
        { q: `Can I spray any chemical from a drone?`, a: `No. The product label and your state regulator set the rules, and some labels do not allow aerial application. Check the label and your state requirements, and the CASA rules for your operation.` }
      ] }
    ],
    targetKeywords: ['orchard spray drone', 'drone orchard spraying', 'dji agras orchard', 'agricultural drone for orchards', 'mist sprinkler drone', 'orchard spraying drone price']
  },
  {
    id: 'post-42',
    slug: 'buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices',
    intent: 'transactional',
    title: `Buy a Thermal Drone for Livestock in Australia: Counting Cattle, Finding Strays and Checking Mobs`,
    metaTitle: `Livestock Drone Australia: Thermal Drone Prices`,
    metaDescription: `Looking for a drone for livestock in Australia? Compare thermal drones for counting cattle and finding strays by price, zoom and flight time.`,
    subtitle: `How a thermal drone helps you check mobs, find strays and count stock, which model suits which property and what it costs.`,
    date: 'November 2026',
    dateISO: '2026-11-14',
    modifiedISO: '2026-11-14',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Drones', 'Buying Guide', 'Livestock'],
    excerpt: `A thermal drone lets you check cattle and sheep across big paddocks without a ute or a horse. We compare the Mavic 3T, Matrice 4T and Matrice 30T for livestock work by price, zoom, flight time and weather rating.`,
    image: '/images/blog-livestock-thermal-drone-guide.webp',
    imageAlt: `DJI Mavic 3 Thermal, Matrice 4 Thermal and Matrice 30T drones for livestock checks on a farm`,
    relatedProducts: ['dji-mavic-3t-worry-free-basic-combo', 'dji-matrice-4t-plus-combo', 'matrice-30t-worry-free-basic-combo', 'dji-mavic-3-enterprise-battery-kit'],
    content: [
      `Checking stock on a big property takes hours: a ute along the fence line, a walk to the far corner and a count that is only as good as the light and the scrub. A drone with a thermal camera changes that. Warm bodies stand out against cooler ground, a zoom camera lets you look closely from a distance, and one person can check a whole paddock from a gate. If you have searched for a drone for livestock in Australia, the choice comes down to three DJI thermal aircraft at different prices. This guide sets out what each costs, how they compare on the figures that matter on a farm and which suits which property. You can check the figures on DJI's official pages for the [Mavic 3 Enterprise series](https://enterprise.dji.com/mavic-3-enterprise/specs), the [Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs) and the [Matrice 30 series](https://enterprise.dji.com/matrice-30/specs).`,
      { h2: `What a livestock drone is used for` },
      { ul: [
        `**Checking mobs and counting:** a thermal camera shows warm animals against cooler ground, which is clearest in the cool of the morning.`,
        `**Finding strays:** an animal in scrub, a gully or a back paddock is far easier to spot from above with a heat signature than with a visible camera alone.`,
        `**Checking water points and fences:** a zoom camera lets you inspect a trough, a dam or a fence line without driving to it.`,
        `**Checking stock at calving and lambing time:** heat shows animals that have lain down or separated from the mob. Fly in daylight, as the CASA standard operating conditions require.`,
        `**Looking at pasture and crop:** with a second camera you can survey feed, as our [multispectral drone guide](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices) explains.`
      ] },
      `A thermal camera shows heat, not detail. It tells you something warm is in the paddock and roughly how many, and the zoom camera then helps you work out what it is. Our explainer on [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained) covers what resolution and sensitivity mean for what you can see.`,
      { h2: `Livestock drone prices in Australia` },
      `Three thermal aircraft and a battery kit cover most farm use. Prices are in Australian dollars.`,
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[DJI Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', 'Portable thermal drone with Care Enterprise Basic', '$8,249'],
          ['[DJI Mavic 3T Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo)', 'The same aircraft with Care Enterprise Plus', '$10,679'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', 'Matrice 4T with Care coverage and extra batteries', '$11,248'],
          ['[DJI Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', 'Weather-sealed thermal drone with Care Enterprise Basic', '$14,917'],
          ['[DJI Mavic 3 Enterprise Battery Kit](/product/dji-mavic-3-enterprise-battery-kit)', 'Battery kit for the Mavic 3 Enterprise series', '$990']
        ]
      } },
      { h2: `Mavic 3T vs Matrice 4T vs Matrice 30T for farm use` },
      `This table uses the figures on DJI's own specification pages. Flight times are DJI's no-wind laboratory figures, so expect less on a windy day.`,
      { table: {
        head: ['', 'Mavic 3T', 'Matrice 4T', 'Matrice 30T'],
        rows: [
          ['Thermal sensor', '640 by 512, 12 μm', '640 by 512, 12 μm', '640 by 512, 12 μm'],
          ['Thermal sensitivity (NETD)', '50 mK or better', '50 mK or better', '50 mK or better'],
          ['Thermal field of view (diagonal)', '61°', '45°', '61°'],
          ['Zoom camera', '56x hybrid zoom', '112x hybrid zoom', 'See DJI page'],
          ['Maximum flight time', '45 min', '49 min', '41 min'],
          ['Weather rating', 'None listed on DJI page', 'No standard protection level', 'IP55'],
          ['Operating temperature', '-10 to 40 °C', '-10 to 40 °C', '-20 to 50 °C'],
          ['Weight', '920 g', '1,219 g', 'About 3.77 kg']
        ]
      } },
      `For farm work the wide thermal field of view of the Mavic 3T and Matrice 30T covers more ground in each pass, and the 45° view of the Matrice 4T pairs with the longest zoom to look at a distant animal. The Matrice 4T also has a laser rangefinder that DJI lists at 1,800 m on a target with 20% reflectivity, which helps you judge how far away a mob is. The Matrice 30T is the one that handles dust, rain and heat, and Australian paddocks supply plenty of all three.`,
      { h2: `What a livestock drone setup costs` },
      `Two worked examples from current listed prices show the range.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Check-the-mob starter', '[Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) $8,249 and [Mavic 3 Enterprise Battery Kit](/product/dji-mavic-3-enterprise-battery-kit) $990', '$9,239'],
          ['Long-flight farm kit', '[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) $11,248, two extra [Matrice 4 batteries](/product/dji-matrice-4-battery) at $280 each and a [Matrice 4 series charging hub](/product/dji-matrice-4-series-charging-hub-200w) $140', '$11,948']
        ]
      } },
      `If your paddocks are rough and the weather is hard on equipment, the [Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo) at $14,917 is the aircraft to look at.`,
      { h2: `Which thermal drone should you buy for livestock?` },
      { ul: [
        `**A first drone for checking mobs:** the [Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) at $8,249, light enough to keep in the ute.`,
        `**Big properties and long distances:** the [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248 for the longest flight time and zoom.`,
        `**Dust, rain and heat:** the [Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo) at $14,917 for the IP55 rating.`
      ] },
      { h2: `What thermal can and cannot do with stock` },
      `Thermal helps a lot, but it has limits that are worth knowing before you buy.`,
      { ul: [
        `The best contrast is usually in the cool of the morning. In the middle of a hot day, sun-warmed rock, soil and tin sheds can look as warm as an animal.`,
        `Dense tree canopy can hide animals from above, and a thermal camera does not see through trees or solid objects.`,
        `A thermal image shows a warm shape, not a breed, an ear tag or the condition of an animal, so use the zoom camera for that.`,
        `Rain, fog and wind reduce range and image quality, so a weather rating and a wind margin matter.`,
        `Low, noisy flying can disturb stock. Start high, approach slowly and watch how the animals react.`
      ] },
      `Our guides to [thermal drones in Australia](/blog/thermal-drones-australia-guide) and to [choosing a thermal drone](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) go deeper on the cameras and the aircraft. For the buying routes (a complete drone, a payload, a conversion or a dock), see our [drone heat camera guide](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads).`,
      { h2: `Before you buy: rules and training` },
      `Flying on your own property still falls under CASA's rules. The standard operating conditions say to fly no higher than 120 m, keep the drone in sight and fly in daylight, so night checks and flights beyond line of sight need more than the standard conditions. Check what applies to your flying on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for the basics. Our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how these aircraft fit into a business.`,
      { h2: `Spares and related equipment` },
      `Browse the full [DJI Matrice range](/category/enterprise-drones/dji-matrice), the [Mavic 3 Enterprise aircraft](/category/enterprise-drones/dji-mavic-3-enterprise), the [enterprise accessories](/category/enterprise-drones/enterprise-accessories) and the [thermal cameras](/category/cameras-sensors/thermal-cameras). If your farm also needs spraying or spreading, see our [agricultural spraying drone guide](/blog/agricultural-spraying-drones-australia-guide) and the [orchard spray drone guide](/blog/buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices), and for search work in the bush our [search and rescue drone guide](/blog/buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices).`,
      { h2: `Get a free quote on a livestock drone` },
      `Tell us the size of your property, the stock you run and the weather you work in, and we will recommend an aircraft with spare batteries and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm compatibility and availability before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we recommend asking for a written quote first, so we confirm the configuration, availability and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is the best drone for livestock in Australia?`, a: `It depends on the property. The Matrice 4T has the longest flight time at 49 minutes and 112x hybrid zoom. The Matrice 30T has an IP55 weather rating. The Mavic 3T is the lightest and cheapest. All three have a 640 by 512 thermal camera.` },
        { q: `How much does a livestock drone cost?`, a: `A Mavic 3T combo starts at $8,249, a Matrice 4T Plus Combo is $11,248 and a Matrice 30T combo starts at $14,917. A Mavic 3 Enterprise battery kit is $990. All prices are in Australian dollars.` },
        { q: `Can a thermal drone count cattle?`, a: `A thermal camera shows warm animals against cooler ground, so a mob is often easy to see and count, especially in the cool of the morning. Results depend on terrain, canopy and the weather.` },
        { q: `Can I use a drone at night to check stock?`, a: `CASA's standard operating conditions say to fly in daylight, so night flying needs more than the standard conditions. Check the current requirements on the CASA website for your operation.` },
        { q: `Will a drone upset my livestock?`, a: `It can. Low, noisy flying can disturb stock, so start high, approach slowly and watch how the animals react before you go closer.` }
      ] }
    ],
    targetKeywords: ['drone for livestock', 'thermal drone for farm', 'thermal drone cattle', 'drone for counting cattle', 'drone for finding lost sheep', 'farm drone with thermal camera']
  },
  {
    id: 'post-43',
    slug: 'buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices',
    intent: 'transactional',
    title: `Buy a Roof and Building Inspection Drone in Australia: Visual and Thermal Drones Compared by Price`,
    metaTitle: `Roof Inspection Drone Australia: Thermal Drone Prices`,
    metaDescription: `Buying a roof inspection drone in Australia? Compare the Mavic 3 Enterprise, Mavic 3T, Matrice 4E and Matrice 4T by price, camera and thermal resolution.`,
    subtitle: `Which drone checks roofs and buildings from the air, when a thermal camera is worth the extra cost and what a complete inspection kit adds up to.`,
    date: 'November 2026',
    dateISO: '2026-11-18',
    modifiedISO: '2026-11-18',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Drones', 'Buying Guide', 'Building Inspection'],
    excerpt: `A drone inspects a roof without a ladder or scaffold. We compare visual and thermal drones for roof and building work by price, camera and flight time, and show when thermal is worth the extra money.`,
    image: '/images/blog-roof-inspection-drone-guide.webp',
    imageAlt: `DJI Mavic 3 Thermal, DJI Matrice 4 Thermal and DJI Matrice 30T, three drones used for roof and building inspection`,
    relatedProducts: ['dji-mavic-3-enterprise', 'dji-mavic-3t-worry-free-basic-combo', 'dji-matrice-4e-plus-combo', 'dji-matrice-4t-plus-combo'],
    content: [
      `A roof is slow, risky and expensive to inspect by ladder or scaffold. A drone flies the whole roof in minutes, photographs every section and sends the pictures to a client or an insurer without anyone leaving the ground. If you have searched for a roof inspection drone in Australia, the real questions are whether a visual drone is enough or you need thermal, and what a working kit costs. This guide sets out what each aircraft costs, how they compare on the figures that matter and what a complete setup adds up to. You can check the figures on DJI's official specification pages for the [Mavic 3 Enterprise series](https://enterprise.dji.com/mavic-3-enterprise/specs) and the [Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs).`,
      { h2: `What a drone shows on a roof or building` },
      { ul: [
        `**Visible damage:** cracked or slipped tiles, lifted sheeting, rusted fixings, blocked gutters and loose flashing. A zoom camera shows these from a safe distance.`,
        `**Moisture and insulation problems (thermal):** wet or missing insulation can hold or release heat differently from dry areas, which a thermal camera shows as a pattern on the surface.`,
        `**Heat loss and air leaks (thermal):** warm or cool patches on a building envelope can point to gaps worth checking from the inside.`,
        `**Hot equipment (thermal):** rooftop air conditioning, switchboards and solar panels can show a failing component as a hot spot.`
      ] },
      `A thermal image shows surface temperature differences, not moisture or damage directly, so every finding is checked on site, for example with a moisture meter. Our guide to [thermal cameras and thermal drones for inspections](/blog/thermal-camera-vs-thermal-drone-infrared-inspections) explains how to get a usable thermal image.`,
      { img: { src: '/images/blog-roof-inspection-drone-guide-inline-1.webp', alt: `DJI Mavic 3 Enterprise and DJI Mavic 3 Thermal side by side, the visual and thermal versions of one portable aircraft`, caption: `The Mavic 3 Enterprise (visual) and Mavic 3 Thermal (thermal) are the two portable starting points for roof work.` } },
      { h2: `Do you need thermal for roof work?` },
      `Many roof jobs need only a good camera. Thermal earns its price when the question is about heat, not appearance.`,
      { table: {
        head: ['Job', 'Is a visual drone enough?', 'What thermal adds'],
        rows: [
          ['Tile, sheeting, gutter and flashing condition', 'Yes, with a zoom camera', 'Little'],
          ['A photo record for an insurer or a sale', 'Yes', 'Little'],
          ['Wet insulation or trapped moisture on a flat roof', 'No', 'Shows temperature patterns to check with a moisture meter'],
          ['Heat loss and air leaks', 'No', 'Shows surface temperature differences'],
          ['Rooftop electrical and air conditioning', 'Partly', 'Shows hot connections and failing units'],
          ['Solar panels on the roof', 'Partly', 'Shows hot cells and failed strings']
        ]
      } },
      `Thermal also costs more. At our listed prices the [Mavic 3 Thermal](/product/dji-mavic-3t-worry-free-basic-combo) at $8,249 is $2,200 above the [Mavic 3 Enterprise](/product/dji-mavic-3-enterprise) at $6,049, and the [Matrice 4 Thermal](/product/dji-matrice-4-thermal) at $10,159 is $2,764 above the [Matrice 4 Enterprise](/product/dji-matrice-4-enterprise) at $7,395. If most of your work is visual, buy the visual aircraft. If you will sell thermal reports, buy thermal from the start.`,
      { h2: `When to fly a thermal roof inspection` },
      `A thermal camera reads surface temperature, so the conditions on the day decide whether the image is useful.`,
      { ul: [
        `**Avoid direct and reflected sunlight.** Long sunny periods let a roof absorb heat, which can make a fault hard to separate from its surroundings.`,
        `**Expect the contrast to change after sunset.** Stored heat is released as the roof cools, so the time you fly changes what you see. There is no single best time for every roof, so test on yours.`,
        `**Watch for reflections.** Glass, bare metal and wet surfaces reflect heat and can give a wrong reading. Paint or corrosion changes how a metal surface behaves, so change your viewing angle to tell a real hot spot from a reflection.`,
        `**Allow for weather.** Rain, strong wind and smoke reduce what the camera can read, and rain narrows the temperature differences between areas.`,
        `**Fly closer for measurements.** Accuracy falls as distance grows, and warm, humid air makes a reading look colder than the true surface temperature.`
      ] },
      `CASA standard operating conditions call for flying in daylight, so check the CASA website before you plan a survey after dark.`,
      { h2: `Roof inspection drone prices in Australia` },
      `These are current listed prices in Australian dollars.`,
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[DJI Mavic 3 Enterprise](/product/dji-mavic-3-enterprise)', 'Portable visual aircraft with a 4/3 mechanical-shutter camera', '$6,049'],
          ['[DJI Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', 'Portable thermal drone with Care Enterprise Basic', '$8,249'],
          ['[DJI Mavic 3T Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo)', 'The same aircraft with Care Enterprise Plus', '$10,679'],
          ['[DJI Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo)', 'Visual aircraft with two tele cameras and a laser rangefinder', '$8,360'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', 'Thermal aircraft with two tele cameras and a laser rangefinder', '$11,248'],
          ['[DJI Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', 'Weather-sealed thermal drone, IP55', '$14,917']
        ]
      } },
      { h2: `Mavic 3 and Matrice 4 compared for building work` },
      `This table uses the figures on DJI's own specification pages. Flight times are DJI's no-wind laboratory figures, so plan on less on a windy roof.`,
      { table: {
        head: ['', 'Mavic 3 Enterprise', 'Mavic 3T', 'Matrice 4E', 'Matrice 4T'],
        rows: [
          ['Wide camera', '4/3 CMOS, 20 MP, mechanical shutter', '1/2-inch CMOS, 48 MP', '4/3 CMOS, 20 MP', '1/1.3-inch CMOS, 48 MP'],
          ['Tele camera', '1/2-inch, 12 MP', '1/2-inch, 12 MP', '70 mm and 168 mm equivalent, 48 MP each', '70 mm and 168 mm equivalent, 48 MP each'],
          ['Thermal camera', 'None', '640 by 512', 'None', '640 by 512, 1280 by 1024 with super resolution'],
          ['Maximum flight time', '45 min', '45 min', '49 min', '49 min'],
          ['Maximum wind (takeoff and landing)', '12 m/s', '12 m/s', '12 m/s', '12 m/s'],
          ['Weight', '915 g', '920 g', '1,219 g', '1,219 g']
        ]
      } },
      `The Matrice 4 pair add a 168 mm equivalent tele camera, which lets you read fixings and cracks from a distance and keep the aircraft clear of roof edges and aerials, and a laser rangefinder that DJI lists at up to 1,800 m. The Mavic 3 pair fold small and suit a pilot who works out of a car. The Matrice 4T also adds a near-infrared light for dim scenes.`,
      { img: { src: '/images/blog-roof-inspection-drone-guide-inline-2.webp', alt: `DJI Matrice 4 Enterprise and DJI Matrice 4 Thermal side by side, two aircraft with tele cameras and a laser rangefinder`, caption: `The Matrice 4 Enterprise (visual) and Matrice 4 Thermal share the same airframe, tele cameras and rangefinder.` } },
      { h2: `What a roof inspection kit costs` },
      `Three worked examples from current listed prices show the range. Spare batteries matter on a day with several roofs, so we include them.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Visual starter', '[Mavic 3 Enterprise](/product/dji-mavic-3-enterprise) $6,049 and [Mavic 3 Enterprise Battery Kit](/product/dji-mavic-3-enterprise-battery-kit) $990', '$7,039'],
          ['Thermal starter', '[Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) $8,249 and the same battery kit $990', '$9,239'],
          ['Long-flight thermal kit', '[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) $11,248, two extra [Matrice 4 batteries](/product/dji-matrice-4-battery) at $280 each and a [charging hub](/product/dji-matrice-4-series-charging-hub-200w) $140', '$11,948']
        ]
      } },
      { img: { src: '/images/blog-roof-inspection-drone-guide-inline-3.webp', alt: `DJI Mavic 3 Enterprise Battery Kit, spare batteries for a day of roof inspections`, caption: `A battery kit keeps a Mavic 3 flying between roofs without a long wait to recharge.` } },
      { h2: `Reports and deliverables` },
      `The Mavic 3T and Matrice 4T save radiometric R-JPEG thermal photos, which carry temperature data so you can measure an area after the flight and not only see it. A useful report pairs each thermal image with a visual photo of the same spot and notes the time, the sky, the wind and the air temperature. DJI lists RTK Fix accuracy of 1 cm plus 1 ppm horizontal on both families, so check whether your kit includes the RTK module if you want to return to the same positions on a repeat inspection.`,
      { h2: `Which roof inspection drone should you buy?` },
      { ul: [
        `**Visual roof checks and photo records:** the [Mavic 3 Enterprise](/product/dji-mavic-3-enterprise) at $6,049, or the [Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo) at $8,360 for the 168 mm tele camera. Our [DJI Mavic 3 Enterprise price guide](/blog/buy-dji-mavic-3-enterprise-australia-price-worry-free-combos-rtk-mavic-3e-vs-3t-vs-3m) covers the Mavic 3E in detail.`,
        `**Thermal reports on a budget:** the [Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) at $8,249.`,
        `**Thermal reports with long zoom and longer flights:** the [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248.`,
        `**Wet, dusty or exposed sites:** the [Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo) at $14,917 for the IP55 rating.`
      ] },
      { h2: `What a drone cannot do on a roof` },
      { ul: [
        `It cannot see through roofing, so hidden damage under a surface needs a ground or roof-space check.`,
        `A thermal camera cannot confirm moisture. It shows a temperature pattern that a person has to check.`,
        `Reflections from glass, shiny metal and wet surfaces can look like hot spots.`,
        `Strong wind and rain reduce thermal contrast and make some days unsuitable.`
      ] },
      `Our guides to [thermal drones in Australia](/blog/thermal-drones-australia-guide) and to [choosing a thermal drone](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) go deeper on the cameras and the aircraft, and our [DJI Mavic 3T price and setup guide](/blog/buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost) covers the portable thermal drone on its own, and our [DJI Matrice 4T price and setup guide](/blog/buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost) does the same for the Matrice 4T. If your roofs carry solar panels, see our [solar farm inspection drone guide](/blog/buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices). For the buying routes (a complete drone, a payload, a conversion or a dock), read our [drone heat camera guide](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads), and for how thermal sensors work see [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained).`,
      { h2: `Rules, privacy and permission` },
      `Inspecting a roof for a client is commercial flying. CASA standard operating conditions say to fly no higher than 120 m, keep the aircraft in visual line of sight, stay at least 30 m from other people and fly in daylight. Confirm what applies to your operation on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). Get the property owner's permission before you fly, and be careful about photographing neighbouring properties.`,
      { h2: `Spares and related equipment` },
      `Browse the full [DJI Matrice range](/category/enterprise-drones/dji-matrice), the [Mavic 3 Enterprise aircraft](/category/enterprise-drones/dji-mavic-3-enterprise), the [enterprise accessories](/category/enterprise-drones/enterprise-accessories) and the [thermal cameras](/category/cameras-sensors/thermal-cameras). Our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how these aircraft fit into a business, and our [Matrice comparison](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) covers the larger platforms.`,
      { h2: `Get a free quote on a roof inspection drone` },
      `Tell us the kind of buildings you inspect, whether you need thermal and how many jobs you do in a day, and we will recommend an aircraft and the spare batteries and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm compatibility and availability before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we recommend asking for a written quote first, so we confirm the configuration, availability and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is the best drone for roof inspections in Australia?`, a: `For visual checks, the Mavic 3 Enterprise at $6,049 is the lowest-cost choice and the Matrice 4E adds a 168 mm equivalent tele camera. For thermal reports, the Mavic 3T starts at $8,249 and the Matrice 4T Plus Combo is $11,248.` },
        { q: `Do I need a thermal camera to inspect a roof?`, a: `Not for visual checks of tiles, sheeting and gutters. Thermal is useful for wet insulation, heat loss and hot equipment. At our prices it adds $2,200 on the Mavic 3 and $2,764 on the Matrice 4.` },
        { q: `Can a drone find a roof leak?`, a: `A thermal camera can show temperature patterns that point to trapped moisture, but it does not confirm a leak. A person checks the area with a moisture meter or other tests.` },
        { q: `When is the best time to fly a thermal roof inspection?`, a: `There is no single best time. Avoid direct and reflected sunlight, and note that stored heat is released after sunset, which changes the contrast. Test on your own roof and check the CASA daylight condition.` },
        { q: `How much does a roof inspection drone kit cost?`, a: `A visual starter with a spare battery kit is $7,039, a thermal starter with the Mavic 3T is $9,239 and a long-flight thermal kit with the Matrice 4T is $11,948. All prices are in Australian dollars.` }
      ] }
    ],
    targetKeywords: ['roof inspection drone', 'drone roof inspection', 'building inspection drone', 'thermal drone for roof inspection', 'drone for building inspection', 'dji mavic 3t roof inspection']
  },
  {
    id: 'post-44',
    slug: 'buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices',
    intent: 'transactional',
    title: `Buy a Power Line Inspection Drone in Australia: Zoom, Thermal and Rangefinder Drones Compared by Price`,
    metaTitle: `Power Line Inspection Drone Australia: Prices`,
    metaDescription: `Buying a power line inspection drone in Australia? Compare the Matrice 4E, Matrice 4T and Zenmuse H30 and H30T payloads by zoom, thermal and price.`,
    subtitle: `Which aircraft and camera read hardware on poles and towers from a safe distance, when thermal is worth the cost and what a complete kit adds up to.`,
    date: 'November 2026',
    dateISO: '2026-11-18',
    modifiedISO: '2026-11-18',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Drones', 'Buying Guide', 'Utility Inspection'],
    excerpt: `Zoom, a laser rangefinder and a thermal camera let a drone check poles, towers and substations without a climb. We compare the Matrice 4E, Matrice 4T and the Zenmuse H30 and H30T by price, zoom and flight time.`,
    image: '/images/blog-power-line-inspection-drone-guide.webp',
    imageAlt: `DJI Matrice 4 Enterprise, DJI Matrice 4 Thermal and DJI Zenmuse H30T, equipment used for power line and substation inspection`,
    relatedProducts: ['dji-matrice-4e-plus-combo', 'dji-matrice-4t-plus-combo', 'dji-zenmuse-h30', 'dji-zenmuse-h30t'],
    content: [
      `Climbing a pole or a tower to look at a clamp, an insulator or a joint is slow and carries risk. A drone with a strong zoom camera can read the hardware from a distance, a laser rangefinder can put a number on how far away it is, and a thermal camera can show a connection that is running hot. If you have searched for a power line inspection drone in Australia, the question is which aircraft and camera give you the zoom, the thermal view and the flight time you need, and what the kit costs. This guide sets out the options and the prices. You can check the figures on DJI's specification pages for the [Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs) and the [Matrice 350 RTK](https://enterprise.dji.com/matrice-350-rtk/specs).`,
      { h2: `What a drone finds on a power line or substation` },
      { ul: [
        `**Hot joints, connectors and clamps (thermal):** a poor connection heats up under load, which a visible camera cannot show.`,
        `**Damaged hardware (zoom):** broken strands, corrosion, missing fittings and damaged insulators are often visible with a strong zoom camera.`,
        `**Vegetation near the line (visual):** a drone shows where growth is close to a conductor, and a LiDAR scan can map it. See our [LiDAR drone buying guide](/blog/buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices).`,
        `**Distance to a target (rangefinder):** a laser rangefinder measures how far the aircraft is from the point it is looking at.`
      ] },
      `A connection only heats when current flows, so a line carrying little load can hide a fault, and a thermal image shows where to look, not the cause. Findings are confirmed by the line owner's own procedures. Our guide to [thermal cameras and thermal drones for inspections](/blog/thermal-camera-vs-thermal-drone-infrared-inspections) explains how to get a usable thermal image.`,
      { img: { src: '/images/blog-power-line-inspection-drone-guide-inline-1.webp', alt: `DJI Matrice 4E Plus Combo and DJI Matrice 4T Plus Combo side by side, the visual and thermal aircraft for utility inspection`, caption: `The Matrice 4E (visual) and Matrice 4T (thermal) both carry a 168 mm equivalent tele camera and a laser rangefinder.` } },
      { h2: `Zoom, rangefinder or thermal: what each camera does` },
      { table: {
        head: ['Capability', 'What it does for a line inspection', 'Where you find it'],
        rows: [
          ['168 mm equivalent tele camera, 48 MP', 'Reads hardware and damage from a distance', 'Matrice 4E and Matrice 4T'],
          ['34x optical zoom, 40 MP', 'Reaches further from the aircraft', 'Zenmuse H30 and H30T'],
          ['Laser rangefinder', 'Measures the distance to the point you are viewing', 'Up to 1,800 m on the Matrice 4 pair; 3 to 3,000 m on the Zenmuse H30 and H30T'],
          ['Thermal camera', 'Shows hot connections and equipment', '640 by 512 on the Matrice 4T; 1280 by 1024 on the Zenmuse H30T'],
          ['Near-infrared light', 'Helps in dim scenes', 'Matrice 4T, Zenmuse H30 and H30T']
        ]
      } },
      { h2: `Power line inspection drone prices in Australia` },
      `These are current listed prices in Australian dollars.`,
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[DJI Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo)', 'Visual aircraft with two tele cameras and a laser rangefinder', '$8,360'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', 'The same aircraft with a thermal camera', '$11,248'],
          ['[DJI Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', 'Weather-sealed thermal drone, IP55', '$14,917'],
          ['[DJI Zenmuse H30](/product/dji-zenmuse-h30)', 'Wide, 34x zoom and laser rangefinder payload', '$8,495'],
          ['[DJI Zenmuse H30T](/product/dji-zenmuse-h30t)', 'The H30 plus a 1280 by 1024 thermal camera', '$17,335'],
          ['[DJI Matrice 4 battery](/product/dji-matrice-4-battery)', 'Spare battery', '$280'],
          ['[DJI Dock 3](/product/dji-dock-3)', 'Automatic launch and recharge for a repeat site', '$19,999']
        ]
      } },
      { h2: `Matrice 4E vs Matrice 4T vs the Zenmuse payloads` },
      `This table uses the figures on DJI's own specification pages and our current prices. The Zenmuse payloads fly on a Matrice 350 RTK or Matrice 300 RTK, which we price individually.`,
      { table: {
        head: ['', 'Matrice 4E', 'Matrice 4T', 'Zenmuse H30', 'Zenmuse H30T'],
        rows: [
          ['Zoom', '168 mm equivalent tele, 48 MP', '168 mm equivalent tele, 48 MP, 112x hybrid zoom', '40 MP, 34x optical', '40 MP, 34x optical'],
          ['Laser rangefinder', 'Up to 1,800 m', 'Up to 1,800 m', '3 to 3,000 m', '3 to 3,000 m'],
          ['Thermal camera', 'None', '640 by 512', 'None', '1280 by 1024'],
          ['Flight time', '49 min', '49 min', 'Host aircraft', 'Host aircraft'],
          ['Weight', '1,219 g aircraft', '1,219 g aircraft', '920 g payload', '920 g payload'],
          ['Price', '$8,360 (Plus Combo)', '$11,248 (Plus Combo)', '$8,495', '$17,335']
        ]
      } },
      `The Matrice 350 RTK is the usual host for the Zenmuse payloads. DJI lists a 55 minute flight time with no payload, an IP55 aircraft rating, a 12 m/s wind limit, an operating range of -20 to 50°C and a maximum payload of 960 g with a single gimbal damper. Both Zenmuse payloads weigh 920 g, so they fit within that limit, but flight time falls with a payload, so expect less than 55 minutes. If you do not already own a Matrice 350 RTK, the complete Matrice 4 aircraft is the cheaper route: the H30 alone is $8,495 before you buy the aircraft to carry it.`,
      { img: { src: '/images/blog-power-line-inspection-drone-guide-inline-2.webp', alt: `DJI Zenmuse H30T payload, a thermal camera with 34x optical zoom and a laser rangefinder for utility inspection`, caption: `The Zenmuse H30T adds a 1280 by 1024 thermal camera to a 34x zoom camera and a rangefinder that measures to 3,000 m.` } },
      { h2: `Rules that shape corridor work` },
      `Power lines run for kilometres, so range matters, but the legal limit comes before the radio limit. DJI lists video transmission of up to 25 km on the Matrice 4 series under FCC rules and 12 km under CE rules, in unobstructed conditions, yet CASA standard operating conditions require you to keep the aircraft in visual line of sight, fly no higher than 120 m and stay at least 30 m from other people. Flying beyond visual line of sight needs separate approval, so plan a long corridor as a series of legs and check the requirements on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules). Network owners also set their own access, safety and clearance rules, so confirm them with the line owner before you quote. Read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) for the basics.`,
      { h2: `Wind, weather and temperature` },
      `DJI lists 12 m/s, about 43 km/h, for takeoff and landing on the Matrice 4 series, and -10 to 40°C as the operating range. DJI lists no ingress protection rating for the Matrice 4 aircraft, so for exposed sites in rain or dust compare the IP55 [Matrice 30T](/product/matrice-30t-worry-free-basic-combo) at $14,917. Our guide to [waterproof drones and IP ratings](/blog/waterproof-drones-ip-ratings-explained) sets out the wind, temperature and rating limits across the range.`,
      { h2: `What a power line inspection kit costs` },
      `Three worked examples from current listed prices show the range. Spare batteries matter on a long corridor day, so we include them.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Visual corridor kit', '[Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo) $8,360, two extra [Matrice 4 batteries](/product/dji-matrice-4-battery) at $280 each and a [charging hub](/product/dji-matrice-4-series-charging-hub-200w) $140', '$9,060'],
          ['Thermal corridor kit', '[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) $11,248 with the same two batteries and hub', '$11,948'],
          ['Payload route', '[Zenmuse H30](/product/dji-zenmuse-h30) $8,495 or [Zenmuse H30T](/product/dji-zenmuse-h30t) $17,335, plus a compatible Matrice priced on quote', 'On quote']
        ]
      } },
      { h2: `Substations and repeat sites: the dock route` },
      `For a site you inspect often, a dock launches, lands and recharges the aircraft without a person on site. The [DJI Dock 3](/product/dji-dock-3) is $19,999. DJI lists a 10 km maximum operating radius, an IP56 dock, an IP55 aircraft, a landing wind limit of 12 m/s, and a power supply of 100 to 240 V AC with Ethernet or 4G with the DJI Cellular Dongle 2, sold separately. The Dock 3 runs the Matrice 4D series, which is priced separately, and the [Dock 3 Thermal Package](/product/dji-dock-3-thermal-package) is $34,278. Our [Dock 3 vs Dock 2 guide](/blog/buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box) explains how it works.`,
      { img: { src: '/images/blog-power-line-inspection-drone-guide-inline-3.webp', alt: `DJI Dock 3, an automatic launch and charging dock for repeat inspections of a substation or other fixed site`, caption: `The DJI Dock 3 launches, lands and recharges an aircraft at a site you inspect often.` } },
      { h2: `Which power line inspection drone should you buy?` },
      { ul: [
        `**Visual inspection of poles, towers and hardware:** the [Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo) at $8,360.`,
        `**Visual and thermal in one aircraft:** the [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248.`,
        `**Hardware checks at the longest zoom range, with a Matrice 350 RTK:** the [Zenmuse H30](/product/dji-zenmuse-h30) at $8,495.`,
        `**Long-range thermal on a Matrice 350 RTK:** the [Zenmuse H30T](/product/dji-zenmuse-h30t) at $17,335. Our [H30T guide](/blog/buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices) compares it with the H30.`,
        `**Exposed sites in rain and dust:** the [Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo) at $14,917.`
      ] },
      { h2: `What a drone cannot do on a power line` },
      { ul: [
        `It cannot replace the line owner's outage tests and electrical procedures. A drone finds where to look.`,
        `A thermal image shows surface temperature, and a line carrying a light load can hide a fault.`,
        `Reflections, sun and wind can create false readings, so confirm doubtful findings with the zoom camera.`,
        `A drone is not a way around access, safety and clearance rules: follow the line owner's requirements.`
      ] },
      `Our guides to [thermal drones in Australia](/blog/thermal-drones-australia-guide) and to [choosing a thermal drone](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) go deeper on the cameras and the aircraft, our [Matrice comparison](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) covers the bigger platforms and our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how they fit into a business. For the buying routes (a complete drone, a payload, a conversion or a dock), see our [drone heat camera guide](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads). If you also inspect solar sites or roofs, see our [solar farm inspection drone guide](/blog/buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices) and our [roof and building inspection drone guide](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices).`,
      { h2: `Spares and related equipment` },
      `Browse the full [DJI Matrice range](/category/enterprise-drones/dji-matrice), the [enterprise accessories](/category/enterprise-drones/enterprise-accessories), the [Zenmuse cameras](/category/cameras-sensors/dji-zenmuse-cameras) and the [thermal cameras](/category/cameras-sensors/thermal-cameras).`,
      { h2: `Get a free quote on a power line inspection drone` },
      `Tell us the lines or sites you inspect, how long each corridor is and whether you need thermal, and we will recommend an aircraft or payload and the spare batteries and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm compatibility and availability before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft or payload we recommend asking for a written quote first, so we confirm the configuration, compatibility and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is the best drone for power line inspection in Australia?`, a: `For most teams the Matrice 4E or Matrice 4T, which carry a 168 mm equivalent tele camera and a laser rangefinder, with thermal on the 4T. If you already own a Matrice 350 RTK, the Zenmuse H30 or H30T adds 34x optical zoom and a rangefinder that measures to 3,000 m.` },
        { q: `How much does a power line inspection drone cost?`, a: `A Matrice 4E Plus Combo is $8,360 and a Matrice 4T Plus Combo is $11,248. The Zenmuse H30 payload is $8,495 and the H30T is $17,335, and they need a compatible Matrice. All prices are in Australian dollars.` },
        { q: `Can a drone find a hot joint on a power line?`, a: `A thermal camera shows a connection that runs hotter than its neighbours under load, which points to a joint worth checking. It shows where to look, and the line owner confirms the fault with its own procedures.` },
        { q: `Can I fly a power line corridor beyond line of sight?`, a: `Not under the standard operating conditions, which require the aircraft to stay in visual line of sight. DJI lists transmission of up to 25 km on the Matrice 4 series, but range is not permission. Check the CASA website for approvals.` },
        { q: `Do I need the line owner's permission to inspect a power line?`, a: `Network owners set their own access, safety and clearance rules, so confirm them with the line owner before you fly or quote. Commercial flying also carries CASA requirements.` }
      ] }
    ],
    targetKeywords: ['power line inspection drone', 'drone for power line inspection', 'powerline inspection drone', 'utility inspection drone', 'substation inspection drone', 'dji zenmuse h30 power line']
  },
  {
    id: 'post-45',
    slug: 'buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone',
    intent: 'transactional',
    title: `Buy a DJI Agras T25P in Australia: Price, Setup Cost and Whether This Spray Drone Suits Your Farm`,
    metaTitle: `DJI Agras T25P Price Australia: Setup Cost Guide`,
    metaDescription: `DJI Agras T25P price in Australia: $17,530. See tank sums, battery and charger costs, what a working kit adds up to and when to step up to a bigger Agras.`,
    subtitle: `What the compact Agras spray drone costs, how many hectares one tank covers, what a working kit adds up to and when a bigger Agras makes more sense.`,
    date: 'November 2026',
    dateISO: '2026-11-18',
    modifiedISO: '2026-11-18',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Agricultural Drones', 'Buying Guide', 'Spraying Drones'],
    excerpt: `The DJI Agras T25P is the compact spray drone most small farms and orchards start with. We set out its price, its published specifications, the tank and battery sums and what a working kit costs.`,
    image: '/images/blog-agras-t25p-guide.webp',
    imageAlt: `DJI Agras T25P spray drone with its DB800 battery and C8000 battery station`,
    relatedProducts: ['dji-agras-t25p', 'dji-agras-db800-intelligent-flight-battery', 'dji-c8000-intelligent-battery-station', 'dji-agras-t50'],
    content: [
      `The DJI Agras T25P is the compact aircraft in the Agras range, built for a single operator to fold, carry and fly. If you have searched for a DJI Agras T25P price in Australia, the useful answer is more than the sticker price: it is what a working kit costs, how much area one tank covers and whether this size suits your property or a bigger Agras is the better buy. This guide sets out the T25P price, its published specifications, the tank and battery sums and the setup cost. You can check the figures on DJI's [Agras T25P specification page](https://ag.dji.com/t25p/specs).`,
      { h2: `DJI Agras T25P at a glance` },
      `The aircraft is listed at $17,530 in Australian dollars. These are the figures DJI publishes.`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Spray tank', '20 L'],
          ['Maximum flow rate', '16 L/min with 2 nozzles, 24 L/min with 4 nozzles'],
          ['Spray width', '4 to 7 m, with the aircraft 3 m above the crop'],
          ['Droplet size', '50 to 500 µm'],
          ['Spreading tank and width', '30 L, 3 to 8 m effective width'],
          ['Maximum spreading rate', '190 kg/min of compound fertiliser'],
          ['Maximum takeoff weight', '53 kg for spraying, 60 kg for spreading'],
          ['Battery', 'DB800, 15,500 mAh'],
          ['Battery charge time', '9 to 12 min from 30% to 95%, with the D6000i generator or the C8000 power supply'],
          ['Obstacle sensing', 'Front and rear phased array radar with a tri-camera vision system, up to 60 m'],
          ['Wind limit', 'Under 6 m/s (Level 3)']
        ]
      } },
      { img: { src: '/images/blog-agras-t25p-guide-inline-1.webp', alt: `DJI Agras T25P foldable agricultural spray drone`, caption: `The Agras T25P folds for transport and is designed for one operator.` } },
      { h2: `Is the T25P the right size for your property?` },
      `The label of the product you apply sets the rate in litres per hectare, so these sums use example rates only. Divide the tank volume by the rate to see the area one 20 L load treats.`,
      { table: {
        head: ['Application rate', 'Area per 20 L tank'],
        rows: [
          ['10 L/ha', '2.0 ha'],
          ['15 L/ha', '1.3 ha'],
          ['20 L/ha', '1.0 ha'],
          ['30 L/ha', '0.7 ha']
        ]
      } },
      `Property size shows where the T25P stops being practical. At 15 L/ha, a 5 ha block needs 75 L of mixed product, a 20 ha paddock needs 300 L and a 50 ha property needs 750 L.`,
      { table: {
        head: ['Area at 15 L/ha', 'Product needed', 'Loads with the T25P (20 L)', 'Loads with the Agras T50 (40 L)'],
        rows: [
          ['5 ha', '75 L', '4', '2'],
          ['20 ha', '300 L', '15', '8'],
          ['50 ha', '750 L', '38', '19']
        ]
      } },
      `At full flow of 24 L/min a 20 L tank empties in about 50 seconds, and DJI lists 9 to 12 minutes to charge one battery, so the day is limited by refills and battery swaps more than by flight time. Plan enough batteries to keep one aircraft working while the others charge.`,
      { h2: `What a T25P setup costs` },
      `The aircraft is only part of the cost. These are the listed prices of the power equipment it uses.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI Agras T25P](/product/dji-agras-t25p)', '$17,530', 'The aircraft'],
          ['[DB800 battery](/product/dji-agras-db800-intelligent-flight-battery)', '$3,190', '15,500 mAh, one per flight pack'],
          ['[C8000 battery station](/product/dji-c8000-intelligent-battery-station)', '$2,310', 'Charges the DB800 in 9 to 12 minutes per DJI']
        ]
      } },
      `Two worked examples show how the total grows. They assume the batteries and the charger are bought separately, so ask what your package already includes, because a package that includes them is cheaper.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Aircraft with two extra batteries and a charger', '[T25P](/product/dji-agras-t25p) $17,530, two [DB800 batteries](/product/dji-agras-db800-intelligent-flight-battery) $6,380 and a [C8000](/product/dji-c8000-intelligent-battery-station) $2,310', '$26,220'],
          ['Aircraft with three extra batteries and a charger', '[T25P](/product/dji-agras-t25p) $17,530, three DB800 batteries $9,570 and a C8000 $2,310', '$29,410']
        ]
      } },
      { img: { src: '/images/blog-agras-t25p-guide-inline-2.webp', alt: `DJI Agras DB800 Intelligent Flight Battery and DJI C8000 Intelligent Battery Station for the Agras T25P`, caption: `The DB800 battery and the C8000 battery station are the power equipment a T25P day depends on.` } },
      `Our guide to [Agras batteries, chargers and power supplies](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) explains how to size the charging side for a larger operation.`,
      { h2: `When to step up from the T25P` },
      `The T25P has the highest aircraft price per litre of tank in the range, but it is the compact, foldable choice for one operator. Larger aircraft cost less per litre and cut the number of loads on a big property.`,
      { table: {
        head: ['Model', 'Price (AUD)', 'Spray tank', 'Aircraft price per litre of tank', 'Loads for 40 ha at 15 L/ha'],
        rows: [
          ['[Agras T25P](/product/dji-agras-t25p)', '$17,530', '20 L', 'about $877', '30'],
          ['[Agras T50](/product/dji-agras-t50)', '$21,999', '40 L', 'about $550', '15'],
          ['[Agras T70P](/product/dji-agras-t70p)', '$20,380', '70 L', 'about $291', '9'],
          ['[Agras T100](/product/dji-agras-t100)', '$30,380', '100 L', 'about $304', '6']
        ]
      } },
      { img: { src: '/images/blog-agras-t25p-guide-inline-3.webp', alt: `DJI Agras T50 and DJI Agras T70P, the larger Agras models above the T25P`, caption: `The Agras T50 and T70P carry 40 L and 70 L tanks for larger properties.` } },
      `Stay with the T25P if you spray small blocks, orchards or scattered paddocks and one person does the work. Step up if you treat tens of hectares in a season and the number of loads and battery swaps becomes the limit. Our [T25P vs T50 vs T100 guide](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices) compares the range in detail. For the mid-size aircraft on its own, see our [DJI Agras T50 price and setup guide](/blog/buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading), and for the 70 L aircraft see our [DJI Agras T70P price and setup guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading). To compare all four Agras sizes, see our [spray drone buying guide](/blog/buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost).`,
      { h2: `What the T25P can spread` },
      `The T25P also spreads granules. DJI lists a 30 L spreading tank, an effective width of 3 to 8 m and a maximum discharge of 190 kg/min for compound fertiliser. The discharge figure is a maximum, not a per-hectare rate, so calibrate the rate for each product on a small block before the main job. Ask us which spreading system fits your aircraft when you request a quote, and read our [spreader drone guide](/blog/buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared) for seed and fertiliser work.`,
      { h2: `Where the T25P is used` },
      `The compact size suits orchards and tree crops, weed control on fence lines and patchy infestations, and pasture work on blocks that a larger machine cannot reach. See our guides to [orchard spray drones](/blog/buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices) and to [drone weed spraying](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost), and our wider [agricultural spraying drones guide](/blog/agricultural-spraying-drones-australia-guide) and [agricultural drones guide](/blog/agricultural-drones-weed-control-seeding-crop-monitoring). DJI lists a wind limit of under 6 m/s, so the forecast decides your spray window, and the product label governs drift.`,
      { h2: `Rules, licences and training` },
      `Spraying with a drone is commercial flying and involves chemical application, which varies by state. At 53 kg maximum takeoff weight for spraying, the T25P is a heavy aircraft by CASA's weight groups, so confirm what that means for your accreditation and operator certificate on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules). You may also need a chemical application licence for your state or territory, and you should keep records of what you apply. Read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss training and set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**One operator on small blocks or orchards:** the [Agras T25P](/product/dji-agras-t25p) with at least two extra batteries and a [C8000](/product/dji-c8000-intelligent-battery-station).`,
        `**A contractor or a larger property:** compare the [Agras T50](/product/dji-agras-t50), [T70P](/product/dji-agras-t70p) and [T100](/product/dji-agras-t100) on price per litre and loads.`,
        `**Tree crops needing fine mist:** see the mist options in our [orchard guide](/blog/buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices).`,
        `**Crop health before you spray:** a [multispectral drone](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices) shows where to treat.`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [spraying drone](/category/spraying-drones/spraying-drones) and [spraying accessory](/category/spraying-drones/spraying-drone-accessories) we supply, and the wider [spraying drones category](/category/spraying-drones).`,
      { h2: `Get a free quote on a DJI Agras T25P` },
      `Tell us the size of your property, the crops or weeds you treat and whether you also want to spread, and we will recommend a setup with the right batteries and charger and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a spray drone we recommend a written quote so we confirm the aircraft, batteries, charging and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI Agras T25P cost in Australia?`, a: `The aircraft is $17,530. With two extra DB800 batteries ($3,190 each) and a C8000 battery station ($2,310) the total is $26,220, if the batteries and charger are bought separately. Ask us what your package includes.` },
        { q: `How many hectares does one T25P tank cover?`, a: `Divide the 20 L tank by the application rate on the product label. At an example rate of 15 L/ha, one tank treats about 1.3 ha, and at 10 L/ha about 2 ha.` },
        { q: `How fast does a DJI Agras T25P battery charge?`, a: `DJI lists 9 to 12 minutes to charge one DB800 battery from 30% to 95% with the D6000i generator or the C8000 power supply.` },
        { q: `Can the DJI Agras T25P spread fertiliser and seed?`, a: `Yes. DJI lists a 30 L spreading tank, a 3 to 8 m effective width and a maximum discharge of 190 kg/min for compound fertiliser. Calibrate the rate for each product, and ask us which spreading system fits.` },
        { q: `What wind can the DJI Agras T25P spray in?`, a: `DJI lists a wind limit of under 6 m/s (Level 3). Spray drift is also governed by the product label, so check the label as well as the forecast.` }
      ] }
    ],
    targetKeywords: ['dji agras t25p', 'dji agras t25p price', 'agras t25p australia', 'small farm spray drone', 'dji t25p spray drone', 'agras t25p battery']
  },
  {
    id: 'post-46',
    slug: 'buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost',
    intent: 'transactional',
    title: `Buy a DJI Mavic 3T in Australia: Price, Combos and Setup Cost for a Portable Thermal Drone`,
    metaTitle: `DJI Mavic 3T Price Australia: Combos and Setup Cost`,
    metaDescription: `DJI Mavic 3T price in Australia from $8,249. Compare the Worry-Free Basic and Plus combos, spare batteries and what the thermal camera adds over the Mavic 3E.`,
    subtitle: `What the portable thermal drone costs, which combo to pick, how it compares with the Matrice 4T and what a working kit adds up to.`,
    date: 'November 2026',
    dateISO: '2026-11-20',
    modifiedISO: '2026-11-20',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Drones', 'Buying Guide', 'Mavic 3T'],
    excerpt: `The DJI Mavic 3T is the lowest-cost current thermal drone in our range. We set out its price, its published specifications, the two combos and what a working kit costs.`,
    image: '/images/blog-mavic-3t-guide.webp',
    imageAlt: `DJI Mavic 3 Thermal drone shown three ways, the portable thermal drone from DJI Enterprise`,
    relatedProducts: ['dji-mavic-3t-worry-free-basic-combo', 'dji-mavic-3t-worry-free-plus-combo', 'dji-mavic-3-enterprise-battery-kit', 'dji-matrice-4t-plus-combo'],
    content: [
      `The DJI Mavic 3T is the portable thermal drone in the DJI Enterprise range: a folding aircraft of 920 g that carries a thermal camera, a wide camera and a zoom camera. If you have searched for a DJI Mavic 3T price in Australia, the useful answer is more than the sticker price. It is which combo to buy, what the thermal camera adds over the visual Mavic 3 Enterprise, how it compares with the Matrice 4T and what a working kit costs. You can check the figures on DJI's [Mavic 3 Enterprise series specification page](https://enterprise.dji.com/mavic-3-enterprise/specs). For the visual Mavic 3E, see our [DJI Mavic 3 Enterprise price guide](/blog/buy-dji-mavic-3-enterprise-australia-price-worry-free-combos-rtk-mavic-3e-vs-3t-vs-3m).`,
      { h2: `DJI Mavic 3T at a glance` },
      `The Mavic 3T Worry-Free Basic Combo is $8,249 in Australian dollars. These are the figures DJI publishes.`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Thermal camera', '640 by 512, 12 µm pixel pitch, 8 to 14 µm spectral band'],
          ['Thermal sensitivity', '50 mK or better'],
          ['Thermal field of view', '61° diagonal'],
          ['Temperature range', '-20 to 150°C in high gain, 0 to 500°C in low gain'],
          ['Temperature accuracy', '±2°C or ±2%'],
          ['Thermal photo format', 'R-JPEG, 16-bit, with radiometric data'],
          ['Wide camera', '1/2-inch CMOS, 48 MP (8000 by 6000)'],
          ['Tele camera', '1/2-inch CMOS, 12 MP, 162 mm equivalent, 56x hybrid zoom'],
          ['Maximum flight time', '45 min'],
          ['Maximum wind', '12 m/s, takeoff and landing only'],
          ['Operating temperature', '-10 to 40°C'],
          ['Weight', '920 g, with a maximum takeoff weight of 1,050 g'],
          ['Video transmission', 'Up to 15 km (FCC) or 8 km (CE), unobstructed']
        ]
      } },
      { img: { src: '/images/blog-mavic-3t-guide-inline-1.webp', alt: `DJI Mavic 3T Worry-Free Basic Combo, a folding thermal drone with a wide, zoom and thermal camera`, caption: `The Mavic 3T folds small, which suits a pilot who works out of a car.` } },
      { h2: `Mavic 3T combos and prices` },
      `These are current listed prices in Australian dollars.`,
      { table: {
        head: ['Product', 'What it is', 'Price (AUD)'],
        rows: [
          ['[DJI Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', 'The aircraft with Care Enterprise Basic', '$8,249'],
          ['[DJI Mavic 3T Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo)', 'The same aircraft with Care Enterprise Plus', '$10,679'],
          ['[DJI Mavic 3 Enterprise Battery Kit](/product/dji-mavic-3-enterprise-battery-kit)', 'Spare batteries for a longer day', '$990'],
          ['[Mavic 3 Series Intelligent Flight Battery](/product/dji-mavic-3-series-intelligent-flight-battery)', 'A single spare battery', '$219'],
          ['[Mavic 3 Series 100W Battery Charging Hub](/product/dji-mavic-3-series-100w-battery-charging-hub)', 'Charges several batteries together', '$119'],
          ['[Mavic 3 Series Low-Noise Propellers](/product/dji-mavic-3-series-low-noise-propellers)', 'Spare propellers', '$29'],
          ['[DJI Mavic 3 Enterprise](/product/dji-mavic-3-enterprise)', 'The visual version, with no thermal camera', '$6,049']
        ]
      } },
      `The Plus combo costs $2,430 more than the Basic combo for the higher level of Care Enterprise cover. Compare the terms of each level on the product pages before you decide, especially if the aircraft will be used heavily or by several crews. For handheld and payload options, see our [thermal imaging camera price guide](/blog/buy-thermal-imaging-camera-australia-flir-vs-dji-thermal-cameras).`,
      { h2: `What the thermal camera adds` },
      `The Mavic 3 Enterprise and the Mavic 3T share a folding airframe, so the price gap is the cost of the thermal camera. At our listed prices the Mavic 3T is $2,200 above the visual aircraft ($8,249 against $6,049). The thermal camera is what lets you measure heat: the Mavic 3T, Matrice 4T and Matrice 30T measure temperature with a spot meter and an area tool, and the R-JPEG photos carry temperature data so you can measure an area after the flight and not only see it. If your clients ask how hot, or where the warm spot is, the thermal camera pays for itself. If they ask only what a roof or a fence looks like, the visual aircraft is enough. Our [roof and building inspection guide](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices) sets out when thermal is worth the cost.`,
      { h2: `Mavic 3T or Matrice 4T?` },
      `The Matrice 4T is the larger thermal aircraft. This table sets the two side by side from the DJI specification pages and our listed prices.`,
      { table: {
        head: ['', 'Mavic 3T', 'Matrice 4T'],
        rows: [
          ['Thermal camera', '640 by 512', '640 by 512, with 1280 by 1024 super resolution'],
          ['Thermal field of view', '61° diagonal', '45° diagonal'],
          ['Zoom', '56x hybrid zoom', '112x hybrid zoom'],
          ['Maximum flight time', '45 min', '49 min'],
          ['Weight', '920 g', '1,219 g'],
          ['Price', '$8,249 (Worry-Free Basic Combo)', '$11,248 (Plus Combo)']
        ]
      } },
      `The Mavic 3T has the wider thermal view, which covers more ground in each frame, and it is $2,999 cheaper than the Matrice 4T Plus Combo. The Matrice 4T has the narrower view with the super-resolution mode, the longer zoom and four more minutes of flight. For a first thermal drone, a single site or a pilot who needs to travel light, the Mavic 3T is the sensible start. Our [thermal drone comparison](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) covers the Matrice 30T as well, and our [DJI Matrice 4T price and setup guide](/blog/buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost) sets out the 4T on its own.`,
      { img: { src: '/images/blog-mavic-3t-guide-inline-2.webp', alt: `DJI Mavic 3 Thermal and DJI Matrice 4 Thermal side by side, the portable and the larger thermal aircraft`, caption: `The Mavic 3T (left) is the lightest thermal aircraft in the range; the Matrice 4T is larger, with longer zoom.` } },
      { h2: `What a Mavic 3T setup costs` },
      `Three worked examples from current listed prices show the range. A battery kit matters on any job longer than one flight, so we include it.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Starter thermal drone', '[Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', '$8,249'],
          ['Starter with spare batteries', 'The Basic combo $8,249 and a [Mavic 3 Enterprise Battery Kit](/product/dji-mavic-3-enterprise-battery-kit) $990', '$9,239'],
          ['Plus cover with spare batteries', '[Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo) $10,679 and the same battery kit $990', '$11,669']
        ]
      } },
      `Check on the product pages what each combo already contains, because a combo that includes extra batteries or cover changes the real cost of a day in the field. DJI rates a battery at 45 minutes, so two hours of rated flying needs three batteries before you allow a landing reserve.`,
      { img: { src: '/images/blog-mavic-3t-guide-inline-3.webp', alt: `DJI Mavic 3T Worry-Free Plus Combo and DJI Mavic 3 Enterprise Battery Kit for a longer day of thermal flying`, caption: `The Plus combo adds the higher cover level, and a battery kit adds flying time.` } },
      { h2: `What people use the Mavic 3T for` },
      { table: {
        head: ['Job', 'Why the Mavic 3T suits it', 'Guide'],
        rows: [
          ['Solar panel inspection', 'Radiometric photos and a spot meter to find hot cells and connections', '[Solar farm inspection drone guide](/blog/buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices)'],
          ['Roofs and buildings', 'A thermal view for insulation and heat loss, with a 162 mm equivalent tele camera for detail', '[Roof inspection drone guide](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices)'],
          ['Livestock and strays', 'Folds small and checks paddocks without a ute', '[Livestock thermal drone guide](/blog/buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices)'],
          ['Search and rescue', 'Shows a person against a cooler background', '[Search and rescue drone guide](/blog/buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices)'],
          ['Power lines', 'Shows hot connections; the Matrice 4 adds a laser rangefinder', '[Power line inspection drone guide](/blog/buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices)']
        ]
      } },
      { h2: `Limits to know before you buy` },
      { ul: [
        `The Mavic 3T lists no ingress protection rating on the DJI specification page, so rain and dust are a risk. For wet or dusty sites compare the IP55 [Matrice 30T](/product/matrice-30t-worry-free-basic-combo) at $14,917.`,
        `DJI lists 12 m/s, about 43 km/h, for takeoff and landing only, and -10 to 40°C as the operating range. Hot Australian days can pass that ceiling.`,
        `Thermal shows surface temperature differences, not the cause. Findings are confirmed on the ground, and reflections from glass, bare metal and wet surfaces can look like hot spots.`,
        `A thermal flight in strong sun or wind gives weaker contrast. Our guide to [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained) explains what the resolution and sensitivity figures mean.`
      ] },
      `For the full range of buying routes (a complete drone, a payload, a conversion or a dock), see our [drone heat camera guide](/blog/buy-drone-heat-camera-australia-thermal-drones-payloads), and for how the aircraft fit into a business read our [enterprise drone guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) and our [thermal drones guide](/blog/thermal-drones-australia-guide).`,
      { h2: `Rules and training` },
      `Flying a thermal drone for a client is commercial work. CASA standard operating conditions say to fly no higher than 120 m, keep the aircraft in visual line of sight, stay at least 30 m from other people and fly in daylight, so check the CASA website before you plan a survey at dusk. Confirm what applies to your operation on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), and read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Which Mavic 3T combo should you buy?` },
      { ul: [
        `**A first thermal drone or a single site:** the [Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo) at $8,249, with a [battery kit](/product/dji-mavic-3-enterprise-battery-kit) at $990.`,
        `**Heavy use or several crews:** the [Worry-Free Plus Combo](/product/dji-mavic-3t-worry-free-plus-combo) at $10,679.`,
        `**Visual work only:** the [Mavic 3 Enterprise](/product/dji-mavic-3-enterprise) at $6,049.`,
        `**Longer zoom and flight time:** the [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248.`
      ] },
      { h2: `Spares and related equipment` },
      `Browse the [Mavic 3 Enterprise aircraft](/category/enterprise-drones/dji-mavic-3-enterprise), the [enterprise accessories](/category/enterprise-drones/enterprise-accessories), the full [DJI Matrice range](/category/enterprise-drones/dji-matrice) and the [thermal cameras](/category/cameras-sensors/thermal-cameras).`,
      { h2: `Get a free quote on a DJI Mavic 3T` },
      `Tell us the work you want to do, the sites you fly and how many batteries you need, and we will recommend a combo and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we recommend asking for a written quote first, so we confirm the configuration, availability and delivery before you pay: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI Mavic 3T cost in Australia?`, a: `The Mavic 3T Worry-Free Basic Combo is $8,249 and the Worry-Free Plus Combo is $10,679. A Mavic 3 Enterprise Battery Kit is $990. All prices are in Australian dollars.` },
        { q: `What is the difference between the Mavic 3T and the Mavic 3 Enterprise?`, a: `The Mavic 3T adds a 640 by 512 thermal camera and has a 1/2-inch 48 MP wide camera, while the Mavic 3 Enterprise has a 4/3 20 MP mechanical-shutter wide camera and no thermal camera. At our prices the Mavic 3T is $2,200 higher.` },
        { q: `What thermal resolution does the Mavic 3T have?`, a: `DJI lists 640 by 512 with a 12 µm pixel pitch, 50 mK or better sensitivity and a 61° diagonal field of view. Photos are saved as radiometric R-JPEG files.` },
        { q: `How long does the Mavic 3T fly?`, a: `DJI lists a maximum flight time of 45 minutes with no wind, so plan on less in the field. Two hours of rated flying needs three batteries before a landing reserve.` },
        { q: `Is the Mavic 3T waterproof?`, a: `The DJI specification page lists no ingress protection rating, so treat it as not rain-proof. For wet or dusty sites compare the IP55 Matrice 30T.` }
      ] }
    ],
    targetKeywords: ['dji mavic 3t', 'mavic 3t price', 'mavic 3 thermal australia', 'dji mavic 3 thermal', 'mavic 3t worry free combo', 'portable thermal drone']
  },
  {
    id: 'post-47',
    slug: 'buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading',
    intent: 'transactional',
    title: `Buy a DJI Agras T50 in Australia: Price, Setup Cost, Batteries and Spreading Options`,
    metaTitle: `DJI Agras T50 Price Australia: Setup Cost Guide`,
    metaDescription: `DJI Agras T50 price in Australia: $21,999. See tank sums, battery and charger costs, spreading and sprinkler add-ons and what a working kit adds up to.`,
    subtitle: `What the mid-size Agras costs, how many hectares one tank covers, what a working kit adds up to and how it compares with the T25P and the bigger Agras models.`,
    date: 'November 2026',
    dateISO: '2026-11-20',
    modifiedISO: '2026-11-20',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Agricultural Drones', 'Buying Guide', 'Spraying Drones'],
    excerpt: `The DJI Agras T50 carries a 40 L tank for spraying and a 75 L tank for spreading. We set out its price, its published specifications, the tank and battery sums and what a working kit costs.`,
    image: '/images/blog-agras-t50-guide.webp',
    imageAlt: `DJI Agras T50 spray drone with its DB1560 battery and C10000 power supply`,
    relatedProducts: ['dji-agras-t50', 'dji-agras-db1560-intelligent-flight-battery', 'dji-c10000-intelligent-power-supply', 'dji-agras-t50-spreading-system'],
    content: [
      `The DJI Agras T50 is the mid-size aircraft in the Agras range: it carries twice the spray tank of the T25P and costs less per litre of tank. If you have searched for a DJI Agras T50 price in Australia, the useful answer is more than the sticker price: it is what a working kit costs, how much area one tank covers and whether the T50 is the right size for your property. This guide sets out the T50 price, its published specifications, the tank and battery sums, the spreading and sprinkler add-ons and the setup cost. You can check the figures on DJI's [Agras T50 specification page](https://ag.dji.com/t50/specs).`,
      { h2: `DJI Agras T50 at a glance` },
      `The aircraft is listed at $21,999 in Australian dollars. These are the figures DJI publishes.`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Spray tank', '40 L'],
          ['Maximum flow rate', '16 L/min with 2 sprinklers, 24 L/min with 4 sprinklers (up to 12 L/min per pump)'],
          ['Spray width', '4 to 11 m, with the aircraft 3 m above the crop'],
          ['Droplet size', '50 to 500 µm'],
          ['Spreading tank and width', '75 L (50 kg internal load), 8 m spread width'],
          ['Maximum takeoff weight', '92 kg for spraying and 103 kg for spreading, at sea level'],
          ['Battery', 'DB1560, 30,000 mAh, 52.22 V nominal, about 12.1 kg'],
          ['Battery charge time', '9 to 12 min with the C10000 power supply'],
          ['Radar', 'Forward and rear phased array radar; terrain-follow height 1 to 50 m, obstacle sensing 1 to 50 m, safe distance 2.5 m'],
          ['Wind limit', '6 m/s']
        ]
      } },
      { img: { src: '/images/blog-agras-t50-guide-inline-1.webp', alt: `DJI Agras T50 agricultural spray drone`, caption: `The Agras T50 carries a 40 L spray tank or a 75 L spreading tank.` } },
      { h2: `Is the T50 the right size for your property?` },
      `The label of the product you apply sets the rate in litres per hectare, so these sums use example rates only. Divide the tank volume by the rate to see the area one 40 L load treats.`,
      { table: {
        head: ['Application rate', 'Area per 40 L tank'],
        rows: [
          ['10 L/ha', '4.0 ha'],
          ['15 L/ha', '2.7 ha'],
          ['20 L/ha', '2.0 ha'],
          ['30 L/ha', '1.3 ha']
        ]
      } },
      `Property size shows how the Agras models compare. At 15 L/ha, a 20 ha paddock needs 300 L of mixed product, a 50 ha property needs 750 L and a 100 ha property needs 1,500 L. This table counts the loads each aircraft needs.`,
      { table: {
        head: ['Area at 15 L/ha', 'Product needed', 'T25P (20 L)', 'T50 (40 L)', 'T70P (70 L)', 'T100 (100 L)'],
        rows: [
          ['20 ha', '300 L', '15 loads', '8 loads', '5 loads', '3 loads'],
          ['50 ha', '750 L', '38 loads', '19 loads', '11 loads', '8 loads'],
          ['100 ha', '1,500 L', '75 loads', '38 loads', '22 loads', '15 loads']
        ]
      } },
      `At full flow of 24 L/min a 40 L tank empties in about 100 seconds, and DJI lists 9 to 12 minutes to charge one battery. The day is limited by refills and battery swaps more than by flight time, so plan enough batteries to keep one aircraft working while the others charge.`,
      { h2: `What a T50 setup costs` },
      `The aircraft is only part of the cost. These are the listed prices of the equipment it uses.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI Agras T50](/product/dji-agras-t50)', '$21,999', 'The aircraft'],
          ['[DB1560 battery](/product/dji-agras-db1560-intelligent-flight-battery)', '$3,850', '30,000 mAh, about 1.57 kWh'],
          ['[C10000 power supply](/product/dji-c10000-intelligent-power-supply)', '$2,310', 'Charges the DB1560 in 9 to 12 minutes per DJI'],
          ['[T50 Spreading System](/product/dji-agras-t50-spreading-system)', '$2,200', 'For seed and granular fertiliser'],
          ['[T50 Atomized Sprinkler Package](/product/dji-agras-t50-atomized-sprinkler-package)', '$1,100', 'For fine-droplet spraying']
        ]
      } },
      `The 1.57 kWh figure is calculated from the DJI capacity and voltage (30 Ah at 52.22 V). Two worked examples show how the total grows. They assume the batteries and the charger are bought separately, so ask what your package already includes, because a package that includes them is cheaper.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Aircraft with two batteries and a charger', '[T50](/product/dji-agras-t50) $21,999, two [DB1560 batteries](/product/dji-agras-db1560-intelligent-flight-battery) $7,700 and a [C10000](/product/dji-c10000-intelligent-power-supply) $2,310', '$32,009'],
          ['Aircraft with three batteries and a charger', '[T50](/product/dji-agras-t50) $21,999, three DB1560 batteries $11,550 and a C10000 $2,310', '$35,859'],
          ['The same kit with spreading and sprinkler options', 'The three-battery kit plus the [Spreading System](/product/dji-agras-t50-spreading-system) $2,200 and the [Atomized Sprinkler Package](/product/dji-agras-t50-atomized-sprinkler-package) $1,100', '$39,159']
        ]
      } },
      { img: { src: '/images/blog-agras-t50-guide-inline-2.webp', alt: `DJI Agras DB1560 Intelligent Flight Battery and DJI C10000 Intelligent Power Supply for the Agras T50`, caption: `The DB1560 battery and the C10000 power supply are the power equipment a T50 day depends on.` } },
      `For comparison, the three-battery T25P kit with a charger is $29,410, so the T50 kit costs $6,449 more for twice the spray tank and about twice the battery capacity. Our guide to [Agras batteries, chargers and power supplies](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) explains how to size the charging side for a larger operation.`,
      { h2: `Spreading and sprinkler options` },
      `The T50 spreads as well as sprays. DJI lists a 75 L spreading tank with a 50 kg internal load and an 8 m spread width. The [T50 Spreading System](/product/dji-agras-t50-spreading-system) at $2,200 fits seed and granular fertiliser work, and DJI does not list a per-hectare rate, so calibrate the rate for each product on a small block before the main job. The [T50 Atomized Sprinkler Package](/product/dji-agras-t50-atomized-sprinkler-package) at $1,100 adds fine-droplet spraying, which suits tree crops and orchards. Read our [spreader drone guide](/blog/buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared) and our [orchard spray drone guide](/blog/buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices) before you choose.`,
      { h2: `T50 or a different Agras?` },
      `The T50 sits between the compact T25P and the larger T70P and T100. This table compares the aircraft prices and the spray tanks.`,
      { table: {
        head: ['Model', 'Price (AUD)', 'Spray tank', 'Aircraft price per litre of tank'],
        rows: [
          ['[Agras T25P](/product/dji-agras-t25p)', '$17,530', '20 L', 'about $877'],
          ['[Agras T50](/product/dji-agras-t50)', '$21,999', '40 L', 'about $550'],
          ['[Agras T70P](/product/dji-agras-t70p)', '$20,380', '70 L', 'about $291'],
          ['[Agras T100](/product/dji-agras-t100)', '$30,380', '100 L', 'about $304']
        ]
      } },
      { img: { src: '/images/blog-agras-t50-guide-inline-3.webp', alt: `DJI Agras T50 Spreading System and DJI Agras T50 Atomized Sprinkler Package, the two add-ons for the Agras T50`, caption: `The spreading system and the atomized sprinkler package extend the T50 beyond standard spraying.` } },
      `The T50 costs less per litre than the T25P, but on our listed prices the T70P gives more tank for less money, so price the T70P and T100 before you commit if you treat large areas. Stay with the T50 if you spray tens of hectares a season and want a manageable aircraft. Our [T25P vs T50 vs T100 guide](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices) compares the range in detail, and our [T25P guide](/blog/buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone) covers the compact aircraft on its own.`,
      { h2: `Where the T50 is used` },
      `The T50 is used for weed control across paddocks and fence lines, crop and pasture spraying, orchard work with the sprinkler package and spreading of seed and fertiliser. See our guides to [drone weed spraying](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost), the wider [agricultural spraying drones guide](/blog/agricultural-spraying-drones-australia-guide) and the [agricultural drones guide](/blog/agricultural-drones-weed-control-seeding-crop-monitoring). DJI lists a wind limit of 6 m/s, so the forecast decides your spray window, and the product label governs drift.`,
      { h2: `Rules, licences and training` },
      `Spraying with a drone is commercial flying and involves chemical application, which varies by state. At 92 kg maximum takeoff weight for spraying, the T50 is a heavy aircraft by CASA's weight groups, so confirm what that means for your accreditation and operator certificate on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules). You may also need a chemical application licence for your state or territory, and you should keep records of what you apply. Read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss training and set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**Spraying tens of hectares with one aircraft:** the [Agras T50](/product/dji-agras-t50) with at least two [DB1560 batteries](/product/dji-agras-db1560-intelligent-flight-battery) and a [C10000](/product/dji-c10000-intelligent-power-supply).`,
        `**Seed and fertiliser work as well:** add the [T50 Spreading System](/product/dji-agras-t50-spreading-system).`,
        `**Orchards and tree crops:** add the [Atomized Sprinkler Package](/product/dji-agras-t50-atomized-sprinkler-package).`,
        `**Small blocks and a single operator:** consider the [Agras T25P](/product/dji-agras-t25p).`,
        `**Large areas:** compare the [Agras T70P](/product/dji-agras-t70p), set out in our [T70P price and setup guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading), and the [T100](/product/dji-agras-t100), covered in our [T100 price and setup guide](/blog/buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading). Our [spray drone buying guide](/blog/buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost) compares all four Agras sizes.`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [spraying drone](/category/spraying-drones/spraying-drones) and [spraying accessory](/category/spraying-drones/spraying-drone-accessories) we supply, and the wider [spraying drones category](/category/spraying-drones). A [multispectral drone](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices) shows where to treat before you spray.`,
      { h2: `Get a free quote on a DJI Agras T50` },
      `Tell us the size of your property, the crops or weeds you treat and whether you also want to spread, and we will recommend a setup with the right batteries and charger and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a spray drone we recommend a written quote so we confirm the aircraft, batteries, charging and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI Agras T50 cost in Australia?`, a: `The aircraft is $21,999. With two DB1560 batteries ($3,850 each) and a C10000 power supply ($2,310) the total is $32,009, if the batteries and charger are bought separately. Ask us what your package includes.` },
        { q: `How many hectares does one T50 tank cover?`, a: `Divide the 40 L tank by the application rate on the product label. At an example rate of 15 L/ha, one tank treats about 2.7 ha, and at 10 L/ha about 4 ha.` },
        { q: `How fast does a DJI Agras T50 battery charge?`, a: `DJI lists 9 to 12 minutes to fully charge one DB1560 battery with the C10000 Intelligent Power Supply.` },
        { q: `Can the DJI Agras T50 spread seed and fertiliser?`, a: `Yes. DJI lists a 75 L spreading tank with a 50 kg internal load and an 8 m spread width. The T50 Spreading System is $2,200, and the rate should be calibrated for each product.` },
        { q: `What wind can the DJI Agras T50 spray in?`, a: `DJI lists a maximum wind resistance of 6 m/s. Spray drift is also governed by the product label, so check the label as well as the forecast.` }
      ] }
    ],
    targetKeywords: ['dji agras t50', 'dji agras t50 price', 'agras t50 australia', 'dji t50 spray drone', 'agras t50 battery', 'agras t50 spreading system']
  },
  {
    id: 'post-48',
    slug: 'buy-livox-lidar-australia-avia-2-vs-avia-tele-15-mid-70-mid-360s-prices',
    intent: 'transactional',
    title: `Buy a Livox LiDAR in Australia: Avia 2 vs Avia, TELE-15, Mid-70 and Mid-360S Compared by Price`,
    metaTitle: `Livox Avia 2 Price Australia: Avia, TELE-15 Compared`,
    metaDescription: `Livox Avia 2 price in Australia: $4,720. Compare it with the Avia, TELE-15, Mid-70 and Mid-360S by range, weight and power, with costs for 1, 5 and 10 units.`,
    subtitle: `What each Livox sensor costs, what the Avia 2 changes from the Avia and TELE-15, and how to order one unit for development or a quantity for production.`,
    date: 'November 2026',
    dateISO: '2026-11-24',
    modifiedISO: '2026-11-24',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['LiDAR', 'Buying Guide', 'Enterprise Drones'],
    excerpt: `The Livox Avia 2 is $4,720 and reaches 800 m or more in Focus mode, but it is about three times heavier than the Avia and draws 50 W. We compare all five Livox sensors and cost one unit or ten.`,
    image: '/images/blog-livox-lidar-guide.webp',
    imageAlt: `Livox Avia 2, Livox Avia and Livox TELE-15 LiDAR sensors`,
    relatedProducts: ['livox-avia-2-lidar', 'livox-avia-lidar', 'livox-tele-15-lidar', 'livox-mid-360s-lidar'],
    content: [
      `The Livox Avia 2 is listed at $4,720 in Australian dollars, and it is the most expensive of the five Livox LiDAR sensors we supply. If you have searched for a Livox Avia 2 price in Australia, or you are deciding whether to move an existing design from the Avia or the TELE-15, the useful answer is a comparison of the published specifications. The Avia 2 reaches much further and has a wider view, but it is also about three times heavier and draws about 50 W, so it is not a drop-in swap. This guide sets out the figures Livox publishes for all five sensors, what changes between the Avia and the Avia 2, what the sensors cost from one unit to ten and how to order a single unit for development or a quantity for production.`,
      { h2: `Livox LiDAR sensors compared` },
      `All five sensors are bare sensors for developers and integrators who build their own payloads, robots or fixed installations. They are not complete survey systems. These are the figures Livox publishes, in order of price. Detection range is quoted at the reflectivity Livox states for each sensor, so compare the reflectivity as well as the distance.`,
      { table: {
        head: ['Sensor', 'Price (AUD)', 'Detection range', 'Field of view', 'Point rate'],
        rows: [
          ['[Livox Mid-360S](/product/livox-mid-360s-lidar)', '$899', '40 m at 10% reflectivity (typical), 100 m cut-off', '360° horizontal, -7° to 52° vertical', '200,000 points/s'],
          ['[Livox Mid-70](/product/livox-mid-70-lidar)', '$1,699', '90 m at 10%, 130 m at 20%, 260 m at 80%', '70.4° circular', '100,000 points/s (200,000 dual return)'],
          ['[Livox TELE-15](/product/livox-tele-15-lidar)', '$2,099', '320 m at 10%, 500 m at 50%', '14.5° × 16.2°', '240,000 points/s (480,000 dual return)'],
          ['[Livox Avia](/product/livox-avia-lidar)', '$2,499', '190 m at 10%, 230 m at 20%, 320 m at 80% (in 100 klx daylight)', '70.4° × 77.2° non-repetitive, 70.4° × 4.5° repetitive line', '240,000 points/s (720,000 triple return)'],
          ['[Livox Avia 2](/product/livox-avia-2-lidar)', '$4,720', 'Normal mode 400 m at 5%; Focus mode 800 m or more at 10%', 'Normal 80° × 80°, Focus 15° × 15°', 'Normal 350,000, Focus 100,000 points/s']
        ]
      } },
      `Size, power and protection matter as much as range once the sensor goes on a mount, so this second table sets them side by side.`,
      { table: {
        head: ['Sensor', 'Weight', 'Power', 'Supply voltage', 'Protection'],
        rows: [
          ['Mid-360S', '265 g', '6.5 W', '9 to 27 V DC', 'IP67'],
          ['Mid-70', '580 g', '8 W average', '10 to 15 V DC (9 to 30 V with Converter 2.0)', 'IP67'],
          ['TELE-15', '1,500 g without the self-dissipation module, 1,600 g with it', '12 W typical', '10 to 15 V DC (9 to 30 V with Converter 2.0)', 'IP67'],
          ['Avia', '498 g without cables', '8 to 9 W (16 W at startup)', '10 to 15 V DC (9 to 30 V with Converter 2.0)', 'IP67'],
          ['Avia 2', '1.5 kg or less without the fan, 1.8 kg or less with it', '50 W steady, 55 W at startup', '9 to 27 V DC', 'IP66']
        ]
      } },
      `The figures come from Livox's specification pages for the [Avia 2](https://www.livoxtech.com/avia-2/specs), [Avia](https://www.livoxtech.com/avia/specs), [TELE-15](https://www.livoxtech.com/tele-15/specs), [Mid-70](https://www.livoxtech.com/mid-70/specs) and [Mid-360S](https://www.livoxtech.com/mid-360s/specs). Livox measures range and precision in controlled conditions, so results in the field vary.`,
      { img: { src: '/images/blog-livox-lidar-guide-inline-1.webp', alt: `Livox Avia 2 ultra-long-range LiDAR sensor`, caption: `The Livox Avia 2 uses a 1535 nm laser and offers Normal and Focus modes.` } },
      { h2: `Livox Avia 2: what the specifications say` },
      `Livox describes the Avia 2 as an ultra-long-range sensor built around a 1535 nm laser, which sits in the eye-safe band and is rated Class 1. These are the published figures.`,
      { ul: [
        `**Range:** in Normal mode, 400 m at 5% reflectivity, which Livox says is equivalent to about 600 m at 10%, with a 400 m cut-off. In Focus mode, 800 m or more at 10% reflectivity, with a 1,000 m cut-off measured on a 20% target.`,
        `**Two fields of view:** 80° × 80° in Normal mode for coverage and 15° × 15° in Focus mode for reach.`,
        `**Point rate:** 350,000 points a second in Normal mode and 100,000 in Focus mode, with strongest, first and dual return modes.`,
        `**Precision:** range precision of 4 cm or better (1σ) from 5 to 400 m and 6 cm or better from 400 to 700 m, with angular precision of 0.02° or better.`,
        `**Small beam:** a 0.25 × 0.25 mrad beam divergence, which Livox calculates as a 2.5 cm spot at 100 m, so thin objects such as wires and branches show up at distance.`,
        `**Weather and environment:** a rain and fog noise removal algorithm (Livox says the rain function is designed for light to medium rain), IP66 protection and an operating range of -20 °C to 65 °C.`,
        `**Interfaces:** 100 Mbps Ethernet, GPS (PPS and GPRMC), PTP and NTP time synchronisation, a built-in IMU and a 9 to 27 V DC supply.`
      ] },
      `Livox lists power line security, wayside condition maintenance, bulk material volume measurement and waterways as application scenarios for the Avia 2.`,
      { h2: `Moving from the Avia or TELE-15 to the Avia 2: what changes` },
      `If an existing design uses the Avia or the TELE-15, the Avia 2 is a larger step than the name suggests. This table sets the published Avia and Avia 2 figures side by side.`,
      { table: {
        head: ['Item', 'Livox Avia', 'Livox Avia 2'],
        rows: [
          ['Laser', '905 nm', '1535 nm'],
          ['Detection range', '190 m at 10% reflectivity (100 klx)', '400 m at 5% (Normal), 800 m or more at 10% (Focus)'],
          ['Field of view', '70.4° × 77.2° non-repetitive, 70.4° × 4.5° repetitive line', '80° × 80° Normal, 15° × 15° Focus'],
          ['Point rate', '240,000 points/s', '350,000 points/s Normal, 100,000 Focus'],
          ['Returns', 'Up to triple', 'Strongest, first or dual'],
          ['Weight', '498 g', '1.5 kg or less (1.8 kg or less with fan)'],
          ['Dimensions', '91 × 61.2 × 64.8 mm', '146 × 113 × 103 mm without fan, 146 × 113 × 139 mm with fan'],
          ['Power', '8 to 9 W', '50 W steady, 55 W at startup'],
          ['Supply voltage', '10 to 15 V DC', '9 to 27 V DC'],
          ['Protection', 'IP67', 'IP66'],
          ['Data', '100 Mbps Ethernet', '100 Mbps Ethernet']
        ]
      } },
      `Three things need planning before you order. **Weight:** the Avia 2 is about three times the weight of the Avia (1.5 kg against 498 g, or 3.6 times with the 1.8 kg fan version, both calculated), so check the mount and the payload limit of whatever carries it. **Power:** a 30-minute run uses about 25 Wh at the Avia 2's steady 50 W and about 4.5 Wh at the Avia's 9 W (both calculated), and the supply must also cope with the 55 W startup figure. **Size and cooling:** the housing is larger and the fan version is taller, so the mounting footprint changes. The TELE-15 is closer to the Avia 2 in weight at 1.5 to 1.6 kg, but its 12 W typical power is still far below the Avia 2's 50 W, so the same checks apply.`,
      `Because the supply range, size and mounting differ, we suggest buying one Avia 2 for development first and ordering a production quantity once your design works with it. Send us your interface and mounting requirements when you ask for a quote and we will check them against the published specifications before you pay.`,
      { img: { src: '/images/blog-livox-lidar-guide-inline-2.webp', alt: `Livox Avia and Livox TELE-15 LiDAR sensors`, caption: `The Livox Avia and TELE-15 are the sensors most designs start from before moving to the Avia 2.` } },
      { h2: `What the sensors cost from one unit to ten` },
      `These totals are calculated from the listed prices, before any quantity pricing. If you plan to buy five or ten, ask for a quote rather than assuming the list price.`,
      { table: {
        head: ['Sensor', '1 unit', '5 units', '10 units'],
        rows: [
          ['[Livox Mid-360S](/product/livox-mid-360s-lidar)', '$899', '$4,495', '$8,990'],
          ['[Livox Mid-70](/product/livox-mid-70-lidar)', '$1,699', '$8,495', '$16,990'],
          ['[Livox TELE-15](/product/livox-tele-15-lidar)', '$2,099', '$10,495', '$20,990'],
          ['[Livox Avia](/product/livox-avia-lidar)', '$2,499', '$12,495', '$24,990'],
          ['[Livox Avia 2](/product/livox-avia-2-lidar)', '$4,720', '$23,600', '$47,200']
        ]
      } },
      `The Avia 2 costs $2,221 more than the Avia, about 1.9 times the price (calculated). What that buys is range, a wider view and a higher point rate. If your application works within the Avia's 190 to 320 m, the Avia at $2,499 may already do the job at lower weight and power.`,
      { h2: `Which Livox sensor suits which job` },
      { ul: [
        `**Long reach over wide areas:** the [Avia 2](/product/livox-avia-2-lidar), with its Focus mode and 1,000 m cut-off, for corridors, waterways and large stockpiles.`,
        `**Compact payloads at lower weight:** the [Avia](/product/livox-avia-lidar) at 498 g, with the repetitive line scanning mode Livox suggests for mapping fields, forests and slopes.`,
        `**Long range in a narrow view:** the [TELE-15](/product/livox-tele-15-lidar), with a 14.5° × 16.2° view and 320 m at 10% reflectivity.`,
        `**A wide circular view at modest cost:** the [Mid-70](/product/livox-mid-70-lidar), with a 70.4° circular view at 580 g.`,
        `**All-round perception for robots and short-range mapping:** the [Mid-360S](/product/livox-mid-360s-lidar), a 360° horizontal view at 265 g and the lowest price in the range.`
      ] },
      { img: { src: '/images/blog-livox-lidar-guide-inline-3.webp', alt: `Livox Mid-70 and Livox Mid-360S LiDAR sensors`, caption: `The Mid-70 and Mid-360S cover short-range and all-round perception at the lower end of the range.` } },
      { h2: `Payload weight and the aircraft` },
      `A sensor is only useful if the aircraft can lift it together with its power supply and mount. As a reference point, DJI lists a maximum payload of 200 g for the Matrice 4 series on its [specification page](https://enterprise.dji.com/matrice-4-series/specs), which is below even the 265 g Mid-360S, so compact enterprise aircraft are not a platform for these sensors. If you want LiDAR on a drone without building a payload, our [LiDAR drone buying guide](/blog/buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices) sets out turnkey DJI systems, with a complete setup from $44,420, and our guide to [LiDAR vs photogrammetry](/blog/lidar-vs-photogrammetry-drone-mapping-australia) explains when LiDAR is worth the cost.`,
      { h2: `Rules and handling` },
      `A LiDAR payload does not change the basic drone rules. The standard CASA conditions are flying in daylight, within visual line of sight, below 120 m and at least 30 m from people, and you can check what applies to you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules). If you build your own payload, the weight of the finished aircraft matters for registration and operator requirements, so read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      `Livox also advises avoiding pointing strong external lasers near 1535 nm at the Avia 2 and not aiming it at highly reflective targets such as low-E glass or corner-cube retroreflectors at close range, because intense light can damage the receiver.`,
      { h2: `Which sensor should you buy?` },
      { ul: [
        `**One sensor for research and development:** the [Avia 2](/product/livox-avia-2-lidar) at $4,720 if you need range, or the [Avia](/product/livox-avia-lidar) at $2,499 if weight and power are tight.`,
        `**A production run of the same design:** ask for a quote on five or ten units and say when you need them.`,
        `**A robot or a short-range mapper:** the [Mid-360S](/product/livox-mid-360s-lidar) from $899.`,
        `**A complete drone mapping system:** compare the [Zenmuse L2](/product/dji-zenmuse-l2-lidar) and the [Matrice 400 combo](/product/dji-matrice-400-worry-free-plus-combo) in our LiDAR guide.`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [LiDAR sensor](/category/cameras-sensors/lidar-sensors) we supply and the wider [cameras and sensors category](/category/cameras-sensors). For a mapping aircraft, see our guide to the [DJI Matrice range compared by price](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price).`,
      { h2: `Get a free quote on a Livox sensor` },
      `Tell us which sensor you need, the quantity (one for development, or a production quantity such as ten) and your interface and mounting requirements, and we will send a written quote and confirm availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a sensor order we recommend a written quote so we confirm the quantity, availability and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does the Livox Avia 2 cost in Australia?`, a: `One Livox Avia 2 is $4,720. At list prices five units are $23,600 and ten are $47,200 (calculated). For a quantity, ask for a quote.` },
        { q: `What is the difference between the Livox Avia and Avia 2?`, a: `The Avia 2 uses a 1535 nm laser and detects 400 m at 5% reflectivity in Normal mode and 800 m or more at 10% in Focus mode, against 190 m at 10% for the Avia. It also has an 80° × 80° view, a 350,000 points/s rate in Normal mode and a larger body: 1.5 kg or less and 50 W against 498 g and 8 to 9 W.` },
        { q: `Can the Avia 2 replace an Avia or TELE-15 in an existing design?`, a: `Not as a drop-in. The weight, size, power draw and supply range all differ, so check the mount, the power supply and the interface. We suggest buying one for development before ordering a quantity.` },
        { q: `Do Livox sensors come as a complete mapping system?`, a: `No. They are bare sensors for developers and integrators. For a turnkey drone LiDAR system, see the DJI Zenmuse L2 and the Matrice 400 in our LiDAR drone buying guide.` },
        { q: `How far can the Livox Avia 2 detect?`, a: `Livox publishes 400 m at 5% reflectivity in Normal mode, equivalent to about 600 m at 10%, and 800 m or more at 10% in Focus mode, with a 1,000 m cut-off measured on a 20% target.` }
      ] }
    ],
    targetKeywords: ['livox avia 2', 'livox avia 2 price', 'livox lidar australia', 'livox avia vs avia 2', 'livox tele-15', 'livox mid-360s']
  },
  {
    id: 'post-49',
    slug: 'buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost',
    intent: 'transactional',
    title: `Buy a DJI Matrice 4T in Australia: Price, Plus Combo and Setup Cost for a Thermal Enterprise Drone`,
    metaTitle: `DJI Matrice 4T Price Australia: Plus Combo and Kit Cost`,
    metaDescription: `DJI Matrice 4T price in Australia: $10,159, or $11,248 as the Plus Combo. See flight time, thermal camera figures, kit costs and 4T vs 4E vs Mavic 3T.`,
    subtitle: `What the thermal Matrice costs, what the Plus Combo adds, what a working kit adds up to and how the 4T compares with the 4E and the Mavic 3T.`,
    date: 'November 2026',
    dateISO: '2026-11-24',
    modifiedISO: '2026-11-24',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Drones', 'Buying Guide', 'Enterprise Drones'],
    excerpt: `The DJI Matrice 4T flies up to 49 minutes with a 640 × 512 thermal camera, a 168 mm tele and a laser rangefinder. We set out its price, its published specifications and what a working kit costs.`,
    image: '/images/blog-matrice-4t-guide.webp',
    imageAlt: `DJI Matrice 4T thermal enterprise drone, Plus Combo and spare battery`,
    relatedProducts: ['dji-matrice-4-thermal', 'dji-matrice-4t-plus-combo', 'dji-matrice-4-battery', 'dji-al1-spotlight'],
    content: [
      `The DJI Matrice 4T is the thermal aircraft most Australian inspection and public-safety teams compare everything else against. It flies for up to 49 minutes, carries a wide camera, a 70 mm medium tele and a 168 mm tele alongside a 640 × 512 thermal camera and a laser rangefinder, and folds to 260.6 × 113.7 × 138.4 mm. If you have searched for a DJI Matrice 4T price in Australia, the useful answer is more than the sticker price: it is what the Plus Combo adds, what a working kit costs and how the 4T compares with the Matrice 4E and the Mavic 3T. This guide sets out the prices, DJI's published specifications and the sums.`,
      { h2: `DJI Matrice 4T at a glance` },
      `The aircraft is listed at $10,159 in Australian dollars, and the Plus Combo is $11,248. These are the figures DJI publishes on its [Matrice 4 series specification page](https://enterprise.dji.com/matrice-4-series/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Flight time', 'Up to 49 min with standard propellers, 46 min with low-noise propellers (no wind, about 9 m/s, no payload)'],
          ['Hover time', '42 min standard, 39 min low-noise'],
          ['Weight', '1,219 g takeoff weight with propellers, 1,420 g maximum takeoff weight'],
          ['Folded size', '260.6 × 113.7 × 138.4 mm'],
          ['Wind limit', '12 m/s, during takeoff and landing'],
          ['Operating temperature', '-10 °C to 40 °C'],
          ['Wide camera', '1/1.3-inch CMOS, 48 MP, 24 mm equivalent, f/1.7'],
          ['Medium tele camera', '1/1.3-inch CMOS, 48 MP, 70 mm equivalent, 35° field of view'],
          ['Telephoto camera', '1/1.5-inch CMOS, 48 MP, 168 mm equivalent, up to 112× hybrid zoom'],
          ['Laser rangefinder', 'Up to 1,800 m at 20% reflectivity (1 Hz), 1 m blind zone'],
          ['Obstacle sensing', 'Omnidirectional binocular vision with a bottom 3D infrared sensor; forward range 0.4 to 200 m'],
          ['Accessories', 'E-Port for official accessories, maximum payload 200 g'],
          ['Battery', '6,741 mAh, 99.5 Wh, 401 g, 200 cycles'],
          ['Video link', 'O4 Enterprise: up to 25 km (FCC) or 12 km (CE, SRRC, MIC), unobstructed'],
          ['Supported controller', 'DJI RC Plus 2 Enterprise, 7.02-inch 1,400 nit screen']
        ]
      } },
      { img: { src: '/images/blog-matrice-4t-guide-inline-1.webp', alt: `DJI Matrice 4T Plus Combo thermal enterprise drone`, caption: `The Matrice 4T carries wide, medium tele and tele cameras plus a thermal camera and a laser rangefinder.` } },
      { h2: `What the thermal camera does` },
      `The T in the name is the thermal camera. These are DJI's published figures for it.`,
      { table: {
        head: ['Thermal figure', 'DJI specification'],
        rows: [
          ['Sensor', 'Uncooled vanadium oxide (VOx), 640 × 512, 12 µm pixel pitch, 30 Hz'],
          ['Super Resolution', '1280 × 1024 photos and video with Super Resolution enabled'],
          ['Sensitivity', '50 mK or better at f/1.0'],
          ['Field of view', '45° diagonal, 53 mm equivalent focal length'],
          ['Wavelength', '8 to 14 µm'],
          ['Temperature measurement', 'Spot meter and area measurement'],
          ['Temperature range', 'High gain -20 °C to 150 °C, low gain 0 °C to 550 °C'],
          ['Accuracy', 'High gain ±2 °C or ±2%, low gain ±5 °C or ±3%, whichever is greater'],
          ['Digital zoom', '28×'],
          ['Photo format', 'JPEG (8-bit) and R-JPEG (16-bit)']
        ]
      } },
      `Native resolution is 640 × 512, which is 327,680 pixels (calculated). The 1280 × 1024 output is available with Super Resolution enabled, so plan inspection distances around the native figure. Our guide to [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained) explains what resolution and sensitivity mean in practice, and our [thermal camera vs thermal drone guide](/blog/thermal-camera-vs-thermal-drone-infrared-inspections) covers the alternatives.`,
      { h2: `DJI Matrice 4T price: the aircraft, the Plus Combo and the kit around it` },
      `These are the listed prices of the aircraft and the equipment it uses.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI Matrice 4 Thermal](/product/dji-matrice-4-thermal)', '$10,159', 'The aircraft (Matrice 4T)'],
          ['[DJI Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', '$11,248', 'Plus bundle with Care coverage and extra batteries'],
          ['[DJI Matrice 4 Battery](/product/dji-matrice-4-battery)', '$280', 'Spare intelligent flight battery for the Matrice 4 series'],
          ['[Matrice 4 Series Charging Hub (200W)](/product/dji-matrice-4-series-charging-hub-200w)', '$140', 'Charging hub for the batteries'],
          ['[DJI AL1 Spotlight](/product/dji-al1-spotlight)', '$460', 'For night work'],
          ['[DJI AS1 Speaker](/product/dji-as1-speaker)', '$340', 'Broadcasts messages from the aircraft'],
          ['[Matrice 4 Obstacle Sensing Module](/product/dji-matrice-4-obstacle-sensing-module)', '$2,380', 'Replacement sensing module']
        ]
      } },
      `The Plus Combo costs $1,089 more than the aircraft alone (calculated). It adds Care coverage and extra batteries, and a spare battery alone costs $280, so ask us what is in the package and how many batteries it includes before you choose. Three worked examples show how the total grows.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Aircraft with two spare batteries and a hub', '[Matrice 4T](/product/dji-matrice-4-thermal) $10,159, two [batteries](/product/dji-matrice-4-battery) $560 and a [charging hub](/product/dji-matrice-4-series-charging-hub-200w) $140', '$10,859'],
          ['Plus Combo as listed', '[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', '$11,248'],
          ['Night search kit', '[Plus Combo](/product/dji-matrice-4t-plus-combo) $11,248, [AL1 Spotlight](/product/dji-al1-spotlight) $460 and [AS1 Speaker](/product/dji-as1-speaker) $340', '$12,048']
        ]
      } },
      `A spare battery costs $280 for a rated 49 minutes of flight, about $5.71 per rated minute (calculated). Three batteries give 147 rated minutes, but real flights end earlier because DJI's figure is for no wind and no payload. Our guide to [batteries, chargers and propellers](/blog/dji-drone-battery-charger-propeller-guide) explains how to plan batteries for a working day.`,
      { img: { src: '/images/blog-matrice-4t-guide-inline-2.webp', alt: `DJI Matrice 4 Battery and Matrice 4 Series Charging Hub`, caption: `A spare battery and a charging hub keep the aircraft flying through a working day.` } },
      { h2: `Matrice 4T, Matrice 4E or Mavic 3T?` },
      `Three aircraft cover most buyers. This table compares their listed combo prices with DJI's camera and flight time figures.`,
      { table: {
        head: ['Aircraft', 'Price (AUD)', 'Cameras', 'Flight time'],
        rows: [
          ['[Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo)', '$11,248', '48 MP wide, 70 mm and 168 mm tele, 640 × 512 thermal', 'Up to 49 min'],
          ['[Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo)', '$8,360', '20 MP 4/3-inch wide with mechanical shutter, 70 mm and 168 mm tele, no thermal', 'Up to 49 min'],
          ['[Mavic 3T Worry-Free Basic Combo](/product/dji-mavic-3t-worry-free-basic-combo)', '$8,249', '48 MP wide, 162 mm tele, 640 × 512 thermal', 'Up to 45 min']
        ]
      } },
      `The 4E costs $2,888 less than the 4T Plus Combo (calculated) and suits mapping and visual inspection, while the 4T adds the thermal camera. The Mavic 3T is $2,999 cheaper than the 4T Plus Combo (calculated) and has the wider thermal view, 61° against 45°, but the 4T has the Super Resolution mode, the longer zoom (112× hybrid against 56×) and four more minutes of flight. Our [Mavic 3T price guide](/blog/buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost) and the [Mavic 3T vs Matrice 4T vs Matrice 30T comparison](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) go deeper. If you want the thermal Matrice to launch from a dock, the [Matrice 4TD Worry-Free Flagship Combo](/product/dji-matrice-4td-worry-free-flagship-combo) is listed at $15,470, and our [Dock 3 guide](/blog/buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box) explains the dock options.`,
      { h2: `Night work: spotlight and speaker` },
      `Two accessories matter once a job moves into the dark. The [AL1 Spotlight](/product/dji-al1-spotlight) at $460 lights the scene below the aircraft: DJI lists it at a maximum of 32 W, with 17 lux at 50 m and 4.3 lux at 100 m measured in a laboratory. The [AS1 Speaker](/product/dji-as1-speaker) at $340 broadcasts messages from the aircraft. We confirm that each accessory fits your aircraft when we quote. Our [search and rescue drone guide](/blog/buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices) shows how these fit a night search kit.`,
      { img: { src: '/images/blog-matrice-4t-guide-inline-3.webp', alt: `DJI AL1 Spotlight and DJI AS1 Speaker accessories`, caption: `The AL1 spotlight and AS1 speaker turn a thermal drone into a night search tool.` } },
      { h2: `Where the Matrice 4T is used` },
      `The 4T is used for [roof and building inspection](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices), [power line inspection](/blog/buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices), [solar farm inspection](/blog/buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices), [search and rescue](/blog/buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices) and [livestock checks](/blog/buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices). Our [thermal drones guide](/blog/thermal-drones-australia-guide) covers how to get a usable thermal image.`,
      { h2: `Limits to know before you buy` },
      { ul: [
        `**Weather:** DJI lists no standard ingress protection level for the Matrice 4 series, so do not plan to fly in rain. For a weather-rated platform, compare the IP55 [DJI Matrice 30T](/blog/buy-dji-matrice-30t-australia-price-worry-free-combos-ip55-thermal-drone-setup-cost) or the larger aircraft in our [Matrice range guide](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price).`,
        `**Wind:** the 12 m/s figure is for takeoff and landing, not for the whole flight.`,
        `**Temperature range:** DJI lists -10 °C to 40 °C, which matters in a Top End summer or a high-country winter.`,
        `**Payload:** the maximum payload is 200 g through the E-Port, so check any accessory weight.`,
        `**Measurement accuracy:** high gain accuracy is ±2 °C or ±2%, whichever is greater, so treat spot temperatures as indicative and follow your own inspection procedure for formal reports.`
      ] },
      { h2: `Rules, licences and training` },
      `Commercial inspection and public-safety flying has extra requirements beyond the standard rules, which are daylight, visual line of sight, 120 m maximum height and at least 30 m from people. Check what applies to you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**A thermal inspection aircraft with a spare battery:** the [Matrice 4T](/product/dji-matrice-4-thermal) with a [spare battery](/product/dji-matrice-4-battery) and a [charging hub](/product/dji-matrice-4-series-charging-hub-200w).`,
        `**Care coverage and extra batteries in one purchase:** the [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo).`,
        `**Night search or response:** the Plus Combo with the [AL1 Spotlight](/product/dji-al1-spotlight) and [AS1 Speaker](/product/dji-as1-speaker).`,
        `**Mapping and visual inspection only:** the [Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo), priced for surveying in our [survey drone guide](/blog/buy-survey-drone-australia-photogrammetry-mavic-3-enterprise-matrice-4e-zenmuse-p1-prices).`,
        `**A lower-cost portable thermal drone:** the [Mavic 3T](/product/dji-mavic-3t-worry-free-basic-combo).`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [DJI Matrice aircraft](/category/enterprise-drones/dji-matrice) and [enterprise accessory](/category/enterprise-drones/enterprise-accessories) we supply, plus [thermal cameras](/category/cameras-sensors/thermal-cameras) for aircraft you already own. Our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how the range fits together.`,
      { h2: `Get a free quote on a DJI Matrice 4T` },
      `Tell us what you inspect or search, how many flights a day you plan and whether you need night tools, and we will recommend a setup with the right batteries and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we recommend a written quote so we confirm the package, batteries and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI Matrice 4T cost in Australia?`, a: `The aircraft is $10,159 and the Matrice 4T Plus Combo is $11,248. A night search kit with the AL1 spotlight and AS1 speaker is $12,048 (calculated). Ask us what each package includes.` },
        { q: `What does the Plus Combo add?`, a: `It is $1,089 more than the aircraft alone and adds Care coverage and extra batteries. A spare battery alone is $280, so ask how many batteries the package includes.` },
        { q: `How long does the Matrice 4T fly?`, a: `DJI lists up to 49 minutes with standard propellers and 46 minutes with low-noise propellers, with no wind and no payload. Real flights are shorter.` },
        { q: `What resolution is the Matrice 4T thermal camera?`, a: `640 × 512 native with a 12 µm pixel pitch and 50 mK or better sensitivity, and 1280 × 1024 with Super Resolution enabled.` },
        { q: `Can the Matrice 4T fly in rain or strong wind?`, a: `DJI lists no standard ingress protection level, so avoid rain. The 12 m/s wind figure applies to takeoff and landing only.` }
      ] }
    ],
    targetKeywords: ['dji matrice 4t', 'dji matrice 4t price', 'matrice 4t australia', 'matrice 4t plus combo', 'matrice 4t thermal drone', 'matrice 4t vs 4e']
  },
  {
    id: 'post-50',
    slug: 'buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading',
    intent: 'transactional',
    title: `Buy a DJI Agras T70P in Australia: Price, Setup Cost, Batteries, Charger and Spreading`,
    metaTitle: `DJI Agras T70P Price Australia: Setup Cost Guide`,
    metaDescription: `DJI Agras T70P price in Australia: $20,380. See the 70 L tank sums, why the DB2160 battery matters, C12000 charger power needs and what a working kit costs.`,
    subtitle: `What the 70 L Agras costs, which battery fills the tank, what power the charger needs, what a working kit adds up to and how the T70P compares with the T50 and T100.`,
    date: 'November 2026',
    dateISO: '2026-11-24',
    modifiedISO: '2026-11-24',
    readTime: '11 min read',
    author: 'Flight Operations Team',
    tags: ['Agricultural Drones', 'Buying Guide', 'Spraying Drones'],
    excerpt: `The DJI Agras T70P carries a 70 L spray tank and a 100 L spreading tank. We set out its price, its published specifications, why the DB2160 battery matters, the charger power it needs and what a working kit costs.`,
    image: '/images/blog-agras-t70p-guide.webp',
    imageAlt: `DJI Agras T70P spray drone with its DB2160 battery and C12000 charger`,
    relatedProducts: ['dji-agras-t70p', 'dji-agras-db2160-intelligent-flight-battery', 'dji-c12000-intelligent-power-supply', 'dji-agras-t100'],
    content: [
      `The DJI Agras T70P is the large-tank aircraft in the Agras range that sits between the T50 and the T100, and on our listed prices it costs less than the T50 while carrying 70 L instead of 40 L. If you have searched for a DJI Agras T70P price in Australia, the useful answer is more than the sticker price. It is which battery actually lets you fill the tank, what power the charger needs on your property and what a working kit costs. This guide sets out the T70P price, its published specifications, those sums and how the T70P compares with the other Agras models.`,
      { h2: `DJI Agras T70P at a glance` },
      `The aircraft is listed at $20,380 in Australian dollars. These are the figures DJI publishes on its [T70P specification page](https://ag.dji.com/t70p/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Spray tank', '70 L, 70 kg operating payload'],
          ['Maximum flow rate', '30 L/min with 2 sprinklers (standard), 40 L/min with 4 (optional)'],
          ['Spray width and droplets', '4 to 11 m, 50 to 500 µm'],
          ['Spreading', '100 L tank, centrifugal disc, up to 70 kg inside the spreading box, 400 kg/min maximum discharge (compound fertiliser), 3 to 10 m effective width'],
          ['Lifting', '65 kg load capacity including rope and hook, 10 m cable as standard'],
          ['Aircraft weight', '52 kg with the DB1580 battery, 56 kg with the DB2160 (battery included)'],
          ['Maximum takeoff weight, spraying (2 nozzles)', '102 kg with the DB1580, 126 kg with the DB2160'],
          ['Batteries', 'DB1580: 30,000 mAh, 52 V, 11.7 kg. DB2160: 41,000 mAh, 52 V, 14.7 kg'],
          ['Safety system', 'Millimetre-wave radar front and rear plus tri-eye vision, range up to 60 m, avoidance speed up to 13.8 m/s, safe distance 2.5 m'],
          ['Hover accuracy', '±10 cm horizontal and vertical with RTK'],
          ['Wind and temperature', 'Wind under 6 m/s, 0 °C to 40 °C'],
          ['Controller', 'TKPL 2 with a 7-inch 1,400 cd/m² screen']
        ]
      } },
      { img: { src: '/images/blog-agras-t70p-guide-inline-1.webp', alt: `DJI Agras T70P agricultural spray drone`, caption: `The Agras T70P carries a 70 L spray tank or a 100 L spreading tank.` } },
      { h2: `Which battery? Why the DB2160 fills the tank` },
      `DJI lists two batteries for the T70P, and the choice changes how much liquid the aircraft can carry. Subtracting the aircraft weight from the maximum takeoff weight DJI lists for spraying gives the payload each battery allows. These figures are calculated, and DJI notes that its app recommends the loading weight for the conditions, so treat them as limits and not targets.`,
      { table: {
        head: ['Battery', 'Capacity', 'Aircraft weight', 'Max takeoff weight (spraying, 2 nozzles)', 'Payload allowed (calculated)'],
        rows: [
          ['DB1580', '30,000 mAh at 52 V', '52 kg', '102 kg', '50 kg'],
          ['[DB2160](/product/dji-agras-db2160-intelligent-flight-battery)', '41,000 mAh at 52 V', '56 kg', '126 kg', '70 kg, a full 70 L tank of water']
        ]
      } },
      `With the DB2160 the figures add up to a full tank: 56 kg plus 70 kg is 126 kg. With the DB1580, 102 kg minus 52 kg leaves 50 kg. The DB2160 also stores about 2.13 kWh (41 Ah at 52 V, calculated). We list the [DB2160 at $4,080](/product/dji-agras-db2160-intelligent-flight-battery); ask us whether the DB1580 is available if you want to compare.`,
      { h2: `Is the T70P the right size for your property?` },
      `The label of the product you apply sets the rate in litres per hectare, so these sums use example rates only. Divide the tank volume by the rate to see the area one 70 L load treats.`,
      { table: {
        head: ['Application rate', 'Area per 70 L tank'],
        rows: [
          ['10 L/ha', '7.0 ha'],
          ['15 L/ha', '4.7 ha'],
          ['20 L/ha', '3.5 ha'],
          ['30 L/ha', '2.3 ha']
        ]
      } },
      `At 15 L/ha, a 20 ha paddock needs 300 L of mixed product, which is 5 loads of the T70P, a 50 ha property needs 750 L or 11 loads and a 100 ha property needs 1,500 L or 22 loads. At the full 30 L/min flow a 70 L tank empties in about 140 seconds, and at 40 L/min in about 105 seconds (both calculated), so the working day is set by refills and battery changes more than by flight time. Our [T25P vs T50 vs T100 guide](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices) counts loads for every model.`,
      { h2: `Charging: the C12000 and the power you need` },
      `The charger is where a T70P purchase can go wrong, because fast charging needs a large power supply. The [C12000 Intelligent Power Supply](/product/dji-c12000-intelligent-power-supply) is $2,380. DJI lists these figures for it.`,
      { table: {
        head: ['C12000 figure', 'DJI specification'],
        rows: [
          ['Output', '62 V, 194 A'],
          ['Rated power', '12,000 W on a three-phase 380 V input, 3,000 W on a single-phase 220 V input'],
          ['Input range', 'Three-phase 175 to 520 V AC or single-phase 200 to 264 V AC'],
          ['Charge time, 30% to 95%', '7 to 8 min for the DB1580, 8 to 9 min for the DB2160'],
          ['Test conditions', 'Sea level, 15 °C to 40 °C, varies with input power and starting charge']
        ]
      } },
      `Moving 65% of a 2.13 kWh battery is about 1.39 kWh, so charging in 8 to 9 minutes means an average of roughly 9 to 10 kW (calculated). That is why DJI quotes the fast times against the three-phase rating. A single-phase supply is limited to 3,000 W, which would take at least about 28 minutes for the same charge, before any losses (calculated), so expect slower charging and ask an electrician what your site can supply. DJI also lists a D14000iE generator for field charging; ask us about it. Our guide to [Agras batteries, chargers and power supplies](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) explains how to size the charging side.`,
      { h2: `What a T70P setup costs` },
      `The aircraft is only part of the cost. These are the listed prices of the equipment it uses.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI Agras T70P](/product/dji-agras-t70p)', '$20,380', 'The aircraft'],
          ['[DB2160 battery](/product/dji-agras-db2160-intelligent-flight-battery)', '$4,080', '41,000 mAh, about 2.13 kWh'],
          ['[C12000 power supply](/product/dji-c12000-intelligent-power-supply)', '$2,380', 'Charges the DB2160 in 8 to 9 minutes on a three-phase supply per DJI']
        ]
      } },
      `Two worked examples show how the total grows. They assume the batteries and the charger are bought separately, so ask what your package already includes, because a package that includes them is cheaper.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Aircraft with two batteries and a charger', '[T70P](/product/dji-agras-t70p) $20,380, two [DB2160 batteries](/product/dji-agras-db2160-intelligent-flight-battery) $8,160 and a [C12000](/product/dji-c12000-intelligent-power-supply) $2,380', '$30,920'],
          ['Aircraft with three batteries and a charger', '[T70P](/product/dji-agras-t70p) $20,380, three DB2160 batteries $12,240 and a C12000 $2,380', '$35,000']
        ]
      } },
      `For comparison, the three-battery T50 kit with its charger is $35,859, so the T70P kit costs $859 less for 70 L of tank instead of 40 L (calculated from our listed prices). Read the [T50 price and setup guide](/blog/buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading) for that kit.`,
      { img: { src: '/images/blog-agras-t70p-guide-inline-2.webp', alt: `DJI Agras DB2160 Intelligent Flight Battery and DJI C12000 Intelligent Power Supply`, caption: `The DB2160 battery and the C12000 power supply are the power equipment a T70P day depends on.` } },
      { h2: `Spreading and lifting` },
      `The T70P spreads and lifts as well as sprays. DJI lists a 100 L spreading tank with up to 70 kg inside the box, a centrifugal disc and an effective width of 3 to 10 m (measured at 3 m height and 1,100 rpm). The standard configuration includes an extra-large auger for 0.5 to 10 mm granules such as fertiliser, wheat and feed and a medium auger for 4 to 6 mm granules such as rice, and DJI lists large and small augers as options. At the maximum discharge rate of 400 kg/min, a 70 kg load would empty in about 10.5 seconds (calculated), which is why the rate must be calibrated for each product on a small block before the main job. Our [spreader drone guide](/blog/buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared) covers seeding and fertiliser spreading in more detail.`,
      `For lifting, DJI lists a 65 kg load capacity including the rope and hook, with a 10 m cable as standard and 10 to 15 m recommended. Ask us which spreading and lifting configuration is in the package you want, because it changes the price.`,
      { h2: `T70P or a different Agras?` },
      `The T70P sits between the T50 and the T100. This table compares the aircraft prices and the spray tanks.`,
      { table: {
        head: ['Model', 'Price (AUD)', 'Spray tank', 'Aircraft price per litre of tank'],
        rows: [
          ['[Agras T25P](/product/dji-agras-t25p)', '$17,530', '20 L', 'about $877'],
          ['[Agras T50](/product/dji-agras-t50)', '$21,999', '40 L', 'about $550'],
          ['[Agras T70P](/product/dji-agras-t70p)', '$20,380', '70 L', 'about $291'],
          ['[Agras T100](/product/dji-agras-t100)', '$30,380', '100 L', 'about $304']
        ]
      } },
      { img: { src: '/images/blog-agras-t70p-guide-inline-3.webp', alt: `DJI Agras T50 and DJI Agras T100 spray drones, the models either side of the Agras T70P`, caption: `The Agras T50 and T100 sit either side of the T70P in the range.` } },
      `On our listed prices the T70P gives more tank for less money than the T50 and the lowest price per litre of tank in the range. The T100 carries 100 L but costs $10,000 more, and our [DJI Agras T100 price and setup guide](/blog/buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading) explains what Australia's 149.9 kg limit leaves for liquid. For all four sizes side by side, see our [spray drone buying guide](/blog/buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost). Choose the T70P if you treat large areas and can supply the charging power. Stay with the [T50](/product/dji-agras-t50) or the [T25P](/product/dji-agras-t25p) if your blocks are smaller and a lighter aircraft is easier to handle; our [T25P price and setup guide](/blog/buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone) covers the smallest model.`,
      { h2: `Where the T70P is used` },
      `The T70P is used for weed control across large paddocks and fence lines, crop and pasture spraying, orchard and tree-crop work, and spreading seed and fertiliser. See our guides to [drone weed spraying](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost), [orchard spray drones](/blog/buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices) and the wider [agricultural spraying drones guide](/blog/agricultural-spraying-drones-australia-guide).`,
      { h2: `Rules, licences and training` },
      `Spraying with a drone is commercial flying and involves chemical application, which varies by state. At up to 126 kg maximum takeoff weight, the T70P is a heavy aircraft by CASA's weight groups, so confirm what that means for your accreditation and operator certificate on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules). You may also need a chemical application licence for your state or territory, and you should keep records of what you apply. Read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss training and set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**Large paddocks with one aircraft:** the [Agras T70P](/product/dji-agras-t70p) with at least two [DB2160 batteries](/product/dji-agras-db2160-intelligent-flight-battery) and a [C12000](/product/dji-c12000-intelligent-power-supply), once you have confirmed your site power.`,
        `**A full 70 L tank on every load:** choose the DB2160, because the DB1580 limits the spray payload to about 50 kg.`,
        `**Seed and fertiliser work as well:** ask us which spreading configuration is in your package.`,
        `**Smaller blocks:** consider the [Agras T50](/product/dji-agras-t50) or [T25P](/product/dji-agras-t25p).`,
        `**The largest areas:** compare the [Agras T100](/product/dji-agras-t100).`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [spraying drone](/category/spraying-drones/spraying-drones) and [spraying accessory](/category/spraying-drones/spraying-drone-accessories) we supply, and the wider [spraying drones category](/category/spraying-drones). A [multispectral drone](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices) shows where to treat before you spray.`,
      { h2: `Get a free quote on a DJI Agras T70P` },
      `Tell us the size of your property, the crops or weeds you treat, whether you also want to spread and what power supply you have on site, and we will recommend a setup with the right batteries and charger and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a spray drone we recommend a written quote so we confirm the aircraft, batteries, charging and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI Agras T70P cost in Australia?`, a: `The aircraft is $20,380. With two DB2160 batteries ($4,080 each) and a C12000 power supply ($2,380) the total is $30,920, if the batteries and charger are bought separately. Ask us what your package includes.` },
        { q: `Which battery should I use with the DJI Agras T70P?`, a: `DJI lists the DB1580 and the DB2160. Subtracting the aircraft weight from DJI's maximum takeoff weight gives about 50 kg of spray payload with the DB1580 and 70 kg with the DB2160, so the DB2160 is the one that fills the 70 L tank (calculated).` },
        { q: `How fast does a T70P battery charge?`, a: `DJI lists 8 to 9 minutes for the DB2160 from 30% to 95% with the C12000 on a three-phase supply. A single-phase input is limited to 3,000 W, so charging is slower.` },
        { q: `Can the DJI Agras T70P spread seed and fertiliser?`, a: `Yes. DJI lists a 100 L spreading tank with up to 70 kg in the box, a 400 kg/min maximum discharge and a 3 to 10 m effective width. The rate should be calibrated for each product.` },
        { q: `What wind can the DJI Agras T70P spray in?`, a: `DJI lists a maximum wind resistance of under 6 m/s. Spray drift is also governed by the product label, so check the label as well as the forecast.` }
      ] }
    ],
    targetKeywords: ['dji agras t70p', 'dji agras t70p price', 'agras t70p australia', 'dji t70p spray drone', 'agras t70p battery', 'agras t70p charger']
  },
  {
    id: 'post-51',
    slug: 'buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading',
    intent: 'transactional',
    title: `Buy a DJI Agras T100 in Australia: Price, the 149.9 kg Limit, Batteries and Setup Cost`,
    metaTitle: `DJI Agras T100 Price Australia: Setup Cost Guide`,
    metaDescription: `DJI Agras T100 price in Australia: $30,380. See what the 149.9 kg limit leaves for liquid, battery and charger costs, add-ons and what a working kit costs.`,
    subtitle: `What the 100 L Agras costs, why DJI caps it at 149.9 kg in Australia, what that does to each load, what a working kit adds up to and how it compares with the T70P.`,
    date: 'November 2026',
    dateISO: '2026-11-26',
    modifiedISO: '2026-11-26',
    readTime: '11 min read',
    author: 'Flight Operations Team',
    tags: ['Agricultural Drones', 'Buying Guide', 'Spraying Drones'],
    excerpt: `The DJI Agras T100 has a 100 L tank, but DJI says to keep its takeoff weight to 149.9 kg in Australia, which leaves about 75 kg for liquid. We set out the price, the specifications, the sums and the kit cost.`,
    image: '/images/blog-agras-t100-guide.webp',
    imageAlt: `DJI Agras T100 spray drone with its 150 L spreading system and lift system kit`,
    relatedProducts: ['dji-agras-t100', 'dji-agras-db2160-intelligent-flight-battery', 'dji-c12000-intelligent-power-supply', 'dji-150l-spreading-system'],
    content: [
      `The DJI Agras T100 is the largest aircraft in the Agras range we supply, with a 100 L spray tank, a 150 L spreading tank and a lifting system. If you have searched for a DJI Agras T100 price in Australia, the useful answer is more than the $30,380 sticker price. DJI's specification page says that in Australia the maximum takeoff weight should be kept at 149.9 kg, not the 175 kg quoted for other markets, and that changes how much liquid the aircraft carries on each load. This guide sets out the T100 price, its published specifications, what the Australian limit leaves for payload, the battery and charger costs and how the T100 compares with the T70P.`,
      { h2: `DJI Agras T100 at a glance` },
      `The aircraft is listed at $30,380 in Australian dollars. These are the figures DJI publishes on its [T100 specification page](https://ag.dji.com/t100/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Spray tank', '100 L, 100 kg operating payload'],
          ['Maximum flow rate', '30 L/min with 2 sprinklers (standard), 40 L/min with 4 mist nozzles (optional)'],
          ['Spray width and droplets', '5 to 13 m, 50 to 500 µm'],
          ['Spreading', '150 L tank, centrifugal disc, up to 100 kg inside the spreading box, 400 kg/min maximum discharge (compound fertiliser), 3 to 10 m effective width'],
          ['Lifting', '100 kg load capacity with the lifting system, 10 m cable as standard (10 to 15 m recommended)'],
          ['Aircraft weight', '75 kg for spraying with 2 nozzles, 77 kg with 4 nozzles, 75 kg for spreading, 65 kg for lifting'],
          ['Maximum takeoff weight', '175 kg (177 kg with 4 nozzles); DJI says to keep it at 149.9 kg in Australia'],
          ['Size', '1,105 × 1,265 × 975 mm folded, 3,220 × 3,224 × 975 mm unfolded, 2,330 mm wheelbase'],
          ['Propulsion', 'Eight pairs of 62-inch carbon fibre propellers'],
          ['Safety system', 'Laser radar, front, rear and downward radar and a quad vision system; range up to 60 m, avoidance speed up to 13.8 m/s, safe distance 2.5 m'],
          ['Hover accuracy', '±10 cm horizontal and vertical with RTK'],
          ['Wind and temperature', 'Wind under 6 m/s, 0 °C to 40 °C'],
          ['Battery', 'DB2160, 41,000 mAh, 52 V, 14.7 kg'],
          ['Controller', 'TKPL 2 with a 7-inch 1,400 cd/m² screen']
        ]
      } },
      { img: { src: '/images/blog-agras-t100-guide-inline-1.webp', alt: `DJI Agras T100 agricultural spray drone`, caption: `The Agras T100 carries a 100 L spray tank or a 150 L spreading tank.` } },
      { h2: `The Australian limit: how much liquid does the T100 carry here?` },
      `DJI's footnote on its specification page says that when the T100 is used in Australia and Turkey, local regulations should be followed and the maximum takeoff weight kept at 149.9 kg. DJI's own figures show the aircraft weight plus the operating payload equals the standard maximum takeoff weight (75 kg plus 100 kg is 175 kg), so subtracting the aircraft weight from 149.9 kg gives the payload left in each configuration. These figures are calculated, and DJI notes that its app recommends the loading weight for the conditions, so treat them as limits and not targets.`,
      { table: {
        head: ['Configuration', 'Aircraft weight', 'DJI payload', 'Payload at 149.9 kg (calculated)'],
        rows: [
          ['Spraying, 2 nozzles', '75 kg', '100 kg', '74.9 kg'],
          ['Spraying, 4 nozzles', '77 kg', '100 kg', '72.9 kg'],
          ['Spreading', '75 kg', '100 kg in the box', '74.9 kg'],
          ['Lifting', '65 kg', '100 kg', '84.9 kg']
        ]
      } },
      `In practice a T100 flown in Australia carries about 75 L of water-based spray per load, not 100 L (calculated; a product denser than water carries less volume). The 100 L tank means you are limited by weight and not by tank volume, so ask us to confirm the limit when you quote. 149.9 kg also sits just under 150 kg, so check what that means for you under CASA's weight groups on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules).`,
      { h2: `Is the T100 the right size for your property?` },
      `The label of the product you apply sets the rate in litres per hectare, so these sums use an example rate of 15 L/ha. This table counts the loads needed for three property sizes.`,
      { table: {
        head: ['Area at 15 L/ha', 'Product needed', 'T70P (70 L)', 'T100 in Australia (about 75 L)', 'T100 at DJI 100 L figure'],
        rows: [
          ['20 ha', '300 L', '5 loads', '4 loads', '3 loads'],
          ['50 ha', '750 L', '11 loads', '10 loads', '8 loads'],
          ['100 ha', '1,500 L', '22 loads', '20 loads', '15 loads']
        ]
      } },
      `At the full 30 L/min flow, a 75 L load empties in about 150 seconds and a 100 L load in about 200 seconds (both calculated), so the working day is set by refills and battery changes. At Australian weights the T100 saves one to two loads against the T70P across these property sizes (calculated). Our [T25P vs T50 vs T100 guide](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices) counts loads for every model.`,
      { h2: `Batteries and charging` },
      `DJI lists the DB2160 (41,000 mAh at 52 V, about 2.13 kWh, calculated) for the T100. The [DB2160](/product/dji-agras-db2160-intelligent-flight-battery) is $4,080 and the [C12000 Intelligent Power Supply](/product/dji-c12000-intelligent-power-supply) is $2,380. DJI lists 8 to 9 minutes to charge a DB2160 from 30% to 95% with the C12000, and rates the C12000 at 12,000 W on a three-phase 380 V input but 3,000 W on a single-phase 220 V input. Moving 65% of a 2.13 kWh battery is about 1.39 kWh, which means roughly 9 to 10 kW for an 8 to 9 minute charge, and a 3,000 W single-phase supply would need at least about 28 minutes (both calculated, before losses). Ask an electrician what your site can supply. DJI also lists a D14000iE generator with an 11,500 W DC output for field charging; ask us about it. Our [T70P guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading) explains the charging sums in more detail, and our guide to [Agras batteries, chargers and power supplies](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) covers sizing.`,
      { h2: `What a T100 setup costs` },
      `The aircraft is only part of the cost. These are the listed prices of the equipment it uses.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI Agras T100](/product/dji-agras-t100)', '$30,380', 'The aircraft'],
          ['[DB2160 battery](/product/dji-agras-db2160-intelligent-flight-battery)', '$4,080', '41,000 mAh, about 2.13 kWh'],
          ['[C12000 power supply](/product/dji-c12000-intelligent-power-supply)', '$2,380', 'Charges the DB2160 in 8 to 9 minutes on a three-phase supply per DJI'],
          ['[150L Spreading System](/product/dji-150l-spreading-system)', '$3,010', 'For seed and granular fertiliser'],
          ['[T100 Mist Nozzle Package](/product/dji-agras-t100-mist-nozzle-package)', '$2,170', 'For fine-droplet spraying'],
          ['[T100 Lift System Kit](/product/dji-agras-t100-lift-system-kit)', '$1,460', 'For lifting loads']
        ]
      } },
      `Three worked examples show how the total grows. They assume the batteries and the charger are bought separately, so ask what your package already includes, because a package that includes them is cheaper.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Aircraft with two batteries and a charger', '[T100](/product/dji-agras-t100) $30,380, two [DB2160 batteries](/product/dji-agras-db2160-intelligent-flight-battery) $8,160 and a [C12000](/product/dji-c12000-intelligent-power-supply) $2,380', '$40,920'],
          ['Aircraft with three batteries and a charger', '[T100](/product/dji-agras-t100) $30,380, three DB2160 batteries $12,240 and a C12000 $2,380', '$45,000'],
          ['The same kit with all three options', 'The three-battery kit plus the [150L Spreading System](/product/dji-150l-spreading-system) $3,010, the [Mist Nozzle Package](/product/dji-agras-t100-mist-nozzle-package) $2,170 and the [Lift System Kit](/product/dji-agras-t100-lift-system-kit) $1,460', '$51,640']
        ]
      } },
      `For comparison, the three-battery T70P kit is $35,000, so the T100 kit costs $10,000 more, the same as the aircraft price difference because both use the DB2160 and the C12000 (calculated from our listed prices).`,
      { img: { src: '/images/blog-agras-t100-guide-inline-2.webp', alt: `DJI Agras DB2160 Intelligent Flight Battery and DJI C12000 Intelligent Power Supply`, caption: `The DB2160 battery and the C12000 power supply are the power equipment a T100 day depends on.` } },
      { h2: `Spreading, mist nozzles and lifting` },
      `The T100 does more than spray. For spreading, DJI lists a 150 L tank with up to 100 kg inside the box, a 400 kg/min maximum discharge and a 3 to 10 m effective width measured at 3 m height and 1,100 rpm. At the Australian limit the box load is about 74.9 kg, which would empty in about 11 seconds at the maximum rate (calculated), so calibrate the rate for each product on a small block first. The [150L Spreading System](/product/dji-150l-spreading-system) at $3,010 is the matching option, and our [spreader drone guide](/blog/buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared) covers seeding and fertiliser work.`,
      `For spraying, DJI lists optional four mist nozzles (LX09510DX) at 40 L/min, and our [T100 Mist Nozzle Package](/product/dji-agras-t100-mist-nozzle-package) is $2,170; ask us to confirm it matches the configuration you want. For lifting, DJI lists a 100 kg load capacity with a 10 m cable, which is about 84.9 kg at the Australian limit (calculated), and our [T100 Lift System Kit](/product/dji-agras-t100-lift-system-kit) is $1,460.`,
      { img: { src: '/images/blog-agras-t100-guide-inline-3.webp', alt: `DJI 150L Spreading System and DJI Agras T100 Mist Nozzle Package`, caption: `The 150 L spreading system and the mist nozzle package extend the T100 beyond standard spraying.` } },
      { h2: `T100 or T70P?` },
      `The T70P is the aircraft most buyers compare the T100 with. This table compares the listed prices with the tank volumes and with the spray payload calculated for Australia.`,
      { table: {
        head: ['Model', 'Price (AUD)', 'Spray tank', 'Price per litre of tank', 'Spray payload in Australia (calculated)'],
        rows: [
          ['[Agras T70P](/product/dji-agras-t70p)', '$20,380', '70 L', 'about $291', '70 kg with the DB2160'],
          ['[Agras T100](/product/dji-agras-t100)', '$30,380', '100 L', 'about $304', '74.9 kg, about $406 per litre']
        ]
      } },
      `On tank volume the two cost about the same per litre. On the Australian payload the T100 costs about $406 per litre against $291, so the extra $10,000 buys about 5 kg more liquid per load (calculated). It also buys a wider 5 to 13 m spray width against 4 to 11 m, a 150 L spreading tank against 100 L, a 100 kg lifting capacity against 65 kg and a laser radar. Choose the T100 if you spread or lift as well as spray, or want the wider swath. Choose the [T70P](/product/dji-agras-t70p) if spraying is the job and price matters; our [T70P price and setup guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading) covers it. The [T50 guide](/blog/buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading) and [T25P guide](/blog/buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone) cover the smaller aircraft, and our [spray drone buying guide](/blog/buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost) compares all four Agras sizes. For moving cargo instead of spraying, see our [DJI FlyCart delivery drone guide](/blog/buy-dji-flycart-100-vs-flycart-30-australia-price-delivery-drone-payload-150-kg-limit), since the FlyCart 100 has the same listed dimensions.`,
      { h2: `Where the T100 is used` },
      `The T100 suits large paddocks, contractors who treat many properties and operations that also spread seed or fertiliser. See our guides to [drone weed spraying](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost), [orchard spray drones](/blog/buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices) and the wider [agricultural spraying drones guide](/blog/agricultural-spraying-drones-australia-guide).`,
      { h2: `Rules, licences and training` },
      `Spraying with a drone is commercial flying and involves chemical application, which varies by state. The T100 is a heavy aircraft, so confirm what that means for your accreditation and operator certificate on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules). You may also need a chemical application licence for your state or territory, and you should keep records of what you apply. Read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss training and set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**Large paddocks and contract spraying:** the [Agras T100](/product/dji-agras-t100) with at least two [DB2160 batteries](/product/dji-agras-db2160-intelligent-flight-battery) and a [C12000](/product/dji-c12000-intelligent-power-supply), once you have confirmed your site power.`,
        `**Seed and fertiliser work as well:** add the [150L Spreading System](/product/dji-150l-spreading-system).`,
        `**Fine-droplet spraying:** ask about the [Mist Nozzle Package](/product/dji-agras-t100-mist-nozzle-package).`,
        `**Lifting loads on the property:** ask about the [Lift System Kit](/product/dji-agras-t100-lift-system-kit).`,
        `**Spraying only, at a lower price:** compare the [Agras T70P](/product/dji-agras-t70p), [T50](/product/dji-agras-t50) and [T25P](/product/dji-agras-t25p).`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [spraying drone](/category/spraying-drones/spraying-drones) and [spraying accessory](/category/spraying-drones/spraying-drone-accessories) we supply, and the wider [spraying drones category](/category/spraying-drones). A [multispectral drone](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices) shows where to treat before you spray.`,
      { h2: `Get a free quote on a DJI Agras T100` },
      `Tell us the size of your property, the crops or weeds you treat, whether you also want to spread or lift and what power supply you have on site, and we will recommend a setup with the right batteries and charger and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a spray drone we recommend a written quote so we confirm the aircraft, batteries, charging and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI Agras T100 cost in Australia?`, a: `The aircraft is $30,380. With two DB2160 batteries ($4,080 each) and a C12000 power supply ($2,380) the total is $40,920, if the batteries and charger are bought separately. Ask us what your package includes.` },
        { q: `How much liquid does the T100 carry in Australia?`, a: `DJI says to keep the maximum takeoff weight at 149.9 kg in Australia. Subtracting the 75 kg aircraft weight leaves about 74.9 kg, so roughly 75 L of water-based spray per load, not 100 L (calculated).` },
        { q: `How fast does a T100 battery charge?`, a: `DJI lists 8 to 9 minutes for the DB2160 from 30% to 95% with the C12000 on a three-phase supply. A single-phase input is limited to 3,000 W, so charging is slower.` },
        { q: `Can the DJI Agras T100 spread and lift?`, a: `Yes. DJI lists a 150 L spreading tank with up to 100 kg in the box and a lifting system with a 100 kg load capacity. At the Australian weight limit both are lower, about 74.9 kg for spreading and 84.9 kg for lifting (calculated).` },
        { q: `What wind can the DJI Agras T100 spray in?`, a: `DJI lists a maximum wind resistance of under 6 m/s. Spray drift is also governed by the product label, so check the label as well as the forecast.` }
      ] }
    ],
    targetKeywords: ['dji agras t100', 'dji agras t100 price', 'agras t100 australia', 'dji t100 spray drone', 'agras t100 149.9 kg', 'agras t100 spreading system']
  },
  {
    id: 'post-52',
    slug: 'buy-dji-matrice-30t-australia-price-worry-free-combos-ip55-thermal-drone-setup-cost',
    intent: 'transactional',
    title: `Buy a DJI Matrice 30T in Australia: Price, Worry-Free Combos and Setup Cost for a Rugged Thermal Drone`,
    metaTitle: `DJI Matrice 30T Price Australia: Combos and Kit Guide`,
    metaDescription: `DJI Matrice 30T price in Australia: $14,917, or $15,473 as the Plus Combo. See IP55 and thermal specs, Matrice 30T vs 30 vs 4T and what to check before buying.`,
    subtitle: `What the weather-rated thermal Matrice costs, how the Basic and Plus combos differ, how it compares with the Matrice 30 and Matrice 4T and what to check before you buy.`,
    date: 'November 2026',
    dateISO: '2026-11-26',
    modifiedISO: '2026-11-26',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Thermal Drones', 'Buying Guide', 'Enterprise Drones'],
    excerpt: `The DJI Matrice 30T is rated IP55, flies from -20 °C to 50 °C and carries a 640 × 512 thermal camera and a 113 to 405 mm zoom. We set out its price, its published specifications and how it compares with the Matrice 4T.`,
    image: '/images/blog-matrice-30t-guide.webp',
    imageAlt: `DJI Matrice 30T weather-rated thermal enterprise drone, Plus Combo and Matrice 30`,
    relatedProducts: ['dji-matrice-30t', 'matrice-30t-worry-free-plus-combo', 'dji-matrice-30', 'dji-matrice-4t-plus-combo'],
    content: [
      `The DJI Matrice 30T is the weather-rated thermal aircraft in our range. DJI lists IP55 protection, operation from -20 °C to 50 °C and a flight time of up to 41 minutes, with a 640 × 512 thermal camera, a 48 MP zoom camera, a wide camera, an FPV camera and a laser rangefinder. If you have searched for a DJI Matrice 30T price in Australia, the useful answer is more than the sticker price: it is how the Basic and Plus combos differ, what the 30T adds over the Matrice 30 and what it gives up against the newer Matrice 4T. This guide sets out the prices, DJI's published specifications and the sums.`,
      { h2: `DJI Matrice 30T at a glance` },
      `The aircraft is listed at $14,917 in Australian dollars, and the Worry-Free Plus Combo is $15,473. These are the figures DJI publishes on its [Matrice 30 series specification page](https://enterprise.dji.com/matrice-30/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Flight time', 'Up to 41 min, 36 min hover (lab figures, for reference only)'],
          ['Weight', '3,770 g with two batteries, 4,069 g maximum takeoff weight'],
          ['Folded size', '365 × 215 × 195 mm'],
          ['Weather rating', 'IP55 (DJI notes the rating is not permanent and may reduce with long-term use)'],
          ['Operating temperature', '-20 °C to 50 °C'],
          ['Wind limit', '12 m/s'],
          ['Maximum speed', '23 m/s'],
          ['Zoom camera', '1/2-inch CMOS, 48 MP, 21 to 75 mm lens (113 to 405 mm equivalent), f/2.8 to f/4.2'],
          ['Wide camera', '1/2-inch CMOS, 12 MP, 24 mm equivalent, 84° field of view'],
          ['FPV camera', '1920 × 1080 at 30 fps, 161° field of view'],
          ['Laser rangefinder', '3 to 1,200 m (20% reflectivity), accuracy ±(0.2 m + 0.15% of distance)'],
          ['Obstacle sensing', 'Vision: forward 0.6 to 38 m, other directions 0.5 to 33 m. Infrared: 0.1 to 10 m'],
          ['Battery', 'TB30, 5,880 mAh, 26.1 V, 131.6 Wh, about 685 g each, two per aircraft'],
          ['Positioning', 'RTK: 1 cm + 1 ppm horizontal, 1.5 cm + 1 ppm vertical'],
          ['Video link', 'O3 Enterprise: up to 15 km (FCC) or 8 km (CE, SRRC, MIC), unobstructed'],
          ['Controller', '7.02-inch 1,200 cd/m² screen, IP54, about 3 h 18 min on the internal battery and about 6 h with the external battery']
        ]
      } },
      { img: { src: '/images/blog-matrice-30t-guide-inline-1.webp', alt: `DJI Matrice 30T weather-rated thermal enterprise drone`, caption: `The Matrice 30T combines a thermal camera, a zoom camera, a wide camera and a laser rangefinder.` } },
      { h2: `What the thermal camera does` },
      `The T in the name is the thermal camera. These are DJI's published figures for it.`,
      { table: {
        head: ['Thermal figure', 'DJI specification'],
        rows: [
          ['Sensor', 'Uncooled VOx microbolometer, 640 × 512, 12 µm pixel pitch'],
          ['Super-resolution mode', '1280 × 1024 photos and video'],
          ['Sensitivity', '50 mK or better at f/1.0'],
          ['Field of view', '61° diagonal, 9.1 mm lens (40 mm equivalent), f/1.0'],
          ['Temperature measurement', 'Spot meter and area measurement, with temperature alerts'],
          ['Temperature range', 'High gain -20 °C to 150 °C, low gain 0 °C to 500 °C'],
          ['Accuracy', '±2 °C or ±2%, using the larger value (lab figure, for reference only)'],
          ['Palettes', 'Ten, including White Hot, Black Hot, Iron Red, Arctic and Rainbow']
        ]
      } },
      `Native resolution is 640 × 512, which is 327,680 pixels (calculated). The 61° diagonal view is wider than the Matrice 4T's 45°, so each frame covers more ground, but it spreads the same 640 × 512 pixels over it, so fly closer for fine detail. The zoom camera spans 113 to 405 mm equivalent, about 3.6 times optical zoom (calculated), which lets you confirm what the thermal camera has found. Our guide to [how a thermal imager works](/blog/how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained) explains resolution and sensitivity in practice.`,
      { img: { src: '/images/blog-matrice-30t-guide-inline-2.webp', alt: `Close view of the DJI Matrice 30T payload with thermal, zoom and wide cameras`, caption: `The payload carries the thermal, zoom, wide and laser modules in one housing.` } },
      { h2: `DJI Matrice 30T price: the aircraft and the combos` },
      `These are the listed prices of the Matrice 30T, the Matrice 30 and their Worry-Free combos.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI Matrice 30T](/product/dji-matrice-30t)', '$14,917', 'The thermal aircraft'],
          ['[Matrice 30T Worry-Free Basic Combo](/product/matrice-30t-worry-free-basic-combo)', '$14,917', 'Bundled with DJI Care Enterprise Basic'],
          ['[Matrice 30T Worry-Free Plus Combo](/product/matrice-30t-worry-free-plus-combo)', '$15,473', 'Bundled with DJI Care Enterprise Plus'],
          ['[DJI Matrice 30](/product/dji-matrice-30)', '$10,989', 'The same airframe without the thermal camera'],
          ['[Matrice 30 Worry-Free Plus Combo](/product/matrice-30-worry-free-plus-combo)', '$11,363', 'Bundled with DJI Care Enterprise Plus']
        ]
      } },
      `The Plus Combo costs $556 more than the Basic Combo (calculated) for Care Enterprise Plus in place of Basic, so compare the DJI Care terms before you choose. The aircraft and the Basic Combo are listed at the same price, so ask us exactly what each includes. The thermal camera adds $3,928 to the aircraft price over the Matrice 30 and $4,110 to the Plus Combo price (both calculated). We do not list spare TB30 batteries or the battery station as separate items, so ask for them when you quote.`,
      `The batteries matter because they are heavy: two TB30 batteries weigh about 1,370 g, which is about 36% of the 3,770 g aircraft weight (calculated). DJI's BS30 battery station is rated at 525 W and charges two TB30 batteries from 20% to 90% in about 30 minutes, or from 0% to 100% in about 50 minutes (lab figures, for reference only).`,
      { h2: `Matrice 30T, Matrice 30 or Matrice 4T?` },
      `The 30T competes mainly with the Matrice 4T, which is smaller and newer. This table compares the Plus Combos with DJI's figures.`,
      { table: {
        head: ['Item', 'Matrice 30T Plus Combo', 'Matrice 4T Plus Combo'],
        rows: [
          ['Price (AUD)', '[$15,473](/product/matrice-30t-worry-free-plus-combo)', '[$11,248](/product/dji-matrice-4t-plus-combo)'],
          ['Flight time', 'Up to 41 min', 'Up to 49 min'],
          ['Weather rating', 'IP55', 'DJI lists no standard protection level'],
          ['Operating temperature', '-20 °C to 50 °C', '-10 °C to 40 °C'],
          ['Weight', '3,770 g with two batteries', '1,219 g'],
          ['Thermal field of view', '61° diagonal', '45° diagonal'],
          ['Zoom', '113 to 405 mm equivalent, continuous', '168 mm tele, up to 112× hybrid'],
          ['Laser rangefinder', '3 to 1,200 m', 'Up to 1,800 m'],
          ['Video link', 'Up to 15 km (FCC)', 'Up to 25 km (FCC)']
        ]
      } },
      `The 30T Plus Combo costs $4,225 more than the 4T Plus Combo (calculated). That buys the IP55 rating, a wider operating temperature range and a wider thermal view. The 4T gives you more flight time, about a third of the weight and a longer video link. Choose the 30T if you work in rain, dust or temperature extremes; choose the [Matrice 4T](/product/dji-matrice-4-thermal) if you want the lighter, newer aircraft. Our [Matrice 4T price and setup guide](/blog/buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost) covers it, and the [thermal drone comparison](/blog/buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices) adds the Mavic 3T. For a lower-cost portable option see our [Mavic 3T price guide](/blog/buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost).`,
      { img: { src: '/images/blog-matrice-30t-guide-inline-3.webp', alt: `DJI Matrice 30T Worry-Free Plus Combo and DJI Matrice 30 Worry-Free Plus Combo`, caption: `The Matrice 30T and Matrice 30 share the same airframe; the T adds the thermal camera.` } },
      { h2: `Where the Matrice 30T is used` },
      `The weather rating suits work that cannot wait for good conditions: [search and rescue](/blog/buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices), [power line inspection](/blog/buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices), [solar farm inspection](/blog/buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices), [roof and building inspection](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices) and [livestock checks](/blog/buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices). Our guide to [waterproof drones and IP ratings](/blog/waterproof-drones-ip-ratings-explained) explains what IP55 does and does not cover, and our [thermal drones guide](/blog/thermal-drones-australia-guide) compares every thermal aircraft we supply.`,
      { h2: `Limits to know before you buy` },
      { ul: [
        `**Weather:** IP55 protects against dust and water jets, but DJI notes the rating is not permanent and may reduce over time, and the controller is rated IP54.`,
        `**Wind:** DJI lists 12 m/s maximum wind resistance, so check forecasts before offshore or high-ground work.`,
        `**Weight:** at 3,770 g the 30T is about three times the Matrice 4T's weight, so plan transport and the case.`,
        `**Video link:** up to 15 km (FCC) or 8 km (CE, SRRC, MIC) unobstructed, so range is shorter than the Matrice 4T's.`,
        `**Software support:** DJI's specification page states guaranteed software updates until 31 December 2024. Ask us about current firmware support before you buy, especially for a fleet purchase.`,
        `**Measurement accuracy:** ±2 °C or ±2% is a lab figure, so treat spot temperatures as indicative and follow your own inspection procedure for formal reports.`
      ] },
      { h2: `Rules, licences and training` },
      `Commercial inspection and public-safety flying has extra requirements beyond the standard rules, which are daylight, visual line of sight, 120 m maximum height and at least 30 m from people. Check what applies to you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**A weather-rated thermal aircraft:** the [Matrice 30T](/product/dji-matrice-30t), or the [Worry-Free Plus Combo](/product/matrice-30t-worry-free-plus-combo) for the higher Care tier.`,
        `**A rugged aircraft without thermal:** the [Matrice 30](/product/dji-matrice-30) at $10,989.`,
        `**A lighter, newer thermal aircraft:** the [Matrice 4T Plus Combo](/product/dji-matrice-4t-plus-combo) at $11,248.`,
        `**A lower-cost portable thermal drone:** the [Mavic 3T](/product/dji-mavic-3t-worry-free-basic-combo).`,
        `**A dock for unattended flights:** see our [Dock 3 guide](/blog/buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box).`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [DJI Matrice aircraft](/category/enterprise-drones/dji-matrice) and [enterprise accessory](/category/enterprise-drones/enterprise-accessories) we supply, plus [thermal cameras](/category/cameras-sensors/thermal-cameras) for aircraft you already own. Our [Matrice range guide](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) and [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explain how the range fits together.`,
      { h2: `Get a free quote on a DJI Matrice 30T` },
      `Tell us what you inspect or search, the weather and temperatures you work in and how many flights a day you plan, and we will recommend a setup with the right batteries and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we recommend a written quote so we confirm the package, batteries and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI Matrice 30T cost in Australia?`, a: `The aircraft is $14,917 and the Worry-Free Plus Combo is $15,473. The Plus Combo is $556 more than the Basic Combo (calculated). Ask us what each package includes.` },
        { q: `Is the DJI Matrice 30T waterproof?`, a: `DJI lists an IP55 rating, which covers dust and water jets, with the note that the rating is not permanent and may reduce over time. It is not a submersible rating.` },
        { q: `How long does the Matrice 30T fly?`, a: `DJI lists up to 41 minutes of flight and 36 minutes of hover in lab conditions, with two TB30 batteries. Real flights are shorter.` },
        { q: `What resolution is the Matrice 30T thermal camera?`, a: `640 × 512 native with a 12 µm pixel pitch and 50 mK or better sensitivity, and 1280 × 1024 in super-resolution mode.` },
        { q: `Matrice 30T or Matrice 4T?`, a: `The 30T is rated IP55 and works from -20 °C to 50 °C, but it weighs about three times as much, flies for up to 41 minutes against 49 and costs $4,225 more in the Plus Combo (calculated). The 4T suits lighter, fair-weather work.` }
      ] }
    ],
    targetKeywords: ['dji matrice 30t', 'dji matrice 30t price', 'matrice 30t australia', 'matrice 30t worry free combo', 'matrice 30t ip55', 'matrice 30t vs 4t']
  },
  {
    id: 'post-53',
    slug: 'buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro',
    intent: 'transactional',
    title: `Buy a DJI Mini 3 Fly More Combo in Australia: Price, What You Get and Spare Battery Costs`,
    metaTitle: `DJI Mini 3 Price Australia: Fly More Combo $839 Guide`,
    metaDescription: `DJI Mini 3 Fly More Combo price in Australia: $839 with the DJI RC. See battery sums, flight time, what it adds over the $659 kit and Mini 3 vs Mini 4 Pro.`,
    subtitle: `What the Mini 3 Fly More Combo costs, what it adds over the single kit, how the spare batteries add up and how the Mini 3 compares with the Mini 4K and Mini 4 Pro.`,
    date: 'November 2026',
    dateISO: '2026-11-26',
    modifiedISO: '2026-11-26',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'DJI Mini'],
    excerpt: `The DJI Mini 3 Fly More Combo with the DJI RC is $839. We set out what it adds over the $659 kit, the spare battery sums, DJI's published specifications and how it compares with the Mini 4K and Mini 4 Pro.`,
    image: '/images/blog-mini-3-fly-more-combo-guide.webp',
    imageAlt: `DJI Mini 3 Fly More Combo with the DJI RC, a spare battery and the Two-Way Charging Hub`,
    relatedProducts: ['dji-mini-3-fly-more-combo-dji-rc', 'dji-mini-3-dji-rc', 'dji-mini-3-series-intelligent-flight-battery', 'dji-mini-4-pro-mini-3-series-two-way-charging-hub'],
    content: [
      `The DJI Mini 3 Fly More Combo with the DJI RC screen controller is listed at $839 in Australian dollars, with free express shipping to any Australian address. If you have searched for a DJI Mini 3 Fly More Combo price in Australia, the useful answer is more than the sticker price: it is what the combo adds over the single kit, how the spare batteries add up and whether the Mini 3 is still the right choice against the Mini 4K and the Mini 4 Pro. This guide sets out the prices, DJI's published specifications and the sums, including one detail about the Plus battery that affects the aircraft's weight.`,
      { h2: `DJI Mini 3 at a glance` },
      `These are the figures DJI publishes on its [Mini 3 specification page](https://www.dji.com/global/mini-3/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Takeoff weight', '248 g with the standard battery; about 290 g with the Intelligent Flight Battery Plus'],
          ['Flight time', 'Up to 38 min with the standard battery, up to 51 min with the Plus battery (rated, in a wind tunnel)'],
          ['Hover time and range', '33 min hover and 18 km with the standard battery; 44 min and 25 km with the Plus battery'],
          ['Camera', '1/1.3-inch CMOS, 48 MP, 24 mm equivalent lens, f/1.7'],
          ['Video', '4K at 24, 25 or 30 fps; 2.7K and 1080p up to 60 fps; 100 Mbps; HDR at 24 to 30 fps'],
          ['Gimbal', '3-axis, with True Vertical Shooting'],
          ['Wind resistance', '10.7 m/s (Level 5)'],
          ['Operating temperature', '-10 °C to 40 °C'],
          ['Obstacle sensing', 'Downward vision system only'],
          ['Video link', 'DJI O2: up to 10 km (FCC) or 6 km (CE), 720p live view'],
          ['Battery', '2,453 mAh, 18.1 Wh, about 80.5 g (Plus: 3,850 mAh, 28.4 Wh, about 121 g)'],
          ['Charging', '64 min on the aircraft or 56 min in the Two-Way Charging Hub with a 30 W charger']
        ]
      } },
      { img: { src: '/images/blog-mini-3-fly-more-combo-guide-inline-1.webp', alt: `DJI Mini 3 Fly More Combo with the DJI RC screen controller and spare batteries`, caption: `The Mini 3 Fly More Combo with the DJI RC adds spare batteries to the screen-controller kit.` } },
      { h2: `What the Fly More Combo adds` },
      `The Mini 3 is sold in three packages. These are the listed prices.`,
      { table: {
        head: ['Package', 'Price (AUD)', 'What is in it'],
        rows: [
          ['[DJI Mini 3 (DJI RC-N1)](/product/dji-mini-3-dji-rc-n1)', '$509', 'Aircraft with the phone-based RC-N1 controller'],
          ['[DJI Mini 3 (DJI RC)](/product/dji-mini-3-dji-rc)', '$659', 'Aircraft with the DJI RC screen controller'],
          ['[DJI Mini 3 Fly More Combo (DJI RC)](/product/dji-mini-3-fly-more-combo-dji-rc)', '$839', 'The DJI RC kit plus extra batteries, a charging hub and a shoulder bag']
        ]
      } },
      `The Fly More Combo costs $180 more than the DJI RC kit and $330 more than the RC-N1 kit (both calculated). The product photo shows the aircraft, the DJI RC and two spare batteries, and we confirm the exact contents when you ask for a quote. Buying separately, a spare [battery](/product/dji-mini-3-series-intelligent-flight-battery) is $99 and the [Two-Way Charging Hub](/product/dji-mini-4-pro-mini-3-series-two-way-charging-hub) is $69, so if the combo includes two spare batteries and a hub, the same items would cost $267 separately (calculated), $87 more than the $180 the combo adds. To compare it with the Mini 5 Pro and Mini 4 Pro, read our guide to [which DJI Mini to buy](/blog/which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time).`,
      { h2: `Spare batteries: standard or Plus` },
      `Flight time is what the Mini 3 buyer runs out of first. This table compares the two batteries on DJI's figures and our prices.`,
      { table: {
        head: ['Battery', 'Price (AUD)', 'Rated flight time', 'Price per rated minute (calculated)', 'Weight'],
        rows: [
          ['[Standard battery](/product/dji-mini-3-series-intelligent-flight-battery)', '$99', '38 min', 'about $2.61', 'About 80.5 g'],
          ['[Intelligent Flight Battery Plus](/product/dji-mini-4-pro-mini-3-series-intelligent-flight-battery-plus)', '$149', '51 min', 'about $2.92', 'About 121 g']
        ]
      } },
      { img: { src: '/images/blog-mini-3-fly-more-combo-guide-inline-2.webp', alt: `DJI Mini 3 series Intelligent Flight Battery and Intelligent Flight Battery Plus`, caption: `The standard battery keeps the Mini 3 under 249 g; the Plus battery adds flight time and weight.` } },
      `The Plus battery gives 13 more rated minutes for $50 more, but it takes the aircraft to about 290 g, above the 249 g class, and DJI advises against mounting extra items such as a propeller guard with it. If staying under 249 g matters to you, check what that means on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) before you choose the Plus battery. Charging takes 56 minutes per standard battery in the hub, so three batteries take about 2 hours 48 minutes one after another (calculated), because the hub charges them in sequence. A pilot with three standard batteries has 114 rated minutes in the air (3 × 38, calculated), and real flights are shorter. Our guide to [batteries, chargers and propellers](/blog/dji-drone-battery-charger-propeller-guide) explains how to plan a day of flying.`,
      { h2: `Controller: DJI RC or RC-N1` },
      `The DJI RC has a built-in screen and runs the DJI Fly app itself, so there is no phone to mount, and the Fly More Combo we list includes it. The RC-N1 uses your own phone, which costs less at $509 for the kit but ties up your phone while you fly, and DJI lists the RC-N1 with a 6-hour operating time that drops to 4 hours when it charges a phone. Choose the DJI RC if you want a quick, self-contained set-up.`,
      { img: { src: '/images/blog-mini-3-fly-more-combo-guide-inline-3.webp', alt: `DJI Mini 3 with the DJI RC screen controller and DJI Mini 3 with the RC-N1 controller`, caption: `The DJI RC has a built-in screen; the RC-N1 uses your phone.` } },
      { h2: `Mini 3, Mini 4K or Mini 4 Pro?` },
      `The Mini 3 is no longer the newest Mini, so compare it before you buy. This table uses the Fly More Combo prices we list and DJI's published figures for the Mini 3 and Mini 4 Pro.`,
      { table: {
        head: ['Aircraft', 'Fly More Combo (AUD)', 'Rated flight time', 'Obstacle sensing', 'Video'],
        rows: [
          ['[Mini 4K](/product/dji-mini-4k-fly-more-combo)', '$619', 'See our Mini 4K guide', 'See our Mini 4K guide', 'See our Mini 4K guide'],
          ['[Mini 3](/product/dji-mini-3-fly-more-combo-dji-rc)', '$839', '38 min (51 with Plus)', 'Downward only', '4K up to 30 fps'],
          ['[Mini 4 Pro](/product/dji-mini-4-pro-fly-more-combo)', '$1,449', '34 min (45 with Plus)', 'Omnidirectional', '4K up to 100 fps']
        ]
      } },
      `The Mini 4K Fly More Combo is $220 less than the Mini 3 combo (calculated); our [Mini 4K vs Mini 3 guide](/blog/buy-dji-mini-4k-vs-mini-3-australia-prices) compares them in full. The Mini 4 Pro costs $610 more (calculated) and adds omnidirectional obstacle sensing and 4K at up to 100 fps, though DJI rates its flight time lower than the Mini 3's; see our [Mini 4 Pro guide](/blog/buy-dji-mini-4-pro-australia-combos-batteries-accessories). For the newest model see the [Mini 5 Pro guide](/blog/buy-dji-mini-5-pro-australia-combos-prices), and for the Lito line that sits between the Mini 3 and Mini 4 Pro on price see our [DJI Lito X1 guide](/blog/buy-dji-lito-x1-vs-lito-1-australia-price-fly-more-combos-rc-n3-rc-2-batteries). The Mini 3 suits a first drone or a travel drone when you want a large 1/1.3-inch sensor, long rated flight time and a low price.`,
      { h2: `Limits to know before you buy` },
      { ul: [
        `**Obstacle sensing:** the Mini 3 senses downward only, so it does not detect obstacles ahead, behind or beside it. Fly in open areas and keep it in sight.`,
        `**Wind:** DJI lists 10.7 m/s (Level 5) as the maximum wind resistance. Check the forecast, because a light drone moves quickly in gusts.`,
        `**Live view:** the DJI O2 link gives 720p live view, which is enough to frame shots but not to judge fine detail.`,
        `**Weight with the Plus battery:** about 290 g, above 249 g, with the CASA implications above.`
      ] },
      { h2: `Rules, registration and where to fly` },
      `The standard CASA conditions are flying in daylight, within visual line of sight, below 120 m and at least 30 m from people. Check what applies to you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Which Mini 3 package should you buy?` },
      { ul: [
        `**A first drone on a tight budget:** the [Mini 3 with the RC-N1](/product/dji-mini-3-dji-rc-n1) at $509.`,
        `**A self-contained screen controller:** the [Mini 3 with the DJI RC](/product/dji-mini-3-dji-rc) at $659.`,
        `**Travel and full-day flying:** the [Fly More Combo](/product/dji-mini-3-fly-more-combo-dji-rc) at $839.`,
        `**More obstacle sensing and 4K at 100 fps:** the [Mini 4 Pro](/product/dji-mini-4-pro).`,
        `**The lowest price:** the [Mini 4K Fly More Combo](/product/dji-mini-4k-fly-more-combo).`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [DJI Mini and Air drone](/category/camera-drones/dji-mini-and-air) we supply, plus [batteries](/category/batteries) and [propellers](/product/dji-mini-3-lito-series-propellers) for the Mini 3. Our [best drones for beginners guide](/blog/best-drones-for-beginners-australia) and [best DJI drone buyers guide](/blog/best-drone-for-sale-australia-2026-buyers-guide) compare the whole range.`,
      { h2: `Get a free quote on a DJI Mini 3 Fly More Combo` },
      `Tell us which package you want, whether you want a Plus battery and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Mini 3 Fly More Combo in Australia?`, a: `The Fly More Combo with the DJI RC is $839, which is $180 more than the Mini 3 with the DJI RC at $659. Shipping is free.` },
        { q: `What is in the DJI Mini 3 Fly More Combo?`, a: `The aircraft, the DJI RC screen controller, spare batteries, a charging hub and a shoulder bag. We confirm the exact contents when you ask for a quote.` },
        { q: `How long does the Mini 3 fly?`, a: `DJI rates it at up to 38 minutes with the standard battery and 51 minutes with the Plus battery, in a wind tunnel. Real flights are shorter.` },
        { q: `Is the DJI Mini 3 under 249 g?`, a: `DJI lists 248 g with the standard battery. With the Intelligent Flight Battery Plus it weighs about 290 g, so check the CASA rules before using it.` },
        { q: `How long does delivery to Western Australia take?`, a: `Western Australian addresses typically arrive in 2 to 4 business days from dispatch, and shipping is free by express courier with signature on delivery.` }
      ] }
    ],
    targetKeywords: ['dji mini 3 fly more combo', 'dji mini 3 fly more combo price', 'dji mini 3 australia', 'dji mini 3 dji rc', 'mini 3 spare battery', 'dji mini 3 vs mini 4 pro', 'dji mini 3 price in australia']
  },
  {
    id: 'post-54',
    slug: 'buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost',
    intent: 'transactional',
    title: `Buy a Spray Drone in Australia: How to Choose by Tank Size, Price and Setup Cost`,
    metaTitle: `Spray Drone Price Australia: How to Choose a Size`,
    metaDescription: `Spray drone price in Australia from $17,530. Compare four DJI Agras sizes by tank, loads per hectare, battery and charger costs and what a working kit costs.`,
    subtitle: `Four DJI Agras spray drones compared by tank size, price, loads per hectare and the cost of a working kit, with a guide to each model.`,
    date: 'November 2026',
    dateISO: '2026-11-26',
    modifiedISO: '2026-11-26',
    readTime: '11 min read',
    author: 'Flight Operations Team',
    tags: ['Agricultural Drones', 'Buying Guide', 'Spraying Drones'],
    excerpt: `A spray drone costs from $17,530 for the aircraft and $29,410 with batteries and a charger. We compare the DJI Agras T25P, T50, T70P and T100 by tank, loads per hectare and kit cost.`,
    image: '/images/blog-spray-drone-guide.webp',
    imageAlt: `DJI Agras T25P, DJI Agras T70P and DJI Agras T100 spray drones`,
    relatedProducts: ['dji-agras-t25p', 'dji-agras-t50', 'dji-agras-t70p', 'dji-agras-t100'],
    content: [
      `A spray drone for sale in Australia costs from $17,530 for the aircraft alone, and a working setup with batteries and a charger costs from $29,410. If you have searched for a spray drone or a drone sprayer, the useful question is not which one is best, it is which size matches the area you treat, because the tank, the batteries and the charger all scale together. We supply four DJI Agras aircraft, from a 20 L tank to a 100 L tank. This guide compares them by price, tank, loads per hectare and kit cost, and points to the full guide for each.`,
      { h2: `Spray drones compared: four DJI Agras sizes` },
      `These are the figures DJI publishes and our listed aircraft prices.`,
      { table: {
        head: ['Model', 'Aircraft price (AUD)', 'Spray tank', 'Maximum flow rate', 'Spray width', 'Spreading tank'],
        rows: [
          ['[Agras T25P](/product/dji-agras-t25p)', '$17,530', '20 L', '16 L/min, 24 L/min with 4 nozzles', '4 to 7 m', '30 L'],
          ['[Agras T50](/product/dji-agras-t50)', '$21,999', '40 L', '16 L/min, 24 L/min with 4 sprinklers', '4 to 11 m', '75 L (50 kg load)'],
          ['[Agras T70P](/product/dji-agras-t70p)', '$20,380', '70 L', '30 L/min, 40 L/min with 4 sprinklers', '4 to 11 m', '100 L (70 kg load)'],
          ['[Agras T100](/product/dji-agras-t100)', '$30,380', '100 L', '30 L/min, 40 L/min with 4 nozzles', '5 to 13 m', '150 L (100 kg load)']
        ]
      } },
      { img: { src: '/images/blog-spray-drone-guide-inline-1.webp', alt: `DJI Agras T25P and DJI Agras T50 spray drones`, caption: `The T25P and T50 suit small and mid-size properties.` } },
      `The T70P is listed below the T50 on our prices while carrying 70 L instead of 40 L, so compare them before you decide. For the Australian takeoff limit that applies to the T100, see its guide below.`,
      { h2: `How many loads does a property need?` },
      `The label of the product you apply sets the rate in litres per hectare, so these sums use an example rate of 15 L/ha. The loads are the number of tank fills needed to cover each property size.`,
      { table: {
        head: ['Area at 15 L/ha', 'Product needed', 'T25P (20 L)', 'T50 (40 L)', 'T70P (70 L)', 'T100 in Australia (about 75 L)'],
        rows: [
          ['20 ha', '300 L', '15 loads', '8 loads', '5 loads', '4 loads'],
          ['50 ha', '750 L', '38 loads', '19 loads', '11 loads', '10 loads'],
          ['100 ha', '1,500 L', '75 loads', '38 loads', '22 loads', '20 loads']
        ]
      } },
      `Every load means a refill and a battery change, so the time you save with a bigger tank is mostly time not spent on the ground. The T100's 100 L tank carries about 75 L in Australia because DJI says to keep the maximum takeoff weight at 149.9 kg here, which we explain in our [T100 guide](/blog/buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading). Our [T25P vs T50 vs T100 guide](/blog/buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices) counts loads for every model.`,
      { h2: `What a working kit costs` },
      `The aircraft is only part of the price. Each model needs flight batteries and a charger, and the price of those depends on the model. This table sums an aircraft with three batteries and a charger from our listed prices.`,
      { table: {
        head: ['Model', 'Batteries and charger', 'Kit total (AUD)'],
        rows: [
          ['[T25P](/product/dji-agras-t25p)', 'Three [DB800 batteries](/product/dji-agras-db800-intelligent-flight-battery) $9,570 and a C8000 battery station $2,310', '$29,410'],
          ['[T50](/product/dji-agras-t50)', 'Three [DB1560 batteries](/product/dji-agras-db1560-intelligent-flight-battery) $11,550 and a [C10000](/product/dji-c10000-intelligent-power-supply) $2,310', '$35,859'],
          ['[T70P](/product/dji-agras-t70p)', 'Three [DB2160 batteries](/product/dji-agras-db2160-intelligent-flight-battery) $12,240 and a [C12000](/product/dji-c12000-intelligent-power-supply) $2,380', '$35,000'],
          ['[T100](/product/dji-agras-t100)', 'Three DB2160 batteries $12,240 and a C12000 $2,380', '$45,000']
        ]
      } },
      `These totals assume the batteries and the charger are bought separately, so ask what your package already includes, because a package that includes them is cheaper. The T70P and T100 charge from a C12000 that rates 12,000 W on a three-phase supply but only 3,000 W on single-phase, so check your site power before you buy; our [T70P guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading) sets out the charging sums.`,
      { h2: `Price per litre of tank` },
      `Comparing aircraft price with tank size shows where the value sits.`,
      { table: {
        head: ['Model', 'Price (AUD)', 'Spray tank', 'Aircraft price per litre of tank'],
        rows: [
          ['[Agras T25P](/product/dji-agras-t25p)', '$17,530', '20 L', 'about $877'],
          ['[Agras T50](/product/dji-agras-t50)', '$21,999', '40 L', 'about $550'],
          ['[Agras T70P](/product/dji-agras-t70p)', '$20,380', '70 L', 'about $291'],
          ['[Agras T100](/product/dji-agras-t100)', '$30,380', '100 L', 'about $304']
        ]
      } },
      { img: { src: '/images/blog-spray-drone-guide-inline-2.webp', alt: `DJI Agras T70P and DJI Agras T100 spray drones`, caption: `The T70P and T100 are the large-tank aircraft in the range.` } },
      `The T70P has the lowest price per litre of tank on our prices. Price per litre is not the only measure: a larger aircraft needs more charging power, a heavier case and more space to transport, and the T100's price per litre of Australian payload is about $406 (calculated from the 149.9 kg limit).`,
      { h2: `Spreading, mist and lifting options` },
      `All four aircraft can spread granular products as well as spray, and the options we list are priced separately. The [T50 Spreading System](/product/dji-agras-t50-spreading-system) is $2,200 and the [T50 Atomized Sprinkler Package](/product/dji-agras-t50-atomized-sprinkler-package) is $1,100. For the T100, the [150L Spreading System](/product/dji-150l-spreading-system) is $3,010, the [Mist Nozzle Package](/product/dji-agras-t100-mist-nozzle-package) is $2,170 and the [Lift System Kit](/product/dji-agras-t100-lift-system-kit) is $1,460. Ask us which configuration is in the package you want, because it changes the price. Our [spreader drone guide](/blog/buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared) covers seeding and fertiliser work in detail, and our [DJI FlyCart guide](/blog/buy-dji-flycart-100-vs-flycart-30-australia-price-delivery-drone-payload-150-kg-limit) covers moving cargo instead of spraying.`,
      { img: { src: '/images/blog-spray-drone-guide-inline-3.webp', alt: `DJI Agras T50 Spreading System and DJI 150L Spreading System`, caption: `Spreading systems let the same aircraft apply seed and granular fertiliser.` } },
      { h2: `Choose by the work you do` },
      { ul: [
        `**Small blocks, orchards and one operator:** the [T25P](/product/dji-agras-t25p). Read our [T25P price and setup guide](/blog/buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone).`,
        `**Tens of hectares a season:** the [T50](/product/dji-agras-t50). Read our [T50 price and setup guide](/blog/buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading).`,
        `**Large paddocks where price per litre matters:** the [T70P](/product/dji-agras-t70p). Read our [T70P price and setup guide](/blog/buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading).`,
        `**Contractors, spreading and lifting as well as spraying:** the [T100](/product/dji-agras-t100). Read our [T100 price and setup guide](/blog/buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading).`
      ] },
      { h2: `What else you need before the first flight` },
      `A spray drone is commercial flying with chemical application, which varies by state. You will need an operator with the right accreditation, an operator certificate where required, a chemical application licence for your state or territory and records of what you apply. DJI lists a wind limit of 6 m/s or less for the aircraft we compare, and the product label sets spray drift limits as well, so check the label and the forecast. The T70P and T100 are heavy aircraft by CASA's weight groups, so confirm your obligations on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules). Read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss training and set-up when you ask for a quote.`,
      { h2: `Where spray drones are used` },
      `Spray drones are used for [weed control](/blog/buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost), crop and pasture spraying, [orchard and tree-crop work](/blog/buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices) and spreading seed and fertiliser. Our [agricultural spraying drones guide](/blog/agricultural-spraying-drones-australia-guide) covers the wider picture, and a [multispectral drone](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices) shows where to treat before you spray.`,
      { h2: `Spares and related equipment` },
      `Browse every [spraying drone](/category/spraying-drones/spraying-drones) and [spraying accessory](/category/spraying-drones/spraying-drone-accessories) we supply, and the wider [spraying drones category](/category/spraying-drones). Our guide to [Agras batteries, chargers and power supplies](/blog/buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100) explains how to size the charging side.`,
      { h2: `Get a free quote on a spray drone` },
      `Tell us the size of your property, the crops or weeds you treat, whether you also want to spread and what power supply you have on site, and we will recommend the right aircraft with the right batteries and charger and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a spray drone we recommend a written quote so we confirm the aircraft, batteries, charging and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a spray drone cost in Australia?`, a: `The DJI Agras aircraft we list run from $17,530 (T25P) to $30,380 (T100). With three batteries and a charger the kits total $29,410, $35,859, $35,000 and $45,000 for the T25P, T50, T70P and T100, if the batteries and charger are bought separately.` },
        { q: `Which spray drone is best for 50 hectares?`, a: `At an example rate of 15 L/ha, 50 ha needs 750 L, which is 38 loads of the T25P, 19 of the T50, 11 of the T70P or about 10 of the T100 in Australia (calculated). Check the product label for your actual rate.` },
        { q: `What do I need besides the drone?`, a: `Flight batteries, a charger, a water supply and mixing set-up, a trained operator, the right accreditation and a chemical application licence for your state or territory.` },
        { q: `Can a spray drone spread seed and fertiliser?`, a: `Yes. DJI lists spreading tanks of 30 L (T25P), 75 L (T50), 100 L (T70P) and 150 L (T100), and the spreading systems are priced separately.` },
        { q: `What wind can a spray drone work in?`, a: `DJI lists a maximum wind resistance of 6 m/s or less for the aircraft we compare. The product label sets drift limits as well, so check the label and the forecast.` }
      ] }
    ],
    targetKeywords: ['spray drone', 'drone sprayer', 'spray drone for sale', 'spray drone price australia', 'best spray drone', 'spray drone for farm']
  },
  {
    id: 'post-55',
    slug: 'buy-dji-lito-x1-vs-lito-1-australia-price-fly-more-combos-rc-n3-rc-2-batteries',
    intent: 'transactional',
    title: `Buy a DJI Lito X1 or Lito 1 in Australia: Prices, Fly More Combos and Which to Choose`,
    metaTitle: `DJI Lito X1 Price Australia: Combos and Lito 1 Compared`,
    metaDescription: `DJI Lito X1 price in Australia from $619, Lito 1 from $539. Compare the Fly More Combos, spare batteries, the Plus battery weight note and the Mini 4 Pro.`,
    subtitle: `What each Lito package costs, what the X1 adds over the Lito 1, how the spare batteries add up and how the Lito X1 compares with the Mini 3 and Mini 4 Pro.`,
    date: 'November 2026',
    dateISO: '2026-11-28',
    modifiedISO: '2026-11-28',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'DJI Lito'],
    excerpt: `The DJI Lito X1 starts at $619 and the Lito 1 at $539. We set out every Lito package and battery price, DJI's published specifications and how the Lito X1 compares with the Mini 3 and Mini 4 Pro.`,
    image: '/images/blog-lito-guide.webp',
    imageAlt: `DJI Lito X1, DJI Lito X1 Fly More Combo Plus and DJI Lito 1 Fly More Combo`,
    relatedProducts: ['dji-lito-x1', 'dji-lito-x1-fly-more-combo-dji-rc-n3', 'dji-lito-1', 'dji-lito-series-intelligent-flight-battery-plus'],
    content: [
      `The DJI Lito X1 is listed from $619 in Australian dollars, and the Lito 1 from $539, with free express shipping to any Australian address. If you have searched for a DJI Lito X1 price in Australia, the useful answer is more than the sticker price: it is which of the six Lito packages to buy, what the X1 adds over the Lito 1, how the spare batteries add up and how the Lito compares with the Mini range. This guide sets out the prices, DJI's published specifications and the sums, including one detail about the Plus battery that changes the aircraft's weight.`,
      { h2: `DJI Lito X1 at a glance` },
      `These are the figures DJI publishes on its [Lito X1 specification page](https://www.dji.com/global/lito-x1/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Takeoff weight', 'About 249 g with the standard battery; about 340 g maximum with propeller guards, battery, ND filter and microSD card'],
          ['Flight time', 'Up to 36 min with the standard battery, up to 52 min with the Plus battery (rated, in a wind tunnel); typical 23 min and 37 min'],
          ['Camera', '1/1.3-inch CMOS, 48 MP, 24 mm equivalent lens, f/1.7, 82.1° field of view'],
          ['Video', '4K up to 60 fps (100 fps slow motion), D-Log M 10-bit, vertical shooting, up to 130 Mbps'],
          ['Speed and wind', '18 m/s in Sport mode, 12 m/s in Normal mode; wind resistance 10.7 m/s'],
          ['Obstacle sensing', 'Omnidirectional monocular vision, forward-facing LiDAR (0.5 to 36 m) and a bottom infrared sensor'],
          ['Storage', '42 GB internal'],
          ['Video link', 'DJI O4, up to 15 km (IC) or 8 km (CE, SRRC, MIC), 1080p/60 live view'],
          ['Battery', '2,788 mAh, about 74 g (Plus battery: 4,680 mAh, about 118 g)'],
          ['Operating temperature', '-10 °C to 40 °C']
        ]
      } },
      { img: { src: '/images/blog-lito-guide-inline-1.webp', alt: `DJI Lito X1 Fly More Combo with the RC-N3 controller, batteries and shoulder bag`, caption: `The Lito X1 Fly More Combo pictured with the RC-N3 controller, three batteries and a shoulder bag.` } },
      { h2: `Lito X1 vs Lito 1: what the extra $80 buys` },
      `The two aircraft share the same weight class, flight time, speed and wind rating. The differences are the camera, the sensing and the storage, and they cost $80 on the aircraft and $120 in the Fly More Combo (both calculated). For the RC 2 against the RC-N3, see our [DJI RC 2 price guide](/blog/buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings).`,
      { table: {
        head: ['Item', 'DJI Lito 1', 'DJI Lito X1'],
        rows: [
          ['Price, aircraft (AUD)', '[$539](/product/dji-lito-1)', '[$619](/product/dji-lito-x1)'],
          ['Price, Fly More Combo with RC-N3 (AUD)', '[$779](/product/dji-lito-1-fly-more-combo-dji-rc-n3)', '[$899](/product/dji-lito-x1-fly-more-combo-dji-rc-n3)'],
          ['Camera sensor', '1/2-inch CMOS, 48 MP', '1/1.3-inch CMOS, 48 MP'],
          ['Lens', '26.2 mm equivalent, f/1.8, 79°', '24 mm equivalent, f/1.7, 82.1°'],
          ['Closest focus', '4 m', '1 m'],
          ['Obstacle sensing', 'Omnidirectional monocular vision and a bottom infrared sensor', 'The same, plus forward-facing LiDAR'],
          ['Internal storage', 'None', '42 GB'],
          ['Rated flight time', '36 min (52 min with Plus battery)', '36 min (52 min with Plus battery)'],
          ['Standard battery', '2,590 mAh, about 79 g, [$79](/product/dji-lito-1-intelligent-flight-battery)', '2,788 mAh, about 74 g, [$99](/product/dji-lito-x1-intelligent-flight-battery)']
        ]
      } },
      `The X1 has the larger sensor and the brighter lens, which matters at dusk and indoors, and the forward LiDAR, which helps it detect obstacles ahead. The Lito 1 has no internal storage, so it needs a microSD card. Choose the [Lito 1](/product/dji-lito-1) if budget is the limit and you fly in good light. Choose the [Lito X1](/product/dji-lito-x1) if you want the better camera and forward sensing for $80 more.`,
      { h2: `DJI Lito prices and Fly More Combos` },
      `These are the listed prices of every Lito package.`,
      { table: {
        head: ['Package', 'Price (AUD)', 'Notes'],
        rows: [
          ['[DJI Lito 1](/product/dji-lito-1)', '$539', 'Aircraft'],
          ['[DJI Lito 1 Fly More Combo (RC-N3)](/product/dji-lito-1-fly-more-combo-dji-rc-n3)', '$779', 'Fly More Combo with the RC-N3 controller'],
          ['[DJI Lito X1](/product/dji-lito-x1)', '$619', 'Aircraft'],
          ['[DJI Lito X1 Fly More Combo (RC-N3)](/product/dji-lito-x1-fly-more-combo-dji-rc-n3)', '$899', 'Fly More Combo with the RC-N3 controller'],
          ['[DJI Lito X1 Fly More Combo (RC 2)](/product/dji-lito-x1-fly-more-combo-dji-rc-2)', '$1,069', 'Fly More Combo with the RC 2 screen controller'],
          ['[DJI Lito X1 Fly More Combo Plus (RC 2)](/product/dji-lito-x1-fly-more-combo-plus-dji-rc-2)', '$1,199', 'The Plus combo, which DJI pairs with the Plus battery']
        ]
      } },
      `Choosing the RC 2 screen controller adds $170 to the X1 combo, and the Plus combo adds another $130, so $300 more than the RC-N3 combo in total (all calculated). The listing photos show three batteries and a shoulder bag with each Fly More Combo and a charging hub with the X1 combos, and we confirm the exact contents when you ask for a quote. Our [controllers guide](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro) explains whether the RC 2 is worth it.`,
      { img: { src: '/images/blog-lito-guide-inline-3.webp', alt: `DJI Lito X1 Fly More Combo with RC 2 and DJI Lito X1 Fly More Combo Plus with RC 2`, caption: `The RC 2 combos add a screen controller; the Plus combo adds the larger battery.` } },
      { h2: `Spare batteries: standard or Plus` },
      `Flight time is what small-drone buyers run out of first. This table compares the batteries on DJI's rated figures and our prices.`,
      { table: {
        head: ['Battery', 'Price (AUD)', 'Rated flight time', 'Price per rated minute (calculated)'],
        rows: [
          ['[Lito 1 battery](/product/dji-lito-1-intelligent-flight-battery)', '$79', '36 min', 'about $2.19'],
          ['[Lito X1 battery](/product/dji-lito-x1-intelligent-flight-battery)', '$99', '36 min', 'about $2.75'],
          ['[Lito Series Plus battery](/product/dji-lito-series-intelligent-flight-battery-plus)', '$159', '52 min', 'about $3.06']
        ]
      } },
      { img: { src: '/images/blog-lito-guide-inline-2.webp', alt: `DJI Lito X1 Intelligent Flight Battery and DJI Lito Series Intelligent Flight Battery Plus`, caption: `The Plus battery adds 16 rated minutes but also weight.` } },
      `The Plus battery costs $60 more than the X1 battery for 16 more rated minutes, which is $3.75 per added minute (calculated). It also changes the aircraft's weight class: DJI says the aircraft weighs more than 249 g with the Plus battery, and in the EU and UK the Plus battery is only compliant with the Lito X1 Fly More Combo Plus. In Australia, check what that means for you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) before choosing it. The [Lito X1 charging hub](/product/dji-lito-x1-charging-hub) and the [Lito 1 charging hub](/product/dji-lito-1-charging-hub) are $69 each. Our guide to [batteries, chargers and propellers](/blog/dji-drone-battery-charger-propeller-guide) explains how to plan a day of flying.`,
      { h2: `Lito X1 vs Mini 3 and Mini 4 Pro` },
      `The Lito sits between the cheapest Minis and the Mini 4 Pro. This table uses the Fly More Combo prices we list and DJI's published figures.`,
      { table: {
        head: ['Aircraft', 'Fly More Combo (AUD)', 'Rated flight time', 'Obstacle sensing', '4K video'],
        rows: [
          ['[Mini 3](/product/dji-mini-3-fly-more-combo-dji-rc)', '$839', '38 min (51 with Plus)', 'Downward only', 'Up to 30 fps'],
          ['[Lito X1](/product/dji-lito-x1-fly-more-combo-dji-rc-n3)', '$899 with RC-N3, $1,069 with RC 2', '36 min (52 with Plus)', 'Omnidirectional monocular vision plus forward LiDAR', 'Up to 100 fps (slow motion)'],
          ['[Mini 4 Pro](/product/dji-mini-4-pro-fly-more-combo)', '$1,449', '34 min (45 with Plus)', 'Omnidirectional binocular vision plus 3D infrared', 'Up to 100 fps (slow motion)']
        ]
      } },
      `The Lito X1 combo with the RC-N3 is $60 more than the Mini 3 Fly More Combo (calculated), and it adds omnidirectional sensing and 4K slow motion at 100 fps, where the Mini 3 tops out at 30 fps. The Mini 4 Pro combo is $380 more than the Lito X1 combo with the RC 2 and $550 more than the one with the RC-N3 (both calculated). See our guides to the [Mini 3 Fly More Combo](/blog/buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro), the [Mini 4K vs Mini 3](/blog/buy-dji-mini-4k-vs-mini-3-australia-prices), the [Mini 4 Pro](/blog/buy-dji-mini-4-pro-australia-combos-batteries-accessories), the [Mini 5 Pro](/blog/buy-dji-mini-5-pro-australia-combos-prices) and the [Flip](/blog/buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro).`,
      { h2: `Limits to know before you buy` },
      { ul: [
        `**Wind:** DJI lists 10.7 m/s as the maximum wind resistance, so check the forecast.`,
        `**Weight with accessories:** the 340 g maximum takeoff weight is with propeller guards, an ND filter and a card, and the Plus battery takes the aircraft above 249 g.`,
        `**Storage on the Lito 1:** it has no internal storage, so budget for a microSD card.`,
        `**Rated flight times:** these are wind tunnel figures, and DJI's typical flight times are shorter: 23 minutes with the standard battery and 37 minutes with the Plus.`
      ] },
      { h2: `Rules, registration and where to fly` },
      `The standard CASA conditions are flying in daylight, within visual line of sight, below 120 m and at least 30 m from people. Check what applies to you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Which Lito should you buy?` },
      { ul: [
        `**The lowest price:** the [Lito 1](/product/dji-lito-1) at $539.`,
        `**A better camera and forward sensing:** the [Lito X1](/product/dji-lito-x1) at $619.`,
        `**Travel and full-day flying:** the [Lito X1 Fly More Combo](/product/dji-lito-x1-fly-more-combo-dji-rc-n3) at $899.`,
        `**A screen controller:** the [Fly More Combo with RC 2](/product/dji-lito-x1-fly-more-combo-dji-rc-2) at $1,069.`,
        `**More flight time:** the [Plus combo](/product/dji-lito-x1-fly-more-combo-plus-dji-rc-2) at $1,199, once you have checked the weight note.`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [DJI Lito aircraft](/category/camera-drones/dji-lito) we supply, plus [batteries](/category/batteries) and [propellers](/product/dji-mini-3-lito-series-propellers). Our [best drones for beginners guide](/blog/best-drones-for-beginners-australia) and [best DJI drone buyers guide](/blog/best-drone-for-sale-australia-2026-buyers-guide) compare the whole range.`,
      { h2: `Get a free quote on a DJI Lito` },
      `Tell us which package you want, whether you want a Plus battery and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Lito X1 in Australia?`, a: `The Lito X1 aircraft is $619, the Fly More Combo with the RC-N3 is $899, with the RC 2 it is $1,069 and the Plus combo with the RC 2 is $1,199. Shipping is free.` },
        { q: `What is the difference between the DJI Lito 1 and Lito X1?`, a: `The X1 has a 1/1.3-inch sensor with an f/1.7 lens against 1/2-inch and f/1.8, adds forward-facing LiDAR and has 42 GB of internal storage, while the Lito 1 has none. Both are rated for 36 minutes of flight. The X1 costs $80 more.` },
        { q: `How long does the DJI Lito fly?`, a: `DJI rates it at up to 36 minutes with the standard battery and 52 minutes with the Plus battery, in a wind tunnel. Typical flights are 23 and 37 minutes.` },
        { q: `Is the DJI Lito under 249 g?`, a: `DJI lists about 249 g with the standard battery. With the Plus battery it weighs more than 249 g, so check the CASA rules before using it.` },
        { q: `Is the DJI Lito X1 better than the Mini 3?`, a: `The Lito X1 combo with the RC-N3 is $60 more than the Mini 3 Fly More Combo and adds omnidirectional sensing and forward LiDAR, where the Mini 3 senses downward only. DJI rates the Mini 3 slightly longer on the standard battery at 38 minutes against 36.` }
      ] }
    ],
    targetKeywords: ['dji lito x1', 'dji lito', 'dji lito 1', 'dji lito x1 fly more combo', 'dji lito x1 price', 'dji lito x1 vs mini 4 pro']
  },
  {
    id: 'post-56',
    slug: 'buy-dji-flycart-100-vs-flycart-30-australia-price-delivery-drone-payload-150-kg-limit',
    intent: 'transactional',
    title: `Buy a DJI FlyCart Delivery Drone in Australia: FlyCart 100 vs FlyCart 30 Prices and Payload`,
    metaTitle: `DJI FlyCart 100 vs FlyCart 30: Price and Payload Guide`,
    metaDescription: `DJI FlyCart 30 is $26,830 and the FlyCart 100 Basic Package $53,130. Compare payload, range, winch options and DJI's 150 kg Australian limit, with free quotes.`,
    subtitle: `What each delivery drone costs, what each can carry, why DJI restricts the FlyCart 100 to 150 kg in Australia and which one suits your site.`,
    date: 'November 2026',
    dateISO: '2026-11-28',
    modifiedISO: '2026-11-28',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Enterprise Drones', 'Buying Guide', 'Delivery Drones'],
    excerpt: `The DJI FlyCart 30 is $26,830 and the FlyCart 100 Basic Package is $53,130. We set out DJI's published payload and range figures, the Australian weight limit and what each drone suits.`,
    image: '/images/blog-flycart-guide.webp',
    imageAlt: `DJI FlyCart 30, DJI FlyCart 100 Basic Package and DJI Dual Battery Lifting System`,
    relatedProducts: ['dji-flycart-30', 'dji-flycart-100-basic-package', 'dji-dual-battery-lifting-system', 'dji-agras-db2160-intelligent-flight-battery'],
    content: [
      `A delivery drone moves heavy loads across ground a vehicle cannot cross quickly: a gully, a river, a rough paddock or a remote site. We supply two from DJI, the FlyCart 30 at $26,830 and the FlyCart 100 Basic Package at $53,130. If you have searched for a delivery drone or a DJI FlyCart price in Australia, the useful answer is how much each can actually carry and how far, and DJI's page for the FlyCart 100 carries a note that matters here: its takeoff weight is restricted to 150 kg in Australia. This guide sets out the prices, DJI's published figures, what that limit leaves for cargo and which drone suits which job.`,
      { h2: `DJI FlyCart 30 vs FlyCart 100 at a glance` },
      `These are the figures DJI publishes on its [FlyCart 30](https://www.dji.com/global/flycart-30/specs) and [FlyCart 100](https://www.dji.com/global/flycart-100/specs) specification pages.`,
      { table: {
        head: ['Specification', 'DJI FlyCart 30', 'DJI FlyCart 100'],
        rows: [
          ['Price (AUD)', '[$26,830](/product/dji-flycart-30)', '[$53,130](/product/dji-flycart-100-basic-package) (Basic Package)'],
          ['Weight without payload', '42.5 kg without batteries, 65 kg with two DB2000 batteries', '55.2 kg with the lifting system, 60.2 kg with the winch (excluding batteries, battery compartment, cable and hook)'],
          ['Maximum takeoff weight', '95 kg', '170 kg, restricted to 150 kg in Australia'],
          ['Batteries', 'Two DB2000: 38,000 mAh, 52.22 V, 1,984.4 Wh and about 11.3 kg each', 'DB2160: 41 Ah, 52 V, 14.7 kg; dual or single battery configuration'],
          ['Flight time with a load', '18 min with 30 kg (dual battery)', '14 min at 149.9 kg takeoff weight (dual battery)'],
          ['Range with a load', '16 km with 30 kg (dual battery); 28 km empty', '12 km at 149.9 kg takeoff weight (dual battery)'],
          ['Cargo options', 'Cargo case up to 40 kg; optional winch with a 20 m cable', 'Winch with a 0 to 30 m cable, or the dual-battery lifting system with a 10 m cable'],
          ['Parachute', 'For loads up to 95 kg, minimum opening height 60 m', 'Minimum opening height 100 m, touchdown speed up to 7 m/s'],
          ['Weather and wind', 'IP55, -20 °C to 45 °C, 12 m/s', 'IP55, -20 °C to 40 °C, 12 m/s at takeoff and landing'],
          ['Maximum speed', '20 m/s', '20 m/s'],
          ['Video link', 'O3, up to 20 km (FCC) or 8 km (CE)', 'O4, up to 20 km (FCC) or 10 km (CE)']
        ]
      } },
      { img: { src: '/images/blog-flycart-guide-inline-1.webp', alt: `DJI FlyCart 30 delivery drone`, caption: `The FlyCart 30 carries a cargo case or a winch under an eight-rotor airframe.` } },
      { h2: `FlyCart 30: payload and the winch` },
      `DJI lists a 95 kg maximum takeoff weight for the FlyCart 30. Subtract the 65 kg aircraft weight with two batteries and 30 kg is left for cargo (calculated), which matches DJI's dual-battery payload figure. In dual-battery mode DJI lists 18 minutes of flight and 16 km with a 30 kg load. In single-battery mode the payload rises to 40 kg but flight time falls to 9 minutes and range to 8 km. The optional winch lowers cargo on a 20 m cable at up to 0.8 m/s retraction speed, with touchdown release and swing control, so the aircraft does not have to land. DJI's page states guaranteed software updates until 31 December 2026, so ask us about current support before you buy.`,
      { h2: `FlyCart 100: what the Australian limit leaves` },
      `DJI lists a 170 kg maximum takeoff weight for the FlyCart 100 and a note that it is restricted to 150 kg in Brazil, Japan, Australia, Turkey, Saudi Arabia and Argentina. DJI's flight time and range figures are measured at a 149.9 kg takeoff weight. Subtracting the aircraft and battery weights from 149.9 kg gives the most cargo that can be carried here. These sums are calculated, and DJI excludes the battery compartment, cable and hook weights from its figure, so the real payload is lower.`,
      { table: {
        head: ['Configuration', 'Aircraft weight (without batteries)', 'Two DB2160 batteries', 'Cargo at 149.9 kg, at most (calculated)'],
        rows: [
          ['Lifting system', '55.2 kg', '29.4 kg', '65.3 kg'],
          ['Winch system', '60.2 kg', '29.4 kg', '60.3 kg']
        ]
      } },
      `So the FlyCart 100 carries at most about 65 kg in Australia with the lifting system and about 60 kg with the winch, against 30 kg for the FlyCart 30. It flies for 14 minutes and 12 km at that weight in dual-battery mode. Ask us to confirm the exact payload for your configuration before you order.`,
      { img: { src: '/images/blog-flycart-guide-inline-2.webp', alt: `DJI FlyCart 100 Basic Package delivery drone`, caption: `The FlyCart 100 has the same listed dimensions as the Agras T100 and is restricted to 150 kg in Australia.` } },
      { h2: `DJI FlyCart prices and options` },
      `These are the listed prices.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI FlyCart 30](/product/dji-flycart-30)', '$26,830', 'The aircraft; ask what is in the package'],
          ['[DJI FlyCart 100 (Basic Package)](/product/dji-flycart-100-basic-package)', '$53,130', 'Ask what is in the package'],
          ['[DJI Dual Battery Lifting System](/product/dji-dual-battery-lifting-system)', '$3,990', 'For the DJI FlyCart; ask us to confirm the model it fits'],
          ['[DJI Agras DB2160 battery](/product/dji-agras-db2160-intelligent-flight-battery)', '$4,080', 'The DB2160 DJI lists for the FlyCart 100']
        ]
      } },
      `The FlyCart 100 Basic Package costs $26,300 more than the FlyCart 30 (calculated). For that you carry at most about twice the cargo in Australia, since 65.3 kg is 2.2 times 30 kg, and the aircraft price is 2.0 times higher (both calculated). Two DB2160 batteries bought separately would be $8,160 (calculated), so ask whether the package includes them. The FlyCart 30 uses the DB2000 battery and C8000 charger, so ask us about them when you quote.`,
      { img: { src: '/images/blog-flycart-guide-inline-3.webp', alt: `DJI Dual Battery Lifting System for the DJI FlyCart`, caption: `A lifting system or winch carries the cargo under the airframe.` } },
      { h2: `Charging and power` },
      `The FlyCart 30 battery stores 1.98 kWh, so a pair holds about 3.97 kWh (calculated). DJI lists the C8000 charger at 7,200 W with dual input and 3,600 W with a single input, and a maximum charging power of 5,700 W for the DB2000. Plan the supply for your site with an electrician. The FlyCart 100 uses the DB2160 at 41 Ah and 52 V, about 2.13 kWh (calculated), and our [Agras T100 guide](/blog/buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading) explains the charging power that battery needs.`,
      { h2: `Which delivery drone suits which job` },
      { ul: [
        `**Loads up to 30 kg over short distances:** the [FlyCart 30](/product/dji-flycart-30), such as parts, bags of feed or medical supplies.`,
        `**Heavier loads, about 60 kg:** the [FlyCart 100](/product/dji-flycart-100-basic-package), if you can use the extra range and cargo and can manage a 150 kg aircraft.`,
        `**Delivery without landing:** a winch, which lowers the load and releases it on touchdown.`,
        `**Spraying as well as lifting:** compare the [Agras T100](/product/dji-agras-t100), which has the same listed dimensions, in our [spray drone buying guide](/blog/buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost).`
      ] },
      { h2: `Rules, approvals and training` },
      `Delivery drones are heavy aircraft and carrying and releasing loads brings extra obligations, including operator certification and, for many jobs, approvals beyond the standard rules. Check what applies to your operation on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss training and set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**A first delivery drone for light loads:** the [FlyCart 30](/product/dji-flycart-30).`,
        `**The heaviest loads we supply:** the [FlyCart 100 Basic Package](/product/dji-flycart-100-basic-package) with a [lifting system](/product/dji-dual-battery-lifting-system) or winch.`,
        `**A multi-use enterprise platform instead:** see our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide).`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [delivery drone](/category/enterprise-drones/delivery-drones) and [enterprise accessory](/category/enterprise-drones/enterprise-accessories) we supply, and the wider [enterprise drones category](/category/enterprise-drones).`,
      { h2: `Get a free quote on a DJI FlyCart` },
      `Tell us what you need to carry, how far and how often, and the power supply you have on site, and we will recommend the right aircraft with the right batteries and cargo system and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a delivery drone we recommend a written quote so we confirm the aircraft, batteries, cargo system and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI FlyCart cost in Australia?`, a: `The FlyCart 30 is $26,830 and the FlyCart 100 Basic Package is $53,130. The Dual Battery Lifting System is $3,990. Ask us what each package includes.` },
        { q: `How much can the DJI FlyCart 100 carry in Australia?`, a: `DJI restricts its takeoff weight to 150 kg in Australia. Subtracting the aircraft and two DB2160 batteries from 149.9 kg leaves at most about 65 kg with the lifting system and about 60 kg with the winch, before the weights DJI excludes (calculated).` },
        { q: `How much can the DJI FlyCart 30 carry?`, a: `30 kg in dual-battery mode, with 18 minutes of flight and 16 km range at that load. In single-battery mode DJI lists up to 40 kg with 9 minutes and 8 km.` },
        { q: `Is the DJI FlyCart waterproof?`, a: `DJI lists IP55 for both aircraft, with the note that the rating is not permanent and may decline with wear. It is not a submersible rating.` },
        { q: `Do I need approval to fly a delivery drone in Australia?`, a: `Heavy aircraft and cargo operations carry extra obligations beyond the standard rules. Check the CASA website and speak to us about training and set-up.` }
      ] }
    ],
    targetKeywords: ['dji flycart 100', 'dji flycart 30', 'dji flycart 30 price', 'delivery drone', 'heavy lift drone', 'flycart 100 australia']
  },
  {
    id: 'post-57',
    slug: 'buy-dji-avata-2-australia-price-fly-smart-vs-fly-more-combo-goggles-n3-vs-goggles-3',
    intent: 'transactional',
    title: `Buy a DJI Avata 2 in Australia: Prices, Fly Smart vs Fly More Combos and Which Goggles to Choose`,
    metaTitle: `DJI Avata 2 Price Australia: Fly Smart vs Fly More Combo`,
    metaDescription: `DJI Avata 2 price in Australia from $649. Compare the Fly Smart and Fly More Combos, Goggles N3 vs Goggles 3, spare battery sums and what each package costs.`,
    subtitle: `What each Avata 2 package costs, what the goggles and spare batteries add, and how to choose between the Fly Smart and Fly More Combos.`,
    date: 'November 2026',
    dateISO: '2026-11-29',
    modifiedISO: '2026-11-29',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['FPV Drones', 'Buying Guide', 'DJI Avata'],
    excerpt: `The DJI Avata 2 starts at $649 for the drone alone and $1,049 with goggles and a controller. We set out all five packages, the goggles and battery sums and DJI's published specifications.`,
    image: '/images/blog-avata-2-guide.webp',
    imageAlt: `DJI Avata 2 Fly Smart Combo with goggles, motion controller and batteries, the Avata 2 drone and DJI Goggles 3`,
    relatedProducts: ['dji-avata-2-fly-smart-combo-single-battery', 'dji-avata-2-fly-more-combo-single-battery', 'dji-avata-2-drone-only', 'dji-avata-2-intelligent-flight-battery'],
    content: [
      `The DJI Avata 2 is listed from $649 in Australian dollars for the drone alone, and from $1,049 with goggles and a motion controller, with free express shipping to any Australian address. If you have searched for a DJI Avata 2 price in Australia, the useful answer is which of the five packages to buy, because the Fly Smart and Fly More Combos differ in the goggles, and the three-battery versions differ in what the spare batteries cost. This guide sets out every price, DJI's published specifications and the sums, so you can see what each step up really costs.`,
      { h2: `DJI Avata 2 at a glance` },
      `These are the figures DJI publishes on its [Avata 2 specification page](https://www.dji.com/global/avata-2/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Takeoff weight', 'About 377 g, size 185 × 212 × 64 mm'],
          ['Flight time', 'About 23 min flying, about 21 min hovering (wind tunnel and laboratory figures)'],
          ['Speed', '8 m/s Normal, 16 m/s Sport, 27 m/s Manual mode'],
          ['Camera', '1/1.3-inch sensor, 12 MP, 155° field of view, 12 mm equivalent, f/2.8'],
          ['Video', '4K 16:9 up to 100 fps, 4K 4:3 up to 60 fps, 1080p up to 120 fps, up to 130 Mbps, D-Log M'],
          ['Obstacle sensing', 'Downward and backward visual positioning; no forward obstacle sensing is listed'],
          ['Wind and temperature', 'Wind resistance 10.7 m/s (Level 5), -10 °C to 40 °C'],
          ['Storage', '46 GB internal'],
          ['Video link', 'DJI O4, 1080p live view up to 100 fps'],
          ['Battery', '2,150 mAh, 31.7 Wh, about 145 g; 45 min to charge fully in the charging hub (60 W), 88 min directly on the drone (30 W)']
        ]
      } },
      { img: { src: '/images/blog-avata-2-guide-inline-1.webp', alt: `DJI Avata 2 Fly Smart Combo with the drone, Goggles N3 and RC Motion 3`, caption: `The Fly Smart Combo pairs the Avata 2 with the Goggles N3 and the RC Motion 3.` } },
      { h2: `DJI Avata 2 prices: all five packages` },
      `These are the listed prices of every Avata 2 package.`,
      { table: {
        head: ['Package', 'Price (AUD)', 'What is in it'],
        rows: [
          ['[Avata 2, drone only](/product/dji-avata-2-drone-only)', '$649', 'No controller or goggles'],
          ['[Fly Smart Combo, single battery](/product/dji-avata-2-fly-smart-combo-single-battery)', '$1,049', 'Goggles N3 and RC Motion 3'],
          ['[Fly Smart Combo, three batteries](/product/dji-avata-2-fly-smart-combo-three-batteries)', '$1,279', 'Goggles N3, RC Motion 3, three batteries and a charging hub'],
          ['[Fly More Combo, single battery](/product/dji-avata-2-fly-more-combo-single-battery)', '$1,269', 'Goggles 3 and RC Motion 3'],
          ['[Fly More Combo, three batteries](/product/dji-avata-2-fly-more-combo-three-batteries)', '$1,559', 'Goggles 3, RC Motion 3 and three batteries']
        ]
      } },
      `We confirm the exact contents of each package when you ask for a quote. Buying separately, the [Goggles N3](/product/dji-goggles-n3) are $359, the [Goggles 3](/product/dji-goggles-3) are $869 and the [RC Motion 3](/product/dji-rc-motion-3) is $139. To see how its single-axis gimbal compares, read [what a drone gimbal is](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one). To see where it ranks, read our [best FPV drone guide](/blog/best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners).`,
      { h2: `What the goggles add` },
      `The two combos differ mainly in the goggles. These sums compare each combo with the drone-only price and with buying the parts separately (all calculated).`,
      { table: {
        head: ['Package', 'Extra over drone only', 'Parts bought separately', 'Saving in the combo'],
        rows: [
          ['Fly Smart Combo (N3 and RC Motion 3)', '$400', '$498 ($359 + $139)', '$98'],
          ['Fly More Combo (Goggles 3 and RC Motion 3)', '$620', '$1,008 ($869 + $139)', '$388']
        ]
      } },
      `The Goggles 3 are $510 more than the N3 on their own, but inside the combos the Fly More Combo costs only $220 more than the Fly Smart Combo (single battery, both calculated). If you want the better goggles, the Fly More Combo is the cheaper way to get them. If you want the lowest entry price, the Fly Smart Combo is $400 over the drone alone.`,
      { img: { src: '/images/blog-avata-2-guide-inline-3.webp', alt: `DJI Goggles 3 and DJI Goggles N3`, caption: `The Goggles 3 are the premium option and the Goggles N3 the lower-cost one.` } },
      { h2: `Spare batteries and the three-battery combos` },
      `Flight time is what FPV pilots run out of first. The [Avata 2 battery](/product/dji-avata-2-intelligent-flight-battery) is $119 for about 23 rated minutes, which is about $5.17 per rated minute (calculated), and the [two-way charging hub](/product/dji-avata-2-two-way-charging-hub) is $79. Three batteries give about 69 rated minutes in total (3 × 23, calculated), and real flights are shorter because FPV flying is hard on the battery.`,
      { table: {
        head: ['Upgrade', 'Extra cost in the combo', 'Same items bought separately (calculated)', 'Result'],
        rows: [
          ['Fly Smart: single to three batteries', '$230', 'Two batteries $238 plus hub $79 is $317', 'Combo saves $87'],
          ['Fly More: single to three batteries', '$290', 'Two batteries $238, or $317 with the hub', 'Saves $27 only if the hub is included']
        ]
      } },
      `The Fly More three-battery upgrade is only good value if it includes the charging hub, so ask us when you quote. A set of [Avata 2 propellers](/product/dji-avata-2-propellers) is $19, and FPV pilots should carry spares. Our guide to [batteries, chargers and propellers](/blog/dji-drone-battery-charger-propeller-guide) explains how to plan a day of flying.`,
      { img: { src: '/images/blog-avata-2-guide-inline-2.webp', alt: `DJI Avata 2 Intelligent Flight Battery and DJI Avata 2 Two-Way Charging Hub`, caption: `The Avata 2 battery and charging hub are the two spares worth buying first.` } },
      { h2: `Avata 2 or Avata 360, Neo 2 and Mini?` },
      `The Avata 2 is the lighter FPV option. The [Avata 360 drone only](/product/dji-avata-360-drone-only) is $799, $150 more than the Avata 2, and adds a 360-degree camera and omnidirectional sensing; our [Avata 2 vs Avata 360 guide](/blog/dji-avata-360-vs-avata-2-fpv-drone-guide) compares them. If you want a small drone to learn on rather than an FPV drone, see the [Neo 2 vs Flip vs Mini 4 Pro guide](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) and our [best drones for beginners guide](/blog/best-drones-for-beginners-australia). The goggles themselves are covered in our [FPV goggles guide](/blog/buy-fpv-goggles-australia-dji-goggles-3-vs-n3), and the controllers in our [controllers guide](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro).`,
      { h2: `Limits to know before you buy` },
      { ul: [
        `**Sensing:** DJI lists downward and backward visual positioning and no forward obstacle sensing, so the Avata 2 does not detect obstacles ahead. Practise in open spaces.`,
        `**Weight:** at about 377 g it is heavier than a 250 g drone, so check the CASA rules for your flying.`,
        `**Wind:** DJI lists 10.7 m/s as the maximum wind resistance for a drone that is built to move fast.`,
        `**FPV rules:** flying with goggles brings extra requirements, such as keeping the aircraft in sight, often with a spotter. Check [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) before you fly.`
      ] },
      { h2: `Rules, registration and where to fly` },
      `The standard CASA conditions are flying in daylight, within visual line of sight, below 120 m and at least 30 m from people. Read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Which Avata 2 package should you buy?` },
      { ul: [
        `**You already own goggles:** the [drone only](/product/dji-avata-2-drone-only) at $649.`,
        `**The lowest price with everything:** the [Fly Smart Combo](/product/dji-avata-2-fly-smart-combo-single-battery) at $1,049.`,
        `**Better goggles:** the [Fly More Combo](/product/dji-avata-2-fly-more-combo-single-battery) at $1,269.`,
        `**A full day of flying:** the [Fly Smart three-battery Combo](/product/dji-avata-2-fly-smart-combo-three-batteries) at $1,279, which includes the hub.`,
        `**The most flight time with the best goggles:** the [Fly More three-battery Combo](/product/dji-avata-2-fly-more-combo-three-batteries) at $1,559.`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [DJI Neo and FPV drone](/category/camera-drones/dji-neo-and-fpv) we supply, plus [batteries](/category/batteries), [controllers and goggles](/category/batteries/controllers-and-goggles) and [propellers](/product/dji-avata-2-propellers).`,
      { h2: `Get a free quote on a DJI Avata 2` },
      `Tell us which package you want, whether you need extra batteries and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Avata 2 in Australia?`, a: `The drone alone is $649. The Fly Smart Combo is $1,049, the Fly More Combo is $1,269, and the three-battery versions are $1,279 and $1,559. Shipping is free.` },
        { q: `What is the difference between the Avata 2 Fly Smart and Fly More Combos?`, a: `The Fly Smart Combo includes the Goggles N3 and RC Motion 3, and the Fly More Combo includes the Goggles 3 and RC Motion 3. Inside the combos the Goggles 3 add $220, although they are $510 more than the N3 on their own.` },
        { q: `How long does the DJI Avata 2 fly?`, a: `DJI lists about 23 minutes of flight and 21 minutes of hover in test conditions. A spare battery is $119.` },
        { q: `Does the DJI Avata 2 avoid obstacles?`, a: `DJI lists downward and backward visual positioning and no forward obstacle sensing, so it does not detect obstacles ahead.` },
        { q: `Is the DJI Avata 2 good for beginners?`, a: `It is easy to start with in Normal mode at 8 m/s, but it has no forward sensing and FPV flying has extra rules, so practise in open space and read the CASA guidance first.` }
      ] }
    ],
    targetKeywords: ['dji avata 2', 'dji avata 2 price', 'dji avata 2 fly more combo', 'dji avata 2 fly smart combo', 'dji avata 2 goggles', 'dji avata 2 australia']
  },
  {
    id: 'post-58',
    slug: 'buy-survey-drone-australia-photogrammetry-mavic-3-enterprise-matrice-4e-zenmuse-p1-prices',
    intent: 'transactional',
    title: `Buy a Survey Drone in Australia: Mavic 3 Enterprise, Matrice 4E or Zenmuse P1 Compared by Price`,
    metaTitle: `Survey Drone Australia: Prices and Photogrammetry Setups`,
    metaDescription: `Survey drone prices in Australia from $6,049. Compare the Mavic 3 Enterprise, Matrice 4E and Zenmuse P1 on Matrice 400, with RTK base costs and free quotes.`,
    subtitle: `Which photogrammetry drone to buy for surveying and mapping, what each setup costs with an RTK base station and how the three options compare.`,
    date: 'November 2026',
    dateISO: '2026-11-29',
    modifiedISO: '2026-11-29',
    readTime: '11 min read',
    author: 'Flight Operations Team',
    tags: ['Enterprise Drones', 'Buying Guide', 'Surveying'],
    excerpt: `A survey drone setup costs from $6,049 for the aircraft and $29,950 for a full-frame Zenmuse P1 on a Matrice 400. We compare three DJI options by camera, positioning and price, with the RTK base costs.`,
    image: '/images/blog-survey-drone-guide.webp',
    imageAlt: `DJI Mavic 3 Enterprise, DJI Matrice 4E and DJI Zenmuse P1 photogrammetry camera`,
    relatedProducts: ['dji-mavic-3-enterprise', 'dji-matrice-4-enterprise', 'dji-zenmuse-p1', 'd-rtk-3-multifunctional-station'],
    content: [
      `A survey drone is more than an aircraft. It is a mapping camera, centimetre-level positioning and processing software, and the price depends on how accurate the finished map has to be. If you have searched for a survey drone or a photogrammetry drone in Australia, the useful answer is which of three DJI options matches your work: the Mavic 3 Enterprise from $6,049, the Matrice 4E from $7,395 or a full-frame Zenmuse P1 on a Matrice 400 from $29,950 (calculated). This guide sets out DJI's published figures, what each setup costs with an RTK base station and where each one stops being enough.`,
      { h2: `Survey drone options at a glance` },
      `These are the figures DJI publishes on its [Mavic 3 Enterprise](https://enterprise.dji.com/mavic-3-enterprise/specs), [Matrice 4 series](https://enterprise.dji.com/matrice-4-series/specs), [Zenmuse P1](https://enterprise.dji.com/zenmuse-p1/specs) and [Matrice 400](https://enterprise.dji.com/matrice-400/specs) specification pages.`,
      { table: {
        head: ['', 'Mavic 3 Enterprise', 'Matrice 4E', 'Zenmuse P1 on Matrice 400'],
        rows: [
          ['Price (AUD)', '[$6,049](/product/dji-mavic-3-enterprise)', '[$7,395](/product/dji-matrice-4-enterprise)', '[$11,400](/product/dji-zenmuse-p1) plus [$18,550](/product/dji-matrice-400-worry-free-plus-combo)'],
          ['Mapping camera', '4/3 CMOS, 20 MP, mechanical shutter to 1/2000 s', '4/3 CMOS, 20 MP, mechanical shutter to 1/2000 s, 5280 × 3956', 'Full frame 35.9 × 24 mm, 45 MP, 4.4 µm pixels, 8192 × 5460'],
          ['Lens', '24 mm equivalent, f/2.8 to f/11', '24 mm equivalent, f/2.8 to f/11', 'DJI DL 24, 35 or 50 mm f/2.8'],
          ['Positioning', 'RTK module (24 g) gives 1 cm + 1 ppm horizontal, 1.5 cm + 1 ppm vertical', 'RTK fix 1 cm + 1 ppm horizontal, 1.5 cm + 1 ppm vertical', 'Matrice 400 RTK fix 1 cm + 1 ppm horizontal, 1.5 cm + 1 ppm vertical'],
          ['Absolute accuracy listed', 'See DJI mapping documentation', 'See DJI mapping documentation', '3 cm horizontal, 5 cm vertical (at 3 cm GSD, 15 m/s, 75% front and 55% side overlap)'],
          ['Minimum photo interval', 'See DJI specifications', '0.5 s', '0.7 s'],
          ['Flight time', 'Up to 45 min', 'Up to 49 min', 'Matrice 400 up to 59 min with an H30T payload'],
          ['Weight', '915 g', '1,219 g', 'Matrice 400 9,740 g with batteries; P1 about 800 g'],
          ['Wind limit', '12 m/s', '12 m/s at takeoff and landing', '12 m/s at takeoff and landing']
        ]
      } },
      { img: { src: '/images/blog-survey-drone-guide-inline-1.webp', alt: `DJI Mavic 3E Worry-Free Plus Combo survey drone`, caption: `The Mavic 3 Enterprise is the lowest-cost route to an RTK mapping aircraft.` } },
      { h2: `Positioning accuracy is not map accuracy` },
      `RTK corrections tell the aircraft where it is to about 1 cm horizontally and 1.5 cm vertically, plus 1 ppm of distance from the base. That is the accuracy of the aircraft's position, not of the finished map. The map's accuracy also depends on the camera, the flight height, the overlap and the processing. DJI lists a tested absolute accuracy for the P1 of 3 cm horizontal and 5 cm vertical under the conditions stated in the table. For the Mavic 3 Enterprise and Matrice 4E, check DJI's mapping documentation, and for work that must hold a tight tolerance, use ground control points.`,
      { h2: `Ground sample distance with the Zenmuse P1` },
      `Ground sample distance (GSD) is the size of one pixel on the ground. It equals pixel size times flight height divided by focal length. With the P1's 4.4 µm pixels, these are the GSDs for each lens (calculated).`,
      { table: {
        head: ['Lens', 'GSD at 100 m', 'GSD at 120 m (the CASA height limit)'],
        rows: [
          ['24 mm', '1.83 cm', '2.20 cm'],
          ['35 mm', '1.26 cm', '1.51 cm'],
          ['50 mm', '0.88 cm', '1.06 cm']
        ]
      } },
      `A longer lens gives finer detail at the same height, but each photo covers less ground, so the flight takes longer. DJI lists the DL 24, 35 and 50 mm lenses for the P1, and we confirm which lens is in the package when you quote. The P1 works on the Matrice 300 RTK, Matrice 350 RTK and Matrice 400.`,
      { img: { src: '/images/blog-survey-drone-guide-inline-2.webp', alt: `DJI Zenmuse P1 camera and DJI Matrice 400 Worry-Free Plus Combo`, caption: `The Zenmuse P1 mounts on the Matrice 400 for full-frame photogrammetry.` } },
      { h2: `What a survey drone setup costs` },
      `These are the listed prices of the aircraft and the equipment around them.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI Mavic 3 Enterprise](/product/dji-mavic-3-enterprise)', '$6,049', 'The aircraft; ask about the RTK module'],
          ['[Mavic 3E Worry-Free Plus Combo](/product/dji-mavic-3e-worry-free-plus-combo)', '$8,279', 'Ask what the Plus package includes'],
          ['[Mavic 3 Enterprise Battery Kit](/product/dji-mavic-3-enterprise-battery-kit)', '$990', 'Spare batteries'],
          ['[DJI Matrice 4 Enterprise](/product/dji-matrice-4-enterprise)', '$7,395', 'The Matrice 4E aircraft'],
          ['[Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo)', '$8,360', 'Plus bundle with Care coverage'],
          ['[Zenmuse P1](/product/dji-zenmuse-p1)', '$11,400', 'Camera payload; ask which lens is included'],
          ['[Zenmuse P1 and DJI Care Plus](/product/zenmuse-p1-and-dji-care-plus)', '$13,765', 'With Care Plus'],
          ['[Matrice 400 Worry-Free Plus Combo](/product/dji-matrice-400-worry-free-plus-combo)', '$18,550', 'The aircraft for the P1'],
          ['[D-RTK 3 Multifunctional Station](/product/d-rtk-3-multifunctional-station)', '$2,320', 'RTK base station'],
          ['[D-RTK 3 Survey Pole and Tripod Kit](/product/d-rtk-3-survey-pole-and-tripod-kit)', '$460', 'Pole and tripod for the station']
        ]
      } },
      `The base station and tripod add $2,780 (calculated). These worked examples show the totals.`,
      { table: {
        head: ['Setup', 'What is in it', 'Total (AUD)'],
        rows: [
          ['Mavic 3 Enterprise with an RTK base', 'Aircraft $6,049, D-RTK 3 station $2,320 and survey pole kit $460', '$8,829 before the RTK module'],
          ['Matrice 4E with an RTK base', 'Aircraft $7,395 plus the base and pole kit $2,780', '$10,175'],
          ['Matrice 4E Plus Combo with an RTK base', 'Plus Combo $8,360 plus $2,780', '$11,140'],
          ['Zenmuse P1 on a Matrice 400', 'P1 $11,400 plus Matrice 400 Plus Combo $18,550', '$29,950'],
          ['The same with an RTK base', '$29,950 plus $2,780', '$32,730'],
          ['With the P1 Care Plus bundle and a base', 'P1 with Care Plus $13,765, Matrice 400 $18,550 and base $2,780', '$35,095']
        ]
      } },
      { img: { src: '/images/blog-survey-drone-guide-inline-3.webp', alt: `DJI D-RTK 3 Multifunctional Station and DJI D-RTK 3 Survey Pole and Tripod Kit`, caption: `A base station and a pole or tripod give the aircraft RTK corrections on site.` } },
      { h2: `Which survey drone suits which job` },
      { ul: [
        `**Small sites, progress photos and volumes:** the [Mavic 3 Enterprise](/product/dji-mavic-3-enterprise), the lowest-cost RTK mapping aircraft we supply.`,
        `**More flight time and one aircraft for mapping and inspection:** the [Matrice 4E](/product/dji-matrice-4-enterprise), with 49 minutes of flight and a 0.5 s photo interval.`,
        `**Tighter accuracy and finer detail on larger sites:** the [Zenmuse P1](/product/dji-zenmuse-p1) on a [Matrice 400](/product/dji-matrice-400-worry-free-plus-combo), with a full-frame 45 MP sensor and a 24, 35 or 50 mm lens.`,
        `**Mapping through vegetation:** add LiDAR. Our [LiDAR drone buying guide](/blog/buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices) prices a complete setup from $44,420, and our guide to [LiDAR vs photogrammetry](/blog/lidar-vs-photogrammetry-drone-mapping-australia) explains when it is worth the cost.`,
        `**Repeat surveys without a pilot on site:** the [Dock 3 Survey Package](/product/dji-dock-3-survey-package) at $30,828; see our [Dock 3 guide](/blog/buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box).`
      ] },
      { h2: `Processing software and ground control` },
      `A survey drone produces photos and positioning data, and the map comes from processing them. DJI states that the P1 stores photos, GNSS raw observation data and an image log file for that purpose. Budget for processing software and for ground control points where tolerance matters, and ask us about the current software options and licences. For mapping that checks crop health instead of height, see our [multispectral drone guide](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices).`,
      { h2: `Rules, licences and training` },
      `Commercial mapping has requirements beyond the standard rules, which are daylight, visual line of sight, 120 m maximum height and at least 30 m from people. Check what applies to you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). A drone map supports surveying work, but legal boundary surveys are generally done by a licensed surveyor, so confirm what your client needs. We can discuss set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**The lowest-cost RTK mapping:** the [Mavic 3 Enterprise](/product/dji-mavic-3-enterprise) with a [base station](/product/d-rtk-3-multifunctional-station) and [pole kit](/product/d-rtk-3-survey-pole-and-tripod-kit).`,
        `**A mapping and inspection aircraft:** the [Matrice 4E Plus Combo](/product/dji-matrice-4e-plus-combo).`,
        `**Full-frame mapping:** the [Zenmuse P1](/product/dji-zenmuse-p1) on a [Matrice 400](/product/dji-matrice-400-worry-free-plus-combo).`,
        `**A thermal aircraft as well:** see our [Matrice 4T guide](/blog/buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost).`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [DJI Matrice aircraft](/category/enterprise-drones/dji-matrice), [Mavic 3 Enterprise aircraft](/category/enterprise-drones/dji-mavic-3-enterprise), [Zenmuse camera](/category/cameras-sensors/dji-zenmuse-cameras) and [enterprise accessory](/category/enterprise-drones/enterprise-accessories) we supply. Our [Matrice range guide](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price) and [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explain how the range fits together.`,
      { h2: `Get a free quote on a survey drone` },
      `Tell us what you map, the size of your sites and the accuracy you need, and we will recommend an aircraft, camera and RTK base station and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in each package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For a survey setup we recommend a written quote so we confirm the aircraft, camera, base station and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a survey drone cost in Australia?`, a: `The Mavic 3 Enterprise is $6,049 and the Matrice 4E is $7,395. A Zenmuse P1 on a Matrice 400 is $29,950 (calculated), and an RTK base station and tripod add $2,780.` },
        { q: `What is the best drone for photogrammetry?`, a: `It depends on the accuracy you need. The Mavic 3 Enterprise and Matrice 4E carry a 20 MP four-thirds camera with a mechanical shutter. The Zenmuse P1 has a full-frame 45 MP sensor, and DJI lists 3 cm horizontal and 5 cm vertical absolute accuracy for it under stated conditions.` },
        { q: `Do I need an RTK base station?`, a: `RTK positioning improves accuracy and cuts reliance on ground control points. A D-RTK 3 station is $2,320 and the pole and tripod kit is $460.` },
        { q: `What ground sample distance does the Zenmuse P1 give?`, a: `With the 35 mm lens it is about 1.26 cm at 100 m and 1.51 cm at 120 m (calculated from the 4.4 µm pixel size).` },
        { q: `Should I buy a LiDAR drone instead?`, a: `LiDAR maps the ground through vegetation and costs more: our guide prices a complete DJI LiDAR setup from $44,420. For open ground, photogrammetry is the lower-cost route.` }
      ] }
    ],
    targetKeywords: ['survey drone', 'photogrammetry drone', 'mapping drone', 'drone for surveying', 'rtk survey drone', 'survey drone price australia']
  },
  {
    id: 'post-59',
    slug: 'buy-dji-mavic-3-pro-australia-price-fly-more-combos-cine-premium-vs-mavic-4-pro',
    intent: 'transactional',
    title: `Buy a DJI Mavic 3 Pro in Australia: Prices, Fly More Combos, Cine Premium and Mavic 4 Pro Compared`,
    metaTitle: `DJI Mavic 3 Pro Price Australia: Combos and Cine Premium`,
    metaDescription: `DJI Mavic 3 Pro price in Australia from $2,789. Compare the Fly More Combos, Cine Premium, spare battery and filter costs and the Mavic 4 Pro.`,
    subtitle: `What each Mavic 3 Pro package costs, what the Cine Premium adds, how the spare batteries and filters add up and how it compares with the Mavic 4 Pro.`,
    date: 'November 2026',
    dateISO: '2026-11-30',
    modifiedISO: '2026-11-30',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'DJI Mavic'],
    excerpt: `The DJI Mavic 3 Pro starts at $2,789, with Fly More Combos at $3,779 and $4,799 and the Cine Premium at $6,239. We set out every package, DJI's published specifications and how it compares with the Mavic 4 Pro.`,
    image: '/images/blog-mavic-3-pro-guide.webp',
    imageAlt: `DJI Mavic 3 Pro, DJI Mavic 3 Pro Fly More Combo with RC Pro and DJI Mavic 3 Pro Cine Premium Combo`,
    relatedProducts: ['dji-mavic-3-pro', 'dji-mavic-3-pro-fly-more-combo-dji-rc', 'dji-mavic-3-pro-cine-premium-combo-dji-rc-pro', 'dji-mavic-3-pro-nd-filter-set-nd8-16-32-64'],
    content: [
      `The DJI Mavic 3 Pro is listed from $2,789 in Australian dollars, with free express shipping to any Australian address. It is the three-camera Mavic that sits below the Mavic 4 Pro, and it is still the aircraft many photographers and film-makers choose on price. If you have searched for a DJI Mavic 3 Pro price in Australia, the useful answer is which of the four packages to buy, what the Cine Premium adds and whether the newer Mavic 4 Pro is worth the difference. This guide sets out the prices, DJI's published specifications and the sums.`,
      { h2: `DJI Mavic 3 Pro at a glance` },
      `These are the figures DJI publishes on its [Mavic 3 Pro specification page](https://www.dji.com/global/mavic-3-pro/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Takeoff weight', '958 g (Mavic 3 Pro Cine: 963 g)'],
          ['Flight time', 'Up to 43 min flying, 37 min hovering (wind tunnel and laboratory figures)'],
          ['Main camera', 'Hasselblad 4/3 CMOS, 20 MP, 24 mm equivalent, f/2.8 to f/11, 84° field of view'],
          ['Medium tele camera', '1/1.3-inch CMOS, 48 MP, 70 mm equivalent, f/2.8'],
          ['Tele camera', '1/2-inch CMOS, 12 MP, 166 mm equivalent, f/3.4'],
          ['Video', '5.1K up to 50 fps; DCI 4K up to 60 fps (120 fps slow motion); Apple ProRes 422 HQ, 422 and 422 LT listed'],
          ['Speed and wind', '21 m/s maximum; wind resistance 12 m/s'],
          ['Obstacle sensing', 'Omnidirectional binocular vision plus a bottom infrared sensor'],
          ['Storage', '8 GB internal (Cine version: 1 TB)'],
          ['Video link', 'O3+, up to 15 km (FCC) or 8 km (CE, SRRC, MIC)'],
          ['Battery', '5,000 mAh, 77 Wh, about 335.5 g; about 96 min to charge on the 65 W charger cable, about 70 min with the 100 W adapter and hub']
        ]
      } },
      { img: { src: '/images/blog-mavic-3-pro-guide-inline-1.webp', alt: `DJI Mavic 3 Pro Fly More Combo with the DJI RC screen controller and spare batteries`, caption: `The Mavic 3 Pro Fly More Combo pictured with the DJI RC and spare batteries.` } },
      { h2: `DJI Mavic 3 Pro prices and packages` },
      `These are the listed prices.`,
      { table: {
        head: ['Package', 'Price (AUD)', 'What is in it'],
        rows: [
          ['[DJI Mavic 3 Pro](/product/dji-mavic-3-pro)', '$2,789', 'The aircraft package'],
          ['[Fly More Combo (DJI RC)](/product/dji-mavic-3-pro-fly-more-combo-dji-rc)', '$3,779', 'DJI RC with a built-in screen, three batteries, charging hub and shoulder bag'],
          ['[Fly More Combo (DJI RC Pro)](/product/dji-mavic-3-pro-fly-more-combo-dji-rc-pro)', '$4,799', 'DJI RC Pro with a high-bright screen, three batteries, charging hub and shoulder bag'],
          ['[Cine Premium Combo (DJI RC Pro)](/product/dji-mavic-3-pro-cine-premium-combo-dji-rc-pro)', '$6,239', 'The Fly More kit with fast internal storage for Apple ProRes recording']
        ]
      } },
      `The Fly More Combo with the DJI RC is $990 more than the aircraft package, and the RC Pro version is a further $1,020 (both calculated). The Cine Premium is $1,440 more than the RC Pro Fly More Combo and $3,450 more than the aircraft package (both calculated). We confirm the exact contents of each package when you ask for a quote. Our guide to [what a drone gimbal is](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one) explains the three-axis gimbal. For the Mavic 4 Pro packages and spares, see our [DJI Mavic 4 Pro price guide](/blog/buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro).`,
      { h2: `What the Cine Premium adds` },
      `The Cine Premium is for film-makers. DJI lists 1 TB of internal storage for the Mavic 3 Pro Cine against 8 GB for the standard aircraft, and it lists Apple ProRes recording, which produces large files that the standard aircraft's storage cannot hold for long. If you shoot for clients and edit in ProRes, the Cine Premium saves buying fast cards and accessories separately. If you shoot H.264 or H.265 for social or property work, the Fly More Combo is the better value, and the extra $1,440 buys features you will not use.`,
      { h2: `Spare batteries and accessories` },
      `A spare [battery](/product/dji-mavic-3-series-intelligent-flight-battery) is $219 for a rated 43 minutes, about $5.09 per rated minute (calculated), and the 100 W [charging hub](/product/dji-mavic-3-series-100w-battery-charging-hub) is $119. Two extra batteries and the hub bought separately would be $557 (calculated), so the three-battery Fly More Combos are worth it if you fly more than one pack a day.`,
      { img: { src: '/images/blog-mavic-3-pro-guide-inline-3.webp', alt: `DJI Mavic 3 series battery and charging hub`, caption: `A spare battery and the charging hub are the first accessories to add.` } },
      `For photography and video, the [Mavic 3 Pro ND filter set](/product/dji-mavic-3-pro-nd-filter-set-nd8-16-32-64) (ND8, ND16, ND32 and ND64) is $229 and the [wide-angle lens](/product/dji-mavic-3-pro-wide-angle-lens) is $229. [Low-noise propellers](/product/dji-mavic-3-series-low-noise-propellers) are $29 and the [storage cover](/product/dji-mavic-3-pro-storage-cover) is $49.`,
      { img: { src: '/images/blog-mavic-3-pro-guide-inline-2.webp', alt: `DJI Mavic 3 Pro ND filter set and DJI Mavic 3 Pro wide-angle lens`, caption: `The ND filter set and the wide-angle lens extend the Hasselblad camera.` } },
      { h2: `Mavic 3 Pro or Mavic 4 Pro?` },
      `The Mavic 4 Pro is the newer aircraft, and our [Mavic 4 Pro vs Mavic 3 Pro guide](/blog/buy-dji-mavic-australia-mavic-4-pro-vs-mavic-3-pro) compares them in full. This table uses the prices we list and the figures from that guide and DJI's pages.`,
      { table: {
        head: ['', 'Mavic 3 Pro', 'Mavic 4 Pro'],
        rows: [
          ['Aircraft price (AUD)', '[$2,789](/product/dji-mavic-3-pro)', '[$3,099](/product/dji-mavic-4-pro-dji-rc-2) with the RC 2'],
          ['Fly More Combo (AUD)', '[$3,779 (DJI RC)](/product/dji-mavic-3-pro-fly-more-combo-dji-rc) or [$4,799 (RC Pro)](/product/dji-mavic-3-pro-fly-more-combo-dji-rc-pro)', '[$4,039](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2) with the RC 2'],
          ['Main camera', '20 MP 4/3 Hasselblad', '100 MP 4/3 Hasselblad'],
          ['Tele cameras', '70 mm (48 MP) and 166 mm (12 MP)', '70 mm (48 MP) and 168 mm (50 MP)'],
          ['Flight time', 'Up to 43 min', 'Up to 51 min']
        ]
      } },
      `The Mavic 3 Pro aircraft is $310 less than the Mavic 4 Pro. In the Fly More Combos the picture reverses: the Mavic 4 Pro combo is $260 more than the Mavic 3 Pro combo with the DJI RC but $760 less than the one with the RC Pro (both calculated), although the controllers differ. Choose the Mavic 3 Pro if the lower aircraft price matters and 20 MP is enough. Choose the [Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2) if you want the higher-resolution camera and longer flight time. Our [best drones for real estate guide](/blog/best-drones-for-real-estate-and-aerial-photography) and [best DJI drone buyers guide](/blog/best-drone-for-sale-australia-2026-buyers-guide) compare the whole range.`,
      { h2: `Limits to know before you buy` },
      { ul: [
        `**Weight:** at 958 g it is well above 250 g, so check the CASA rules for your flying.`,
        `**Storage:** the standard aircraft has 8 GB of internal storage, so buy a fast microSD card or choose the Cine version.`,
        `**Wind:** DJI lists 12 m/s as the maximum wind resistance. Check the forecast before long shoots.`,
        `**Rated flight time:** 43 minutes is a wind tunnel figure and real flights are shorter.`
      ] },
      { h2: `Rules, registration and where to fly` },
      `The standard CASA conditions are flying in daylight, within visual line of sight, below 120 m and at least 30 m from people. Commercial filming has extra requirements. Check what applies to you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Which Mavic 3 Pro package should you buy?` },
      { ul: [
        `**The lowest price:** the [Mavic 3 Pro](/product/dji-mavic-3-pro) at $2,789.`,
        `**Travel and full-day shooting:** the [Fly More Combo with the DJI RC](/product/dji-mavic-3-pro-fly-more-combo-dji-rc) at $3,779.`,
        `**A bright screen in sunlight:** the [Fly More Combo with the RC Pro](/product/dji-mavic-3-pro-fly-more-combo-dji-rc-pro) at $4,799.`,
        `**ProRes and film work:** the [Cine Premium Combo](/product/dji-mavic-3-pro-cine-premium-combo-dji-rc-pro) at $6,239.`,
        `**The newer camera:** the [Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2).`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [DJI Mavic 3 aircraft](/category/camera-drones/dji-mavic-3) we supply, plus [batteries](/category/batteries), [filters and lenses](/category/batteries/filters-and-lenses) and [propellers](/product/dji-mavic-3-series-low-noise-propellers). Our [batteries, chargers and propellers guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to plan a day of flying.`,
      { h2: `Get a free quote on a DJI Mavic 3 Pro` },
      `Tell us which package you want, whether you need filters or extra batteries and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Mavic 3 Pro in Australia?`, a: `The aircraft package is $2,789. The Fly More Combo with the DJI RC is $3,779, with the RC Pro it is $4,799 and the Cine Premium Combo is $6,239. Shipping is free.` },
        { q: `What does the Mavic 3 Pro Cine Premium add?`, a: `DJI lists 1 TB of internal storage for the Cine version against 8 GB for the standard aircraft, and Apple ProRes recording. The Cine Premium Combo is $1,440 more than the RC Pro Fly More Combo.` },
        { q: `How long does the Mavic 3 Pro fly?`, a: `DJI rates it at up to 43 minutes flying and 37 minutes hovering in test conditions. A spare battery is $219.` },
        { q: `Is the Mavic 3 Pro better than the Mavic 4 Pro?`, a: `The Mavic 4 Pro is newer, with a 100 MP main camera and up to 51 minutes of flight. The Mavic 3 Pro aircraft is $310 less and has a 20 MP camera and up to 43 minutes of flight.` },
        { q: `Do I need a licence to fly a Mavic 3 Pro?`, a: `At 958 g it is above 250 g, so check the CASA rules for your flying and whether you need to register it. Commercial filming has extra requirements.` }
      ] }
    ],
    targetKeywords: ['dji mavic 3 pro', 'dji mavic 3 pro price', 'dji mavic 3 pro fly more combo', 'dji mavic 3 pro cine', 'mavic 3 pro vs mavic 4 pro', 'mavic 3 pro australia']
  },
  {
    id: 'post-60',
    slug: 'buy-dji-mavic-3-enterprise-australia-price-worry-free-combos-rtk-mavic-3e-vs-3t-vs-3m',
    intent: 'transactional',
    title: `Buy a DJI Mavic 3 Enterprise in Australia: Price, Worry-Free Combos, RTK and Mavic 3E vs 3T vs 3M`,
    metaTitle: `DJI Mavic 3 Enterprise Price Australia: Combos and Kit`,
    metaDescription: `DJI Mavic 3 Enterprise price in Australia: $6,049, or $8,279 as the Plus Combo. Compare the 3E, 3T and 3M, RTK and speaker add-ons and what a working kit costs.`,
    subtitle: `What the Mavic 3E costs, how the Basic and Plus combos differ, what the RTK module and speaker add and how it compares with the Mavic 3T and 3M.`,
    date: 'November 2026',
    dateISO: '2026-11-30',
    modifiedISO: '2026-11-30',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Enterprise Drones', 'Buying Guide', 'Mapping'],
    excerpt: `The DJI Mavic 3 Enterprise is $6,049 with a 20 MP four-thirds camera, a mechanical shutter and a 45-minute flight time. We set out DJI's published specifications, the combos and how it compares with the Mavic 3T and 3M.`,
    image: '/images/blog-mavic-3-enterprise-guide.webp',
    imageAlt: `DJI Mavic 3 Enterprise, DJI Mavic 3 Thermal and DJI Mavic 3 Multispectral`,
    relatedProducts: ['dji-mavic-3-enterprise', 'dji-mavic-3e-worry-free-plus-combo', 'dji-mavic-3-enterprise-battery-kit', 'dji-mavic-3-thermal'],
    content: [
      `The DJI Mavic 3 Enterprise, often called the Mavic 3E, is the visual aircraft in DJI's portable enterprise family. It is listed at $6,049 in Australian dollars, with a 20 MP four-thirds camera, a mechanical shutter and a flight time of up to 45 minutes. If you have searched for a DJI Mavic 3 Enterprise price in Australia, the useful answer is what the combos add, what the RTK module and speaker are for and how the 3E compares with the thermal Mavic 3T and the Mavic 3M. This guide sets out the prices, DJI's published specifications and the sums.`,
      { h2: `DJI Mavic 3 Enterprise at a glance` },
      `These are the figures DJI publishes on its [Mavic 3 Enterprise specification page](https://enterprise.dji.com/mavic-3-enterprise/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Weight', '915 g (Mavic 3T: 920 g); maximum takeoff weight 1,050 g'],
          ['Flight time', 'Up to 45 min with the Mavic 3 Series battery; DJI lists 36 min with the EU C1 battery and low-noise propellers'],
          ['Wide camera', '4/3 CMOS, 20 MP, 24 mm equivalent, f/2.8 to f/11, mechanical shutter 8 to 1/2000 s, 5280 × 3956 photos'],
          ['Tele camera', '1/2-inch CMOS, 12 MP, 162 mm equivalent, f/4.4, 56× hybrid zoom'],
          ['Video', '4K at 30 fps up to 130 Mbps (H.264)'],
          ['Photo interval', 'As short as 0.7 s'],
          ['Speed and wind', '15 m/s Normal, 21 m/s forward in Sport mode; wind resistance 12 m/s'],
          ['Obstacle sensing', 'Omnidirectional binocular vision plus a bottom infrared sensor; forward detection up to 200 m'],
          ['Positioning', 'With the RTK module: RTK fix 1 cm + 1 ppm horizontal and 1.5 cm + 1 ppm vertical'],
          ['Video link', 'O3 Enterprise, up to 15 km (FCC) or 8 km (CE, SRRC, MIC)'],
          ['Controller', 'DJI RC Pro Enterprise: 5.5-inch 1,000 nit screen, 64 GB, about 3 hours of operation'],
          ['Battery', '5,000 mAh, 77 Wh, about 335.5 g; the hub charges three batteries in sequence']
        ]
      } },
      { img: { src: '/images/blog-mavic-3-enterprise-guide-inline-1.webp', alt: `DJI Mavic 3E Worry-Free Plus Combo`, caption: `The Mavic 3E carries a wide mapping camera and a 162 mm tele camera.` } },
      { h2: `DJI Mavic 3 Enterprise prices and combos` },
      `These are the listed prices.`,
      { table: {
        head: ['Item', 'Price (AUD)', 'Note'],
        rows: [
          ['[DJI Mavic 3 Enterprise](/product/dji-mavic-3-enterprise)', '$6,049', 'The aircraft'],
          ['[Mavic 3E Worry-Free Basic Combo](/product/dji-mavic-3e-worry-free-basic-combo)', '$6,049', 'Listed at the same price as the aircraft; ask what Care coverage it includes'],
          ['[Mavic 3E Worry-Free Plus Combo](/product/dji-mavic-3e-worry-free-plus-combo)', '$8,279', 'Plus bundle; ask what it includes'],
          ['[Mavic 3 Enterprise Battery Kit](/product/dji-mavic-3-enterprise-battery-kit)', '$990', 'Spare batteries; ask how many are in the kit'],
          ['[DJI Mavic 3 Thermal](/product/dji-mavic-3-thermal)', '$8,249', 'The thermal aircraft'],
          ['[DJI Mavic 3 Multispectral](/product/dji-mavic-3-multispectral)', '$7,919', 'The multispectral aircraft']
        ]
      } },
      `The Plus Combo is $2,230 more than the Basic Combo (calculated), so ask us what the extra money buys before you choose. The thermal Mavic 3T is $2,200 more than the 3E and the Mavic 3M is $1,870 more (both calculated).`,
      { img: { src: '/images/blog-mavic-3-enterprise-guide-inline-2.webp', alt: `DJI Mavic 3E Worry-Free Basic Combo and DJI Mavic 3 Enterprise Battery Kit`, caption: `The Basic Combo and the Battery Kit are the two starting points for a working kit.` } },
      { h2: `RTK module and speaker` },
      `Two accessories turn the 3E into a mapping or public-safety tool. The RTK module weighs 24 g and gives an RTK fix of 1 cm + 1 ppm horizontally and 1.5 cm + 1 ppm vertically, which is what you need for survey work with a base station. The speaker weighs 85 g, produces up to 110 dB at 1 m and broadcasts messages over about 100 m at 70 dB. Together they weigh 109 g, which fits within the 135 g between the aircraft's 915 g and DJI's 1,050 g maximum takeoff weight (calculated). We do not list the RTK module and speaker as separate items, so ask us for them when you quote. For the base station, see our [survey drone buying guide](/blog/buy-survey-drone-australia-photogrammetry-mavic-3-enterprise-matrice-4e-zenmuse-p1-prices), which prices a [D-RTK 3 station](/product/d-rtk-3-multifunctional-station) and [pole kit](/product/d-rtk-3-survey-pole-and-tripod-kit).`,
      { h2: `Mavic 3E, Mavic 3T or Mavic 3M?` },
      `The payload decides the job. This table compares the three aircraft on DJI's figures and our prices.`,
      { table: {
        head: ['', 'Mavic 3E', 'Mavic 3T', 'Mavic 3M'],
        rows: [
          ['Price (AUD)', '[$6,049](/product/dji-mavic-3-enterprise)', '[$8,249](/product/dji-mavic-3-thermal)', '[$7,919](/product/dji-mavic-3-multispectral)'],
          ['Main job', 'Mapping, inspection and surveying', 'Thermal inspection and search', 'Crop health mapping'],
          ['Wide camera', '4/3 CMOS, 20 MP, mechanical shutter', '1/2-inch CMOS, 48 MP', 'See our multispectral guide'],
          ['Thermal camera', 'No', '640 × 512, 12 µm, 61° field of view', 'No'],
          ['Tele camera', '162 mm equivalent', '162 mm equivalent', 'See our multispectral guide']
        ]
      } },
      { img: { src: '/images/blog-mavic-3-enterprise-guide-inline-3.webp', alt: `DJI Mavic 3 Thermal and DJI Mavic 3 Multispectral`, caption: `The Mavic 3T adds a thermal camera and the Mavic 3M a multispectral camera.` } },
      `Choose the [Mavic 3E](/product/dji-mavic-3-enterprise) for visual inspection and mapping, the [Mavic 3T](/product/dji-mavic-3-thermal) if you will sell thermal reports (see our [Mavic 3T price guide](/blog/buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost)) and the [Mavic 3M](/product/dji-mavic-3-multispectral) for crop work (see our [multispectral guide](/blog/buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices)). For more flight time and a 0.5 s photo interval, compare the [Matrice 4E](/product/dji-matrice-4-enterprise) in our [Matrice 4T guide](/blog/buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost) and [Matrice range guide](/blog/buy-dji-matrice-australia-matrice-4-30-400-compared-by-price).`,
      { h2: `Where the Mavic 3 Enterprise is used` },
      `The 3E is used for [roof and building inspection](/blog/buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices), mapping and surveying, construction progress, and public-safety work with the speaker. Our [enterprise drones guide](/blog/enterprise-drones-matrice-mavic-3-enterprise-guide) explains how the range fits together.`,
      { h2: `Limits to know before you buy` },
      { ul: [
        `**Weather:** DJI's specification page lists no ingress protection rating for the Mavic 3 Enterprise, so do not plan to fly in rain.`,
        `**Battery version:** DJI lists 45 minutes with the Mavic 3 Series battery and 36 minutes with the EU C1 battery, so ask which battery your package includes.`,
        `**Wind and temperature:** DJI lists 12 m/s wind resistance and -10 °C to 40 °C.`,
        `**Mapping accuracy:** RTK positioning accuracy is not the same as finished map accuracy, which also depends on the flight plan and processing.`
      ] },
      { h2: `Rules, licences and training` },
      `Commercial inspection and mapping have requirements beyond the standard rules, which are daylight, visual line of sight, 120 m maximum height and at least 30 m from people. Check what applies to you on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our guide to [whether you need to register a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). We can discuss set-up when you ask for a quote.`,
      { h2: `Which setup should you buy?` },
      { ul: [
        `**A visual inspection and mapping aircraft:** the [Mavic 3E Basic Combo](/product/dji-mavic-3e-worry-free-basic-combo) at $6,049.`,
        `**The Plus coverage and extras:** the [Plus Combo](/product/dji-mavic-3e-worry-free-plus-combo) at $8,279, once you know what it includes.`,
        `**Spare flight time:** the [Battery Kit](/product/dji-mavic-3-enterprise-battery-kit) at $990.`,
        `**Thermal as well:** the [Mavic 3T](/product/dji-mavic-3-thermal) at $8,249.`
      ] },
      { h2: `Spares and related equipment` },
      `Browse every [Mavic 3 Enterprise aircraft](/category/enterprise-drones/dji-mavic-3-enterprise), [enterprise accessory](/category/enterprise-drones/enterprise-accessories) and [battery](/category/batteries) we supply.`,
      { h2: `Get a free quote on a DJI Mavic 3 Enterprise` },
      `Tell us what you inspect or map, whether you need RTK or the speaker, and how many flights a day you plan, and we will recommend a setup with the right batteries and send a written quote. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below, and we will confirm what is in the package and the freight before you pay.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. For an enterprise aircraft we recommend a written quote so we confirm the package, batteries and freight together: use the [quote form](/quote). You can also place an order through the [order form](/order) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much does a DJI Mavic 3 Enterprise cost in Australia?`, a: `The aircraft is $6,049 and the Worry-Free Basic Combo is listed at the same price. The Plus Combo is $8,279. Ask us what each package includes.` },
        { q: `What is the difference between the Mavic 3E, 3T and 3M?`, a: `The 3E has a 20 MP four-thirds camera with a mechanical shutter, the 3T adds a 640 × 512 thermal camera and costs $2,200 more, and the 3M is a multispectral aircraft that costs $1,870 more than the 3E.` },
        { q: `Does the Mavic 3 Enterprise have RTK?`, a: `RTK comes from the optional RTK module, which gives a 1 cm + 1 ppm horizontal and 1.5 cm + 1 ppm vertical RTK fix. Ask us for the module when you quote.` },
        { q: `How long does the Mavic 3 Enterprise fly?`, a: `DJI lists up to 45 minutes with the Mavic 3 Series battery and 36 minutes with the EU C1 battery, in test conditions. Real flights are shorter.` },
        { q: `Is the Mavic 3 Enterprise waterproof?`, a: `DJI's specification page lists no ingress protection rating, so avoid rain.` }
      ] }
    ],
    targetKeywords: ['dji mavic 3 enterprise', 'dji mavic 3e', 'mavic 3e price', 'mavic 3 enterprise rtk', 'mavic 3e worry free combo', 'mavic 3 enterprise vs mavic 3t']
  },
  {
    id: 'post-61',
    slug: 'buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip',
    intent: 'transactional',
    title: `Cheap Drone with Camera in Australia: DJI Drones From $249, Compared by Price, Flight Time and Spare Battery Cost`,
    metaTitle: `Cheap Drone with Camera Australia: DJI From $249`,
    metaDescription: `Cheap drone with camera in Australia: DJI Neo from $249, Neo 2 $409, Mini 4K $449, Mini 3 $509. Compare flight time, spare battery cost and what to check first.`,
    subtitle: `Six DJI camera drones under $600 compared on price, rated flight time, obstacle sensing and what a spare battery costs per minute.`,
    date: 'December 2026',
    dateISO: '2026-12-08',
    modifiedISO: '2026-12-08',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'Budget Drones'],
    excerpt: `The cheapest DJI camera drone we list is the DJI Neo at $249, and six aircraft sit under $600. We set out DJI's published figures, the price of a spare battery per rated minute and which cheap drone suits which buyer.`,
    image: '/images/blog-cheap-drone-camera-guide.webp',
    imageAlt: `DJI Neo 2, DJI Mini 4K and DJI Mini 3, three of the cheapest DJI camera drones`,
    relatedProducts: ['dji-neo-drone-only', 'dji-neo-2-drone-only', 'dji-mini-4k', 'dji-mini-3-dji-rc-n1'],
    content: [
      `If you are looking for a cheap drone with a camera in Australia, the lowest price we list on a genuine DJI is the [DJI Neo at $249](/product/dji-neo-drone-only). Five more DJI camera drones sit under $600: the [DJI Neo 2 at $409](/product/dji-neo-2-drone-only), the [DJI Mini 4K at $449](/product/dji-mini-4k), the [DJI Mini 3 at $509](/product/dji-mini-3-dji-rc-n1), the [DJI Lito 1 at $539](/product/dji-lito-1) and the [DJI Flip at $559](/product/dji-flip-dji-rc-n3). All prices are in Australian dollars with free express shipping to any Australian address.`,
      `The cheapest drone is not always the cheapest to own. A low sticker price can mean a short flight time, a single battery and no obstacle sensing, and a spare battery that costs far more per minute of flying than the one for a slightly dearer model. This guide sets out DJI's published figures for each aircraft, works out the cost of a spare battery per rated minute and tells you which model suits which buyer. For the wider choice of first drones, see our [best drones for beginners in Australia](/blog/best-drones-for-beginners-australia).`,
      { h2: `Cheap DJI camera drones under $600: the price ladder` },
      `These are the prices on our product pages today. Some listings are the aircraft only and some include a controller, so open the product page to see exactly what is in the box before you order. To see which of them has a one, two or three-axis gimbal, read [what a drone gimbal is](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one). For every Neo package and what it includes, see our [DJI Neo Fly More Combo guide](/blog/buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2). For the best camera drone at every budget, see our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography). For the step up to the Mini 4 Pro and Mini 5 Pro, read our guide to [which DJI Mini to buy](/blog/which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time). For a head-to-head of the Flip and Neo 2, see our [DJI Flip vs Neo 2 guide](/blog/dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared).`,
      { table: {
        head: ['Drone', 'Lowest package (AUD)', 'Step up (AUD)'],
        rows: [
          ['[DJI Neo](/product/dji-neo-drone-only)', '$249 drone only', '[Fly More Combo $459](/product/dji-neo-fly-more-combo)'],
          ['[DJI Neo 2](/product/dji-neo-2-drone-only)', '$409 drone only', '[Fly More Combo $549](/product/dji-neo-2-fly-more-combo-drone-only), or [$709 with RC-N3](/product/dji-neo-2-fly-more-combo-dji-rc-n3)'],
          ['[DJI Mini 4K](/product/dji-mini-4k)', '$449', '[Fly More Combo $619](/product/dji-mini-4k-fly-more-combo)'],
          ['[DJI Mini 3](/product/dji-mini-3-dji-rc-n1)', '$509 with RC-N1', '[$659 with the DJI RC screen](/product/dji-mini-3-dji-rc), [Fly More Combo $839](/product/dji-mini-3-fly-more-combo-dji-rc)'],
          ['[DJI Lito 1](/product/dji-lito-1)', '$539', '[Fly More Combo with RC-N3 $779](/product/dji-lito-1-fly-more-combo-dji-rc-n3)'],
          ['[DJI Flip](/product/dji-flip-dji-rc-n3)', '$559 with RC-N3', '[$759 with RC 2](/product/dji-flip-dji-rc-2), [Fly More Combo $919](/product/dji-flip-fly-more-combo-dji-rc-2)']
        ]
      } },
      `Two sums come out of this table. The Mini 3 steps from $509 to $659 when you swap the phone-based RC-N1 for the DJI RC screen controller, a difference of $150 (calculated), and the Fly More Combo is a further $180 on top (calculated). The Neo 2 drone-only Fly More Combo at $549 is $140 above the $409 aircraft (calculated).`,
      { img: { src: '/images/blog-cheap-drone-camera-guide-inline-1.webp', alt: `DJI Lito 1 Fly More Combo with the DJI RC-N3 and the DJI Flip`, caption: `The Lito 1 Fly More Combo and the Flip are the two longest-flying drones under $600.` } },
      { h2: `What DJI publishes for each cheap drone` },
      `Price only makes sense next to what you get. These are the figures from DJI's specification pages and our guides to each aircraft. Flight times are DJI's rated figures measured in test conditions, so real flights are shorter.`,
      { table: {
        head: ['Specification', 'DJI Neo', 'DJI Neo 2', 'DJI Mini 3', 'DJI Lito 1', 'DJI Flip'],
        rows: [
          ['Weight', 'About 135 g', '151 g', '248 g', 'About 249 g', 'Under 249 g'],
          ['Rated flight time', 'About 18 min', 'Up to 19 min', 'Up to 38 min', 'Up to 36 min', 'Up to 31 min'],
          ['Camera sensor', '1/2-inch', '1/2-inch CMOS', '1/1.3-inch CMOS, 48 MP', '1/2-inch CMOS, 48 MP', '1/1.3-inch CMOS, 48 MP'],
          ['Best video', '4K at 30 fps', '4K up to 60 fps', '4K up to 30 fps', 'See our Lito guide', '4K up to 60 fps'],
          ['Obstacle sensing', 'Downward only', 'Omnidirectional with forward LiDAR', 'Downward only', 'Omnidirectional monocular vision and a bottom infrared sensor', 'Forward infrared and downward vision'],
          ['Wind resistance', '8 m/s', '10.7 m/s', '10.7 m/s', '10.7 m/s', '10.7 m/s']
        ]
      } },
      `The Mini 4K at $449 is the other entry point. It is a 4K camera drone under 250 g with a three-axis gimbal, and our [Mini 4K vs Mini 3 guide](/blog/buy-dji-mini-4k-vs-mini-3-australia-prices) compares every package side by side.`,
      `Three patterns stand out. The Neo and Neo 2 are the lightest and smallest, with the Neo 2 adding obstacle sensing in every direction and 4K at up to 60 frames a second. The Mini 3 and Lito 1 fly the longest, at up to 38 and 36 minutes. And the Flip adds 4K at 60 frames a second to the 1/1.3-inch sensor, with 31 minutes in the air.`,
      { h2: `What a spare battery costs per minute of flying` },
      `Short flight times are why cheap drones need spare batteries. Dividing the battery price by DJI's rated flight time gives a comparison that the sticker price hides.`,
      { table: {
        head: ['Battery', 'Price (AUD)', 'Rated flight time', 'Price per rated minute (calculated)'],
        rows: [
          ['[Neo 2 battery](/product/dji-neo-2-intelligent-flight-battery)', '$129', '19 min', 'about $6.79'],
          ['[Mini 3 battery](/product/dji-mini-3-series-intelligent-flight-battery)', '$99', '38 min', 'about $2.61'],
          ['[Lito 1 battery](/product/dji-lito-1-intelligent-flight-battery)', '$79', '36 min', 'about $2.19'],
          ['[Flip battery](/product/dji-flip-intelligent-flight-battery)', '$99', '31 min', 'about $3.19']
        ]
      } },
      { img: { src: '/images/blog-cheap-drone-camera-guide-inline-3.webp', alt: `DJI Neo 2 intelligent flight battery and DJI Mini 3 series intelligent flight battery`, caption: `A Neo 2 battery costs about two and a half times as much per rated minute as a Mini 3 battery.` } },
      `On rated minutes, a spare Lito 1 battery is the cheapest to run at about $2.19 a minute, and a spare Neo 2 battery is the dearest at about $6.79. A Neo 2 battery plus the $79 [charging hub](/product/dji-neo-2-two-way-charging-hub) comes to $208 (calculated), which is more than half the price of the aircraft itself. If you will fly more than one battery in a session, include that cost when you compare. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to choose spares.`,
      { h2: `The Neo and Neo 2: the smallest and cheapest to start` },
      `The DJI Neo weighs about 135 g, and DJI rates its flight time at about 18 minutes, or about 17 minutes with the propeller guards fitted. It records 4K at 30 frames a second on a 1/2-inch sensor with a single-axis tilt gimbal, and its only listed sensing is a downward visual positioning sensor. It is the lowest-priced way to own a genuine DJI camera drone, and it suits flying close, filming yourself and learning how a drone behaves.`,
      `The Neo 2 costs $160 more (calculated) and adds the things that protect an inexpensive drone from an expensive mistake: sensing in every direction with forward LiDAR, a higher 10.7 m/s wind rating against the Neo's 8 m/s, and 4K at up to 60 frames a second. Our [Neo 2 Fly More Combo guide](/blog/dji-neo-2-fly-more-combo-guide) sets out every kit, and the [Neo 2 vs Flip vs Mini 4 Pro comparison](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) shows how it stacks up against the dearer drones.`,
      { img: { src: '/images/blog-cheap-drone-camera-guide-inline-2.webp', alt: `DJI Neo and DJI Neo 2 Fly More Combo with the DJI RC-N3`, caption: `The Neo and the Neo 2 are the lightest drones on this list.` } },
      { h2: `The Mini 3, Lito 1 and Flip: longer flights and bigger sensors` },
      `If you want more than a few minutes in the air, step up to the Mini 3, the Lito 1 or the Flip. The [DJI Mini 3](/product/dji-mini-3-dji-rc-n1) is $509, weighs 248 g and is rated for up to 38 minutes, which is double the Neo's flight time. Its 1/1.3-inch, 48 MP camera shoots 4K at up to 30 frames a second, but it senses obstacles only downward, so you fly it yourself. Our [Mini 3 Fly More Combo price guide](/blog/buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro) works through the battery sums.`,
      `The [DJI Lito 1](/product/dji-lito-1) is $539 and is rated for up to 36 minutes with omnidirectional monocular vision and a bottom infrared sensor. It has no internal storage, so budget for a microSD card. The [DJI Flip](/product/dji-flip-dji-rc-n3) is $559 with the RC-N3 and pairs the 1/1.3-inch sensor with 4K at 60 frames a second, where the Mini 3 stops at 30, and forward infrared sensing. The [Lito guide](/blog/buy-dji-lito-x1-vs-lito-1-australia-price-fly-more-combos-rc-n3-rc-2-batteries) and the [Flip buying guide](/blog/buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro) cover each package.`,
      { h2: `Which cheap drone should you buy?` },
      { ul: [
        `**The lowest price:** the [DJI Neo](/product/dji-neo-drone-only) at $249.`,
        `**Most sensing for a cheap first drone:** the [DJI Neo 2](/product/dji-neo-2-drone-only) at $409, with sensing in every direction.`,
        `**Cheapest 4K with a gimbal:** the [DJI Mini 4K](/product/dji-mini-4k) at $449.`,
        `**Longest flights for the money:** the [DJI Mini 3](/product/dji-mini-3-dji-rc-n1) at $509 or the [DJI Lito 1](/product/dji-lito-1) at $539.`,
        `**Best picture under $600:** the [DJI Flip](/product/dji-flip-dji-rc-n3) at $559 with the RC-N3.`,
        `**Ready to fly with spares:** the [Mini 3 Fly More Combo](/product/dji-mini-3-fly-more-combo-dji-rc) at $839 or the [Flip Fly More Combo](/product/dji-flip-fly-more-combo-dji-rc-2) at $919.`
      ] },
      { h2: `What to check before you buy a cheap drone` },
      `Check what the package includes. A drone-only listing is the aircraft, and you may still need a controller, a spare battery and a microSD card. Check the controller type, because a screen controller costs more than a phone-based one but is easier in sunlight. Check the flight time, and divide a spare battery's price by it as in the table above. And check the rules before your first flight. CASA's standard conditions say to fly in daylight, within visual line of sight, below 120 m and away from people, and these apply to small drones as well as large ones. Read [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and see our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Neo and FPV drone](/category/camera-drones/dji-neo-and-fpv), every [DJI Mini and Air drone](/category/camera-drones/dji-mini-and-air) and the [DJI Lito range](/category/camera-drones/dji-lito), plus [drone batteries](/category/batteries/drone-batteries), [charging hubs](/category/batteries/charging-hubs) and [propellers and guards](/category/batteries/propellers-and-guards).`,
      { h2: `Get a free quote on a cheap drone` },
      `Tell us which drone you want, whether you need a spare battery or a charging hub and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is the cheapest drone with a camera in Australia?`, a: `The cheapest DJI camera drone we list is the DJI Neo at $249 for the aircraft only. The DJI Neo 2 is $409, the Mini 4K is $449 and the Mini 3 is $509. Shipping is free.` },
        { q: `Is a cheap drone worth it?`, a: `It depends on the flight time and the spare battery cost. A Neo 2 spare battery costs about $6.79 per rated minute, while a Mini 3 battery costs about $2.61 (calculated), so a slightly dearer drone can be cheaper to fly.` },
        { q: `Which cheap drone has the longest flight time?`, a: `DJI rates the Mini 3 at up to 38 minutes and the Lito 1 at up to 36 minutes. The Flip is rated at up to 31 minutes and the Neo 2 at up to 19 minutes.` },
        { q: `Which cheap drone has obstacle sensing?`, a: `The Neo 2 senses obstacles in every direction with forward LiDAR, and the Lito 1 has omnidirectional monocular vision. The Flip has forward infrared and downward sensing, and the Mini 3 senses downward only.` },
        { q: `Do I need to register a cheap drone?`, a: `Check the current CASA registration rules for your drone and how you will fly it, because they depend on weight and use. Our guide to registering a drone in Australia explains the main points.` }
      ] }
    ],
    targetKeywords: ['cheap drone with camera', 'cheap drone', 'cheap drones', 'cheap dji drone', 'cheap drone with camera australia', 'best cheap drone']
  },
  {
    id: 'post-62',
    slug: 'what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one',
    intent: 'informational',
    title: `What Is a Drone Gimbal? 1-Axis, 2-Axis and 3-Axis Explained, With Eight DJI Drones Compared`,
    metaTitle: `What Is a Drone Gimbal? 1, 2 and 3-Axis Explained`,
    metaDescription: `What is a gimbal on a drone, and what do 1-axis, 2-axis and 3-axis mean? DJI's published gimbal figures for eight drones, tilt range sums and care tips.`,
    subtitle: `What a drone gimbal does, how many axes you need and how eight DJI drones compare, using DJI's published gimbal figures.`,
    date: 'December 2026',
    dateISO: '2026-12-09',
    modifiedISO: '2026-12-09',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Guides', 'Drone Basics'],
    excerpt: `A gimbal is the motorised mount that keeps a drone's camera steady. We explain tilt, roll and pan, compare the gimbals on eight DJI drones from DJI's own specifications and show which drone suits which kind of filming.`,
    image: '/images/blog-drone-gimbal-guide.webp',
    imageAlt: `DJI Neo 2, DJI Air 3S and DJI Mavic 3 Pro, three drones with different gimbals`,
    relatedProducts: ['dji-neo-2-drone-only', 'dji-mini-4-pro', 'dji-air-3s-dji-rc-n3', 'dji-mavic-3-pro'],
    content: [
      `A gimbal is the motorised mount that holds a drone's camera steady while the drone itself tilts, banks and turns in the air. Small motors and motion sensors move the camera the opposite way to the drone's movement, so the picture stays level and smooth. The number of axes tells you how many directions the gimbal can correct: one, two or three. If you are choosing a camera drone, the gimbal matters as much as the sensor, because it decides how steady and how flexible your footage will be.`,
      `This guide explains what each axis does, why a three-axis gimbal costs more, how mechanical and electronic stabilisation differ and how eight DJI drones compare. Every gimbal figure comes from DJI's own Australian specification pages, and the sums we add are labelled calculated.`,
      { h2: `What a drone gimbal does` },
      `Without a gimbal, a camera fixed to a drone would tip with every move the drone makes. When the drone leans forward to fly, the camera would point at the ground, and every gust would shake the picture. A gimbal fixes this by keeping the camera on its own motorised frame. Sensors read the drone's movement many times a second and the motors cancel it out, which is why a drone filming in a crosswind can still produce a calm shot. For the Neo packages and prices, see our [DJI Neo guide](/blog/buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2).`,
      `A gimbal also lets you aim the camera. From the controller you can tilt it down to look straight at the ground, level it to the horizon or raise it to follow a subject, all without moving the drone.`,
      { h2: `Tilt, roll and pan: what each axis does` },
      { ul: [
        `**Tilt (pitch):** moves the camera up and down. It is the most useful axis, and every drone gimbal has it.`,
        `**Roll:** keeps the horizon level when the drone banks into a turn or a crosswind. Without it, footage can look as if the world is leaning.`,
        `**Pan (yaw):** swings the camera left and right independently of the drone. Pan matters for smooth sideways movement of the view without turning the whole aircraft.`
      ] },
      `A one-axis gimbal controls tilt only. A two-axis gimbal adds roll. A three-axis gimbal adds pan, which is why the most capable camera drones carry three axes.`,
      { h2: `Eight DJI drone gimbals compared` },
      `These are the figures DJI publishes on its Australian specification pages. The controllable tilt range is the angle you can set from the controller, and the span is that range added up.`,
      { table: {
        head: ['Drone', 'Gimbal (DJI)', 'Controllable tilt (DJI)', 'Tilt span (calculated)', 'Price (AUD)'],
        rows: [
          ['[DJI Neo](/product/dji-neo-drone-only)', 'Single-axis mechanical (tilt)', '-90° to 60°', '150°', '$249'],
          ['[DJI Avata 2](/product/dji-avata-2-drone-only)', 'Single-axis mechanical (tilt)', '-85° to 80°', '165°', '$649 drone only'],
          ['[DJI Neo 2](/product/dji-neo-2-drone-only)', '2-axis mechanical (tilt, roll)', '-90° to 70°', '160°', '$409 drone only'],
          ['[DJI Mini 3](/product/dji-mini-3-dji-rc-n1)', '3-axis mechanical (tilt, roll, pan)', '-90° to 60°', '150°', '$509 with RC-N1'],
          ['[DJI Flip](/product/dji-flip-dji-rc-n3)', '3-axis mechanical (tilt, roll, pan)', '-90° to +35°', '125°', '$559 with RC-N3'],
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro)', '3-axis mechanical (tilt, roll, pan)', '-90° to 60°', '150°', '$949'],
          ['[DJI Air 3S](/product/dji-air-3s-dji-rc-n3)', '3-axis mechanical (tilt, roll, pan)', '-90° to 60°', '150°', '$1,699 with RC-N3'],
          ['[DJI Mavic 3 Pro](/product/dji-mavic-3-pro)', '3-axis mechanical (tilt, roll, pan)', '-90° to 35°', '125°', '$2,789']
        ]
      } },
      `The [DJI Mini 4K](/product/dji-mini-4k) at $449 also has a three-axis gimbal, according to our [Mini 4K vs Mini 3 guide](/blog/buy-dji-mini-4k-vs-mini-3-australia-prices).`,
      { img: { src: '/images/blog-drone-gimbal-guide-inline-1.webp', alt: `DJI Avata 2 and DJI Neo, two drones with single-axis gimbals`, caption: `The Avata 2 and the Neo both carry a single-axis tilt gimbal.` } },
      `Two things stand out. First, you do not need a thousand-dollar drone to get a three-axis gimbal, because the Mini 3 has one at $509. Second, the biggest tilt spans belong to the Avata 2 and the Neo 2, while the Flip and the Mavic 3 Pro can tilt up only 35 degrees above level, 25 degrees less than the Mini 3 or the Air 3S.`,
      { h2: `Mechanical gimbal or electronic stabilisation?` },
      `A mechanical gimbal moves the camera. Electronic image stabilisation, often shortened to EIS, corrects the picture in software, usually by cropping into the frame. Many drones use both. DJI's Neo page shows how the two interact: with stabilisation off, it lists 4K in a 4:3 frame, and with it on, 4K in a 16:9 frame. The Neo 2 lists RockSteady stabilisation and also lets you turn stabilisation off.`,
      `The Avata 2 shows another side of this. It has a single-axis gimbal, and DJI lists an electronic roll axis, with real-time screen correction unavailable during recording but available when applied to the footage recorded on the drone. In plain terms, the Avata 2 levels the horizon in software after the flight instead of with a motor. Our [Avata 2 price guide](/blog/buy-dji-avata-2-australia-price-fly-smart-vs-fly-more-combo-goggles-n3-vs-goggles-3) sets out the packages.`,
      { h2: `What the tilt range means in practice` },
      `The controllable tilt range sets how far you can aim the camera. Every drone in the table points straight down at minus 90 degrees, which is what you need for a top-down shot of a roof or a paddock. The difference is upward. The Mini 3, Mini 4 Pro and Air 3S can raise the camera 60 degrees above level, which suits filming a building front, a tree line or a subject climbing a slope. The Flip and the Mavic 3 Pro stop at 35 degrees above level, which suits most landscape work but is less forgiving when you follow a subject on the way up.`,
      { img: { src: '/images/blog-drone-gimbal-guide-inline-2.webp', alt: `DJI Flip and DJI Mini 3, two drones with three-axis gimbals`, caption: `The Flip and the Mini 3 both have three-axis gimbals, but different upward tilt ranges.` } },
      { h2: `Which gimbal do you need?` },
      { ul: [
        `**Cheapest way into a stabilised camera:** the [DJI Neo](/product/dji-neo-drone-only) at $249, with a single-axis tilt gimbal.`,
        `**Roll correction on a budget:** the [DJI Neo 2](/product/dji-neo-2-drone-only) at $409, with tilt and roll.`,
        `**Full three-axis control for the lowest price:** the [DJI Mini 3](/product/dji-mini-3-dji-rc-n1) at $509.`,
        `**Three axes with 4K at 60 frames a second:** the [DJI Flip](/product/dji-flip-dji-rc-n3) at $559.`,
        `**Three axes, a 1/1.3-inch sensor and omnidirectional sensing:** the [DJI Mini 4 Pro](/product/dji-mini-4-pro) at $949.`,
        `**Larger sensors and a wider range of cameras:** the [DJI Air 3S](/product/dji-air-3s-dji-rc-n3) at $1,699 or the [DJI Mavic 3 Pro](/product/dji-mavic-3-pro) at $2,789.`
      ] },
      `For help comparing the small drones head to head, see our [Neo 2 vs Flip vs Mini 4 Pro guide](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) and our [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip). If you film property or tourism, our [guide to the best drones for real estate and aerial photography](/blog/best-drones-for-real-estate-and-aerial-photography) covers which camera to use.`,
      { h2: `How to look after a drone gimbal` },
      `The gimbal is the most delicate moving part on a camera drone, and it is not covered by a rain cover or a propeller guard. These habits help it last.`,
      { ul: [
        `**Take off the gimbal protector before you power on.** If the drone ships with a gimbal cover, check your manual for when to remove and refit it. Powering on with a cover still fitted can strain the motors.`,
        `**Never turn the gimbal by hand while the drone is on.** A powered gimbal resists movement and can be damaged.`,
        `**Keep the lens and the gimbal area clean and dry.** Dust and moisture can affect both the camera and the motors.`,
        `**Store the drone with a cover.** A storage cover keeps dust off and protects the gimbal in a bag. The [Mavic 3 Pro Storage Cover](/product/dji-mavic-3-pro-storage-cover) is $49.`,
        `**Use filters and lenses made for your model.** Clip-on accessories sit on the gimbal camera, so choose the ones DJI lists for your drone, such as the [Mavic 3 Pro ND filter set](/product/dji-mavic-3-pro-nd-filter-set-nd8-16-32-64) or the [Air 3S ND filter set](/product/dji-air-3s-nd-filter-set-nd8-32-128).`
      ] },
      { img: { src: '/images/blog-drone-gimbal-guide-inline-3.webp', alt: `DJI Mavic 3 Pro storage cover and DJI Mavic 3 Pro ND filter set`, caption: `A storage cover and the right filters protect the gimbal camera.` } },
      `Follow your own drone's manual for the exact steps. If a gimbal makes a grinding noise, shows an error or will not level, stop flying and ask for advice before you fly again. You can describe the fault on our [contact page](/contact).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Mini and Air drone](/category/camera-drones/dji-mini-and-air), the [Neo and FPV range](/category/camera-drones/dji-neo-and-fpv) and the [Mavic 3 range](/category/camera-drones/dji-mavic-3), plus [filters and lenses](/category/batteries/filters-and-lenses), [bags and covers](/category/batteries/bags-and-covers) and [drone batteries](/category/batteries/drone-batteries).`,
      { h2: `Get a free quote on a drone with the gimbal you need` },
      `Tell us what you film, your budget and where you live, and we will recommend a drone, confirm what is in each package and send a written quote before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is a gimbal on a drone?`, a: `A gimbal is a motorised mount that holds the camera steady. Motion sensors and small motors move the camera against the drone's movement, so the picture stays level and smooth.` },
        { q: `What is the difference between a 2-axis and a 3-axis gimbal?`, a: `A two-axis gimbal controls tilt and roll. A three-axis gimbal adds pan. The DJI Neo 2 has a two-axis gimbal, and the Mini 3, Flip, Mini 4 Pro, Air 3S and Mavic 3 Pro have three axes.` },
        { q: `Which DJI drones have a single-axis gimbal?`, a: `DJI lists a single-axis tilt gimbal for the Neo and the Avata 2. The Avata 2 adds an electronic roll axis that is applied to the recorded footage.` },
        { q: `What is the cheapest drone with a 3-axis gimbal?`, a: `Of the drones we list in this guide, the DJI Mini 3 is the cheapest with a three-axis gimbal, at $509 with the RC-N1. The Mini 4K at $449 also has a three-axis gimbal.` },
        { q: `Can a gimbal be repaired?`, a: `Gimbal faults should be assessed by DJI or an authorised service centre, and warranty terms depend on the product. Tell us your model and the fault through the contact page and we will point you to the right option.` }
      ] }
    ],
    targetKeywords: ['what is a gimbal', 'drone gimbal', 'what is a drone gimbal', '3 axis gimbal drone', 'gimbal drone', 'drone gimbal explained']
  },
  {
    id: 'post-63',
    slug: 'buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2',
    intent: 'transactional',
    title: `Buy a DJI Neo in Australia: $249 Drone Only, Fly More Combo, Motion Fly More Combo and Neo vs Neo 2`,
    metaTitle: `DJI Neo Fly More Combo Australia: Price and Kit Guide`,
    metaDescription: `DJI Neo price in Australia: $249, Fly More Combo $459, Motion Fly More Combo $709. See DJI's published specs, spare battery sums and Neo vs Neo 2.`,
    subtitle: `What each DJI Neo package costs, what DJI says is in the box, how the spare batteries add up and how the Neo compares with the Neo 2.`,
    date: 'December 2026',
    dateISO: '2026-12-10',
    modifiedISO: '2026-12-10',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'DJI Neo'],
    excerpt: `The DJI Neo is $249 for the aircraft, $459 as the Fly More Combo and $709 as the Motion Fly More Combo. We set out DJI's published specifications, what each package includes, what spare batteries cost and how the Neo compares with the Neo 2.`,
    image: '/images/blog-dji-neo-guide.webp',
    imageAlt: `DJI Neo, DJI Neo Fly More Combo and DJI Neo Motion Fly More Combo`,
    relatedProducts: ['dji-neo-drone-only', 'dji-neo-fly-more-combo', 'dji-neo-motion-fly-more-combo', 'dji-neo-intelligent-flight-battery'],
    content: [
      `The DJI Neo is the palm-sized camera drone that takes off from your hand. We list it in three packages in Australian dollars with free express shipping: the [DJI Neo drone only at $249](/product/dji-neo-drone-only), the [DJI Neo Fly More Combo at $459](/product/dji-neo-fly-more-combo) and the [DJI Neo Motion Fly More Combo at $709](/product/dji-neo-motion-fly-more-combo). At about 135 g, it is the lightest and lowest-priced camera drone in our range.`,
      `This guide sets out the figures DJI publishes for the Neo, what each package includes, what a spare battery costs per minute of flying and how the Neo compares with the newer [DJI Neo 2](/product/dji-neo-2-drone-only). The sums we add are labelled calculated, and DJI's figures come from its Neo pages.`,
      { h2: `DJI Neo at a glance` },
      `These are the figures DJI publishes for the Neo. Flight time is measured in test conditions, so real flights are shorter. To compare the Motion kits with the Avata drones, see our [best FPV drone guide](/blog/best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Takeoff weight', 'About 135 g'],
          ['Flight time', 'About 18 min, or about 17 min with the propeller guards'],
          ['Camera', '1/2-inch sensor, 12 MP stills'],
          ['Video', '4K at up to 30 fps; 1080p at up to 60 fps; 1080p vertical video'],
          ['Gimbal and stabilisation', 'Single-axis mechanical gimbal with RockSteady and HorizonBalancing; DJI says horizon tilt is corrected within ±45°'],
          ['Wind resistance', 'Level 4, which DJI lists as 8 m/s'],
          ['Positioning', 'Infrared and monocular vision positioning for hovering'],
          ['Internal storage', '22 GB, which DJI says holds about 40 min of 4K at 30 fps or 55 min of 1080p at 60 fps'],
          ['Battery', '1,435 mAh, about 45 g'],
          ['Control range', 'Up to 50 m on the phone app; up to 10 km with the DJI RC-N3']
        ]
      } },
      `You do not need a remote controller to fly the Neo. You can take off from your palm, fly it from the DJI Fly app on your phone, use voice control or add a controller. DJI lists Smart Tracking, DirectionTrack and six QuickShots modes: Dronie, Circle, Rocket, Spotlight, Helix and Boomerang.`,
      { h2: `DJI Neo packages and prices` },
      `The table shows what DJI says is in each package, with the price we list. Our product pages list the contents we ship, so check them before you order.`,
      { table: {
        head: ['Package', 'Price (AUD)', 'What DJI lists'],
        rows: [
          ['[DJI Neo (drone only)](/product/dji-neo-drone-only)', '$249', 'The aircraft, an intelligent flight battery, propeller guards and more'],
          ['[DJI Neo Fly More Combo](/product/dji-neo-fly-more-combo)', '$459', 'The aircraft, an RC-N3 controller, three intelligent batteries and a two-way charging hub'],
          ['[DJI Neo Motion Fly More Combo](/product/dji-neo-motion-fly-more-combo)', '$709', 'The aircraft, RC Motion 3, Goggles N3, three batteries and the two-way charging hub']
        ]
      } },
      { img: { src: '/images/blog-dji-neo-guide-inline-2.webp', alt: `DJI Neo and DJI Neo 2 side by side`, caption: `The DJI Neo is the original; the Neo 2 adds sensing in every direction.` } },
      { h2: `What the Fly More Combo saves` },
      `The Fly More Combo is the better buy if you want a controller and spare batteries. Adding the parts separately shows why.`,
      { table: {
        head: ['Item', 'Price (AUD)'],
        rows: [
          ['[DJI Neo drone only](/product/dji-neo-drone-only)', '$249'],
          ['[DJI RC-N3 controller](/product/dji-rc-n3-remote-controller)', '$165'],
          ['Two extra [Neo batteries](/product/dji-neo-intelligent-flight-battery) at $59 each', '$118'],
          ['Total without a charging hub (calculated)', '$532'],
          ['[Two-way charging hub](/product/dji-neo-two-way-charging-hub)', '$49'],
          ['Total with the hub (calculated)', '$581'],
          ['[DJI Neo Fly More Combo](/product/dji-neo-fly-more-combo)', '$459']
        ]
      } },
      `The combo is $73 below the separate parts without the hub, and $122 below them with the hub (both calculated). The Motion Fly More Combo works the same way. The aircraft at $249, the [Goggles N3](/product/dji-goggles-n3) at $359, the [RC Motion 3](/product/dji-rc-motion-3) at $139 and two extra batteries at $118 come to $865 (calculated), against $709 for the combo, a difference of $156 (calculated).`,
      { img: { src: '/images/blog-dji-neo-guide-inline-1.webp', alt: `DJI Neo intelligent flight battery and DJI Neo two-way charging hub`, caption: `The Neo battery is $59 and the two-way charging hub is $49.` } },
      { h2: `What a spare Neo battery costs per minute of flying` },
      `DJI rates the Neo at about 18 minutes of flight. A spare battery is $59, which works out to about $3.28 per rated minute (calculated). The Neo 2 battery is $129 for up to 19 minutes, or about $6.79 per rated minute, so a Neo battery costs less than half as much per minute. The charging hub charges three batteries at the same time, according to DJI, and three batteries add up to about 54 minutes of rated flight (calculated). Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to choose spares.`,
      { h2: `DJI Neo vs Neo 2` },
      `The Neo 2 is the newer drone and costs $160 more than the Neo (calculated). It earns that with sensing and speed.`,
      { table: {
        head: ['', 'DJI Neo', 'DJI Neo 2'],
        rows: [
          ['Price, aircraft only (AUD)', '[$249](/product/dji-neo-drone-only)', '[$409](/product/dji-neo-2-drone-only)'],
          ['Weight', 'About 135 g', '151 g'],
          ['Rated flight time', 'About 18 min', 'Up to 19 min'],
          ['Video', '4K at 30 fps', '4K up to 60 fps'],
          ['Gimbal', 'Single-axis (tilt)', '2-axis (tilt and roll)'],
          ['Obstacle sensing', 'Positioning sensors only', 'Omnidirectional vision with forward LiDAR'],
          ['Wind resistance', '8 m/s', '10.7 m/s'],
          ['Spare battery (AUD)', '[$59](/product/dji-neo-intelligent-flight-battery)', '[$129](/product/dji-neo-2-intelligent-flight-battery)'],
          ['Charging hub (AUD)', '[$49](/product/dji-neo-two-way-charging-hub)', '[$79](/product/dji-neo-2-two-way-charging-hub)']
        ]
      } },
      `Choose the Neo if price and low running cost matter most and you will fly in open space. Choose the Neo 2 if you will fly near trees, people or walls, because it senses obstacles in every direction. Our [Neo 2 Fly More Combo guide](/blog/dji-neo-2-fly-more-combo-guide) and our [Neo 2 vs Flip vs Mini 4 Pro comparison](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) cover the Neo 2 in full, and the [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip) compares the Neo with the other drones under $600.`,
      { h2: `Which DJI Neo package should you buy?` },
      { ul: [
        `**The lowest price:** the [DJI Neo drone only](/product/dji-neo-drone-only) at $249, flown from your palm or phone.`,
        `**A controller and three batteries:** the [DJI Neo Fly More Combo](/product/dji-neo-fly-more-combo) at $459.`,
        `**Goggles and motion flying:** the [DJI Neo Motion Fly More Combo](/product/dji-neo-motion-fly-more-combo) at $709.`,
        `**Obstacle sensing and 4K at 60 frames a second:** the [DJI Neo 2](/product/dji-neo-2-drone-only) at $409.`
      ] },
      { img: { src: '/images/blog-dji-neo-guide-inline-3.webp', alt: `DJI Neo propellers and DJI Neo Fly More Combo`, caption: `A set of Neo propellers costs $8, so keep a spare set in the bag.` } },
      { h2: `Before you fly a Neo` },
      `The Neo is light, but the same CASA rules apply to every drone: fly in daylight, within visual line of sight and below 120 m, and keep away from people and busy places. DJI lists Level 4 wind as the limit, so avoid gusty days. Read [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and see our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Neo and FPV drone](/category/camera-drones/dji-neo-and-fpv), plus [drone batteries](/category/batteries/drone-batteries), [charging hubs](/category/batteries/charging-hubs), [propellers and guards](/category/batteries/propellers-and-guards) and [controllers and goggles](/category/batteries/controllers-and-goggles).`,
      { h2: `Get a free quote on a DJI Neo` },
      `Tell us which package you want, whether you need spare batteries or propellers and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Neo in Australia?`, a: `The DJI Neo drone only is $249. The Fly More Combo is $459 and the Motion Fly More Combo is $709. Shipping is free.` },
        { q: `What is in the DJI Neo Fly More Combo?`, a: `DJI lists the aircraft, an RC-N3 controller, three intelligent batteries and a two-way charging hub. Check the product page for the contents we ship.` },
        { q: `How long does the DJI Neo fly?`, a: `DJI rates it at about 18 minutes, or about 17 minutes with the propeller guards fitted. A spare battery is $59.` },
        { q: `Can I fly a DJI Neo without a controller?`, a: `Yes. DJI lists palm takeoff, voice control and control from the DJI Fly app on your phone, with a range of up to 50 m on the app. A controller such as the RC-N3 extends the range to 10 km.` },
        { q: `Is the DJI Neo or the Neo 2 better?`, a: `The Neo 2 adds obstacle sensing in every direction, 4K at 60 frames a second and a stronger wind rating, for $160 more. The Neo is the lower-cost choice for open-space flying.` }
      ] }
    ],
    targetKeywords: ['dji neo fly more combo', 'dji neo', 'dji neo price australia', 'dji neo motion fly more combo', 'dji neo vs neo 2', 'dji neo australia']
  },
  {
    id: 'post-64',
    slug: 'buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro',
    intent: 'transactional',
    title: `Buy a DJI Inspire 3 in Australia: Price, RC Plus, Propeller Guard and Inspire 3 vs Mavic 4 Pro`,
    metaTitle: `DJI Inspire 3 Price Australia: RC Plus and Kit Guide`,
    metaDescription: `DJI Inspire 3 price in Australia: $20,469, with the RC Plus at $2,170. See DJI's full-frame 8K specs, accessory costs and Inspire 3 vs Mavic 4 Pro.`,
    subtitle: `What the Inspire 3 costs, what DJI publishes for its full-frame 8K camera, which accessories add to the bill and how it compares with the Mavic 4 Pro.`,
    date: 'December 2026',
    dateISO: '2026-12-13',
    modifiedISO: '2026-12-13',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'Cinema Drones'],
    excerpt: `The DJI Inspire 3 is $20,469 with a full-frame 8K camera, RTK positioning and dual-operator control. We set out DJI's published specifications, the accessories we list, what the total can reach and how it compares with the Mavic 4 Pro.`,
    image: '/images/blog-dji-inspire-3-guide.webp',
    imageAlt: `DJI Inspire 3 cinema drone shown from three angles`,
    relatedProducts: ['dji-inspire-3', 'dji-rc-plus-inspire-3', 'dji-inspire-3-propeller-guard', 'dji-inspire-3-foldable-quick-release-propellers-pair'],
    content: [
      `The DJI Inspire 3 is DJI's cinema drone for film, television and high-end commercial production. We list the [DJI Inspire 3 at $20,469](/product/dji-inspire-3) in Australian dollars, with the matching [DJI RC Plus controller at $2,170](/product/dji-rc-plus-inspire-3), a [propeller guard at $459](/product/dji-inspire-3-propeller-guard) and a pair of [foldable quick-release propellers at $99](/product/dji-inspire-3-foldable-quick-release-propellers-pair). Shipping is free to any Australian address.`,
      `This is a quote-led purchase, because the right package depends on the lenses, batteries and crew you need. This guide sets out the figures DJI publishes for the Inspire 3, what the accessories we list add up to, and how it compares with the much cheaper [Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2). Where we add a sum, it is labelled calculated.`,
      { h2: `DJI Inspire 3 at a glance` },
      `These are the figures DJI publishes on its [Inspire 3 specification page](https://www.dji.com/global/inspire-3/specs).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Aircraft weight', 'About 3,995 g with the gimbal camera, two batteries, lens, PROSSD and propellers'],
          ['Maximum takeoff weight', 'About 4,310 g'],
          ['Flight time', 'About 28 min with the landing gear lowered, about 26 min with it raised; about 25 min hovering'],
          ['Camera sensor', '35 mm full-frame CMOS'],
          ['Maximum resolution', 'Photo 8192 x 5456; video 8192 x 4320'],
          ['Lenses listed by DJI', 'DL 18 mm, 24 mm, 35 mm and 50 mm f/2.8 and DL 75 mm f/1.8'],
          ['Recording formats', 'MOV and CinemaDNG for video; JPG and DNG for photos; DJI PROSSD 1 TB memory card'],
          ['Top speed and wind', '94 km/h maximum horizontal speed; wind resistance 12 m/s on takeoff and landing and 14 m/s in flight'],
          ['Positioning', 'GPS, Galileo and BeiDou, with RTK accuracy of 1 cm + 1 PPM horizontal and 1.5 cm + 1 PPM vertical'],
          ['Obstacle sensing', 'Forward and backward 1.5 to 48 m, sideways 1.5 to 42 m, upward 0.2 to 13 m, downward 0.3 to 18 m'],
          ['Video link', 'DJI O3 Pro; DJI lists up to about 15 km for the FPV camera (FCC) and about 8 km under CE, SRRC and MIC limits'],
          ['Battery', 'TB51, 4,280 mAh, 98.8 Wh, about 470 g']
        ]
      } },
      `Three of these figures explain the price. The sensor is full-frame, the camera records up to 8K and the aircraft carries two batteries and a 1 TB card as part of its listed weight. It is built for a production crew, not for a hobbyist. The Mavic 4 Pro packages are in our [DJI Mavic 4 Pro price guide](/blog/buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro).`,
      { img: { src: '/images/blog-dji-inspire-3-guide-inline-1.webp', alt: `DJI RC Plus controller for the DJI Inspire 3`, caption: `The DJI RC Plus is the controller matched to the Inspire 3.` } },
      { h2: `Dual operators and the camera gimbal` },
      `The Inspire 3 is flown by two people in a standard crew: a pilot and a camera operator. The gimbal gives the operator a controllable tilt of minus 90 to plus 30 degrees with the landing gear lowered, extendable to minus 115 to plus 100 degrees after the tilt limit is extended, and a pan of plus or minus 300 degrees. DJI lists angular vibration of plus or minus 0.002 degrees while hovering and plus or minus 0.004 degrees in flight. With the landing gear raised, the controllable tilt range extends to minus 140 to plus 75 degrees after extension.`,
      `The DJI RC Plus controller is the one DJI pairs with the aircraft, and we list it separately at $2,170. DJI lists about 3.3 hours of operating time on the built-in battery of the remote controller. If you need spare batteries and a charging hub for a full shoot day, ask us for a quote, because those items are not listed in our catalogue.`,
      { h2: `What the Inspire 3 setup costs` },
      `The aircraft is $20,469. The items we list for it are below. Ask us whether your quoted package already includes the controller before you add it.`,
      { table: {
        head: ['Item', 'Price (AUD)'],
        rows: [
          ['[DJI Inspire 3](/product/dji-inspire-3)', '$20,469'],
          ['[DJI RC Plus (Inspire 3)](/product/dji-rc-plus-inspire-3)', '$2,170'],
          ['[Inspire 3 Propeller Guard](/product/dji-inspire-3-propeller-guard)', '$459'],
          ['[Foldable Quick-Release Propellers (Pair)](/product/dji-inspire-3-foldable-quick-release-propellers-pair)', '$99'],
          ['Aircraft plus RC Plus (calculated)', '$22,639'],
          ['Aircraft, RC Plus, propeller guard and one spare propeller pair (calculated)', '$23,197']
        ]
      } },
      `If the controller is a separate purchase, the aircraft and RC Plus come to $22,639 (calculated). Adding the propeller guard and a spare pair of propellers makes $23,197 (calculated). Spare TB51 batteries, a charging hub, lenses and cases are not in our catalogue, so ask for a written quote on the complete kit you need.`,
      { img: { src: '/images/blog-dji-inspire-3-guide-inline-2.webp', alt: `DJI Inspire 3 propeller guard and foldable quick-release propellers`, caption: `The propeller guard is $459 and a pair of quick-release propellers is $99.` } },
      { h2: `Charging and batteries` },
      `DJI lists the TB51 battery at 4,280 mAh and 98.8 Wh, weighing about 470 g. The battery charging hub weighs about 1,680 g and has a total rated output of 476 W. In fast mode DJI lists about 35 minutes to 90%, in standard mode about 55 minutes to 100% and in silent mode about 80 minutes to 100%. DJI notes that the aircraft cannot charge its batteries on board, so the hub is part of a working kit.`,
      { h2: `DJI Inspire 3 vs Mavic 4 Pro` },
      `Many buyers ask whether they need the Inspire 3 or whether the far cheaper Mavic 4 Pro is enough. The two serve different jobs.`,
      { table: {
        head: ['', 'DJI Inspire 3', 'DJI Mavic 4 Pro'],
        rows: [
          ['Price (AUD)', '[$20,469](/product/dji-inspire-3)', '[From $3,099](/product/dji-mavic-4-pro-dji-rc-2)'],
          ['Main camera', '35 mm full-frame, up to 8K', '100 MP 4/3 CMOS Hasselblad'],
          ['Interchangeable lenses', 'Yes, five DL lenses listed by DJI', 'No, three built-in cameras'],
          ['Flight time', 'About 28 min', 'Up to 51 min'],
          ['Operators', 'Two (pilot and camera operator)', 'One'],
          ['Best for', 'Film, television and commercial production', 'Cinema, real estate and tourism']
        ]
      } },
      `The Inspire 3 costs $17,370 more than the Mavic 4 Pro's starting price (calculated). That buys a full-frame sensor, interchangeable lenses, RTK positioning and a two-person crew workflow, but it gives up 23 minutes of rated flight time against the Mavic 4 Pro's 51 minutes (calculated). Most real estate, tourism and small-production work is served well by the Mavic 4 Pro. Our [Mavic 4 Pro vs Mavic 3 Pro guide](/blog/buy-dji-mavic-australia-mavic-4-pro-vs-mavic-3-pro) and [Mavic 3 Pro price guide](/blog/buy-dji-mavic-3-pro-australia-price-fly-more-combos-cine-premium-vs-mavic-4-pro) cover the cheaper cinema drones.`,
      { img: { src: '/images/blog-dji-inspire-3-guide-inline-3.webp', alt: `DJI Mavic 4 Pro and DJI Inspire 3 cinema drones`, caption: `The Mavic 4 Pro is the cheaper cinema drone; the Inspire 3 is the crew aircraft.` } },
      { h2: `Which cinema drone should you buy?` },
      { ul: [
        `**A full-frame 8K production aircraft:** the [DJI Inspire 3](/product/dji-inspire-3) at $20,469.`,
        `**The matched controller:** the [DJI RC Plus (Inspire 3)](/product/dji-rc-plus-inspire-3) at $2,170.`,
        `**Propeller protection:** the [Inspire 3 Propeller Guard](/product/dji-inspire-3-propeller-guard) at $459.`,
        `**One-person cinema work:** the [DJI Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2) from $3,099.`,
        `**A smaller professional camera drone:** the [DJI Mavic 3 Pro](/product/dji-mavic-3-pro) at $2,789.`
      ] },
      { h2: `Before you fly an Inspire 3` },
      `At about 4 kg, the Inspire 3 is well above 250 g, so check [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and the registration requirements before you fly. Commercial filming has extra requirements, including the operator accreditation and certificates CASA lists for your type of work. Our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) summarise the main points.`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Inspire 3 product](/category/camera-drones/dji-inspire-3), plus [enterprise accessories](/category/enterprise-drones/enterprise-accessories), [filters and lenses](/category/batteries/filters-and-lenses) and [bags and covers](/category/batteries/bags-and-covers).`,
      { h2: `Get a free quote on a DJI Inspire 3` },
      `Tell us which lenses, batteries, charging hub and cases you need, whether you want the RC Plus, your crew size and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Inspire 3 in Australia?`, a: `The DJI Inspire 3 is $20,469. The RC Plus controller is $2,170, the propeller guard is $459 and a pair of quick-release propellers is $99. Shipping is free.` },
        { q: `What camera does the DJI Inspire 3 have?`, a: `DJI lists a 35 mm full-frame CMOS sensor with photo up to 8192 x 5456 and video up to 8192 x 4320. It supports DL 18 mm, 24 mm, 35 mm, 50 mm and 75 mm lenses.` },
        { q: `How long does the Inspire 3 fly?`, a: `DJI rates it at about 28 minutes with the landing gear lowered and about 26 minutes with it raised, and about 25 minutes hovering.` },
        { q: `Is the Inspire 3 better than the Mavic 4 Pro?`, a: `It has a full-frame sensor, interchangeable lenses and a two-operator workflow, and costs $17,370 more (calculated). The Mavic 4 Pro flies up to 51 minutes against 28 and suits one-person cinema work.` },
        { q: `Do I need a licence to fly an Inspire 3?`, a: `At about 4 kg it is above 250 g, so check the CASA rules for your flying and whether you need to register it. Commercial filming has extra requirements.` }
      ] }
    ],
    targetKeywords: ['dji inspire 3', 'dji inspire 3 price', 'dji inspire 3 australia', 'inspire 3 drone', 'dji inspire 3 vs mavic 4 pro', 'dji cinema drone']
  },
  {
    id: 'post-65',
    slug: 'best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography',
    intent: 'commercial',
    title: `Best Camera Drone in Australia (2026): DJI Picks by Budget, Video, Travel and Photography`,
    metaTitle: `Best Camera Drone Australia 2026: DJI Picks by Budget`,
    metaDescription: `Best camera drone in Australia? Eight DJI drones compared by price, sensor and flight time, with picks for video, travel and photography. Free shipping.`,
    subtitle: `Eight DJI camera drones from $409 to $3,099 compared on sensor, rated flight time and price, with a pick for each kind of filming.`,
    date: 'December 2026',
    dateISO: '2026-12-13',
    modifiedISO: '2026-12-13',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'Best Drones'],
    excerpt: `The best camera drone depends on what you film and how much you spend. We compare eight DJI drones on sensor size, rated flight time and Australian price, and pick one for budget, travel, video and photography.`,
    image: '/images/blog-best-camera-drone-guide.webp',
    imageAlt: `DJI Mini 5 Pro, DJI Air 3S and DJI Mavic 4 Pro, three of the best camera drones`,
    relatedProducts: ['dji-mini-5-pro-dji-rc-n3', 'dji-air-3s-dji-rc-n3', 'dji-mavic-4-pro-dji-rc-2', 'dji-mini-3-dji-rc-n1'],
    content: [
      `The best camera drone for you is the one that matches what you film and what you will carry. A small drone that fits in a jacket pocket will be flown far more often than a large one left at home, while a larger sensor and a longer flight time matter more if you film for work. We list eight DJI camera drones from $409 to $3,099, and this guide compares them on sensor size, rated flight time and price so you can choose with the numbers in front of you.`,
      `Every figure below comes from DJI's published specifications as set out in our individual guides, prices are in Australian dollars with free express shipping, and the sums we add are labelled calculated.`,
      { h2: `Best camera drones in Australia at a glance` },
      { table: {
        head: ['Drone', 'Sensor', 'Rated flight time', 'Weight class', 'Price (AUD)'],
        rows: [
          ['[DJI Neo 2](/product/dji-neo-2-drone-only)', '1/2-inch CMOS', 'Up to 19 min', '151 g', '$409 drone only'],
          ['[DJI Mini 3](/product/dji-mini-3-dji-rc-n1)', '1/1.3-inch CMOS, 48 MP', 'Up to 38 min', '248 g', '$509 with RC-N1'],
          ['[DJI Flip](/product/dji-flip-dji-rc-n3)', '1/1.3-inch CMOS, 48 MP', 'Up to 31 min', 'Under 249 g', '$559 with RC-N3'],
          ['[DJI Mini 4 Pro](/product/dji-mini-4-pro)', '1/1.3-inch CMOS, 48 MP', 'Up to 34 min', 'Under 249 g', '$949'],
          ['[DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3)', '1-inch CMOS, 50 MP', 'Up to 36 min', 'Under 250 g', '$1,119 with RC-N3'],
          ['[DJI Air 3S](/product/dji-air-3s-dji-rc-n3)', '1-inch CMOS, 50 MP, plus 70 mm tele', 'Up to 45 min', 'About 724 g', '$1,699 with RC-N3'],
          ['[DJI Mavic 3 Pro](/product/dji-mavic-3-pro)', '4/3 CMOS Hasselblad, 20 MP, plus two tele cameras', 'Up to 43 min', '958 g', '$2,789'],
          ['[DJI Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2)', '4/3 CMOS Hasselblad, 100 MP, plus two tele cameras', 'Up to 51 min', 'See our guide', 'From $3,099']
        ]
      } },
      `Rated flight times are DJI's figures measured in test conditions, so real flights are shorter. Two patterns stand out. Sensor size steps up with price, from a 1/2-inch sensor on the Neo 2 to a four-thirds sensor on the Mavics, and the best flight times belong to the Air 3S and the two Mavics, at 45, 43 and 51 minutes. For the dual-camera Air 3, see our [DJI Air 3 price guide](/blog/buy-dji-air-3-australia-price-fly-more-combo-rc-2-battery-sums-air-3-vs-air-3s). For the Mavic 4 Pro packages and spares, see our [DJI Mavic 4 Pro price guide](/blog/buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro). For a head-to-head of the Flip and Neo 2, see our [DJI Flip vs Neo 2 guide](/blog/dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared).`,
      { h2: `Best camera drone for a small budget: DJI Neo 2 and DJI Mini 3` },
      `If you want a camera drone for as little as possible, the [DJI Neo 2 at $409](/product/dji-neo-2-drone-only) is the lowest-priced pick here. It weighs 151 g, shoots 4K at up to 60 frames a second and senses obstacles in every direction. The [DJI Mini 3 at $509](/product/dji-mini-3-dji-rc-n1) costs $100 more (calculated) and doubles the flight time to up to 38 minutes with a bigger 1/1.3-inch sensor, though it senses obstacles only downward. Our [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip) compares every DJI drone under $600.`,
      { img: { src: '/images/blog-best-camera-drone-guide-inline-1.webp', alt: `DJI Neo 2 and DJI Flip, two of the best budget camera drones`, caption: `The Neo 2 and the Flip are the lowest-priced camera drones on this list.` } },
      { h2: `Best camera drone for social video: DJI Flip` },
      `The [DJI Flip at $559 with the RC-N3](/product/dji-flip-dji-rc-n3) pairs a 1/1.3-inch sensor with 4K at up to 60 frames a second and up to 31 minutes in the air. It has a three-axis gimbal, which keeps footage level, and it is under 249 g. See our [Flip buying guide](/blog/buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro) for the packages and our [explanation of drone gimbals](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one).`,
      { h2: `Best camera drone for travel: DJI Mini 4 Pro and DJI Mini 5 Pro` },
      `For travel, weight and size matter most, and the Mini 4 Pro and the Mini 5 Pro both fit under 250 g. The [Mini 4 Pro at $949](/product/dji-mini-4-pro) has a 1/1.3-inch, 48 MP sensor, omnidirectional sensing and up to 34 minutes of flight. The [Mini 5 Pro at $1,119 with the RC-N3](/product/dji-mini-5-pro-dji-rc-n3) steps up to a 1-inch, 50 MP sensor and up to 36 minutes of flight.`,
      `The Fly More Combos show how close they are. The Mini 5 Pro Fly More Combo with the RC-N3 is $1,419, and the Mini 4 Pro Fly More Combo is $1,449, so the newer drone with the bigger sensor costs $30 less in combo form (calculated). Read our [Mini 5 Pro guide](/blog/buy-dji-mini-5-pro-australia-combos-prices) and [Mini 4 Pro guide](/blog/buy-dji-mini-4-pro-australia-combos-batteries-accessories) for the packages.`,
      { img: { src: '/images/blog-best-camera-drone-guide-inline-2.webp', alt: `DJI Mini 3 and DJI Mini 4 Pro Fly More Combo`, caption: `The Mini 3 and the Mini 4 Pro are the classic travel drones.` } },
      { h2: `Best all-round camera drone: DJI Air 3S` },
      `The [DJI Air 3S at $1,699 with the RC-N3](/product/dji-air-3s-dji-rc-n3) is the best all-round pick. It carries a 1-inch, 50 MP wide camera and a second 70 mm equivalent tele camera, records 4K at up to 120 frames a second, and flies up to 45 minutes. It costs $580 more than the Mini 5 Pro (calculated), and for that you get the second camera and 9 more minutes of rated flight (calculated), at about 724 g instead of under 250 g. Our [Air 3S guide](/blog/buy-dji-air-3s-australia-combos-vs-air-3) compares it with the Air 3.`,
      { h2: `Best camera drone for professional video and photography: DJI Mavic 3 Pro and Mavic 4 Pro` },
      `For paid work, the four-thirds Hasselblad sensor on the Mavics is the step up. The [Mavic 3 Pro at $2,789](/product/dji-mavic-3-pro) has a 20 MP main camera plus medium and long tele cameras and up to 43 minutes of flight. The [Mavic 4 Pro from $3,099](/product/dji-mavic-4-pro-dji-rc-2) has a 100 MP main camera and up to 51 minutes of flight, and costs $310 more (calculated). If you film property, see our [guide to the best drones for real estate and aerial photography](/blog/best-drones-for-real-estate-and-aerial-photography). For the full Mavic comparison, read our [Mavic 4 Pro vs Mavic 3 Pro guide](/blog/buy-dji-mavic-australia-mavic-4-pro-vs-mavic-3-pro), and for a full-frame cinema aircraft see our [DJI Inspire 3 price guide](/blog/buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro).`,
      { img: { src: '/images/blog-best-camera-drone-guide-inline-3.webp', alt: `DJI Mavic 3 Pro and DJI Mini 5 Pro Fly More Combo Plus`, caption: `The Mavic 3 Pro is the step up in sensor size; the Mini 5 Pro is the small drone with a 1-inch sensor.` } },
      { h2: `Which camera drone should you choose?` },
      { ul: [
        `**The lowest price:** the [DJI Neo 2](/product/dji-neo-2-drone-only) at $409.`,
        `**Long flights for the money:** the [DJI Mini 3](/product/dji-mini-3-dji-rc-n1) at $509.`,
        `**Social video:** the [DJI Flip](/product/dji-flip-dji-rc-n3) at $559.`,
        `**Travel with a 1-inch sensor:** the [DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3) at $1,119.`,
        `**One drone for everything:** the [DJI Air 3S](/product/dji-air-3s-dji-rc-n3) at $1,699.`,
        `**Professional video and stills:** the [DJI Mavic 3 Pro](/product/dji-mavic-3-pro) at $2,789 or the [DJI Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2) from $3,099.`
      ] },
      { h2: `What to check before you buy a camera drone` },
      `Check the weight class, because weight affects which CASA registration rules apply, and all of these drones must follow CASA's standard conditions: fly in daylight, within visual line of sight and below 120 m. Check what the package includes, because a Fly More Combo adds batteries and a charging hub. Check the controller, because a screen controller costs more than a phone-based one. Read [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Mini and Air drone](/category/camera-drones/dji-mini-and-air), the [Mavic 4](/category/camera-drones/dji-mavic-4) and [Mavic 3](/category/camera-drones/dji-mavic-3) ranges, plus [drone batteries](/category/batteries/drone-batteries), [filters and lenses](/category/batteries/filters-and-lenses) and [bags and covers](/category/batteries/bags-and-covers).`,
      { h2: `Get a free quote on a camera drone` },
      `Tell us what you film, your budget and where you live, and we will recommend a drone, confirm the contents of each package and send a written quote before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is the best camera drone in Australia?`, a: `It depends on your use. The DJI Air 3S at $1,699 is the best all-rounder, the Mini 5 Pro at $1,119 suits travel, and the Mavic 4 Pro from $3,099 suits professional work.` },
        { q: `What is the best drone for video?`, a: `For most video work, the Air 3S records 4K at up to 120 frames a second with a 1-inch sensor and a tele camera. The Mavic 3 Pro and Mavic 4 Pro have larger four-thirds sensors.` },
        { q: `What is the best cheap camera drone?`, a: `The DJI Neo 2 at $409 is the lowest-priced pick here. The Mini 3 at $509 flies up to 38 minutes and the Flip at $559 shoots 4K at 60 frames a second.` },
        { q: `What is the best drone for travel?`, a: `The Mini 4 Pro and Mini 5 Pro both weigh under 250 g. The Mini 5 Pro has a 1-inch sensor and up to 36 minutes of flight, at $1,119 with the RC-N3.` },
        { q: `Which drone has the longest flight time?`, a: `DJI rates the Mavic 4 Pro at up to 51 minutes, the Air 3S at up to 45 minutes and the Mavic 3 Pro at up to 43 minutes.` }
      ] }
    ],
    targetKeywords: ['best camera drone', 'best camera drone australia', 'best drone for video', 'best drone for travel', 'best dji drone', 'best drone for photography australia']
  },
  {
    id: 'post-66',
    slug: 'buy-dji-air-3-australia-price-fly-more-combo-rc-2-battery-sums-air-3-vs-air-3s',
    intent: 'transactional',
    title: `Buy a DJI Air 3 in Australia: Price, Fly More Combo, RC 2 and Air 3 vs Air 3S`,
    metaTitle: `DJI Air 3 Price Australia: Fly More Combo and Kit Guide`,
    metaDescription: `DJI Air 3 price in Australia: $1,699, Fly More Combo $2,049, with RC 2 $2,349. See DJI's published specs, battery sums and the Air 3 vs Air 3S.`,
    subtitle: `What each DJI Air 3 package costs, what DJI publishes for the dual-camera drone, how the spare batteries add up and how it compares with the Air 3S.`,
    date: 'December 2026',
    dateISO: '2026-12-15',
    modifiedISO: '2026-12-15',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'DJI Air'],
    excerpt: `The DJI Air 3 is $1,699, with the Fly More Combo at $2,049 and the RC 2 version at $2,349. We set out DJI's published specifications, the cost of spares, what the combo saves and how the Air 3 compares with the Air 3S.`,
    image: '/images/blog-dji-air-3-guide.webp',
    imageAlt: `DJI Air 3, DJI Air 3 Fly More Combo and DJI Air 3 Fly More Combo with RC 2`,
    relatedProducts: ['dji-air-3', 'dji-air-3-fly-more-combo', 'dji-air-3-fly-more-combo-rc-2', 'dji-air-3-battery'],
    content: [
      `The DJI Air 3 is a dual-camera drone with a wide camera, a 70 mm medium tele camera and up to 46 minutes of rated flight. We list the [DJI Air 3 at $1,699](/product/dji-air-3), the [DJI Air 3 Fly More Combo at $2,049](/product/dji-air-3-fly-more-combo) and the [Fly More Combo with the RC 2 screen controller at $2,349](/product/dji-air-3-fly-more-combo-rc-2), all in Australian dollars with free express shipping to any Australian address.`,
      `This guide sets out the figures DJI publishes for the Air 3, what the Fly More Combo saves, what a spare battery costs per rated minute and how the Air 3 compares with the newer [DJI Air 3S](/product/dji-air-3s-dji-rc-n3). Where we add a sum, it is labelled calculated.`,
      { h2: `DJI Air 3 at a glance` },
      `These are the figures DJI publishes on its [Air 3 support pages](https://www.dji.com/global/support/product/air-3) and in our [Air 3S vs Air 3 guide](/blog/buy-dji-air-3s-australia-combos-vs-air-3). Flight times are measured in test conditions, so real flights are shorter. For what the RC 2 saves in the Air 3 package, see our [DJI RC 2 price guide](/blog/buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Takeoff weight', '720 g'],
          ['Flight time', 'Up to 46 min flying and 42 min hovering; DJI lists a maximum flight distance of 32 km'],
          ['Wide camera', '1/1.3-inch CMOS, 48 MP, 24 mm equivalent'],
          ['Medium tele camera', '1/1.3-inch CMOS, 48 MP, 70 mm equivalent'],
          ['Video', '4K at up to 100 fps; both cameras shoot 10-bit D-Log M and 10-bit HLG; vertical video up to 2.7K at 60 fps'],
          ['Obstacle sensing', 'Omnidirectional vision with Advanced Pilot Assistance Systems (APAS) 5.0'],
          ['Wind and speed', 'Wind resistance 12 m/s; maximum horizontal speed 21 m/s at sea level'],
          ['Video link', 'DJI O4'],
          ['Internal storage', '8 GB'],
          ['Controllers', 'DJI RC-N2 or DJI RC 2'],
          ['Operating temperature', '-10 °C to 40 °C']
        ]
      } },
      `The headline is the second camera. A 3x tele lens lets you change the framing without moving the drone, and both cameras share the same 10-bit colour options, so footage from the two lenses matches when you cut between them.`,
      { h2: `DJI Air 3 packages and prices` },
      { table: {
        head: ['Package', 'Price (AUD)', 'What is in it'],
        rows: [
          ['[DJI Air 3](/product/dji-air-3)', '$1,699', 'The aircraft package'],
          ['[DJI Air 3 Fly More Combo](/product/dji-air-3-fly-more-combo)', '$2,049', 'Three batteries, a charging hub and a shoulder bag'],
          ['[DJI Air 3 Fly More Combo with RC 2](/product/dji-air-3-fly-more-combo-rc-2)', '$2,349', 'The same kit with the DJI RC 2 screen controller']
        ]
      } },
      `The Fly More Combo is $350 above the aircraft package (calculated), and the RC 2 version adds another $300 (calculated) for a built-in screen, which means you fly without a phone clipped to the controller. Our [controllers guide](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro) explains the difference.`,
      { img: { src: '/images/blog-dji-air-3-guide-inline-1.webp', alt: `DJI Air 3 battery and DJI Air 3 series battery charging hub`, caption: `A spare Air 3 battery is $219 and the charging hub is $129.` } },
      { h2: `What the Fly More Combo saves` },
      `A spare [Air 3 battery](/product/dji-air-3-battery) is $219 and the [Air 3 series charging hub](/product/dji-air-3-series-battery-charging-hub) is $129. The combo includes three batteries and the hub, so it replaces two extra batteries and a hub.`,
      { table: {
        head: ['Item', 'Price (AUD)'],
        rows: [
          ['Two extra [Air 3 batteries](/product/dji-air-3-battery) at $219 each (calculated)', '$438'],
          ['[Charging hub](/product/dji-air-3-series-battery-charging-hub)', '$129'],
          ['Batteries and hub bought separately (calculated)', '$567'],
          ['Extra cost of the Fly More Combo over the aircraft (calculated)', '$350'],
          ['Saving in the combo, before the shoulder bag (calculated)', '$217']
        ]
      } },
      { h2: `What a spare battery costs per minute of flying` },
      `At $219 and a rated 46 minutes, an Air 3 battery works out to about $4.76 per rated minute (calculated). The Air 3S battery is also $219 but is rated at up to 45 minutes, or about $4.87 per rated minute (calculated). Either way, three batteries give you about 138 rated minutes in the air (calculated) for a day of shooting. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to look after them.`,
      { h2: `DJI Air 3 vs Air 3S` },
      `The Air 3S is the newer drone, and the starting price is the same.`,
      { table: {
        head: ['', 'DJI Air 3', 'DJI Air 3S'],
        rows: [
          ['Starting price (AUD)', '[$1,699](/product/dji-air-3)', '[$1,699](/product/dji-air-3s-dji-rc-n3)'],
          ['Wide camera', '1/1.3-inch CMOS, 48 MP', '1-inch CMOS, 50 MP'],
          ['Medium tele camera', '1/1.3-inch CMOS, 48 MP, 70 mm eq.', '1/1.3-inch CMOS, 48 MP, 70 mm eq.'],
          ['Video', '4K up to 100 fps', '4K up to 120 fps'],
          ['Flight time per battery', 'Up to 46 min', 'Up to 45 min'],
          ['Take-off weight', '720 g', 'About 724 g'],
          ['Obstacle sensing', 'Omnidirectional', 'Omnidirectional with forward LiDAR'],
          ['Fly More Combo (AUD)', '[$2,049](/product/dji-air-3-fly-more-combo)', '[$2,129](/product/dji-air-3s-fly-more-combo-dji-rc-n3)']
        ]
      } },
      `The Air 3S costs the same for the aircraft and $80 more for the Fly More Combo (calculated), and for that you get a 1-inch main sensor, 4K at up to 120 frames a second and forward LiDAR. The Air 3 keeps one minute more of rated flight. If you can afford the difference, the Air 3S is the better camera. If you want the lowest-priced dual-camera Air, the Air 3 is the pick. Read our [Air 3S guide](/blog/buy-dji-air-3s-australia-combos-vs-air-3) for the packages.`,
      { img: { src: '/images/blog-dji-air-3-guide-inline-3.webp', alt: `DJI Air 3S and DJI Air 3 dual-camera drones`, caption: `The Air 3 and the Air 3S share the same 70 mm tele camera.` } },
      { h2: `Spares and protection for the Air 3` },
      `The Air 3 uses its own accessories. A set of [low-noise propellers](/product/dji-air-3-series-low-noise-propellers) is $39 and a [propeller guard](/product/dji-air-3-series-propeller-guard) is $38. A propeller guard suits flying near walls and people at close range. Keep a spare propeller set in the bag, because propellers are the part most likely to be damaged in a landing.`,
      { img: { src: '/images/blog-dji-air-3-guide-inline-2.webp', alt: `DJI Air 3 series propeller guard and low-noise propellers`, caption: `The propeller guard is $38 and the low-noise propellers are $39.` } },
      { h2: `Which DJI Air 3 package should you buy?` },
      { ul: [
        `**The lowest price:** the [DJI Air 3](/product/dji-air-3) at $1,699.`,
        `**Full-day shooting with spares:** the [Fly More Combo](/product/dji-air-3-fly-more-combo) at $2,049.`,
        `**A built-in screen:** the [Fly More Combo with RC 2](/product/dji-air-3-fly-more-combo-rc-2) at $2,349.`,
        `**A 1-inch sensor and 4K at 120 frames a second:** the [DJI Air 3S](/product/dji-air-3s-dji-rc-n3) at $1,699.`
      ] },
      { h2: `Before you fly an Air 3` },
      `At 720 g the Air 3 is well above 250 g, so check [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and the registration requirements before you fly. Commercial filming has extra requirements. Our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) summarise the main points. For where the Air 3 sits among the other DJI drones, read our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Mini and Air drone](/category/camera-drones/dji-mini-and-air), plus [drone batteries](/category/batteries/drone-batteries), [charging hubs](/category/batteries/charging-hubs), [propellers and guards](/category/batteries/propellers-and-guards) and [filters and lenses](/category/batteries/filters-and-lenses).`,
      { h2: `Get a free quote on a DJI Air 3` },
      `Tell us which package you want, whether you need spare batteries or propellers and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Air 3 in Australia?`, a: `The DJI Air 3 is $1,699. The Fly More Combo is $2,049 and the Fly More Combo with the RC 2 screen controller is $2,349. Shipping is free.` },
        { q: `How long does the DJI Air 3 fly?`, a: `DJI rates it at up to 46 minutes of flight and 42 minutes of hovering in test conditions. A spare battery is $219.` },
        { q: `What cameras does the DJI Air 3 have?`, a: `A 1/1.3-inch, 48 MP wide camera and a 1/1.3-inch, 48 MP medium tele camera at 70 mm equivalent. Both shoot 4K and 10-bit D-Log M and HLG.` },
        { q: `Is the DJI Air 3S better than the Air 3?`, a: `The Air 3S has a 1-inch wide camera, 4K at up to 120 frames a second and forward LiDAR, for the same $1,699 starting price. The Air 3 is rated at one more minute of flight.` },
        { q: `Do I need to register a DJI Air 3?`, a: `At 720 g it is above 250 g, so check the CASA rules for your flying and whether you need to register it. Commercial filming has extra requirements.` }
      ] }
    ],
    targetKeywords: ['dji air 3', 'dji air 3 fly more combo', 'dji air 3 price australia', 'dji air 3 price', 'dji air 3 vs air 3s', 'dji air 3 australia']
  },
  {
    id: 'post-67',
    slug: 'best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners',
    intent: 'commercial',
    title: `Best FPV Drone in Australia (2026): Avata 2, Avata 360, Neo and Neo 2 Motion Kits Compared`,
    metaTitle: `Best FPV Drone Australia 2026: DJI Kits Compared`,
    metaDescription: `Best FPV drone in Australia? Compare the DJI Neo Motion from $709, Neo 2 Motion, Avata 2 and Avata 360 on price, flight time and sensing, with a beginner pick.`,
    subtitle: `Four DJI FPV and motion-flying kits from $709 to $1,619 compared on price, flight time, sensing and goggles, with a pick for beginners.`,
    date: 'December 2026',
    dateISO: '2026-12-15',
    modifiedISO: '2026-12-15',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['FPV Drones', 'Buying Guide', 'Best Drones'],
    excerpt: `The best FPV drone depends on whether you want a pocket-sized motion kit or a full FPV aircraft. We compare the DJI Neo Motion, Neo 2 Motion, Avata 2 and Avata 360 kits on price, flight time and sensing, with a pick for beginners.`,
    image: '/images/blog-best-fpv-drone-guide.webp',
    imageAlt: `DJI Avata 2 Fly Smart Combo, DJI Avata 360 and DJI Neo 2 Motion Fly More Combo`,
    relatedProducts: ['dji-neo-motion-fly-more-combo', 'dji-neo-2-motion-fly-more-combo', 'dji-avata-2-fly-smart-combo-single-battery', 'dji-avata-360-drone-only'],
    content: [
      `The best FPV drone for you depends on how you want to fly. FPV means first-person view, where you wear goggles and see what the drone's camera sees. DJI's kits make that approachable: a small motion kit like the Neo suits indoor and close-range fun, while the Avata line is a full FPV aircraft with a protected design and manual flight modes. We list four of them, from $709 to $1,619, and this guide compares them on price, rated flight time, sensing and what each kit includes.`,
      `Every figure comes from DJI's published specifications as set out in our individual guides, prices are in Australian dollars with free express shipping, and the sums we add are labelled calculated.`,
      { h2: `Best FPV drones in Australia at a glance` },
      { table: {
        head: ['Kit', 'Price (AUD)', 'Weight', 'Rated flight time', 'Video', 'Obstacle sensing'],
        rows: [
          ['[DJI Neo Motion Fly More Combo](/product/dji-neo-motion-fly-more-combo)', '$709', 'About 135 g', 'About 18 min', '4K at up to 30 fps', 'Positioning sensors only'],
          ['[DJI Neo 2 Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo)', '$989', '151 g', 'Up to 19 min', '4K up to 60 fps', 'Omnidirectional with forward LiDAR'],
          ['[DJI Avata 2 Fly Smart Combo](/product/dji-avata-2-fly-smart-combo-single-battery)', '$1,049', 'About 377 g', 'Up to 23 min', '4K up to 100 fps', 'Downward and backward positioning; no forward sensing listed'],
          ['[DJI Avata 360 with RC 2](/product/dji-avata-360-dji-rc-2)', '$1,159', 'About 455 g', 'About 23 min', '360-degree 8K, reframed after the flight', 'Omnidirectional with forward LiDAR']
        ]
      } },
      `Rated flight times are DJI's figures measured in test conditions, so real flights are shorter. The Avata 360 kit listed here comes with the RC 2 screen controller, not goggles, so add the goggles of your choice for first-person flying.`,
      { h2: `What each kit includes` },
      { table: {
        head: ['Kit', 'What DJI and our product pages list'],
        rows: [
          ['Neo Motion Fly More Combo, $709', 'The aircraft, RC Motion 3, Goggles N3, three batteries and the two-way charging hub'],
          ['Neo 2 Motion Fly More Combo, $989', 'The Neo 2, DJI Goggles N3, a motion controller and extra intelligent flight batteries'],
          ['Avata 2 Fly Smart Combo (single battery), $1,049', 'Goggles N3 and RC Motion 3'],
          ['Avata 2 Fly Smart Combo (three batteries), $1,279', 'Goggles N3, RC Motion 3, three batteries and a charging hub'],
          ['Avata 360 Fly More Combo with RC 2, $1,619', 'Extra batteries, a charging hub and the RC 2 screen controller']
        ]
      } },
      { h2: `Best cheap FPV drone: DJI Neo Motion Fly More Combo` },
      `At $709, the [DJI Neo Motion Fly More Combo](/product/dji-neo-motion-fly-more-combo) is the lowest-priced immersive kit here. It weighs about 135 g, DJI rates it at about 18 minutes, and it records 4K at up to 30 frames a second. With the RC Motion 3 you steer by moving your hand, and with Goggles 3 or Goggles N3 and the FPV Remote Controller 3, DJI says you can fly in Manual mode. It has no obstacle sensing beyond positioning sensors, so it suits open spaces. Our [Neo guide](/blog/buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2) covers every package.`,
      { img: { src: '/images/blog-best-fpv-drone-guide-inline-2.webp', alt: `DJI Neo Motion Fly More Combo and DJI RC Motion 3`, caption: `The Neo Motion kit pairs the aircraft with goggles and a motion controller.` } },
      { h2: `Best FPV drone for beginners: DJI Neo 2 Motion Fly More Combo` },
      `For a first FPV kit, the [DJI Neo 2 Motion Fly More Combo at $989](/product/dji-neo-2-motion-fly-more-combo) is the safest pick. The Neo 2 senses obstacles in every direction with forward LiDAR, shoots 4K at up to 60 frames a second and holds a 10.7 m/s wind rating. That sensing matters when your view is through goggles and you cannot see the whole room. It costs $280 more than the Neo Motion kit (calculated). Our [Neo 2 guide](/blog/dji-neo-2-fly-more-combo-guide) explains its kits, and our [Neo 2 vs Flip vs Mini 4 Pro comparison](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro) shows how it compares.`,
      { h2: `Best FPV drone for manual flying: DJI Avata 2` },
      `The [DJI Avata 2](/product/dji-avata-2-drone-only) is the full FPV aircraft in this list. DJI lists speeds of 8 m/s in Normal, 16 m/s in Sport and 27 m/s in Manual mode, a 155-degree field of view and 4K at up to 100 frames a second. The Fly Smart Combo with a single battery is $1,049 and includes the Goggles N3 and RC Motion 3, which is $340 more than the Neo Motion kit (calculated). It has no forward obstacle sensing listed, so it is a drone for open fields and for pilots who want to learn manual control. See our [Avata 2 price guide](/blog/buy-dji-avata-2-australia-price-fly-smart-vs-fly-more-combo-goggles-n3-vs-goggles-3) for all five packages.`,
      { img: { src: '/images/blog-best-fpv-drone-guide-inline-3.webp', alt: `DJI Avata 2 and DJI Avata 360 intelligent flight battery`, caption: `The Avata 2 is the manual-mode FPV drone, and each battery is rated for about 23 minutes.` } },
      { h2: `Best FPV drone for 360-degree video: DJI Avata 360` },
      `The [DJI Avata 360](/product/dji-avata-360-drone-only) starts at $799 as a drone-only kit and records 360-degree video at up to 8K, which you reframe after the flight. It senses obstacles in every direction, with forward detection from 0.5 to 20 m according to DJI. The kit with the RC 2 is $1,159 and the Fly More Combo with the RC 2 is $1,619. Our [Avata 360 vs Avata 2 guide](/blog/dji-avata-360-vs-avata-2-fpv-drone-guide) compares the two in detail.`,
      { h2: `Goggles: Goggles N3 or Goggles 3?` },
      `FPV flying needs goggles. The [DJI Goggles N3](/product/dji-goggles-n3) are $359 and the [DJI Goggles 3](/product/dji-goggles-3) are $869, a gap of $510 (calculated). Most beginners start with the N3. Our [FPV goggles guide](/blog/buy-fpv-goggles-australia-dji-goggles-3-vs-n3) compares them.`,
      { img: { src: '/images/blog-best-fpv-drone-guide-inline-1.webp', alt: `DJI Goggles N3 and DJI Goggles 3 FPV goggles`, caption: `The Goggles N3 are $359 and the Goggles 3 are $869.` } },
      { h2: `Which FPV drone should you choose?` },
      { ul: [
        `**The lowest price:** the [DJI Neo Motion Fly More Combo](/product/dji-neo-motion-fly-more-combo) at $709.`,
        `**Best for beginners:** the [DJI Neo 2 Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo) at $989.`,
        `**Manual FPV flying:** the [DJI Avata 2 Fly Smart Combo](/product/dji-avata-2-fly-smart-combo-single-battery) at $1,049.`,
        `**360-degree video:** the [DJI Avata 360](/product/dji-avata-360-drone-only) from $799.`
      ] },
      { h2: `Before you fly FPV in Australia` },
      `FPV pilots wear goggles, so you cannot see the whole sky. CASA expects you to keep the drone within visual line of sight, which in practice means flying with a spotter beside you who watches the aircraft. Follow the standard operating conditions on [the CASA website](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), read our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and see the [FAQ](/faq).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Neo and FPV drone](/category/camera-drones/dji-neo-and-fpv), plus [controllers and goggles](/category/batteries/controllers-and-goggles), [drone batteries](/category/batteries/drone-batteries) and [propellers and guards](/category/batteries/propellers-and-guards).`,
      { h2: `Get a free quote on an FPV drone kit` },
      `Tell us your budget, whether you are new to FPV and where you live, and we will recommend a kit, confirm the contents and send a written quote before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `What is the best FPV drone in Australia?`, a: `It depends on how you want to fly. The Neo 2 Motion kit at $989 is the safest for beginners, the Avata 2 at $1,049 suits manual flying and the Avata 360 from $799 records 360-degree video.` },
        { q: `What is the best FPV drone for beginners?`, a: `The DJI Neo 2 Motion Fly More Combo, because it senses obstacles in every direction and includes goggles and a motion controller. The Neo Motion kit at $709 is the cheaper option for open space.` },
        { q: `What is the cheapest FPV drone kit?`, a: `The DJI Neo Motion Fly More Combo at $709, which DJI lists with the aircraft, RC Motion 3, Goggles N3, three batteries and a charging hub.` },
        { q: `Do I need goggles to fly an FPV drone?`, a: `For true first-person flying, yes. The Goggles N3 are $359 and the Goggles 3 are $869. A spotter should stand beside you to keep the drone in sight.` },
        { q: `Is the Avata 2 or the Avata 360 better?`, a: `The Avata 2 has a standard 4K camera, weighs about 377 g and has no forward sensing listed. The Avata 360 records 360-degree 8K video and senses obstacles in every direction.` }
      ] }
    ],
    targetKeywords: ['best fpv drone', 'best fpv drone for beginners', 'best fpv drone australia', 'best dji fpv drone', 'fpv drone for beginners', 'best beginner fpv drone']
  },
  {
    id: 'post-68',
    slug: 'buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro',
    intent: 'transactional',
    title: `Buy a DJI Mavic 4 Pro in Australia: Price, Fly More Combo, Battery and Hub Costs and Mavic 4 Pro vs Mavic 3 Pro`,
    metaTitle: `DJI Mavic 4 Pro Price Australia: Fly More Combo Guide`,
    metaDescription: `DJI Mavic 4 Pro price in Australia: $3,099, Fly More Combo $4,039. See DJI's 100 MP Hasselblad specs, battery and hub costs and Mavic 4 Pro vs Mavic 3 Pro.`,
    subtitle: `What each DJI Mavic 4 Pro package costs, what DJI publishes for the 100 MP triple-camera drone, what spares add up to and how it compares with the Mavic 3 Pro.`,
    date: 'December 2026',
    dateISO: '2026-12-16',
    modifiedISO: '2026-12-16',
    readTime: '11 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'DJI Mavic'],
    excerpt: `The DJI Mavic 4 Pro is $3,099 with the RC 2, and the Fly More Combo is $4,039. We set out DJI's published specifications for the 100 MP Hasselblad camera, what a spare battery and hub cost, what the combo adds and how it compares with the Mavic 3 Pro.`,
    image: '/images/blog-dji-mavic-4-pro-guide.webp',
    imageAlt: `DJI Mavic 4 Pro with the DJI RC 2, the Mavic 4 Pro Fly More Combo and the parallel charging hub`,
    relatedProducts: ['dji-mavic-4-pro-dji-rc-2', 'dji-mavic-4-pro-fly-more-combo-dji-rc-2', 'dji-mavic-4-pro-intelligent-flight-battery', 'dji-mavic-4-pro-parallel-charging-hub'],
    content: [
      `The DJI Mavic 4 Pro is DJI's flagship folding camera drone, with a 100 MP four-thirds Hasselblad main camera, two tele cameras and up to 51 minutes of rated flight. We list the [DJI Mavic 4 Pro with the RC 2 at $3,099](/product/dji-mavic-4-pro-dji-rc-2) and the [Mavic 4 Pro Fly More Combo with the RC 2 at $4,039](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2), in Australian dollars with free express shipping to any Australian address.`,
      `This guide sets out the figures DJI publishes for the Mavic 4 Pro, what the spares we list cost, what the Fly More Combo adds and how it compares with the [Mavic 3 Pro](/product/dji-mavic-3-pro). Where we add a sum, it is labelled calculated.`,
      { h2: `DJI Mavic 4 Pro at a glance` },
      `These are the figures DJI publishes on its [Mavic 4 Pro specification page](https://www.dji.com/global/mavic-4-pro/specs). Flight times are measured in test conditions, so real flights are shorter. The RC 2 is covered in our [DJI RC 2 price guide](/blog/buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings).`,
      { table: {
        head: ['Specification', 'DJI figure'],
        rows: [
          ['Takeoff weight', 'About 1,063 g'],
          ['Flight time', 'Up to 51 min flying and 45 min hovering; DJI lists a maximum flight distance of 41 km'],
          ['Main camera', 'Hasselblad 4/3 CMOS, 100 MP, 28 mm equivalent, f/2.0 to f/11, 72° field of view'],
          ['Medium tele camera', '1/1.3-inch CMOS, 48 MP, 70 mm equivalent, f/2.8'],
          ['Tele camera', '1/1.5-inch CMOS, 50 MP, 168 mm equivalent, f/2.8'],
          ['Video', 'Main camera 6K at up to 60 fps, 4K and DCI 4K at up to 120 fps (recorded for slow motion), 4K vertical at up to 60 fps'],
          ['Gimbal', '3-axis mechanical (tilt, roll, pan); controllable tilt -90° to 70°'],
          ['Speed and wind', '25 m/s maximum horizontal speed in Sport mode; wind resistance 12 m/s'],
          ['Video link', 'DJI O4+; up to 30 km (FCC) or 15 km (CE, SRRC, MIC) unobstructed'],
          ['Internal storage', '64 GB (about 42 GB available); DJI also lists a 512 GB Creator Combo'],
          ['Battery', '6,654 mAh, 95.3 Wh, about 332 g'],
          ['Operating temperature', '-10 °C to 40 °C']
        ]
      } },
      `The headline is the main camera. A 100 MP four-thirds sensor with an adjustable aperture gives you large files for property, tourism and landscape work, and the two tele cameras at 70 mm and 168 mm equivalent let you change the framing without moving the drone.`,
      { h2: `DJI Mavic 4 Pro packages and prices` },
      { table: {
        head: ['Package', 'Price (AUD)', 'What is in it'],
        rows: [
          ['[DJI Mavic 4 Pro (DJI RC 2)](/product/dji-mavic-4-pro-dji-rc-2)', '$3,099', 'The aircraft with the DJI RC 2 screen controller'],
          ['[DJI Mavic 4 Pro Fly More Combo (DJI RC 2)](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2)', '$4,039', 'The aircraft, RC 2, extra intelligent flight batteries, a charging hub and a shoulder bag']
        ]
      } },
      `The Fly More Combo is $940 above the base package (calculated). DJI also lists a Creator Combo with 512 GB of internal storage, which is not in our catalogue, so ask us for a quote if you want it.`,
      { img: { src: '/images/blog-dji-mavic-4-pro-guide-inline-3.webp', alt: `DJI Mavic 4 Pro Fly More Combo with the DJI RC 2`, caption: `The Fly More Combo adds batteries, a charging hub and a shoulder bag.` } },
      { h2: `What spares cost` },
      `The spares we list for the Mavic 4 Pro are below. Prices are per item.`,
      { table: {
        head: ['Item', 'Price (AUD)'],
        rows: [
          ['[Mavic 4 Pro Intelligent Flight Battery](/product/dji-mavic-4-pro-intelligent-flight-battery)', '$279'],
          ['[Mavic 4 Pro Parallel Charging Hub](/product/dji-mavic-4-pro-parallel-charging-hub)', '$159'],
          ['[Mavic 4 Pro Propellers](/product/dji-mavic-4-pro-propellers)', '$29'],
          ['One spare battery and a hub (calculated)', '$438'],
          ['Two spare batteries and a hub (calculated)', '$717']
        ]
      } },
      `At $279 and a rated 51 minutes, a Mavic 4 Pro battery works out to about $5.47 per rated minute (calculated). The Mavic 3 Pro battery is $219 for up to 43 minutes, or about $5.09 per rated minute (calculated). DJI lists the Mavic 4 Pro battery at 6,654 mAh and about 332 g, and says one battery takes about 51 minutes to charge and three batteries about 90 minutes with the DJI 240 W power adapter. Three batteries would give you about 153 rated minutes in the air (calculated).`,
      { img: { src: '/images/blog-dji-mavic-4-pro-guide-inline-1.webp', alt: `DJI Mavic 4 Pro intelligent flight battery and DJI Mavic 4 Pro propellers`, caption: `A spare battery is $279 and a set of propellers is $29.` } },
      { h2: `DJI Mavic 4 Pro vs Mavic 3 Pro` },
      `The Mavic 3 Pro is the previous generation, and it costs less.`,
      { table: {
        head: ['', 'DJI Mavic 4 Pro', 'DJI Mavic 3 Pro'],
        rows: [
          ['Price (AUD)', '[$3,099](/product/dji-mavic-4-pro-dji-rc-2)', '[$2,789](/product/dji-mavic-3-pro)'],
          ['Main camera', 'Hasselblad 4/3 CMOS, 100 MP', 'Hasselblad 4/3 CMOS, 20 MP'],
          ['Other cameras', '48 MP 70 mm and 50 MP 168 mm tele', '48 MP 70 mm and 12 MP 166 mm tele'],
          ['Flight time', 'Up to 51 min', 'Up to 43 min'],
          ['Takeoff weight', 'About 1,063 g', '958 g'],
          ['Wind resistance', '12 m/s', '12 m/s']
        ]
      } },
      `The Mavic 4 Pro costs $310 more (calculated) and adds a much larger main sensor, a 50 MP 168 mm tele camera against a 12 MP 166 mm one and 8 more minutes of rated flight (calculated). The Mavic 3 Pro is the better buy if you do not need 100 MP files. Read our [Mavic 3 Pro price guide](/blog/buy-dji-mavic-3-pro-australia-price-fly-more-combos-cine-premium-vs-mavic-4-pro) and our [Mavic 4 Pro vs Mavic 3 Pro comparison](/blog/buy-dji-mavic-australia-mavic-4-pro-vs-mavic-3-pro) for the full detail.`,
      { img: { src: '/images/blog-dji-mavic-4-pro-guide-inline-2.webp', alt: `DJI Mavic 4 Pro and DJI Mavic 3 Pro`, caption: `The Mavic 4 Pro adds a 100 MP main camera over the Mavic 3 Pro.` } },
      { h2: `Range, sensing and the gimbal` },
      `DJI lists a video link of up to 30 km under FCC limits and up to 15 km under CE, SRRC and MIC limits, with the live view at 1080p and up to 60 frames a second on the controller. Obstacle sensing covers a 180 degree horizontal and vertical field of view forward, with a detection range of 0.5 to 200 m, and DJI lists an effective sensing speed of up to 18 m/s flying forward. The 3-axis gimbal can be tilted from minus 90 to plus 70 degrees, so you can look straight down at a roof or paddock and raise the camera well above level. Our [guide to drone gimbals](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one) explains what each axis does.`,
      { h2: `Who should buy a Mavic 4 Pro?` },
      `The Mavic 4 Pro suits people who sell the pictures: property and tourism photographers who want 100 MP stills, filmmakers who want 6K and 4K at 120 frames a second for slow motion, and small production crews who need three focal lengths in one aircraft. If you only film for yourself, a smaller drone such as the [DJI Air 3S](/product/dji-air-3s-dji-rc-n3) at $1,699 costs far less, and our [DJI Air 3S guide](/blog/buy-dji-air-3s-australia-combos-vs-air-3) shows what you give up.`,
      { h2: `Which DJI Mavic 4 Pro package should you buy?` },
      { ul: [
        `**The lowest price:** the [Mavic 4 Pro with the RC 2](/product/dji-mavic-4-pro-dji-rc-2) at $3,099.`,
        `**Full-day shooting with spares:** the [Fly More Combo](/product/dji-mavic-4-pro-fly-more-combo-dji-rc-2) at $4,039.`,
        `**A spare battery:** the [Mavic 4 Pro battery](/product/dji-mavic-4-pro-intelligent-flight-battery) at $279.`,
        `**A lower price with a smaller main camera:** the [Mavic 3 Pro](/product/dji-mavic-3-pro) at $2,789.`,
        `**A full-frame cinema aircraft:** the [DJI Inspire 3](/product/dji-inspire-3) at $20,469.`
      ] },
      { h2: `Before you fly a Mavic 4 Pro` },
      `At about 1,063 g the Mavic 4 Pro is well above 250 g, so check [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules) and the registration requirements before you fly. Commercial filming has extra requirements. Our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq) summarise the main points. For where the Mavic 4 Pro sits among the other DJI drones, read our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography), and for the full-frame option see our [DJI Inspire 3 price guide](/blog/buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Mavic 4 product](/category/camera-drones/dji-mavic-4), plus [drone batteries](/category/batteries/drone-batteries), [charging hubs](/category/batteries/charging-hubs), [propellers and guards](/category/batteries/propellers-and-guards) and [bags and covers](/category/batteries/bags-and-covers).`,
      { h2: `Get a free quote on a DJI Mavic 4 Pro` },
      `Tell us which package you want, whether you need the Creator Combo, spare batteries or a hub and where you live, and we will send a written quote and confirm the contents, availability and delivery before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI Mavic 4 Pro in Australia?`, a: `The DJI Mavic 4 Pro with the RC 2 is $3,099. The Fly More Combo with the RC 2 is $4,039. A spare battery is $279. Shipping is free.` },
        { q: `How long does the Mavic 4 Pro fly?`, a: `DJI rates it at up to 51 minutes of flight and 45 minutes of hovering in test conditions.` },
        { q: `What cameras does the Mavic 4 Pro have?`, a: `A 100 MP four-thirds Hasselblad main camera, a 48 MP 70 mm medium tele camera and a 50 MP 168 mm tele camera. The main camera records 6K at up to 60 frames a second.` },
        { q: `Is the Mavic 4 Pro better than the Mavic 3 Pro?`, a: `It has a 100 MP main camera against 20 MP and up to 51 minutes of flight against 43. It costs $310 more (calculated) at their starting prices.` },
        { q: `Do I need to register a Mavic 4 Pro?`, a: `At about 1,063 g it is above 250 g, so check the CASA rules for your flying and whether you need to register it. Commercial filming has extra requirements.` }
      ] }
    ],
    targetKeywords: ['dji mavic 4 pro', 'dji mavic 4 pro price', 'dji mavic 4 pro australia', 'dji mavic 4 pro fly more combo', 'mavic 4 pro battery', 'dji mavic 4 pro price australia']
  },
  {
    id: 'post-69',
    slug: 'which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time',
    intent: 'commercial',
    title: `Which DJI Mini Should You Buy? Mini 5 Pro vs Mini 4 Pro vs Mini 3 Compared by Price, Sensor and Flight Time`,
    metaTitle: `Which DJI Mini to Buy: Mini 5 Pro vs 4 Pro vs 3`,
    metaDescription: `Mini 5 Pro vs Mini 4 Pro vs Mini 3: compare price, sensor, flight time and spare battery cost in Australia to see which DJI Mini to buy. Free shipping.`,
    subtitle: `Three sub-250 g DJI Minis compared on price, sensor size, rated flight time, sensing and battery cost, with a pick for each buyer.`,
    date: 'December 2026',
    dateISO: '2026-12-16',
    modifiedISO: '2026-12-16',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'DJI Mini'],
    excerpt: `The DJI Mini 5 Pro, Mini 4 Pro and Mini 3 are $1,119, $949 and $509. We compare them on sensor, rated flight time, sensing, video and spare battery cost, and show why the Mini 5 Pro Fly More Combo costs less than the Mini 4 Pro one.`,
    image: '/images/blog-which-dji-mini-guide.webp',
    imageAlt: `DJI Mini 5 Pro, DJI Mini 4 Pro Fly More Combo and DJI Mini 3`,
    relatedProducts: ['dji-mini-5-pro-dji-rc-n3', 'dji-mini-4-pro', 'dji-mini-3-dji-rc-n1', 'dji-mini-5-pro-fly-more-combo-dji-rc-n3'],
    content: [
      `The DJI Mini range is DJI's line of sub-250 g camera drones, and the three you are most likely to compare are the Mini 5 Pro, the Mini 4 Pro and the Mini 3. We list the [DJI Mini 5 Pro with the RC-N3 at $1,119](/product/dji-mini-5-pro-dji-rc-n3), the [DJI Mini 4 Pro at $949](/product/dji-mini-4-pro) and the [DJI Mini 3 with the RC-N1 at $509](/product/dji-mini-3-dji-rc-n1), in Australian dollars with free express shipping to any Australian address.`,
      `This guide compares them on price, sensor size, rated flight time, video, sensing and the cost of a spare battery, so you can choose the Mini that fits what you film and what you want to spend. Figures come from DJI's published specifications as set out in our individual guides, and the sums we add are labelled calculated.`,
      { h2: `DJI Mini 5 Pro vs Mini 4 Pro vs Mini 3 at a glance` },
      `Flight times are DJI's figures measured in test conditions, so real flights are shorter.`,
      { table: {
        head: ['', 'DJI Mini 5 Pro', 'DJI Mini 4 Pro', 'DJI Mini 3'],
        rows: [
          ['Starting price (AUD)', '[$1,119](/product/dji-mini-5-pro-dji-rc-n3) with RC-N3', '[$949](/product/dji-mini-4-pro)', '[$509](/product/dji-mini-3-dji-rc-n1) with RC-N1'],
          ['Take-off weight', '249.9 g', 'Under 249 g', '248 g'],
          ['Camera sensor', '1-inch CMOS, 50 MP', '1/1.3-inch CMOS, 48 MP', '1/1.3-inch CMOS, 48 MP'],
          ['Best video', '4K at up to 120 fps', '4K at up to 100 fps', '4K at up to 30 fps'],
          ['Rated flight time', 'Up to 36 min', 'Up to 34 min', 'Up to 38 min'],
          ['Obstacle sensing', 'Omnidirectional', 'Omnidirectional', 'Downward only'],
          ['Gimbal', '3-axis, tilt -90° to 55°', '3-axis, tilt -90° to 60°', '3-axis, tilt -90° to 60°'],
          ['Video link', 'Up to 20 km (FCC), 10 km (CE)', 'See our Mini 4 Pro guide', 'Up to 10 km (FCC), 6 km (CE)']
        ]
      } },
      `Three patterns stand out. The Mini 5 Pro is the only one with a 1-inch sensor and 4K at 120 frames a second. The Mini 4 Pro and the Mini 5 Pro both sense obstacles in every direction, while the Mini 3 senses only downward. And the Mini 3 has the longest rated flight time at 38 minutes, but it is also the oldest design.`,
      { h2: `Price: what each Mini package costs` },
      { table: {
        head: ['Package', 'DJI Mini 5 Pro', 'DJI Mini 4 Pro', 'DJI Mini 3'],
        rows: [
          ['Aircraft', '[$1,119 (RC-N3)](/product/dji-mini-5-pro-dji-rc-n3)', '[$949](/product/dji-mini-4-pro)', '[$509 (RC-N1)](/product/dji-mini-3-dji-rc-n1)'],
          ['With a screen controller', '[$1,699 Fly More Combo with RC 2](/product/dji-mini-5-pro-fly-more-combo-dji-rc-2)', '[$1,209 with RC 2](/product/dji-mini-4-pro-rc-2)', '[$659 with the DJI RC](/product/dji-mini-3-dji-rc)'],
          ['Fly More Combo', '[$1,419 (RC-N3)](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3)', '[$1,449](/product/dji-mini-4-pro-fly-more-combo)', '[$839 (DJI RC)](/product/dji-mini-3-fly-more-combo-dji-rc)']
        ]
      } },
      `Two sums are worth doing. The Mini 5 Pro aircraft costs $170 more than the Mini 4 Pro aircraft (calculated), but the Mini 5 Pro Fly More Combo with the RC-N3 is $30 cheaper than the Mini 4 Pro Fly More Combo (calculated). If you want the combo, the newer drone with the bigger sensor is the cheaper buy. The Mini 5 Pro Fly More Combo is also $580 above the Mini 3 Fly More Combo (calculated), which is the price of the 1-inch sensor, omnidirectional sensing and faster 4K.`,
      { img: { src: '/images/blog-which-dji-mini-guide-inline-3.webp', alt: `DJI Mini 5 Pro Fly More Combo Plus and DJI Mini 4 Pro Fly More Combo Plus`, caption: `The Plus combos add larger batteries, but they push the weight above 250 g.` } },
      { h2: `Spare batteries: the cost per rated minute` },
      `All three Minis use a $99 standard battery. Dividing by DJI's rated flight time gives a comparison that the sticker price hides.`,
      { table: {
        head: ['Aircraft', 'Standard battery (AUD)', 'Rated flight time', 'Price per rated minute (calculated)', 'Plus battery (AUD)'],
        rows: [
          ['[Mini 5 Pro](/product/dji-mini-5-pro-intelligent-flight-battery)', '$99', '36 min', 'about $2.75', '[$149](/product/dji-mini-5-pro-intelligent-flight-battery-plus)'],
          ['[Mini 4 Pro](/product/dji-mini-4-pro-intelligent-flight-battery)', '$99', '34 min', 'about $2.91', '[$149](/product/dji-mini-4-pro-mini-3-series-intelligent-flight-battery-plus)'],
          ['[Mini 3](/product/dji-mini-3-series-intelligent-flight-battery)', '$99', '38 min', 'about $2.61', '[$149](/product/dji-mini-4-pro-mini-3-series-intelligent-flight-battery-plus)']
        ]
      } },
      `The three are close, from about $2.61 to $2.91 per rated minute. A [two-way charging hub](/product/dji-mini-5-pro-two-way-charging-hub) is $69. The Plus battery adds flight time, but DJI says the aircraft is then heavier than 250 g, which changes which CASA rules may apply. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to choose.`,
      { img: { src: '/images/blog-which-dji-mini-guide-inline-1.webp', alt: `DJI Mini 5 Pro intelligent flight battery and two-way charging hub`, caption: `A Mini 5 Pro battery is $99 and the two-way charging hub is $69.` } },
      { h2: `Best Mini for image quality: DJI Mini 5 Pro` },
      `The [Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3) has the 1-inch, 50 MP sensor, 4K at up to 120 frames a second and sensing in every direction, with a video link that DJI lists at up to 20 km (FCC). It weighs 249.9 g with the standard battery. Read our [Mini 5 Pro guide](/blog/buy-dji-mini-5-pro-australia-combos-prices) for the four packages.`,
      { h2: `Best Mini value with sensing: DJI Mini 4 Pro` },
      `The [Mini 4 Pro](/product/dji-mini-4-pro) is the cheapest way to get omnidirectional sensing and 4K at 100 frames a second, at $949 for the aircraft. It is the pick if you want the sensing and do not need a 1-inch sensor, or if you want the aircraft alone. See our [Mini 4 Pro guide](/blog/buy-dji-mini-4-pro-australia-combos-batteries-accessories).`,
      { h2: `Best budget Mini: DJI Mini 3` },
      `The [Mini 3](/product/dji-mini-3-dji-rc-n1) is $509 with a 1/1.3-inch sensor, up to 38 minutes of rated flight and a three-axis gimbal. It senses only downward, so you fly it yourself. Our [Mini 3 Fly More Combo guide](/blog/buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro) works through the battery sums, and our [Mini 4K vs Mini 3 guide](/blog/buy-dji-mini-4k-vs-mini-3-australia-prices) covers the cheaper Mini 4K.`,
      { img: { src: '/images/blog-which-dji-mini-guide-inline-2.webp', alt: `DJI Mini 4 Pro battery and DJI Mini 3 battery`, caption: `Each of the three Minis uses a $99 standard battery.` } },
      { h2: `Which DJI Mini should you choose?` },
      { ul: [
        `**The best picture:** the [DJI Mini 5 Pro](/product/dji-mini-5-pro-dji-rc-n3) at $1,119.`,
        `**The best Mini combo price:** the [Mini 5 Pro Fly More Combo](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3) at $1,419.`,
        `**Omnidirectional sensing for less:** the [DJI Mini 4 Pro](/product/dji-mini-4-pro) at $949.`,
        `**The lowest price with a three-axis gimbal:** the [DJI Mini 3](/product/dji-mini-3-dji-rc-n1) at $509.`,
        `**A cheaper Mini:** the [DJI Mini 4K](/product/dji-mini-4k) at $449.`
      ] },
      { h2: `Before you fly a DJI Mini` },
      `All three Minis are around 250 g, but CASA's standard conditions still apply: fly in daylight, within visual line of sight and below 120 m, and away from people. Fitting a Plus battery makes the aircraft heavier than 250 g. Read [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq). For how the Minis rank against the other DJI drones, see our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography), and for the cheapest options see our [cheap drone with camera guide](/blog/buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Mini and Air drone](/category/camera-drones/dji-mini-and-air), plus [drone batteries](/category/batteries/drone-batteries), [charging hubs](/category/batteries/charging-hubs) and [propellers and guards](/category/batteries/propellers-and-guards).`,
      { h2: `Get a free quote on a DJI Mini` },
      `Tell us which Mini you want, whether you need spare batteries or a hub and where you live, and we will recommend a package, confirm the contents and send a written quote before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `Which DJI Mini should I buy?`, a: `The Mini 5 Pro at $1,119 for the best picture, the Mini 4 Pro at $949 for omnidirectional sensing for less, or the Mini 3 at $509 for the lowest price with a three-axis gimbal.` },
        { q: `What is the difference between the Mini 5 Pro and the Mini 4 Pro?`, a: `The Mini 5 Pro has a 1-inch, 50 MP sensor and 4K at up to 120 frames a second, against a 1/1.3-inch, 48 MP sensor and 4K at up to 100 frames a second. DJI rates it at up to 36 minutes against 34.` },
        { q: `Is the Mini 5 Pro worth the extra over the Mini 4 Pro?`, a: `The aircraft is $170 more (calculated), but the Mini 5 Pro Fly More Combo with the RC-N3 is $30 cheaper than the Mini 4 Pro Fly More Combo (calculated).` },
        { q: `Which Mini has the longest flight time?`, a: `DJI rates the Mini 3 at up to 38 minutes, the Mini 5 Pro at up to 36 minutes and the Mini 4 Pro at up to 34 minutes on the standard battery.` },
        { q: `Do I need to register a DJI Mini?`, a: `Check the current CASA rules for your drone and how you will fly it. Fitting a Plus battery makes the aircraft heavier than 250 g, which can change what applies.` }
      ] }
    ],
    targetKeywords: ['dji mini 5 pro vs mini 4 pro', 'which dji mini should i buy', 'best dji mini drone', 'dji mini comparison', 'dji mini 5 pro vs mini 3', 'dji mini series compared']
  },
  {
    id: 'post-70',
    slug: 'buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings',
    intent: 'transactional',
    title: `Buy a DJI RC 2 in Australia: Price, RC 2 vs RC-N3 vs RC Pro, Compatible Drones and What the RC 2 Combos Save`,
    metaTitle: `DJI RC 2 Price Australia: RC 2 vs RC-N3 vs RC Pro`,
    metaDescription: `DJI RC 2 price in Australia: $549 on its own, or $170 to $300 extra inside a drone package. See specs, RC 2 vs RC-N3 vs RC Pro and which drones use it.`,
    subtitle: `What the DJI RC 2 costs on its own and inside a drone package, what DJI publishes for its 5.5-inch screen, and how it compares with the RC-N3 and RC Pro.`,
    date: 'December 2026',
    dateISO: '2026-12-17',
    modifiedISO: '2026-12-17',
    readTime: '10 min read',
    author: 'Flight Operations Team',
    tags: ['Controllers', 'Buying Guide', 'DJI RC 2'],
    excerpt: `The DJI RC 2 is $549 on its own, but it adds only $170 to $300 inside a drone package. We set out DJI's published specifications, the saving on six drones, and how the RC 2 compares with the RC-N3 and the RC Pro.`,
    image: '/images/blog-dji-rc-2-guide.webp',
    imageAlt: `DJI RC 2, DJI RC-N3 and DJI RC Pro remote controllers`,
    relatedProducts: ['dji-rc-2-remote-controller', 'dji-rc-n3-remote-controller', 'dji-rc-pro-remote-controller', 'dji-flip-dji-rc-2'],
    content: [
      `The DJI RC 2 is the screen controller DJI sells with most of its newer camera drones. We list the [DJI RC 2 Remote Controller at $549](/product/dji-rc-2-remote-controller), alongside the [DJI RC-N3 at $165](/product/dji-rc-n3-remote-controller) that uses your phone and the [DJI RC Pro at $1,529](/product/dji-rc-pro-remote-controller) with a brighter screen. Prices are in Australian dollars with free express shipping to any Australian address.`,
      `The key point for buyers is that the RC 2 costs far less inside a drone package than on its own. This guide sets out what DJI publishes for the RC 2, which drones use it, how much each package saves against buying the RC 2 separately, and how it compares with the RC-N3 and the RC Pro. Where we add a sum, it is labelled calculated.`,
      { h2: `DJI RC 2 at a glance` },
      `These are the figures DJI publishes for the RC 2, as set out in our [controllers guide](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro).`,
      { table: {
        head: ['Specification', 'DJI RC 2'],
        rows: [
          ['Screen', '5.5-inch, 1920 x 1080, 700 nits'],
          ['Maximum operating time', 'About 3 hours (DJI tested it with an Air 3 at 25 °C)'],
          ['Battery', '22.32 Wh, two 3,100 mAh cells'],
          ['Charging time', 'About 1.5 hours with a 9 V / 3 A charger'],
          ['Weight', 'About 420 g'],
          ['Storage', '32 GB internal plus a microSD card slot, with about 21 GB available'],
          ['Operating temperature', '-10 °C to 40 °C'],
          ['Price (AUD)', '$549']
        ]
      } },
      `The built-in screen is the point. With an RC-N3 you clip your phone onto the controller and fly through an app. With an RC 2 the screen, the app and the storage are in one unit, so there is no phone to clip on, no battery drain on your own device and a faster set-up in the field.`,
      { h2: `DJI RC 2 vs RC-N3 vs RC Pro` },
      { table: {
        head: ['', 'DJI RC-N3', 'DJI RC 2', 'DJI RC Pro'],
        rows: [
          ['Type', 'Uses your smartphone as the screen', 'Built-in 5.5-inch screen', 'Built-in high-bright screen'],
          ['Screen brightness', 'Your phone', '700 nits', '1,000 nits'],
          ['Weight', 'See our controllers guide', 'About 420 g', 'About 680 g'],
          ['Operating time', 'See our controllers guide', 'About 3 hours', 'About 3 hours'],
          ['Price (AUD)', '[$165](/product/dji-rc-n3-remote-controller)', '[$549](/product/dji-rc-2-remote-controller)', '[$1,529](/product/dji-rc-pro-remote-controller)']
        ]
      } },
      `The RC 2 costs $384 more than the RC-N3 (calculated), and the RC Pro costs $980 more than the RC 2 (calculated). The RC Pro's 1,000 nit screen is for bright sun and professional work, and it is the controller DJI pairs with the [Mavic 3 Pro Fly More Combo](/product/dji-mavic-3-pro-fly-more-combo-dji-rc-pro). For most pilots, the RC 2 is the right balance.`,
      { img: { src: '/images/blog-dji-rc-2-guide-inline-2.webp', alt: `DJI RC 2 control sticks and DJI RC Pro 2`, caption: `The RC 2 has replaceable control sticks; the RC Pro is the brighter professional controller.` } },
      { h2: `Which drones come with the RC 2?` },
      `We sell the RC 2 inside packages for these drones.`,
      { table: {
        head: ['Drone', 'Package with the RC 2'],
        rows: [
          ['DJI Mini 5 Pro', '[Fly More Combo with RC 2](/product/dji-mini-5-pro-fly-more-combo-dji-rc-2)'],
          ['DJI Mini 4 Pro', '[Mini 4 Pro with RC 2](/product/dji-mini-4-pro-rc-2)'],
          ['DJI Air 3S', '[Fly More Combo with RC 2](/product/dji-air-3s-fly-more-combo-dji-rc-2)'],
          ['DJI Air 3', '[Fly More Combo with RC 2](/product/dji-air-3-fly-more-combo-rc-2)'],
          ['DJI Flip', '[Flip with RC 2](/product/dji-flip-dji-rc-2)'],
          ['DJI Lito X1', '[Fly More Combo with RC 2](/product/dji-lito-x1-fly-more-combo-dji-rc-2)'],
          ['DJI Avata 360', '[Avata 360 with RC 2](/product/dji-avata-360-dji-rc-2)'],
          ['DJI Mavic 4 Pro', '[Mavic 4 Pro with RC 2](/product/dji-mavic-4-pro-dji-rc-2)']
        ]
      } },
      { img: { src: '/images/blog-dji-rc-2-guide-inline-1.webp', alt: `DJI Flip with the DJI RC 2 and DJI Air 3 Fly More Combo with RC 2`, caption: `The Flip and the Air 3 are both sold with the RC 2.` } },
      { h2: `What the RC 2 saves inside a package` },
      `Because the RC 2 is $549 on its own, buying a package with the RC 2 included is far cheaper than adding one later. The table shows the extra you pay for the RC 2 version of six packages, and what that saves against a separate $549 purchase.`,
      { table: {
        head: ['Drone package', 'Without the RC 2 (AUD)', 'With the RC 2 (AUD)', 'Extra for the RC 2 (calculated)', 'Saving against $549 (calculated)'],
        rows: [
          ['[Lito X1 Fly More Combo](/product/dji-lito-x1-fly-more-combo-dji-rc-n3)', '$899', '$1,069', '$170', '$379'],
          ['[Flip](/product/dji-flip-dji-rc-n3)', '$559', '$759', '$200', '$349'],
          ['[Mini 4 Pro](/product/dji-mini-4-pro)', '$949', '$1,209', '$260', '$289'],
          ['[Mini 5 Pro Fly More Combo](/product/dji-mini-5-pro-fly-more-combo-dji-rc-n3)', '$1,419', '$1,699', '$280', '$269'],
          ['[Air 3S Fly More Combo](/product/dji-air-3s-fly-more-combo-dji-rc-n3)', '$2,129', '$2,429', '$300', '$249'],
          ['[Air 3 Fly More Combo](/product/dji-air-3-fly-more-combo)', '$2,049', '$2,349', '$300', '$249']
        ]
      } },
      `The saving ranges from $249 to $379 (calculated). If you want a screen controller, choose the package with the RC 2 from the start. Buy the RC 2 on its own only if you already own a compatible drone, and check that your aircraft is supported before you order.`,
      { img: { src: '/images/blog-dji-rc-2-guide-inline-3.webp', alt: `DJI Mavic 4 Pro with the DJI RC 2 and DJI Mini 5 Pro with the RC-N3`, caption: `The Mavic 4 Pro ships with the RC 2; the Mini 5 Pro is available with either the RC-N3 or the RC 2.` } },
      { h2: `How long does the RC 2 last on a shoot day?` },
      `DJI rates the RC 2 at about 3 hours of operating time and about 1.5 hours to charge. That is longer than three batteries of any drone we sell it with, so the controller is rarely the limit on a shoot day. The table below multiplies each drone's rated flight time by three batteries, which is what a Fly More Combo typically gives you.`,
      { table: {
        head: ['Drone', 'Rated flight time per battery', 'Three batteries (calculated)', 'RC 2 operating time'],
        rows: [
          ['[DJI Flip](/product/dji-flip-dji-rc-2)', '31 min', '93 min', 'About 180 min'],
          ['[DJI Mini 5 Pro](/product/dji-mini-5-pro-fly-more-combo-dji-rc-2)', '36 min', '108 min', 'About 180 min'],
          ['[DJI Air 3S](/product/dji-air-3s-fly-more-combo-dji-rc-2)', '45 min', '135 min', 'About 180 min'],
          ['[DJI Mavic 4 Pro](/product/dji-mavic-4-pro-dji-rc-2)', '51 min', '153 min', 'About 180 min']
        ]
      } },
      `Even the longest-flying drone in the table uses 153 rated minutes (calculated), which is inside the RC 2's rated 3 hours. DJI measured the 3 hours with an Air 3 at 25 degrees, so a hot or cold day can shorten it. The RC 2 also carries 32 GB of internal storage and a microSD slot, with about 21 GB available on the internal storage, so you can keep the app, maps and downloaded footage on the controller. If a stick gets damaged, [replacement control sticks](/product/dji-rc-rc-2-control-sticks) are sold separately.`,
      { h2: `Which DJI controller should you buy?` },
      { ul: [
        `**The lowest price:** the [DJI RC-N3](/product/dji-rc-n3-remote-controller) at $165, if you will use your phone.`,
        `**A built-in screen:** the [DJI RC 2](/product/dji-rc-2-remote-controller) at $549, or a drone package that includes it.`,
        `**The brightest screen:** the [DJI RC Pro](/product/dji-rc-pro-remote-controller) at $1,529.`,
        `**Motion flying:** the [DJI RC Motion 3](/product/dji-rc-motion-3) at $139.`,
        `**The Inspire 3:** the [DJI RC Plus (Inspire 3)](/product/dji-rc-plus-inspire-3) at $2,170.`
      ] },
      { h2: `Before you buy a controller` },
      `Controllers are matched to aircraft, so confirm that your drone supports the controller before you order. The model name on the product page is the safest guide, and if you are unsure, send us your drone model through the quote form. For how the controllers differ in detail, read our [controllers guide](/blog/dji-controllers-explained-rc-n3-rc-2-rc-pro). Whatever you fly, the CASA standard conditions still apply: see [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Spares and related equipment` },
      `Browse every controller in [controllers and goggles](/category/batteries/controllers-and-goggles), plus [DJI Mini and Air drones](/category/camera-drones/dji-mini-and-air), [drone batteries](/category/batteries/drone-batteries) and [bags and covers](/category/batteries/bags-and-covers).`,
      { h2: `Get a free quote on a DJI RC 2 or a package with one` },
      `Tell us which drone you fly or want to buy and whether you need the RC 2 on its own, and we will confirm compatibility, the package contents and delivery and send a written quote before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `How much is the DJI RC 2 in Australia?`, a: `The DJI RC 2 Remote Controller is $549 on its own. Inside a drone package it adds $170 to $300 over the RC-N3 version. Shipping is free.` },
        { q: `What is the difference between the RC 2 and the RC-N3?`, a: `The RC 2 has a built-in 5.5-inch, 700 nit screen, while the RC-N3 uses your phone as the screen. The RC 2 costs $384 more on its own (calculated).` },
        { q: `How long does the DJI RC 2 battery last?`, a: `DJI lists about 3 hours of operating time, tested with an Air 3 at 25 °C, and about 1.5 hours to charge with a 9 V / 3 A charger.` },
        { q: `Which drones work with the DJI RC 2?`, a: `We sell it in packages for the Mini 5 Pro, Mini 4 Pro, Air 3S, Air 3, Flip, Lito X1, Avata 360 and Mavic 4 Pro. Check your model before you order a separate RC 2.` },
        { q: `Is the RC Pro worth the extra over the RC 2?`, a: `The RC Pro has a 1,000 nit screen against 700 nits and costs $980 more (calculated). It suits bright sun and professional work; most pilots do not need it.` }
      ] }
    ],
    targetKeywords: ['dji rc 2', 'dji rc 2 price', 'dji rc 2 controller', 'dji rc 2 australia', 'dji rc pro', 'dji rc 2 vs rc n3']
  },
  {
    id: 'post-71',
    slug: 'dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared',
    intent: 'commercial',
    title: `DJI Flip vs Neo 2: Which Should You Buy? Price, Flight Time, Sensing and Battery Cost Compared`,
    metaTitle: `DJI Flip vs Neo 2: Which to Buy in Australia`,
    metaDescription: `DJI Flip vs Neo 2: compare price, flight time, sensor, sensing and spare battery cost in Australia, with a pick for each buyer. Flip from $559, Neo 2 from $409.`,
    subtitle: `Two small DJI camera drones compared on price, flight time, sensor, gimbal, obstacle sensing and what a spare battery costs per minute.`,
    date: 'December 2026',
    dateISO: '2026-12-17',
    modifiedISO: '2026-12-17',
    readTime: '9 min read',
    author: 'Flight Operations Team',
    tags: ['Camera Drones', 'Buying Guide', 'Comparisons'],
    excerpt: `The DJI Flip is $559 and the Neo 2 is $409. We compare them on sensor, flight time, sensing, gimbal and spare battery cost, and show why a Flip battery costs less than half as much per rated minute.`,
    image: '/images/blog-dji-flip-vs-neo-2-guide.webp',
    imageAlt: `DJI Flip, DJI Neo 2 and DJI Flip Fly More Combo`,
    relatedProducts: ['dji-flip-dji-rc-n3', 'dji-neo-2-drone-only', 'dji-flip-fly-more-combo-dji-rc-2', 'dji-neo-2-fly-more-combo-dji-rc-n3'],
    content: [
      `The DJI Flip and the DJI Neo 2 are the two small DJI camera drones that buyers most often compare. The [DJI Flip with the RC-N3 is $559](/product/dji-flip-dji-rc-n3) and the [DJI Neo 2 (drone only) is $409](/product/dji-neo-2-drone-only), in Australian dollars with free express shipping to any Australian address. They look similar on the price list, but they are built for different jobs.`,
      `This guide compares them on price, flight time, sensor, gimbal, obstacle sensing and the cost of a spare battery, so you can choose with the numbers in front of you. Figures come from DJI's published specifications as set out in our individual guides, and the sums we add are labelled calculated.`,
      { h2: `DJI Flip vs Neo 2 at a glance` },
      { table: {
        head: ['', 'DJI Flip', 'DJI Neo 2'],
        rows: [
          ['Starting price (AUD)', '[$559](/product/dji-flip-dji-rc-n3) with RC-N3', '[$409](/product/dji-neo-2-drone-only) drone only'],
          ['Weight', 'Under 249 g', '151 g'],
          ['Rated flight time', 'Up to 31 min', 'Up to 19 min, or 17 min with propeller guards'],
          ['Battery', '3,110 mAh', '1,606 mAh'],
          ['Camera sensor', '1/1.3-inch CMOS, 48 MP', '1/2-inch CMOS'],
          ['Video', '4K up to 60 fps', '4K up to 60 fps'],
          ['Gimbal', '3-axis (tilt, roll, pan); tilt -90° to +35°', '2-axis (tilt, roll); tilt -90° to 70°'],
          ['Obstacle sensing', 'Forward infrared 0.3 to 8 m and downward vision', 'Omnidirectional vision with forward LiDAR'],
          ['Wind resistance', '10.7 m/s', '10.7 m/s'],
          ['Propeller guards', 'Built in', 'Optional; flight time drops to about 17 min']
        ]
      } },
      `Three differences decide most purchases. The Flip has the bigger sensor and the longer flight time. The Neo 2 is smaller, lighter and cheaper, and it senses obstacles in every direction. And the Flip carries its propeller guards as part of the design.`,
      { h2: `Price: what each package costs` },
      { table: {
        head: ['Package', 'DJI Flip (AUD)', 'DJI Neo 2 (AUD)'],
        rows: [
          ['Aircraft only', 'n/a', '[$409](/product/dji-neo-2-drone-only)'],
          ['With the RC-N3 (phone controller)', '[$559](/product/dji-flip-dji-rc-n3)', '[$709 Fly More Combo](/product/dji-neo-2-fly-more-combo-dji-rc-n3)'],
          ['With the RC 2 (screen controller)', '[$759](/product/dji-flip-dji-rc-2)', 'n/a'],
          ['Fly More Combo', '[$919 with RC 2](/product/dji-flip-fly-more-combo-dji-rc-2)', '[$549 drone only](/product/dji-neo-2-fly-more-combo-drone-only)'],
          ['Motion kit with goggles', 'n/a', '[$989 Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo)']
        ]
      } },
      `Compared like for like, the Flip with a controller starts at $559, while the Neo 2 with the RC-N3 and extra batteries is $709, which is $150 more (calculated). The Neo 2 at $409 has no controller, because it flies by phone, palm and motion controls. If you want a screen controller, the Flip with the RC 2 is $759, and its Fly More Combo adds two additional batteries, a charging hub and a shoulder bag for $919, which is $160 more than the RC 2 package (calculated).`,
      { img: { src: '/images/blog-dji-flip-vs-neo-2-guide-inline-1.webp', alt: `DJI Flip intelligent flight battery and DJI Neo 2 intelligent flight battery`, caption: `A Flip battery is $99 and a Neo 2 battery is $129.` } },
      { h2: `Spare batteries: the cost per minute of flying` },
      `Short flight times are why small drones need spare batteries, and this is where the two differ most.`,
      { table: {
        head: ['', 'DJI Flip', 'DJI Neo 2'],
        rows: [
          ['Spare battery (AUD)', '[$99](/product/dji-flip-intelligent-flight-battery)', '[$129](/product/dji-neo-2-intelligent-flight-battery)'],
          ['Rated flight time', '31 min', '19 min'],
          ['Price per rated minute (calculated)', 'about $3.19', 'about $6.79'],
          ['Charging hub (AUD)', '[$69](/product/dji-flip-parallel-charging-hub)', '[$79](/product/dji-neo-2-two-way-charging-hub)'],
          ['Propellers (AUD)', '[$19](/product/dji-flip-propellers)', '[$24](/product/dji-neo-2-propellers)']
        ]
      } },
      `A Neo 2 battery costs about twice as much per rated minute as a Flip battery (calculated). The Flip Fly More Combo, with three batteries in total, gives you about 93 rated minutes in the air (calculated). If you plan to fly several times in a day, the Flip is the cheaper drone to keep in the air. Our [battery, charger and propeller guide](/blog/dji-drone-battery-charger-propeller-guide) explains how to look after them.`,
      { img: { src: '/images/blog-dji-flip-vs-neo-2-guide-inline-2.webp', alt: `DJI Flip parallel charging hub and DJI Neo 2 two-way charging hub`, caption: `The Flip hub is $69 and the Neo 2 hub is $79.` } },
      { h2: `Camera and gimbal` },
      `The Flip's 1/1.3-inch, 48 MP sensor is the same size as the one in the Mini 4 Pro, and it sits behind a three-axis gimbal. The Neo 2 has a 1/2-inch sensor and a two-axis gimbal. Both record 4K at up to 60 frames a second, so the headline resolution is equal, but the larger sensor gathers more light, which helps in dusk and indoor scenes. The Neo 2 tilts the camera from minus 90 to plus 70 degrees, 35 degrees further up than the Flip's plus 35. Our [explanation of drone gimbals](/blog/what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one) shows what each axis does.`,
      { h2: `Obstacle sensing and safety` },
      `The Neo 2 senses obstacles in every direction and has a forward LiDAR sensor, which makes it more forgiving near walls, trees and people. The Flip has forward infrared sensing from 0.3 to 8 m and downward vision, with propeller guards built into the frame. If you will fly indoors or close to obstacles, the Neo 2 is the safer pick. If you fly in open space, the Flip's larger camera and longer flight time count for more.`,
      { img: { src: '/images/blog-dji-flip-vs-neo-2-guide-inline-3.webp', alt: `DJI Flip propellers and DJI Neo 2 propellers`, caption: `A set of Flip propellers is $19 and a set of Neo 2 propellers is $24.` } },
      { h2: `Speed, wind and vertical video` },
      `The two drones are matched on speed and wind. DJI lists a top speed of 12 m/s in Sport mode and a wind resistance of 10.7 m/s, about 39 km/h, for both, so neither is the better choice in a breeze. They differ on vertical video, which matters for social posts. DJI lists 2.7K vertical shooting at 24, 25 and 30 frames a second for the Flip and at 30, 50 and 60 frames a second for the Neo 2, so the Neo 2 offers the smoother vertical clip while the Flip has the larger sensor behind it.`,
      { h2: `Which suits which kind of flying?` },
      `If you mostly film yourself, friends and family at close range, the Neo 2 is easier to live with: it weighs 151 g, senses obstacles in every direction and costs $409. If you travel and want better pictures of landscapes, buildings and sunsets, the Flip is the better tool: it has the bigger sensor, the three-axis gimbal and up to 31 minutes of rated flight. If you will fly all day and want spares, the Flip Fly More Combo works out cheaper per minute of flying. The right choice is the drone you will take out of the bag most often.`,
      { h2: `Which should you buy?` },
      { ul: [
        `**The lowest price:** the [DJI Neo 2](/product/dji-neo-2-drone-only) at $409.`,
        `**Obstacle sensing in every direction:** the [DJI Neo 2](/product/dji-neo-2-drone-only).`,
        `**The bigger sensor and longer flights:** the [DJI Flip](/product/dji-flip-dji-rc-n3) at $559.`,
        `**A screen controller and full-day spares:** the [Flip Fly More Combo with RC 2](/product/dji-flip-fly-more-combo-dji-rc-2) at $919.`,
        `**Goggles and motion flying:** the [Neo 2 Motion Fly More Combo](/product/dji-neo-2-motion-fly-more-combo) at $989.`
      ] },
      `For the full range of kits, read our [Flip buying guide](/blog/buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro) and [Neo 2 Fly More Combo guide](/blog/dji-neo-2-fly-more-combo-guide), and for how both compare with the Mini 4 Pro, see our [Neo 2 vs Flip vs Mini 4 Pro guide](/blog/dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro). For where they rank among all DJI drones, read our [best camera drone guide](/blog/best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography).`,
      { h2: `Before you fly` },
      `Both drones are small, but CASA's standard conditions still apply: fly in daylight, within visual line of sight and below 120 m, and away from people. Read [CASA's drone safety rules](https://www.casa.gov.au/drones/drone-rules/drone-safety-rules), our [guide to registering a drone in Australia](/blog/do-i-need-to-register-a-drone-in-australia-casa-rules) and the [FAQ](/faq).`,
      { h2: `Spares and related equipment` },
      `Browse every [DJI Mini and Air drone](/category/camera-drones/dji-mini-and-air) and [DJI Neo and FPV drone](/category/camera-drones/dji-neo-and-fpv), plus [drone batteries](/category/batteries/drone-batteries), [charging hubs](/category/batteries/charging-hubs) and [propellers and guards](/category/batteries/propellers-and-guards).`,
      { h2: `Get a free quote on a DJI Flip or Neo 2` },
      `Tell us which drone you want, whether you need spare batteries or a hub and where you live, and we will recommend a package, confirm the contents and send a written quote before you pay. Quotes are free. Use the [quote form](/quote), the buttons on each product above or the form below.`,
      { h2: `How buying from Drones for Sale works` },
      `Every order ships free to any Australian address by express courier, with signature on delivery and transit insurance. Prices are in Australian dollars, and Western Australian addresses typically arrive in 2 to 4 business days. You can pay by cryptocurrency with a 10% discount, or by bank transfer, PayID or Osko. You can place an order through the [order form](/order), request a quote on the [quote page](/quote) or ask a question on the [contact page](/contact). Unopened hardware in its original packaging can be returned within 30 days of receipt, and Australian Consumer Law guarantees apply.`,
      { faq: [
        { q: `Is the DJI Flip better than the Neo 2?`, a: `The Flip has a larger 1/1.3-inch sensor, a three-axis gimbal and up to 31 minutes of flight. The Neo 2 is lighter at 151 g, costs less and senses obstacles in every direction.` },
        { q: `Which flies longer, the Flip or the Neo 2?`, a: `DJI rates the Flip at up to 31 minutes and the Neo 2 at up to 19 minutes, or about 17 minutes with propeller guards.` },
        { q: `How much do the Flip and Neo 2 cost?`, a: `The Flip with the RC-N3 is $559 and the Neo 2 (drone only) is $409. The Flip Fly More Combo with RC 2 is $919. Shipping is free.` },
        { q: `Which is cheaper to run, the Flip or the Neo 2?`, a: `The Flip. A spare battery costs about $3.19 per rated minute against about $6.79 for the Neo 2 (calculated).` },
        { q: `Which is better indoors?`, a: `The Neo 2, which senses obstacles in every direction and weighs 151 g. The Flip has forward and downward sensing only.` }
      ] }
    ],
    targetKeywords: ['dji flip vs neo 2', 'neo 2 vs flip', 'dji neo 2 vs flip', 'flip or neo 2', 'dji flip vs neo', 'neo 2 or flip']
  }
];
