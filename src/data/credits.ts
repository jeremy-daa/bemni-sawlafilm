// Selected production credits, confirmed by Bemnet Gizachew (owner) on 16 December 2026.
// Source: "Sawla Films Client and Production History 2012–2026", with years confirmed by the owner.
// Only confirmed credits belong here. Days = shoot days supported; crew = size of the visiting crew.
// Not listed (no confirmed record): BBC, Al Jazeera, Face du Monde.

export interface Credit {
  year: number
  production: string
  client: string
  format: string
  location: string
  support: string
  days?: number
  crew: number
}

export const PRODUCTION_CREDITS: Credit[] = [
  {
    year: 2012,
    production: 'Japanese entertainment programme with comedian Toshiaki Kasuga',
    client: 'NHK, with Excel Man Production',
    format: 'Entertainment / presenter-led',
    location: 'Suri and Hamer communities, Omo Valley',
    support: 'Filming permits, customs, community consent, a remote mobile camp, charter flights, transport and medical support.',
    days: 16,
    crew: 9,
  },
  {
    year: 2015,
    production: 'Into the Inferno, a feature documentary directed by Werner Herzog',
    client: 'Spring Films for Netflix',
    format: 'Feature documentary',
    location: 'Upper Awash Valley and Afar',
    support: 'Visas, permits, equipment clearance, archaeological site access, scouting, community consent, 4x4 transport and a mobile camp with catering.',
    days: 5,
    crew: 5,
  },
  {
    year: 2016,
    production: 'Cultural documentary on the Dassanech Dimi ceremony',
    client: 'Ivan Carter (independent)',
    format: 'Cultural documentary',
    location: 'Lower Omo River',
    support: 'Community briefings and consent from elders, permits, customs, river access, a mobile camp, transport and communications.',
    days: 8,
    crew: 3,
  },
  {
    year: 2021,
    production: 'Rendez-vous en terre inconnue, with French singer Vianney',
    client: 'France Télévisions',
    format: 'Presenter-led documentary series',
    location: 'Afar village and the Danakil Depression',
    support: 'Village scouting, community liaison, permits, customs, drone permission and aerial filming support, a mobile camp with catering, convoy logistics and a charter to Berhale.',
    days: 12,
    crew: 10,
  },
  {
    year: 2021,
    production: 'Reality television programme in the Danakil Depression',
    client: 'Keshet / Channel 12 (Israel)',
    format: 'Reality / unscripted',
    location: 'Danakil Depression, Afar',
    support: 'Local permissions, customs, Afar liaison, drone permission, convoy and camp logistics, charter planning and medical support.',
    days: 5,
    crew: 5,
  },
  {
    year: 2021,
    production: 'Photographer reunion film with Suri, Kara and Hamer communities',
    client: 'Independent production',
    format: 'Documentary',
    location: 'Suri villages and the Lower Omo Valley',
    support: 'Scouting, movement permissions during COVID-19 travel restrictions, community liaison, ceremony access, charter flights and camp setup.',
    days: 8,
    crew: 5,
  },
  {
    year: 2022,
    production: 'Rendez-vous en terre inconnue, second shoot with Suri communities',
    client: 'France Télévisions',
    format: 'Presenter-led documentary series',
    location: 'Suri communities, Omo region',
    support: 'Community permissions, cultural liaison, drone permission, equipment clearance, 4x4 vehicles, a mobile camp and charter flights.',
    days: 8,
    crew: 7,
  },
  {
    year: 2024,
    production: 'Reality television project in Afar and the Lower Omo',
    client: 'Keshet / Channel 12 (Israel)',
    format: 'Reality / unscripted',
    location: 'Afar, the Danakil Depression and the Lower Omo Valley',
    support: 'Visas, customs, community access, a charter flight, 4x4 vehicles, a mobile camp, hotels and medical support.',
    days: 7,
    crew: 6,
  },
  {
    year: 2024,
    production: 'Cultural documentary on rock-hewn churches and the St. Mary of Zion festival',
    client: 'KBS (South Korea)',
    format: 'Cultural documentary',
    location: 'Gheralta and Axum, Tigray',
    support: 'Permits, church and festival protocols, transport, accommodation, medical support and equipment export.',
    days: 12,
    crew: 5,
  },
]

export const CONFERENCE_CREDITS: Credit[] = [
  {
    year: 2025,
    production: 'Second Africa Climate Summit (ACS2)',
    client: 'Global Green Growth Institute (GGGI)',
    format: 'Conference coverage',
    location: 'Addis Ababa',
    support: 'Accreditation paperwork, filming permits, visa invitation letters, customs and temporary import, convoy routing around road closures, hotels and a production office.',
    crew: 3,
  },
  {
    year: 2025,
    production: 'Second Africa Climate Summit (ACS2)',
    client: 'African Group of Negotiators (AGN)',
    format: 'Conference coverage',
    location: 'Addis Ababa',
    support: 'Accreditation paperwork, off-site filming permits, visa invitation letters, customs for a full broadcast and audio package, and dedicated transport.',
    crew: 4,
  },
  {
    year: 2026,
    production: '5th International Conference on Public Health in Africa (CPHIA 2026)',
    client: 'Bloom Public Health',
    format: 'Conference and field coverage',
    location: 'Addis Ababa and off-site locations',
    support: 'Visa invitation letters, customs, location recce, contributor research and informed consent, and editorial research.',
    crew: 4,
  },
  {
    year: 2026,
    production: '5th International Conference on Public Health in Africa (CPHIA 2026)',
    client: 'Institut Pasteur de Dakar (IPD)',
    format: 'Conference and field coverage',
    location: 'Addis Ababa and off-site locations',
    support: 'Visa invitation letters, customs, location recce, contributor research and informed consent, and editorial research.',
    crew: 2,
  },
]

/** Short names for client lists (broadcasters and organisations), in display order. */
export const CLIENT_NAMES = [
  'Netflix (Spring Films)',
  'NHK Japan',
  'France Télévisions',
  'Keshet / Channel 12',
  'KBS South Korea',
  'Global Green Growth Institute',
  'African Group of Negotiators',
  'Bloom Public Health',
  'Institut Pasteur de Dakar',
]
