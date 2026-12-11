export const DEPARTMENTS = [
  { id: 'road', name: 'Road and Infrastructure', ta: 'சாலை மற்றும் உள்கட்டமைப்பு', icon: 'road', blurb: 'Potholes, streetlights, bridges and public works.' },
  { id: 'water', name: 'Water Supply', ta: 'குடிநீர் வழங்கல்', icon: 'water', blurb: 'Drinking water, pipelines and supply disruptions.' },
  { id: 'electric', name: 'Electricity', ta: 'மின்சாரம்', icon: 'bolt', blurb: 'Outages, damaged lines, meters and billing.' },
  { id: 'health', name: 'Public Health', ta: 'பொது சுகாதாரம்', icon: 'health', blurb: 'Clinics, hygiene hazards and disease prevention.' },
  { id: 'sanitation', name: 'Sanitation', ta: 'துப்புரவு', icon: 'sanitation', blurb: 'Waste collection, drainage and public cleanliness.' },
  { id: 'admin', name: 'General Administration', ta: 'பொது நிர்வாகம்', icon: 'admin', blurb: 'Certificates, records and other office services.' },
]
const NAMES = ['R. Karthikeyan','S. Meenakshi','M. Arul Kumar','K. Lakshmi','P. Senthil','D. Revathi','V. Murugan','A. Kavitha','N. Prakash','G. Janani','T. Selvam','B. Anitha']
export const OFFICERS = DEPARTMENTS.flatMap((d, i) =>
  [1, 2].map((n, j) => ({ id: `off-${d.id}-${n}`, name: NAMES[i * 2 + j], dept: d.id, email: `${d.id}${n}@officer.demo`, password: 'officer123' })))
export const deptName = (id, lang = 'en') => { const d = DEPARTMENTS.find(x => x.id === id); return d ? (lang === 'ta' ? d.ta : d.name) : '—' }
