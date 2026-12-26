// Photos, credits and checklists that fill the side space on service and guide pages.
// One place to change them: each entry is keyed by the page slug.
// Photos come from the site gallery (public/assets/images/<name>/...). Credits come from src/data/credits.ts.

import { PRODUCTION_CREDITS, type Credit } from '@/data/credits'

export interface LayoutImage {
  assets: { full: string; medium: string; thumb: string }
  alt: string
  dominantColor?: string
  /** Visible caption under the photo */
  caption?: string
  /** Short viewfinder label on the photo */
  label?: string
  /** Tall (portrait) photo: shown in a tall frame so people are not cut off */
  tall?: boolean
}

export interface ServiceAside {
  image?: LayoutImage
  credit?: Credit
  /** Up to four short items: what to send first */
  checklist?: string[]
}

export interface PageVisuals {
  heroVisual?: LayoutImage
  aside?: ServiceAside
  ctaVisual?: LayoutImage
}

function photo(name: string, alt: string, extra: Partial<LayoutImage> = {}): LayoutImage {
  return {
    assets: { full: `/${name}/${name}-full.webp`, medium: `/${name}/${name}-medium.webp`, thumb: `/${name}/${name}-thumb.avif` },
    alt,
    ...extra,
  }
}

function credit(year: number, clientStartsWith: string): Credit | undefined {
  return PRODUCTION_CREDITS.find((c) => c.year === year && c.client.startsWith(clientStartsWith))
}

