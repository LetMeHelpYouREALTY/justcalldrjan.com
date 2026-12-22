/**
 * Published office NAP.
 * Source checked 2026-10-12: heyberkshire.com and searchforhomesvegas.com
 * list this desk as the Google Business Profile match.
 * Client CTA remains (702) 500-1955. Office line is (702) 500-1942.
 */

export const OFFICE = {
  agentName: 'Dr. Jan Duffy',
  brokerage: 'Berkshire Hathaway HomeServices Nevada Properties',
  locality: 'Las Vegas',
  region: 'NV',
  country: 'US',
  license: 'S.0197614.LLC',
  email: 'HomeSales@CallDrDuffy.com',
  ctaPhoneDisplay: '(702) 500-1955',
  ctaPhoneTel: '+17025001955',
  officePhoneDisplay: '(702) 500-1942',
  officePhoneTel: '+17025001942',
  hours: [
    { days: 'Monday–Friday', hours: '9:00 AM – 6:00 PM' },
    { days: 'Saturday', hours: '10:00 AM – 4:00 PM' },
    { days: 'Sunday', hours: 'By appointment' },
  ],
} as const

export const OFFICE_ONE_LINE = `${OFFICE.brokerage}, License ${OFFICE.license}`

export const BOOK_CALL_URL =
  'https://calendly.com/drjanduffy/15min?utm_source=justcalldrjan.com&utm_medium=website&utm_campaign=book-a-call'

export const OFFICE_REVIEWS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${OFFICE.agentName} ${OFFICE.brokerage}`,
)}`

/** Public agent profiles confirmed 2026-10-17. Do not add social URLs that are not verified. */
export const AGENT_PROFILE_URLS = [
  'https://www.bhhsnv.com/real-estate-agent/4986/dr-jan-duffy',
  'https://www.bhhs.com/arizona-properties-california-properties-and-nevada-properties-nv301/las-vegas/dr-jan-duffy/cid-3042332',
] as const
