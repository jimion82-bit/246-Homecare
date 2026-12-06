/* 246 Home Care: what every job includes.
   ONE source for the website calculator (index.html), the service pages (build-pages.js)
   and the team guide (team.html), so what customers are promised always matches what workers do.
   Change a line here, then rebuild the service pages (node build-pages.js) and publish. */
(function (root) {
  const S = 'standard', D = 'deep', M = 'moveout';

  /* Each cleaning task once, with the clean types that include it */
  const CLEAN_TASKS = [
    { area: 'Kitchen', task: 'Counters, backsplash and table wiped', in: [S, D, M] },
    { area: 'Kitchen', task: 'Sink and taps cleaned', in: [S, D, M] },
    { area: 'Kitchen', task: 'Stove top and the outside of the fridge, oven and microwave wiped', in: [S, D, M] },
    { area: 'Kitchen', task: 'Cupboard fronts spot-cleaned', in: [S, D, M] },
    { area: 'Kitchen', task: 'Inside the oven, microwave and fridge', in: [D, M] },
    { area: 'Kitchen', task: 'Inside cupboards and drawers that are empty (ask the customer first)', in: [D] },
    { area: 'Kitchen', task: 'Inside every cupboard and drawer', in: [M] },
    { area: 'Bathrooms', task: 'Toilet cleaned inside and out, including the base', in: [S, D, M] },
    { area: 'Bathrooms', task: 'Sink, taps, shower or tub, and mirrors', in: [S, D, M] },
    { area: 'Bathrooms', task: 'Counters and shelves wiped', in: [S, D, M] },
    { area: 'Bathrooms', task: 'Grout scrubbed, and shower heads, taps and glass descaled', in: [D, M] },
    { area: 'Living areas and bedrooms', task: 'Reachable surfaces dusted: tables, shelves, TV stands', in: [S, D, M] },
    { area: 'Living areas and bedrooms', task: 'Cushions tidied, and beds made if you ask', in: [S, D] },
    { area: 'Living areas and bedrooms', task: 'Baseboards, doors, door frames, handles and light switches', in: [D, M] },
    { area: 'Living areas and bedrooms', task: 'Ceiling fans, light fittings and air-conditioning vents', in: [D, M] },
    { area: 'Living areas and bedrooms', task: 'Window sills and window tracks', in: [D, M] },
    { area: 'Living areas and bedrooms', task: 'Blinds and the tops of cupboards', in: [D, M] },
    { area: 'Living areas and bedrooms', task: 'Cobwebs in corners and on ceilings', in: [D, M] },
    { area: 'Living areas and bedrooms', task: 'Behind and under furniture that can be moved safely', in: [D, M] },
    { area: 'Living areas and bedrooms', task: 'Inside wardrobes and closets', in: [M] },
    { area: 'Living areas and bedrooms', task: 'Marks spot-cleaned on walls and doors', in: [M] },
    { area: 'Throughout', task: 'Floors vacuumed or swept, then mopped', in: [S, D, M] },
    { area: 'Throughout', task: 'Every floor, edge to edge, including inside closets', in: [M] },
    { area: 'Throughout', task: 'Bins emptied, with fresh liners if you have them', in: [S, D, M] },
    { area: 'Throughout', task: 'Photo walk-through of every room when finished', in: [M] }
  ];

  const CLEAN_TYPES = {
    standard: { name: 'Standard clean', lead: 'Keeps a lived-in home fresh: kitchen, bathrooms, living areas, floors and dusting.',
      notIncluded: ['Inside the oven, fridge or cupboards', 'Baseboards, ceiling fans, vents and window tracks', 'Window glass (add window cleaning)', 'Laundry (add laundry pickup)'],
      upgrade: 'Want inside the oven, fridge and cupboards, plus baseboards and fans? Choose Deep.' },
    deep: { name: 'Deep clean', plus: 'standard', lead: 'Everything in a Standard clean, plus a top-to-bottom reset. Good for first visits, before guests and after building work.',
      notIncluded: ['Inside cupboards and drawers that are still full', 'Washing walls (spot marks are in Move-out)', 'Window glass (add window cleaning)'],
      upgrade: 'Moving out and the home is empty? Choose Move-out.' },
    moveout: { name: 'Move-out clean', plus: 'deep', lead: 'Everything in a Deep clean, plus the extras for an empty home, so you can hand back the keys with confidence.',
      notIncluded: ['Removing things left behind, unless agreed first', 'Window glass (add window cleaning)'], upgrade: '' }
  };
  const CLEAN_NEVER = ['Moving heavy furniture or appliances', 'Mould removal, pest droppings or other biohazards', 'Outside windows above the ground floor (add window cleaning)'];

  const TRADE_GTK = ['Free site visit first, then a written quote with labour and materials listed.',
    'Buy the materials yourself, or we add them to your quote at cost plus 15% handling.',
    'A 75% deposit books the job in.',
    'A travel / call-out fee may apply depending on your location. It is shown on your quote.'];
  const REPAIR_GTK = ['We call you to understand the job, then confirm the price before we start.',
    'Parts are extra and listed before any work starts.',
    'A travel / call-out fee may apply depending on your location. It is shown on your quote.'];
  const TRAVEL = 'A travel / call-out fee may apply depending on your location. It is shown on your quote.';
  const ANYTHING_ELSE = ['Anything not listed in your written quote'];

  /* Every other service: what is included, what is not, and good to know.
     page = the service page that shows it (#included), or '' if there is no page */
  const SERVICES = {
    windows: { name: 'Window cleaning', page: 'house-cleaning', customer: ['Glass inside and out', 'Frames and sills wiped', 'Screens included'],
      notIncluded: ['Repairing broken glass or screens'], goodToKnow: ['$15 – $25 per window.', 'Each floor above the first adds 10%.', TRAVEL] },
    landscaping: { name: 'Landscaping', page: 'landscaping', customer: ['Grass cutting', 'Edging', 'Hedge trimming', 'Clearing cut grass and debris'],
      notIncluded: ['Tree felling and stump removal'], goodToKnow: ['Priced by lot size.', 'Overgrown yard? Send photos so we can confirm the price first.', 'Book biweekly or more often and save 10%.', TRAVEL] },
    pressure: { name: 'Pressure washing', page: 'pressure-washing', customer: ['Driveways and walkways', 'Patios and pool decks', 'Exterior walls'],
      notIncluded: ['Roofs', 'Delicate surfaces such as old painted wood (ask us first)'], goodToKnow: ['Priced by the area we wash.', 'Photos of each surface help us confirm the price.', 'Book biweekly or more often and save 10%.', TRAVEL] },
    patio: { name: 'Patio cleaning', page: 'pressure-washing', customer: ['Patio swept', 'Patio surface scrubbed', 'Patio furniture wiped down'],
      notIncluded: ['Pressure washing (book it separately)'], goodToKnow: ['Priced by patio size.', TRAVEL] },
    laundry: { name: 'Laundry pickup & drop-off', page: '', customer: ['Pickup from your door', 'Washed, dried and folded', 'Brought back to you'],
      notIncluded: ['Dry-clean-only items'], goodToKnow: ['$75 covers two loads, then $35 per extra load.', 'Have the laundry bagged and ready for pickup.'] },
    truck: { name: 'Truck & freighting', page: 'moving-truck', customer: ['Furniture and appliances', 'House moves', 'Goods and deliveries', 'Driver included'],
      notIncluded: ['Packing and unpacking'], goodToKnow: ['Priced per trip by load size.', 'Pickup and drop-off anywhere in Barbados.', 'Add a Move-out clean for the home you are leaving.'] },
    packages: { name: 'Packages', page: 'villa-care', customer: ['Cleaning, windows, laundry and yard care bundled together', 'One WhatsApp contact for everything'],
      notIncluded: ['Repairs (quoted separately)'], goodToKnow: ['Five bedrooms or more is priced after a free walkthrough.', TRAVEL] },
    painting: { name: 'Painting', page: 'painting', trade: true, customer: ['Interior rooms, walls and ceilings', 'Exterior walls', 'Doors, rails, bannisters and fences', 'Filling, sanding and preparation', 'Metal and patio furniture'], notIncluded: ANYTHING_ELSE, goodToKnow: TRADE_GTK },
    electrical: { name: 'Electrical', page: 'electrical', trade: true, customer: ['Lights and light fittings', 'Outlets and switches', 'Ceiling fans', 'Outdoor lighting', 'Fault finding', 'Rewiring'], notIncluded: ANYTHING_ELSE, goodToKnow: TRADE_GTK },
    plumbing: { name: 'Plumbing', page: 'plumbing', trade: true, customer: ['Leaks and dripping taps', 'Toilets and cisterns', 'Blocked drains', 'Water heaters', 'Pipes, new lines and new fixtures'], notIncluded: ANYTHING_ELSE, goodToKnow: TRADE_GTK },
    tiling: { name: 'Tiling', page: 'tiling', trade: true, customer: ['Floor tiles', 'Wall tiles', 'Bathrooms and kitchens', 'Replacing cracked or loose tiles', 'New areas'], notIncluded: ANYTHING_ELSE, goodToKnow: TRADE_GTK },
    lights: { name: 'Light installation', page: '', trade: true, customer: ['Christmas lights on roof lines, windows, trees and gardens', 'Take-down in January if you ask', 'Indoor light fittings', 'Outdoor and security lights', 'Ceiling fans'], notIncluded: ANYTHING_ELSE, goodToKnow: TRADE_GTK },
    carpentry: { name: 'Carpentry & building', page: 'carpentry', trade: true, customer: ['Doors: new, replaced or adjusted', 'Cupboards and vanities', 'Shelving', 'Decking', 'Repairs and small building jobs'], notIncluded: ANYTHING_ELSE, goodToKnow: TRADE_GTK },
    appliances: { name: 'Appliance repair', page: '', customer: ['Washing machines, fridges, dryers, stoves and freezers', 'Fault finding and repair'], notIncluded: ['Replacement appliances'], goodToKnow: REPAIR_GTK },
    car: { name: 'Mobile car wash & detailing', page: '', customer: ['Exterior wash: hand wash and dry, wheels and tyres, outside windows and mirrors, door jambs wiped', 'Wash + interior adds: seats, carpets and mats vacuumed, dash, console and doors wiped, inside windows, air freshener', 'Full detail adds: seats and carpets shampooed, leather cleaned and conditioned, wax or sealant'], notIncluded: ['Engine bay cleaning', 'Scratch and paint repair', 'Heavy pet hair removal (priced extra)'], goodToKnow: ['Exterior wash $60 – $80, Wash + interior $120 – $160, Full detail $250 – $350 per vehicle.', 'SUVs, vans and pickups add 20%.', 'We come to your home or office. Tell us if there is an outside tap and power point near the car.', TRAVEL] },
    ac: { name: 'AC servicing', page: '', customer: ['Filters taken out and washed', 'Indoor coil and fins cleaned', 'Drain line flushed', 'Outdoor unit rinsed', 'Unit checked and test-run'], notIncluded: ['Gas top-ups and parts (priced on the day, before any extra work)', 'New AC installs'], goodToKnow: ['$120 – $160 per unit.', 'Tell us how many units you have and where the outdoor parts are.', TRAVEL] },
    dogs: { name: 'Dog walking', page: '', customer: ['A walk around your area for the length you choose', 'Up to 4 dogs on one booking', 'One walk, or a weekly or daily schedule'], notIncluded: ['Grooming, bathing or vet visits'], goodToKnow: ['$35 – $50 per hour, for 30 minutes up to 2 hours.', 'One walk or a regular schedule. Weekly and daily walks are priced per week.', 'Tell us where the lead, keys and treats are kept, and anything your dog does not like.'] },
    homehelp: { name: 'Home help', page: '', customer: ['Curtains and blinds', 'Moving furniture around the home', 'Errands and furniture assembly'], notIncluded: ['Cleaning (book a clean instead)'], goodToKnow: ['$35 – $50 per hour.', TRAVEL] },
    handyman: { name: 'Handyman', page: '', customer: ['Fixtures and fittings', 'Small fixes around the house'], notIncluded: ['Larger trade jobs (book Trades for a free site visit)'], goodToKnow: REPAIR_GTK },
    other: { name: 'Something else', page: '', customer: ['Fencing, roofing, mounting a TV and other jobs around the home'], notIncluded: ANYTHING_ELSE, goodToKnow: REPAIR_GTK }
  };

  /* Default cleaning kit. Bleach is used unless the customer says "No bleach", so the kit also carries bleach-free cleaners */
  const KIT = [
    { group: 'Cleaners', items: ['All-purpose cleaner', 'Unscented (fragrance-free) all-purpose cleaner, for allergy jobs', 'Glass and mirror cleaner, ammonia-free', 'Bathroom cleaner and descaler', 'Toilet cleaner', 'Bleach-free bathroom and toilet cleaner, for "No bleach" jobs', 'Kitchen degreaser', 'Oven cleaner (Deep and Move-out only)', 'Floor cleaner safe for tile', 'Dish soap', 'White vinegar', 'Baking soda'] },
    { group: 'Cloths and brushes', items: ['Microfibre cloths, colour-coded: blue for glass, green for the kitchen, red for toilets, yellow for everything else', 'Non-scratch scrub pads', 'Grout brush', 'Toilet brush (never used anywhere else)', 'Extendable duster'] },
    { group: 'Floors', items: ['Mop and bucket', 'Broom and dustpan', 'Vacuum, if you have one'] },
    { group: 'Safety and extras', items: ['Rubber gloves', 'Masks', 'Spray bottles, each labelled with what is inside', 'Bin liners'] }
  ];

  /* Money rules (James set 2026-12-05) */
  const FEES = {
    productsPrice: { standard: 25, deep: 40, moveout: 40 },  // customer pays this when we bring the products
    handling: 0.15            // on materials we buy for trade jobs
    // Worker pay rates live only in dispatch.html (James 2026-12-06: not shown in the team guide)
  };

  /* Helpers */
  const cleanList = type => CLEAN_TASKS.filter(t => t.in.includes(type));
  const cleanExtras = type => { const base = CLEAN_TYPES[type].plus; return CLEAN_TASKS.filter(t => t.in.includes(type) && !(base && t.in.includes(base))); };

  root.SCOPE = { CLEAN_TASKS, CLEAN_TYPES, CLEAN_NEVER, SERVICES, KIT, FEES, TRAVEL, cleanList, cleanExtras };
})(typeof window !== 'undefined' ? window : globalThis);
