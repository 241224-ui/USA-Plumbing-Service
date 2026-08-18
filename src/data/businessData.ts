import { ServiceItem, ReviewItem, FaqItem, GalleryItem } from '../types';

export const BUSINESS_INFO = {
  name: "USA Plumbing Service",
  tagline: "24/7 Professional Plumbing in Rancho Cucamonga, CA",
  phoneRaw: "+19096230033",
  phoneDisplay: "+1 909-623-0033",
  address: "12729 Jessie Ct, Rancho Cucamonga, CA 91739",
  city: "Rancho Cucamonga",
  state: "CA",
  zip: "91739",
  plusCode: "4FMR+72 Rancho Cucamonga, California",
  coordinates: {
    lat: 34.1332,
    lng: -117.5256
  },
  rating: 3.9,
  reviewCount: 18,
  hours: "Open 24 Hours / 7 Days a Week",
  googleMapsUrl: "https://maps.google.com/?q=USA+Plumbing+Service+12729+Jessie+Ct+Rancho+Cucamonga+CA+91739",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=12729+Jessie+Ct,+Rancho+Cucamonga,+CA+91739",
  primaryServiceAreas: [
    "Rancho Cucamonga",
    "Alta Loma",
    "Etiwanda",
    "Ontario",
    "Upland",
    "Fontana",
    "Claremont",
    "Chino",
    "Inland Empire"
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: "emergency-plumbing",
    title: "24/7 Emergency Plumbing & Leak Isolation",
    category: "Emergency",
    shortDesc: "Immediate on-site response for burst pipes, sudden water leaks, flooding containment, and main supply shutoffs.",
    fullDesc: "Plumbing disasters don't wait for business hours. Whether it's a severed supply line under your kitchen sink, a ruptured ceiling pipe, or sudden flooding in the hallway, our emergency response team is dispatched 24 hours a day with heavy-duty diagnostic tools, pipe crimpers, and immediate isolation gear.",
    iconName: "ShieldAlert",
    features: [
      "24/7 Live Emergency Phone Dispatch",
      "Immediate Water Main Isolation & Pressure Testing",
      "Thermal & Acoustic Underground Leak Detection",
      "Damage Mitigation & Rapid Pipe Patching/Replacement"
    ],
    commonIssues: [
      "Burst or frozen copper/PEX pipe",
      "Uncontrolled water flooding in walls or slab",
      "Sudden loss of water pressure",
      "Loud banging (water hammer) in water lines"
    ],
    responseTime: "30-45 Min Rapid Dispatch",
    urgencyLevel: "Immediate"
  },
  {
    id: "water-heater-services",
    title: "Water Heater Repair & Tankless Installation",
    category: "Fixtures & Heaters",
    shortDesc: "Complete diagnostic repair, element replacement, and high-efficiency tankless retrofits for continuous hot water.",
    fullDesc: "From traditional 40-50 gallon gas and electric tanks to advanced high-efficiency tankless water heaters, we troubleshoot heating elements, thermocouples, pressure relief valves, and heavy sediment buildup. We ensure your system is installed up to California seismic strapping and energy codes.",
    iconName: "Flame",
    features: [
      "Same-day diagnostic repair & burner service",
      "Navien, Rheem, Bradford White & Rinnai installs",
      "Sediment flush and anode rod inspection",
      "California code compliant seismic strapping & venting"
    ],
    commonIssues: [
      "No hot water or lukewarm showers",
      "Water leaking from bottom of the tank",
      "Rust-colored water or sulfur odors",
      "Popping, rumbling, or boiling noises from tank"
    ],
    responseTime: "Same-Day / 24/7 Urgent",
    urgencyLevel: "High"
  },
  {
    id: "drain-cleaning-hydrojetting",
    title: "Drain Cleaning & Main Sewer Line Hydro-Jetting",
    category: "Drains & Pipes",
    shortDesc: "Heavy-duty rooter snaking and high-pressure water jetting to clear stubborn hair, grease, sludge, and tree root intrusions.",
    fullDesc: "Slow drains and gurgling pipes indicate deeper blockages within your branch lines or main sewer lateral. We utilize motorized snake augers and high-PSI hydro-jetters that scrub the entire internal circumference of the pipe, restoring full drainage velocity.",
    iconName: "RotateCw",
    features: [
      "Heavy-duty motorized drain snaking",
      "High-pressure hydro-jetting pipe restoration",
      "Safe cleanout access with no property mess",
      "Organic grease & root blockage elimination"
    ],
    commonIssues: [
      "Water backing up in tubs or shower pans",
      "Multiple fixtures draining slowly at once",
      "Foul sewage odors emerging from sink traps",
      "Toilets gurgling when washing machine drains"
    ],
    responseTime: "Available Today",
    urgencyLevel: "High"
  },
  {
    id: "sewer-camera-inspection",
    title: "HD Video Camera Pipe & Sewer Inspection",
    category: "Drains & Pipes",
    shortDesc: "High-definition fiber-optic camera scope to pinpoint underground pipe cracks, collapses, root intrusion, and belly sags.",
    fullDesc: "Stop guessing what is happening underneath your foundation. We guide high-resolution waterproof camera heads through your sewer cleanouts, recording real-time footage and logging exact depth and location of damaged clay, cast iron, or ABS sewer lines.",
    iconName: "Search",
    features: [
      "High-definition color video line inspection",
      "Radio sonde pinpoint depth & location tracking",
      "Digital recording & transparent diagnostic report",
      "Non-destructive diagnosis before digging"
    ],
    commonIssues: [
      "Recurring sewer line backups every few months",
      "Cracked pavement or moist patches in yard",
      "Home sale / pre-purchase plumbing condition audits",
      "Suspected tree root penetration into lateral pipes"
    ],
    responseTime: "Scheduled or Emergency",
    urgencyLevel: "Standard"
  },
  {
    id: "leak-detection-slab-repair",
    title: "Electronic Slab Leak Detection & Trenchless Repair",
    category: "Emergency",
    shortDesc: "Non-invasive electronic sonic and thermal detection to locate underground water leaks beneath concrete slab foundations.",
    fullDesc: "Slab leaks can destabilize your home's foundation if left unchecked. Our specialists use ground microphones, infrared thermal imaging, and pressure sensors to pinpoint the exact pinhole leak in copper supply lines beneath concrete before initiating precision spot repair or clean overhead repiping.",
    iconName: "Droplets",
    features: [
      "Acoustic frequency & thermal imaging detection",
      "Direct spot slab penetration & repair",
      "PEX overhead bypass repipe alternatives",
      "Foundation moisture and damage reduction"
    ],
    commonIssues: [
      "Unexplained spike in your monthly water bill",
      "Hot spots felt through tile or hardwood flooring",
      "Sound of running water when all faucets are shut",
      "Damp baseboards or floor discoloration"
    ],
    responseTime: "Priority Same-Day",
    urgencyLevel: "Immediate"
  },
  {
    id: "faucets-fixtures-toilets",
    title: "Toilet, Faucet & Fixture Repair / Replacement",
    category: "Fixtures & Heaters",
    shortDesc: "Professional repair and installation of running toilets, dripping faucets, garbage disposals, and shower valves.",
    fullDesc: "A constantly running toilet or dripping faucet wastes thousands of gallons of water per year. We repair cartridge valves, flappers, fill valves, supply lines, and garbage disposals with premium brass fittings that withstand local California water hardness.",
    iconName: "Wrench",
    features: [
      "Moen, Delta, Kohler, Toto & American Standard parts",
      "Garbage disposal jam clearance & replacement",
      "Shower pressure balance cartridge replacement",
      "Wax ring reset and stable toilet mounting"
    ],
    commonIssues: [
      "Toilet phantom flushes or runs continuously",
      "Kitchen faucet sprayer leaking into cabinet",
      "Shower temperature suddenly fluctuating violently",
      "Garbage disposal humming without spinning"
    ],
    responseTime: "Same-Day Available",
    urgencyLevel: "Standard"
  },
  {
    id: "whole-home-repiping",
    title: "Whole-Home PEX & Copper Repiping",
    category: "Drains & Pipes",
    shortDesc: "Complete replacement of corroded galvanized steel or aging copper with flexible, scale-resistant PEX-A piping.",
    fullDesc: "Older Rancho Cucamonga homes with galvanized iron or failing copper suffer from pinhole leaks, low pressure, and rusty water. We perform clean, efficient whole-home repiping using Uponor PEX-A with minimal wall intrusion and clean drywall restoration.",
    iconName: "Home",
    features: [
      "Uponor ProPEX expansion fittings with lifetime durability",
      "Lead-free brass shutoff valves & manifolds",
      "Minimal drywall cutouts with clean workspace protection",
      "Noticeable boost in balanced water flow and clean clarity"
    ],
    commonIssues: [
      "Brown, metallic-tasting water from taps",
      "Multiple recurring pinhole leaks in ceiling/walls",
      "Severe pressure drop when multiple fixtures run",
      "Pipes older than 30-40 years corroding internally"
    ],
    responseTime: "Free Consultation & Estimate",
    urgencyLevel: "Standard"
  },
  {
    id: "pressure-regulators-valves",
    title: "Pressure Regulator Valves (PRV) & Backflow",
    category: "Maintenance",
    shortDesc: "Inspection and installation of pressure reducing valves to protect household fixtures from high municipal water pressure.",
    fullDesc: "Rancho Cucamonga street water mains often deliver excessive pressure exceeding 90-120 PSI. Without an operable Pressure Reducing Valve (PRV), high water hammer strains appliances, water heaters, and toilet supply hoses. We install and tune durable Wilkins/Zurn regulators to safe 55-65 PSI.",
    iconName: "Sliders",
    features: [
      "Calibrated pressure testing at hose bibs",
      "Lead-free heavy-duty brass regulator replacement",
      "Thermal expansion tank balancing on water heaters",
      "Main emergency quarter-turn ball valve installation"
    ],
    commonIssues: [
      "Loud clanking / banging noises when valves close",
      "Shortened lifespan on water heaters & washing machine hoses",
      "Faucets vibrating or spurting high pressure",
      "PRV bell housing leaking or humming"
    ],
    responseTime: "Scheduled or Same-Day",
    urgencyLevel: "Standard"
  },
  {
    id: "commercial-light-plumbing",
    title: "Light Commercial & Property Management Plumbing",
    category: "Maintenance",
    shortDesc: "Reliable maintenance, grease trap inspections, multi-unit drain clearing, and priority tenant dispatch.",
    fullDesc: "We partner with local retail shops, offices, and residential landlords in Rancho Cucamonga to handle tenant plumbing requests quickly, providing clear documentation, upfront itemized pricing, and rapid job turnaround.",
    iconName: "Zap",
    features: [
      "Dedicated commercial priority line",
      "Multi-unit cleanout servicing and backflow tests",
      "Commercial toilet and flushometer rebuilds",
      "Itemized invoices with technician notes"
    ],
    commonIssues: [
      "Commercial restroom toilet overflows",
      "Employee breakroom sink or disposal stoppages",
      "Water shutoff maintenance for tenant renovations",
      "Annual preventative backflow and regulator checks"
    ],
    responseTime: "Priority Fast Response",
    urgencyLevel: "High"
  }
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "David R.",
    rating: 5,
    date: "3 weeks ago",
    service: "Emergency Burst Pipe Repair",
    comment: "Called at 11:30 PM on a Sunday when a copper supply line broke in the laundry room. The technician answered immediately, walked me through shutting off the main valve, and was at our Rancho Cucamonga home in under 40 minutes. Clean, professional work and very fair emergency rates!",
    location: "Rancho Cucamonga, CA",
    highlightTag: "Fast Response"
  },
  {
    id: "rev-2",
    author: "Elena M.",
    rating: 4,
    date: "1 month ago",
    service: "Tankless Water Heater Installation",
    comment: "Our old 50-gallon tank gave out and started leaking. USA Plumbing Service gave us a clear quote with no surprises, removed the old unit, and installed a Navien tankless system. The hot water is endless and the copper manifold they built in the garage looks immaculate.",
    location: "Rancho Cucamonga (Alta Loma)",
    highlightTag: "Honest Service"
  },
  {
    id: "rev-3",
    author: "Marcus T.",
    rating: 5,
    date: "2 months ago",
    service: "Main Sewer Drain Jetting",
    comment: "We had tree roots clogging our main line causing both toilets to bubble. The plumber showed us the live camera feed so we could see the exact blockage, hydro-jetted the pipe completely clean, and followed up the next day to confirm everything flowed smoothly. Great communication.",
    location: "Rancho Cucamonga (Etiwanda)",
    highlightTag: "Good Communication"
  },
  {
    id: "rev-4",
    author: "Sarah J.",
    rating: 4,
    date: "3 months ago",
    service: "Slab Leak Pinpoint & Bypass",
    comment: "Noticed a warm spot on our kitchen floor and an outrageous water bill. Their technician used electronic listening equipment and found the slab leak under the kitchen island without destroying our tile. Recommended an overhead PEX bypass that saved us thousands compared to other quotes.",
    location: "Rancho Cucamonga, CA",
    highlightTag: "Affordable Pricing"
  },
  {
    id: "rev-5",
    author: "Robert B.",
    rating: 4,
    date: "4 months ago",
    service: "Pressure Regulator & Faucets",
    comment: "Helpful staff and honest recommendations. Our water pressure was tested at 110 PSI which was ruining our fixtures. They installed a new brass pressure regulator and tuned it to 60 PSI. Very neat work, wore shoe covers in the house, and left no mess.",
    location: "Rancho Cucamonga, CA",
    highlightTag: "Helpful Staff"
  },
  {
    id: "rev-6",
    author: "Jennifer K.",
    rating: 5,
    date: "5 months ago",
    service: "Garbage Disposal & Sink Drain",
    comment: "Quick and responsive. They arrived on time, had the exact replacement disposal on their truck, and replaced the corroded drain pipes underneath. Plumber was polite, respectful, and followed up to make sure everything was leak-free.",
    location: "Rancho Cucamonga, CA",
    highlightTag: "Professional Follow-up"
  }
];

