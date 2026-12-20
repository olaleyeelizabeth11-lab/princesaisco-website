import images from "./images.generated.json";

// Product catalogue.
// NOTE: specifications are typical industry standards for each product type.
// Confirm grades, sizes and ratings with the company before launch.

export const categories = [
  {
    id: "pipes",
    name: "Seamless steel pipes",
    blurb:
      "Carbon, stainless and galvanised seamless pipe for process lines, structures and water systems.",
  },
  {
    id: "fittings",
    name: "Pipe fittings and flanges",
    blurb:
      "Butt-weld elbows, tees, reducers, caps and forged flanges to match your pipe.",
  },
  {
    id: "air-valves",
    name: "Air release valves",
    blurb:
      "Single and double orifice valves that vent trapped air and protect pipelines.",
  },
  {
    id: "butterfly-valves",
    name: "Flange butterfly valves",
    blurb:
      "Double-flanged and wafer butterfly valves for isolating and regulating flow.",
  },
  {
    id: "couplings",
    name: "Viking Johnson couplings and adaptors",
    blurb:
      "Couplings and flange adaptors for joining plain-end pipes quickly and securely.",
  },
    {
    id: "ductile-iron",
    name: "Ductile iron pipe and fittings",
    blurb:
      "Ductile iron pipe, bends, tees and flanged fittings for water mains and pressure pipelines.",
  },
  {
    id: "hdpe",
    name: "HDPE pipe and fittings",
    blurb:
      "Polyethylene pipe and fittings for water supply, irrigation and drainage.",
  },
];

