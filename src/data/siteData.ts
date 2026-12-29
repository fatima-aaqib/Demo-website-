import heroImage from '../assets/images/hero_construction_sunset_1798553636417.jpg';
import servicesImage from '../assets/images/services_commercial_exterior_1798553636833.jpg';
import projectRiversideImage from '../assets/images/project_riverside_office_1798553639190.jpg';
import projectOakridgeImage from '../assets/images/project_oakridge_industrial_1798553638671.jpg';
import projectNorthgateImage from '../assets/images/project_northgate_medical_1798553637952.jpg';

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  iconKey: 'building' | 'wrench' | 'layers' | 'hardhat';
  summary: string;
  timeline: string;
  typicalScope: string;
  deliverables: string[];
  projectFit: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  kicker: string;
  title: string;
  titleLineOne: string;
  titleLineTwo: string;
  category: 'Commercial' | 'Industrial' | 'Medical';
  description: string;
  image: string;
  imageAlt: string;
  specs: {
    type: string;
    scope: string;
    location: string;
    size: string;
    duration: string;
    completed: string;
  };
  challenge: string;
  outcome: string;
  highlights: string[];
}

export const HERO_IMAGE = heroImage;
export const SERVICES_IMAGE = servicesImage;

export const SERVICES: ServiceItem[] = [
  {
    id: 'new-construction',
    title: 'New Construction',
    shortTitle: 'New Construction',
    iconKey: 'building',
    summary:
      'Ground-up commercial offices, industrial facilities, and mixed-use buildings delivered from site clearing and structural steel through final occupancy.',
    timeline: '8–22 months',
    typicalScope: '15,000 – 180,000 sq ft',
    deliverables: [
      'Sitework, grading & deep foundations',
      'Structural steel, tilt-up & concrete framing',
      'Building envelope, curtain wall & roofing',
      'Full MEP coordination & commissioning',
    ],
    projectFit: 'Developers, owner-operators, and industrial logistics groups.',
  },
  {
    id: 'renovations-buildouts',
    title: 'Renovations & Buildouts',
    shortTitle: 'Renovations & Buildouts',
    iconKey: 'wrench',
    summary:
      'Full interior transformations and structural adaptive reuse that turn raw shells or dated footprints into modern, high-performing workplaces.',
    timeline: '10–24 weeks',
    typicalScope: '5,000 – 65,000 sq ft',
    deliverables: [
      'Selective demolition & structural reinforcement',
      'Architectural glazing & custom millwork',
      'Exposed concrete, wood slat & acoustic ceilings',
      'Phased execution in active buildings',
    ],
    projectFit: 'Corporate headquarters, creative studios, and commercial landlords.',
  },
  {
    id: 'tenant-improvements',
    title: 'Tenant Improvements',
    shortTitle: 'Tenant Improvements',
    iconKey: 'layers',
    summary:
      'Schedule-driven interior fit-outs built to align with lease milestones, brand specifications, and local commercial building codes.',
    timeline: '6–16 weeks',
    typicalScope: '2,500 – 40,000 sq ft',
    deliverables: [
      'Fast-track permitting & landlord coordination',
      'Partition walls, lighting & finish packages',
      'Breakrooms, boardrooms & reception suites',
      'Open-book pricing & milestone tracking',
    ],
    projectFit: 'Commercial brokers, multi-tenant offices, and healthcare suites.',
  },
  {
    id: 'facility-upgrades',
    title: 'Facility Upgrades',
    shortTitle: 'Facility Upgrades',
    iconKey: 'hardhat',
    summary:
      'Targeted capital improvements to mechanical systems, power distribution, loading infrastructure, and exterior envelopes with minimal downtime.',
    timeline: '4–14 weeks',
    typicalScope: 'Targeted systems & envelope',
    deliverables: [
      'HVAC, electrical & standby power retrofits',
      'Loading dock, slab & crane-bay enhancements',
      'Facade panel replacement & energy glazing',
      'After-hours scheduling for zero disruption',
    ],
    projectFit: 'Active warehouses, medical clinics, and commercial asset managers.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'riverside-office-buildout',
    indexLabel: '01',
    kicker: 'Completed Project',
    title: 'Riverside Office Buildout',
    titleLineOne: 'Riverside Office',
    titleLineTwo: 'Buildout',
    category: 'Commercial',
    description:
      'A full interior buildout that transformed a raw commercial space into a modern, functional office environment.',
    image: projectRiversideImage,
    imageAlt:
      'Riverside Office Buildout featuring warm wood-slat ceiling, black steel-framed glass conference room, raw concrete column, and lounge area',
    specs: {
      type: 'Commercial',
      scope: 'Interior buildout',
      location: 'Riverside',
      size: '24,500 sq ft',
      duration: '18 weeks',
      completed: '2026',
    },
    challenge:
      'Converting a vacant concrete shell with tight acoustic requirements into a bright multi-department headquarters without obscuring the structural character of the original building.',
    outcome:
      'Delivered six days ahead of lease commencement with custom steel-mullion glazing, white oak acoustic slat ceilings, and integrated mechanical zones concealed behind the soffit.',
    highlights: [
      'Full-height acoustic steel-framed glass conference enclosure',
      'Custom white oak slat ceiling with matte black dome pendants',
      'Polished exposed concrete floors and preserved raw columns',
      'Mezzanine structural steel stair and client lounge buildout',
    ],
  },
  {
    id: 'oakridge-logistics-center',
    indexLabel: '02',
    kicker: 'Completed Project',
    title: 'Oakridge Logistics Center',
    titleLineOne: 'Oakridge Logistics',
    titleLineTwo: 'Center',
    category: 'Industrial',
    description:
      'Ground-up industrial distribution headquarters combining heavy-duty tilt-up concrete construction with an executive two-story glass office wing.',
    image: projectOakridgeImage,
    imageAlt:
      'Oakridge Logistics Center exterior showing dark charcoal concrete tilt-up panels, steel canopy, loading docks, and illuminated glass office corner at dusk',
    specs: {
      type: 'Industrial',
      scope: 'New construction',
      location: 'Oakridge Park',
      size: '92,000 sq ft',
      duration: '11 months',
      completed: '2025',
    },
    challenge:
      'Sequencing 36-foot clear-height tilt-up panels and reinforced truck-apron paving through a wet winter window while maintaining a firm operational launch date.',
    outcome:
      'Completed zero lost-time safety incidents and $180K under contingency allowance, equipping the client with 12 recessed loading bays and a daylight-filled operations office.',
    highlights: [
      'Architectural charcoal tilt-up concrete wall panels',
      'Cantilevered structural steel canopy over 12 loading docks',
      'Two-story curtain wall corner office with warm LED lighting',
      'Heavy-duty reinforced concrete apron and native stormwater swales',
    ],
  },
  {
    id: 'northgate-medical-pavilion',
    indexLabel: '03',
    kicker: 'Completed Project',
    title: 'Northgate Medical Pavilion',
    titleLineOne: 'Northgate Medical',
    titleLineTwo: 'Pavilion',
    category: 'Medical',
    description:
      'A calm, code-compliant outpatient clinic lobby and patient suite buildout balancing clinical precision with warm architectural finishes.',
    image: projectNorthgateImage,
    imageAlt:
      'Northgate Medical Pavilion interior lobby with warm oak slat ceiling, dark honed limestone reception counter, black steel glass partitions, and daylight windows',
    specs: {
      type: 'Commercial',
      scope: 'Tenant improvement',
      location: 'Northgate District',
      size: '16,800 sq ft',
      duration: '14 weeks',
      completed: '2025',
    },
    challenge:
      'Upgrading hospital-grade ventilation, redundant power, and HIPAA-compliant sound isolation inside an occupied mixed-use commercial building.',
    outcome:
      'Passed state health inspection on first walkthrough and delivered a serene reception pavilion that reduced perceived patient wait stress.',
    highlights: [
      'Honed dark limestone reception desk with warm recessed lighting',
      'Acoustic oak ceiling baffles tuned for speech privacy',
      'Fluted glass and blackened steel privacy partitions',
      'Dedicated medical HVAC zoning and isolated backup circuits',
    ],
  },
];

