// Main photo for each page: used for link previews (LinkedIn, WhatsApp, Facebook, X),
// the page's structured data (Google and AI search) and the image sitemap.
// width/height are the -full.webp sizes. Change a page's photo here only.

export interface ShareImage {
  name: string
  alt: string
  location: string
  width: number
  height: number
}

export const SHARE_IMAGES: Record<string, ShareImage> = {
  '/filming-permits-ethiopia': { name: 'sawla-films-south-korean-broadcast-crew-st-mary-of-zion-axum-religious-documentary', alt: 'A KBS camera operator filming clergy outside the church of St. Mary of Zion in Axum, Ethiopia', location: 'Axum, Tigray, Ethiopia', width: 1920, height: 1080 },
  '/drone-permits-ethiopia': { name: 'sawla-films-drone-cinematography-aerial-landscape-rolling-green-hills-ethiopiajpg', alt: 'Aerial view of green farmland and escarpments in the Ethiopian highlands', location: 'Ethiopian highlands', width: 1920, height: 1796 },
  '/customs-clearance-film-equipment-ethiopia': { name: 'documentary-film-production-equipment-4x4-vehicle-mobile-tented-camp-ethiopiajpg', alt: 'Camera cases and production equipment beside a 4x4 at a field camp in Ethiopia', location: 'Ethiopia', width: 1920, height: 1440 },
  '/production-logistics-ethiopia': { name: 'sawla-tours-private-charter-fly-in-safari-4x4-transfer-ethiopiajpg', alt: 'A charter aircraft meeting 4x4 vehicles on a remote airstrip in Ethiopia', location: 'Ethiopia', width: 1920, height: 1080 },
  '/location-scouting-ethiopia': { name: 'sawla-films-location-scouting-recce-rugged-river-terrain-ethiopiajpg', alt: 'A river gorge with steep rocky walls seen from above during a location recce in Ethiopia', location: 'Ethiopia', width: 1920, height: 2560 },
  '/local-crew-translators-ethiopia': { name: 'local-konso-casting-documentary-interview-sawla-films-ethiopiajpg', alt: 'A Konso woman smiling as a documentary crew prepares to interview her', location: 'Konso, Ethiopia', width: 1920, height: 1279 },
  '/filming-security-access-ethiopia': { name: 'erta-ale-active-lava-lake-night-volcano-cinematography-afar-ethiopiajpg', alt: 'The glowing lava lake of Erta Ale volcano at night in the Afar Region of Ethiopia', location: 'Erta Ale, Afar, Ethiopia', width: 1920, height: 1279 },
  '/on-ground-fixer-ethiopia': { name: 'reality-tv-production-crew-aquatic-filming-omo-river-ethiopiajpg', alt: 'A camera operator filming on the move during a shoot day on the Omo River, Ethiopia', location: 'Omo River, Ethiopia', width: 1920, height: 864 },
  '/vip-celebrity-handling-ethiopia': { name: 'sawla-tours-vip-mobile-camp-shoreline-craft-services-frontier-filming-ethiopiajpg', alt: 'Sawla director chairs in a private lakeside camp tent set up for a visiting production', location: 'Ethiopia', width: 1920, height: 1126 },
  '/what-to-film-in-ethiopia': { name: 'sawla-films-gelada-monkey-endemic-wildlife-documentary-golden-hour-simien-mountainsjpg', alt: 'Gelada monkeys on a mountain trail at sunset in the Simien Mountains', location: 'Simien Mountains, Ethiopia', width: 1920, height: 1279 },
  '/best-time-to-film-in-ethiopia': { name: 'timket-ethiopian-epiphany-religious-festival-crowd-documentary-filming-ethiopiajpg', alt: 'Crowds dressed in white celebrating Timket, Ethiopian Epiphany', location: 'Ethiopia', width: 1920, height: 1080 },
  '/bringing-film-equipment-to-ethiopia': { name: 'sawla-films-private-charter-4x4-equipment-transfer-frontier-logistics-ethiopiajpg', alt: 'A private charter plane on a remote airstrip with 4x4 vehicles ready to move film equipment', location: 'Ethiopia', width: 1920, height: 1080 },
  '/ethiopia-film-production-costs': { name: 'sawla-films-crew-awash-river-bank-documentary-production-riverine-forest-ethiopiajpg', alt: 'A film crew working on the green banks of the Awash River, Ethiopia', location: 'Awash River, Ethiopia', width: 1920, height: 1278 },
  '/ethiopia-filming-guide': { name: 'cinematic-red-rock-canyon-vista-tigray-mountains-location-scouting-ethiopiajpg', alt: 'Deep canyons and red rock formations in the mountains of Tigray, Ethiopia', location: 'Tigray, Ethiopia', width: 1920, height: 1279 },
  '/ethiopia-film-fixer-services': { name: 'sawla-films-timket-fasilides-bath-gondar-crowd-control-festival-filming-ethiopiajpg', alt: 'Crowds at Fasilides Bath in Gondar during the Timket festival', location: 'Gondar, Amhara, Ethiopia', width: 1920, height: 1440 },
  '/about': { name: 'werner-herzog-film-crew-archaeological-site-afar-desert-ethiopiajpg', alt: 'A documentary film crew at an archaeological site in the Afar desert, Ethiopia', location: 'Afar, Ethiopia', width: 1920, height: 1440 },
  '/team': { name: 'sawla-films-urban-documentary-crew-street-filming-logistics-addis-ababa-ethiopiajpg', alt: 'A documentary crew with cameras and sound gear filming on a street in Addis Ababa', location: 'Addis Ababa, Ethiopia', width: 1920, height: 1440 },
  '/how-we-work': { name: 'sawla-tours-mobile-tented-camp-afro-alpine-film-crew-logistics-ethiopian-highlandsjpg', alt: 'A mobile tented camp for a film crew in the Afro-alpine Ethiopian highlands', location: 'Ethiopian highlands', width: 1920, height: 1079 },
  '/case-studies': { name: 'sawla-films-remote-location-cinematography-suri-tribe-documentary-shoot-ethiopiajpg', alt: 'A cinematographer filming a Suri community during a remote documentary shoot in Ethiopia', location: 'South West Ethiopia', width: 1920, height: 1440 },
  '/clients': { name: 'sawla-films-timket-tabot-jan-meda-addis-ababa-broadcast-event-logisticsjpg', alt: 'Ethiopian Orthodox priests carrying the Tabots at Jan Meda during Timket in Addis Ababa', location: 'Jan Meda, Addis Ababa, Ethiopia', width: 1920, height: 1109 },
  '/faq': { name: 'sawla-films-frontier-basecamp-logistics-mobile-tented-camp-remote-ethiopiajpg', alt: 'A film crew outside a row of tents at a remote base camp in Ethiopia', location: 'Ethiopia', width: 1920, height: 1440 },
  '/gallery': { name: 'three-endangered-ethiopian-wolves-wildlife-cinematography-bale-mountains-ethiopiajpg', alt: 'Three Ethiopian wolves on a grassy hillside in the Bale Mountains', location: 'Bale Mountains, Ethiopia', width: 1920, height: 1279 },
  '/blog': { name: 'sawla-films-hosanna-palm-sunday-axum-beeswax-candles-documentary-filming-ethiopiajpg', alt: 'A congregation lighting beeswax candles for Hosanna (Palm Sunday) in Axum', location: 'Axum, Tigray, Ethiopia', width: 1920, height: 1279 },
  '/contact': { name: 'sawla-films-local-crew-network-on-camera-interview-translation-ethiopiajpg', alt: 'A filmed on-camera interview with a local crew and translator in Ethiopia', location: 'Ethiopia', width: 1920, height: 1440 },
  '/request-a-quote': { name: 'sawla-films-culinary-documentary-spice-market-logistics-harar-ethiopiajpg', alt: 'Spices on display in the historic market of Harar, Ethiopia', location: 'Harar, Ethiopia', width: 1920, height: 1276 },
  '/privacy-policy': { name: 'sawla-tours-vip-mobile-camp-shoreline-craft-services-frontier-filming-ethiopiajpg', alt: 'Sawla director chairs in a private lakeside camp tent set up for a visiting production', location: 'Ethiopia', width: 1920, height: 1126 },
  '/summit-conference-filming-addis-ababa': { name: 'sawla-films-local-crew-network-on-camera-interview-translation-ethiopiajpg', alt: 'A Sawla Films camera operator filming a seated interview in Addis Ababa', location: 'Addis Ababa, Ethiopia', width: 1920, height: 1440 },
  '/cop32-ethiopia-2027': { name: 'sawla-films-urban-documentary-crew-street-filming-logistics-addis-ababa-ethiopiajpg', alt: 'A Sawla Films crew filming on a street in Addis Ababa', location: 'Addis Ababa, Ethiopia', width: 1920, height: 1440 },
}

/** Direct, crawlable URL of the full-size photo (not the /_next/image resizer). */
export function photoPath(name: string) {
  return `/assets/images/${name}/${name}-full.webp`
}

/** 1200×630 JPEG made at build time for link previews (some apps do not show WebP). */
export function sharePath(name: string) {
  return `/share/${name}.jpg`
}

export const SHARE_IMAGE_NAMES = Array.from(new Set(Object.values(SHARE_IMAGES).map((i) => i.name)))