export const HOW_WE_WORK = [
  {
    step: "01",
    title: "Call Direct 24/7",
    description: "Speak with a local plumbing specialist immediately. No confusing robot menus—just quick guidance and immediate dispatch.",
    detail: "For urgent leaks, we provide quick shutoff advice over the phone to prevent water damage while our truck is en route.",
    icon: "PhoneCall"
  },
  {
    step: "02",
    title: "Fast On-Site Evaluation",
    description: "Our certified technician inspects the problem thoroughly with cameras, pressure gauges, and non-invasive leak detectors.",
    detail: "We explain exactly what is causing the issue and provide clear, upfront repair options before any work begins.",
    icon: "ClipboardCheck"
  },
  {
    step: "03",
    title: "Precision Craftsmanship",
    description: "Equipped with heavy-duty tools, factory-grade parts, and pipe manifolds, we execute the repair safely and cleanly.",
    detail: "We protect your floors with drop cloths and shoe covers, leaving your bathroom, kitchen, or yard spotless.",
    icon: "Wrench"
  },
  {
    step: "04",
    title: "Testing & Follow-Up",
    description: "We pressure-test every joint, demonstrate the working fix, and follow up to verify your peace of mind.",
    detail: "You receive transparent receipts and documentation of all parts installed for your household records.",
    icon: "Smile"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "True 24/7 Availability",
    subtitle: "Day or Night Response",
    description: "Plumbing emergencies don't wait for business hours. Our dedicated team is on standby 24 hours a day, 7 days a week, 365 days a year across Rancho Cucamonga.",
    badge: "24/7 Dispatch",
    icon: "Clock"
  },
  {
    title: "Local Rancho Cucamonga Dispatch",
    subtitle: "Headquartered on Jessie Ct",
    description: "Centrally located on Jessie Ct, we arrive at your neighborhood quickly without long freeway delays, minimizing water damage to your property.",
    badge: "Locally Based",
    icon: "MapPin"
  },
  {
    title: "Helpful Staff & Clear Communication",
    subtitle: "No Technical Jargon",
    description: "We believe in honest, open dialogue. Our technicians walk you through the diagnosis, show you camera footage, and explain your options clearly.",
    badge: "Top Rated Communication",
    icon: "MessageSquare"
  },
  {
    title: "Upfront, Transparent Pricing",
    subtitle: "No Hidden Surcharges",
    description: "We provide itemized estimates before turning a wrench. You know the exact cost of parts and labor with zero high-pressure sales tactics.",
    badge: "Affordable Rates",
    icon: "ShieldCheck"
  },
  {
    title: "Equipped Trucks & Modern Tools",
    subtitle: "HD Cameras, Hydro-Jetters & Crimpers",
    description: "Our service vehicles carry high-definition sewer scopes, motorized rooters, ProPEX expansion equipment, and essential replacement valves.",
    badge: "Heavy-Duty Equipment",
    icon: "Zap"
  },
  {
    title: "Dedicated Customer Follow-Up",
    subtitle: "Committed to Lasting Satisfaction",
    description: "We stand firmly behind our plumbing craftsmanship. We check back to verify your water heaters, drains, and pipe fittings run with zero leaks.",
    badge: "Customer Care",
    icon: "HeartHandshake"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Professional Plumbing Craftsmanship & Fitting",
    category: "Craftsmanship & Tools",
    imageSrc: "/src/assets/images/plumber_work_detail_1787026626213.jpg",
    description: "Precision alignment of copper supply lines, chrome P-trap fittings, and heavy-duty pipe wrench adjustments under residential sink fixtures in Rancho Cucamonga.",
    location: "Rancho Cucamonga, CA"
  },
  {
    id: "gal-2",
    title: "High-Efficiency Tankless Water Heater Installation",
    category: "Water Heaters",
    imageSrc: "/src/assets/images/water_heater_install_1787026636788.jpg",
    description: "Clean wall-mounted Navien tankless water heater installation with custom copper header manifold, emergency gas shutoff valve, pressure relief assembly, and expansion tank.",
    location: "Rancho Cucamonga (Alta Loma)"
  },
  {
    id: "gal-3",
    title: "24/7 Rapid Emergency Response Vehicle",
    category: "Emergency Operations",
    imageSrc: "/src/assets/images/emergency_service_truck_1787026647684.jpg",
    description: "Equipped 24/7 emergency service vehicle arriving on-site with HD drain camera scopes, rooter machines, pipe crimping tools, and high-intensity work lighting.",
    location: "Rancho Cucamonga (Jessie Ct Dispatch)"
  },
  {
    id: "gal-4",
    title: "Rancho Cucamonga Local Service Territory",
    category: "Local Community",
    imageSrc: "/src/assets/images/rancho_hero_bg_1787026613659.jpg",
    description: "Serving neighborhood homes beneath the San Gabriel mountains throughout Rancho Cucamonga, Alta Loma, Etiwanda, and surrounding Inland Empire communities.",
    location: "Rancho Cucamonga Foothills"
  }
];