export const COMPANY_METRICS = [
  { value: '24', label: 'Years delivering commercial & industrial builds' },
  { value: '180+', label: 'Completed ground-up & interior projects' },
  { value: '98%', label: 'Projects turned over on or ahead of schedule' },
  { value: '0.62', label: 'EMR safety rating (38% below industry avg.)' },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Preconstruction & Estimating',
    description:
      'Detailed constructability reviews, open-book budgeting, and value engineering before a single permit is pulled so surprises never hit the field.',
  },
  {
    number: '02',
    title: 'Field Supervision & Trades',
    description:
      'Dedicated on-site superintendents coordinate vetted trade partners, weekly owner walk-throughs, and strict jobsite safety protocols.',
  },
  {
    number: '03',
    title: 'Closeout & Commissioning',
    description:
      'Thorough MEP testing, punch-list completion prior to move-in, and complete as-built documentation for long-term facility operation.',
  },
];

export const CONTACT_INFO = {
  phone: '(555) 284-1940',
  email: 'bids@groveandgauge.com',
  addressLineOne: '410 Mercer Avenue, Suite 300',
  addressLineTwo: 'Riverside, WA 98109',
  hours: 'Mon – Fri · 7:00 AM – 5:30 PM',
  license: 'General Contractor Lic. #GROVEGC-88412',
};