export const products = [
  {
    slug: "seamless-carbon-steel-pipe",
    name: "Seamless carbon steel pipe",
    category: "pipes",
    featured: true,
    summary:
      "Seamless pipe for oil and gas lines, process plants, structural work and high-pressure services.",
    specs: [
      ["Standards", "ASTM A106 Gr. B, API 5L Gr. B"],
      ["Size range", "1/2 in to 24 in NB"],
      ["Schedules", "STD, SCH 40, SCH 80, XS"],
      ["Ends", "Plain or bevelled"],
      ["Finish", "Black, varnished or coated"],
    ],
  },
  {
    slug: "seamless-stainless-steel-pipe",
    name: "Seamless stainless steel pipe",
    category: "pipes",
    featured: false,
    summary:
      "Corrosion-resistant pipe for food, chemical, marine and hygienic applications.",
    specs: [
      ["Standards", "ASTM A312"],
      ["Grades", "TP304, TP304L, TP316, TP316L"],
      ["Size range", "1/2 in to 12 in NB"],
      ["Schedules", "SCH 10S, SCH 40S, SCH 80S"],
      ["Finish", "Annealed and pickled"],
    ],
  },
  {
    slug: "galvanised-seamless-pipe",
    name: "Galvanised seamless pipe",
    category: "pipes",
    featured: false,
    summary:
      "Hot-dip galvanised pipe for water supply, plumbing and outdoor building services.",
    specs: [
      ["Standards", "ASTM A53, ASTM A106 with hot-dip galvanising"],
      ["Size range", "1/2 in to 12 in NB"],
      ["Schedules", "STD, SCH 40, SCH 80"],
      ["Coating", "Hot-dip zinc"],
      ["Typical use", "Water, plumbing, fire lines"],
    ],
  },
  {
    slug: "butt-weld-elbows",
    name: "Butt-weld elbows",
    category: "fittings",
    featured: false,
    summary:
      "45 and 90 degree elbows that change the direction of a welded pipeline.",
    specs: [
      ["Standards", "ASTM A234 WPB, ASME B16.9"],
      ["Angles", "45 and 90 degrees"],
      ["Radius", "Long radius and short radius"],
      ["Size range", "1/2 in to 24 in NB"],
      ["Schedules", "STD, SCH 40, SCH 80"],
    ],
  },
  {
    slug: "tees-reducers-and-caps",
    name: "Tees, reducers and caps",
    category: "fittings",
    featured: false,
    summary:
      "Equal and reducing tees, concentric and eccentric reducers, and end caps for butt-weld systems.",
    specs: [
      ["Standards", "ASTM A234 WPB, ASME B16.9"],
      ["Types", "Equal tee, reducing tee, concentric and eccentric reducer, cap"],
      ["Size range", "1/2 in to 24 in NB"],
      ["Schedules", "STD, SCH 40, SCH 80"],
      ["Ends", "Bevelled for welding"],
    ],
  },
  {
    slug: "steel-flanges",
    name: "Steel flanges",
    category: "fittings",
    featured: false,
    summary:
      "Weld neck, slip-on, blind and threaded flanges for bolted pipe connections.",
    specs: [
      ["Standards", "ASTM A105, ASME B16.5"],
      ["Types", "Weld neck, slip-on, blind, threaded"],
      ["Pressure class", "150 and 300"],
      ["Size range", "1/2 in to 24 in NB"],
      ["Face", "Raised face"],
    ],
  },
  {
    slug: "single-orifice-air-release-valve",
    name: "Single orifice air release valve",
    category: "air-valves",
    featured: true,
    summary:
      "Releases small pockets of air that gather while a pressurised water or wastewater line is running.",
    specs: [
      ["Function", "Automatic release of accumulated air"],
      ["Body", "Cast iron or ductile iron"],
      ["Pressure rating", "PN10 and PN16"],
      ["Inlet", "Flanged or threaded"],
      ["Typical use", "Water mains, pump stations, irrigation"],
    ],
  },
  {
    slug: "double-orifice-air-valve",
    name: "Double orifice air valve",
    category: "air-valves",
    featured: false,
    summary:
      "Admits and expels large volumes of air when a line is filled or drained, and releases small pockets in service.",
    specs: [
      ["Function", "Large-volume air intake and discharge, plus small-orifice release"],
      ["Body", "Cast iron or ductile iron"],
      ["Pressure rating", "PN10 and PN16"],
      ["Inlet", "Flanged"],
      ["Typical use", "Pipelines, high points, long runs"],
    ],
  },
  {
    slug: "double-flanged-butterfly-valve",
    name: "Double-flanged butterfly valve",
    category: "butterfly-valves",
    featured: true,
    summary:
      "Flanged on both sides for bolting straight into a pipeline. Used to isolate or regulate flow.",
    specs: [
      ["Body", "Cast iron or ductile iron"],
      ["Disc", "Ductile iron, stainless steel"],
      ["Seat", "EPDM or NBR"],
      ["Pressure rating", "PN10 and PN16"],
      ["Operation", "Hand lever, gearbox or actuator"],
    ],
  },
  {
    slug: "wafer-butterfly-valve",
    name: "Wafer butterfly valve",
    category: "butterfly-valves",
    featured: false,
    summary:
      "Compact valve that sits between two pipe flanges. A lighter, lower-cost way to control flow.",
    specs: [
      ["Body", "Cast iron or ductile iron"],
      ["Disc", "Ductile iron, stainless steel"],
      ["Seat", "EPDM or NBR"],
      ["Pressure rating", "PN10 and PN16"],
      ["Operation", "Hand lever or gearbox"],
    ],
  },
  {
    slug: "viking-johnson-coupling",
    name: "Viking Johnson coupling",
    category: "couplings",
    featured: true,
    summary:
      "Joins two plain-end pipes of the same diameter without welding, and allows a small amount of movement.",
    specs: [
      ["Function", "Joins plain-end pipes"],
      ["Body", "Fabricated steel, epoxy coated"],
      ["Gasket", "EPDM or NBR"],
      ["Pressure rating", "PN10 and PN16"],
      ["Pipe materials", "Steel, ductile iron, cast iron, PVC, asbestos cement"],
    ],
  },
  {
    slug: "viking-johnson-flange-adaptor",
    name: "Viking Johnson flange adaptor",
    category: "couplings",
    featured: false,
    summary:
      "Connects a plain-end pipe to a flanged valve, fitting or pump without cutting or welding.",
    specs: [
      ["Function", "Plain-end pipe to flange connection"],
      ["Body", "Fabricated steel, epoxy coated"],
      ["Gasket", "EPDM or NBR"],
      ["Flange drilling", "PN10 and PN16"],
      ["Pipe materials", "Steel, ductile iron, cast iron, PVC"],
    ],
  },
    {
    slug: "ductile-iron-pipe",
    name: "Ductile iron pipe",
    category: "ductile-iron",
    featured: false,
    summary:
      "Strong, long-lasting pipe for water mains, pump lines and pressure pipelines.",
    specs: [
      ["Standards", "ISO 2531, EN 545"],
      ["Size range", "DN 80 to DN 1200"],
      ["Joint type", "Push-on or flanged"],
      ["Lining", "Cement mortar"],
      ["Coating", "Zinc with bituminous finish"],
    ],
  },
  {
    slug: "ductile-iron-fittings",
    name: "Ductile iron fittings",
    category: "ductile-iron",
    featured: false,
    summary:
      "Bends, tees, tapers and flanged fittings to match ductile iron pipe.",
    specs: [
      ["Standards", "ISO 2531, EN 545"],
      ["Types", "Bends, tees, tapers, collars, flanged pieces"],
      ["Size range", "DN 80 to DN 600"],
      ["Pressure rating", "PN10, PN16"],
      ["Coating", "Epoxy"],
    ],
  },
  {
    slug: "hdpe-pipe",
    name: "HDPE pipe",
    category: "hdpe",
    featured: false,
    summary:
      "Light, flexible, corrosion-free pipe for water supply, irrigation and drainage.",
    specs: [
      ["Standards", "ISO 4427, EN 12201"],
      ["Material", "PE100"],
      ["Size range", "20 mm to 630 mm"],
      ["Pressure rating", "PN6 to PN16"],
      ["Supplied as", "Coils (small sizes) and straight lengths"],
    ],
  },
  {
    slug: "hdpe-fittings",
    name: "HDPE fittings",
    category: "hdpe",
    featured: false,
    summary:
      "Couplers, elbows, tees, reducers and end caps for joining HDPE pipe.",
    specs: [
      ["Standards", "ISO 4427, EN 12201"],
      ["Joint types", "Butt fusion, electrofusion, compression"],
      ["Types", "Coupler, elbow, tee, reducer, end cap"],
      ["Size range", "20 mm to 630 mm"],
      ["Pressure rating", "PN10, PN16"],
    ],
  },
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id) {
  return categories.find((c) => c.id === id);
}

export function countInCategory(id) {
  return products.filter((p) => p.category === id).length;
}

// Attach a photo to each product when one exists in public/products.
for (const p of products) {
  p.image = images[p.slug] || null;
}

export const heroImage = images.hero || null;

export function firstPhotoInCategory(id) {
  return products.find((p) => p.category === id && p.image)?.image || null;
}