export const SERVICE_VISUALS: Record<string, PageVisuals> = {
  'filming-permits-ethiopia': {
    heroVisual: photo('sawla-films-south-korean-broadcast-crew-st-mary-of-zion-axum-religious-documentary',
      'A camera operator filming clergy outside the church of St. Mary of Zion in Axum', { label: 'Axum', caption: 'KBS crew at St. Mary of Zion, Axum.' }),
    aside: {
      image: photo('sawla-films-timket-festival-rock-hewn-churches-unesco-filming-logistics-lalibela-ethiopiajpg',
        'Crowds gathered for the Timket festival at the rock-hewn churches of Lalibela', { label: 'Lalibela', caption: 'Timket at Lalibela: a festival shoot needs layered permissions.' }),
      credit: credit(2024, 'KBS'),
      checklist: ['Production brief or treatment', 'Filming dates and flexibility', 'Location list or route', 'Crew size and equipment overview'],
    },
    ctaVisual: photo('cinematic-vista-gheralta-rock-formations-establishing-shot-tigray-ethiopiajpg', '', { label: 'Gheralta, Tigray' }),
  },
  'drone-permits-ethiopia': {
    heroVisual: photo('sawla-films-drone-cinematography-aerial-landscape-rolling-green-hills-ethiopiajpg',
      'Aerial view of green farmland and escarpments in the Ethiopian highlands', { label: 'Aerial', caption: 'Aerial cinematography over the Ethiopian highlands.' }),
    aside: {
      image: photo('dallol-hydrothermal-sulfur-springs-cinematic-landscape-danakil-depression-ethiopiajpg',
        'Yellow and green hydrothermal pools at Dallol in the Danakil Depression', { label: 'Dallol', caption: 'Dallol, Danakil Depression.' }),
      credit: credit(2021, 'France'),
      checklist: ['Drone model and serial number', 'Pilot name and qualifications', 'Locations, with GPS points if possible', 'The aerial shots you need'],
    },
    ctaVisual: photo('danakil-depression-salt-lake-sunset-reflection-cinematic-landscape-ethiopiajpg', '', { label: 'Danakil' }),
  },
  'customs-clearance-film-equipment-ethiopia': {
    heroVisual: photo('documentary-film-production-equipment-4x4-vehicle-mobile-tented-camp-ethiopiajpg',
      'Camera cases and production equipment unloaded beside a 4x4 at a field camp', { label: 'Kit check', caption: 'Equipment checked and loaded at a field camp.' }),
    aside: {
      image: photo('sawla-films-bts-nhk-broadcast-crew-gear-rigging-abuna-yemata-guh-tigrayjpg',
        'A broadcast crew rigging camera equipment inside a rock church in Tigray', { tall: true, label: 'Tigray', caption: 'Broadcast kit rigged inside a rock church, Tigray.' }),
      credit: credit(2024, 'KBS'),
      checklist: ['Full kit list with serial numbers and values', 'Arrival dates and flights', 'Shipping method', 'Any drone details'],
    },
    ctaVisual: photo('sawla-films-private-charter-4x4-equipment-transfer-frontier-logistics-ethiopiajpg', '', { label: 'Airstrip transfer' }),
  },
  'production-logistics-ethiopia': {
    heroVisual: photo('sawla-tours-private-charter-fly-in-safari-4x4-transfer-ethiopiajpg',
      'A light aircraft and 4x4 vehicles on a grass airstrip', { label: 'Fly-in', caption: 'Charter aircraft meeting 4x4 vehicles on a remote airstrip.' }),
    aside: {
      image: photo('sawla-films-frontier-basecamp-logistics-mobile-tented-camp-remote-ethiopiajpg',
        'A row of canvas tents at a remote production base camp', { label: 'Base camp', caption: 'Mobile base camp for a remote shoot.' }),
      credit: credit(2012, 'NHK'),
      checklist: ['Draft dates and regions', 'Crew size and roles', 'Equipment and luggage volume', 'Accommodation expectations'],
    },
    ctaVisual: photo('sawla-tours-mobile-tented-camp-afro-alpine-film-crew-logistics-ethiopian-highlandsjpg', '', { label: 'Highland camp' }),
  },
  'location-scouting-ethiopia': {
    heroVisual: photo('sawla-films-location-scouting-recce-rugged-river-terrain-ethiopiajpg',
      'A river gorge with steep rocky walls seen from above during a location recce', { label: 'Recce', caption: 'Recce of a river gorge location.' }),
    aside: {
      image: photo('werner-herzog-film-crew-archaeological-site-afar-desert-ethiopiajpg',
        'A film crew with a boom microphone working at an archaeological site in the Afar desert', { label: 'Afar', caption: 'Filming at an archaeological site in Afar.' }),
      credit: credit(2015, 'Spring'),
      checklist: ['Project type and brief', 'Creative references or sample frames', 'Preferred regions or visual worlds', 'Filming dates'],
    },
    ctaVisual: photo('cinematic-red-rock-canyon-vista-tigray-mountains-location-scouting-ethiopiajpg', '', { label: 'Tigray' }),
  },
  'local-crew-translators-ethiopia': {
    heroVisual: photo('local-konso-casting-documentary-interview-sawla-films-ethiopiajpg',
      'A Konso woman smiling as a documentary crew prepares to interview her', { label: 'Konso', caption: 'Preparing an on-location interview in Konso.' }),
    aside: {
      image: photo('sawla-films-mursi-tribe-ethnographic-interview-tripod-setup-omo-valley-ethiopiajpg',
        'A camera on a tripod set up for an interview in a community setting in the Omo Valley', { tall: true, label: 'Omo Valley', caption: 'Interview set-up in the Omo Valley.' }),
      credit: credit(2016, 'Ivan'),
      checklist: ['Production brief', 'Dates, regions and route', 'Languages and interview needs', 'Type of support needed'],
    },
    ctaVisual: photo('sawla-films-waterborne-cinematography-riverine-logistics-golden-hour-omo-riverjpg', '', { label: 'Omo River' }),
  },
  'filming-security-access-ethiopia': {
    heroVisual: photo('erta-ale-active-lava-lake-night-volcano-cinematography-afar-ethiopiajpg',
      'The glowing lava lake of Erta Ale volcano at night', { label: 'Erta Ale', caption: 'Erta Ale, Afar: access-sensitive terrain.' }),
    aside: {
      image: photo('sawla-films-remote-mobile-camp-production-basecamp-crew-logistics-western-ethiopiajpg',
        'A shaded production camp with tables and chairs in western Ethiopia', { label: 'Field camp', caption: 'Production camp in western Ethiopia.' }),
      credit: credit(2024, 'Keshet'),
      checklist: ['Brief and sensitivity level', 'Locations and route', 'Crew size and any high-profile talent', 'Existing permits or access arrangements'],
    },
    ctaVisual: photo('salt-canyon-layered-rock-formations-danakil-depression-geological-location-scouting-ethiopiajpg', '', { label: 'Danakil' }),
  },
  'on-ground-fixer-ethiopia': {
    heroVisual: photo('reality-tv-production-crew-aquatic-filming-omo-river-ethiopiajpg',
      'A camera operator filming from a vehicle during a shoot day', { label: 'Shoot day', caption: 'On the move during a shoot day.' }),
    aside: {
      image: photo('sawla-films-intimate-clerical-access-nhk-crew-filming-high-priest-abuna-yemata-guhjpg',
        'A crew filming a priest inside the Abuna Yemata Guh rock church', { tall: true, label: 'Tigray', caption: 'Filming inside Abuna Yemata Guh, Tigray.' }),
      credit: credit(2021, 'Keshet'),
      checklist: ['Call sheet or draft schedule', 'Locations and permits in place', 'Crew and key contacts', 'Translation needs'],
    },
    ctaVisual: photo('sawla-films-timket-tabot-jan-meda-addis-ababa-broadcast-event-logisticsjpg', '', { label: 'Jan Meda, Addis Ababa' }),
  },
  'vip-celebrity-handling-ethiopia': {
    heroVisual: photo('sawla-tours-vip-mobile-camp-shoreline-craft-services-frontier-filming-ethiopiajpg',
      'Sawla director chairs set out in a private lakeside camp tent', { label: 'Private camp', caption: 'Private camp set up for a visiting production.' }),
    aside: {
      image: photo('sawla-films-celebrity-reality-tv-production-local-crew-cultural-liaison-ethiopiajpg',
        'A visiting television crew filming with talent in a quiet, shaded field location', { label: 'On location', caption: 'Talent and crew on a closed field set.' }),
      credit: credit(2021, 'France'),
      checklist: ['Production brief and project type', 'Talent names and roles, or the level of sensitivity', 'Arrival, departure and filming dates', 'Privacy, security and NDA requirements'],
    },
    ctaVisual: photo('sawla-films-location-scouting-recce-sunset-silhouette-northern-ethiopia-mountainsjpg', '', { label: 'Northern Ethiopia' }),
  },
}

/** Photos for the closing band of guide pages */
export const GUIDE_CTA_VISUALS: Record<string, LayoutImage> = {
  'what-to-film-in-ethiopia': photo('gheralta-mountains-tigray-ancient-rock-hewn-churches-religious-documentary-filming-ethiopiajpg', '', { label: 'Gheralta, Tigray' }),
  'best-time-to-film-in-ethiopia': photo('genna-ethiopian-christmas-festival-crowd-documentary-filming-lalibelajpg', '', { label: 'Genna, Lalibela' }),
  'bringing-film-equipment-to-ethiopia': photo('sawla-films-south-korean-crew-landscape-cinematography-tripod-ethiopian-highlandsjpg', '', { label: 'Highlands' }),
  'ethiopia-film-production-costs': photo('sawla-films-documentary-crew-kara-tribe-omo-river-banks-ethiopiajpg', '', { label: 'Omo River' }),
}