export const FREQUENT_QUESTIONS: FaqItem[] = [
  {
    q: "How fast can you arrive for a 24/7 plumbing emergency in Rancho Cucamonga?",
    a: "Because our dispatch center is locally situated on Jessie Ct in Rancho Cucamonga, our emergency response trucks typically arrive within 30 to 45 minutes depending on traffic and local conditions. While we are en route, our phone specialist can guide you through shutoff procedures to minimize water damage.",
    category: "Emergency"
  },
  {
    q: "How do I shut off my home's main water supply in an emergency?",
    a: "Most Rancho Cucamonga homes have a main shutoff valve located either on the exterior front wall near the hose bib or in a ground box near the street sidewalk. Turn a lever valve 90 degrees until perpendicular to the pipe, or turn a round wheel valve clockwise until tightly closed. If you need help finding it, call us at +1 909-623-0033 and we will assist you over the phone.",
    category: "Emergency"
  },
  {
    q: "What are the benefits of switching to a tankless water heater?",
    a: "Tankless water heaters heat water on demand, providing endless hot water while eliminating standby energy loss from keeping 50 gallons hot all day. They have an average lifespan of 20+ years (compared to 8-12 years for tank models) and free up valuable garage or utility closet square footage.",
    category: "Water Heaters"
  },
  {
    q: "Why is water pressure regulation (PRV) so important in Rancho Cucamonga?",
    a: "Due to mountain elevation changes, street water main pressure across Rancho Cucamonga frequently exceeds 90 to 120 PSI. Water pressure over 80 PSI can rupture water heater tanks, cause toilet fill valves to fail, and burst washing machine hoses. We install and tune pressure reducing valves to a safe, fixture-friendly 55-65 PSI.",
    category: "Maintenance"
  },
  {
    q: "How do you clear severe tree root intrusions in sewer lateral lines?",
    a: "We first perform an HD fiber-optic camera inspection to verify the root depth and pipe condition. Then, we use high-power mechanical root-cutting blades followed by high-pressure hydro-jetting to shear the roots flush with the pipe walls and blast out the remaining debris, restoring full line flow.",
    category: "Drains"
  },
  {
    q: "Do you offer free estimates for scheduled plumbing installations?",
    a: "Yes! For non-emergency installations such as tankless water heaters, whole-home PEX repiping, or bathroom fixture upgrades, we provide transparent, itemized on-site or over-the-phone estimates with no hidden surprise fees.",
    category: "Pricing"
  }
];
