export interface CityLocation {
  slug: string
  city: string
  state: string
  regionNote: string
  nearbyAreas: string[]
  quickAnswer: string
  description: string
  operatingHours: string
  bikeTypes: string[]
  nearbyCitySlugs: string[]
  faqs: { q: string; a: string }[]
  lastModified: string
}

export const LOCATIONS_LIST: CityLocation[] = [
  {
    slug: 'delhi',
    city: 'Delhi',
    state: 'Delhi',
    regionNote: 'National Capital Territory & NCR',
    nearbyAreas: ['South Delhi', 'West Delhi', 'East Delhi', 'Rohini', 'Dwarka'],
    quickAnswer:
      'BikeScrap provides bike scrap valuation, doorstep pickup coordination, and responsible recycling across Delhi for old, damaged, end-of-life (15+ years), and non-running motorcycles and scooters.',
    description:
      'BikeScrap provides bike scrapping and scrap value estimation services in Delhi. Whether your bike is old, damaged or non-running, get an estimated scrap value and request pickup from your location in Delhi.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged motorcycles', 'Scooters', 'Electric two-wheelers'],
    nearbyCitySlugs: ['noida', 'gurgaon', 'haridwar'],
    faqs: [
      {
        q: 'Do you pick up bikes from all areas of Delhi?',
        a: 'We provide pickup support across many areas of Delhi including South, West, East, and North Delhi, Dwarka, and Rohini. Contact us with your specific locality to confirm slot availability.',
      },
      {
        q: 'What is the estimated scrap value of a bike in Delhi?',
        a: 'Values depend on bike weight, condition, and prevailing Delhi scrap metal rates. Typical commuter bikes often estimate between ₹5,000 and ₹14,000 depending on condition; use our calculator for a tailored range.',
      },
      {
        q: 'Can I scrap a 15-year-old petrol bike in Delhi?',
        a: 'Yes. End-of-life and over-age two-wheelers can be submitted for valuation and responsible dismantling with standard ownership documentation.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    regionNote: 'Mumbai Metropolitan Region',
    nearbyAreas: ['Andheri', 'Bandra', 'Borivali', 'Thane', 'Navi Mumbai'],
    quickAnswer:
      'In Mumbai, BikeScrap helps two-wheeler owners estimate scrap value online and arrange pickup for rusted, flood-affected, non-running, or old bikes and scooters across major suburbs.',
    description:
      'BikeScrap offers bike scrapping services in Mumbai and surrounding areas. Get an estimated scrap value for your old or damaged motorcycle or scooter in Mumbai.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters', 'Electric scooters'],
    nearbyCitySlugs: ['pune', 'surat', 'ahmedabad'],
    faqs: [
      {
        q: 'Do you cover areas like Thane and Navi Mumbai?',
        a: 'Yes, pickup coordination is available across Mumbai suburbs as well as Thane and Navi Mumbai subject to scheduling availability. Share your pin code when booking.',
      },
      {
        q: 'How is scrap value calculated in Mumbai?',
        a: 'Scrap value is based on bike kerb weight, material recovery (steel and aluminium), condition, and local Mumbai scrap rates. Use our calculator for an instant indicative range.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'bangalore',
    city: 'Bangalore',
    state: 'Karnataka',
    regionNote: 'Bengaluru Urban & Peripheral Zones',
    nearbyAreas: ['Whitefield', 'Koramangala', 'Indiranagar', 'Yelahanka', 'Electronic City'],
    quickAnswer:
      'Bangalore bike and scooter owners can calculate an instant indicative scrap value on BikeScrap and schedule pickup for unused, non-starting, or damaged two-wheelers.',
    description:
      'BikeScrap provides bike scrapping services in Bangalore. Get an estimated scrap value for your old motorcycle or scooter in Bangalore.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters', 'Electric two-wheelers'],
    nearbyCitySlugs: ['chennai', 'hyderabad', 'pune'],
    faqs: [
      {
        q: 'Do you serve all areas in Bangalore?',
        a: 'We serve most residential and commercial zones across Bangalore including Whitefield, Indiranagar, Koramangala, Yelahanka, and Electronic City. Contact us with your locality to confirm.',
      },
      {
        q: 'Do you accept electric scooters in Bangalore?',
        a: 'Yes, electric two-wheelers are accepted, with special handling for battery units during dismantling and recycling.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    regionNote: 'Pune & Pimpri-Chinchwad Region',
    nearbyAreas: ['Kothrud', 'Hinjewadi', 'Wakad', 'Hadapsar', 'Pimpri-Chinchwad'],
    quickAnswer:
      'BikeScrap supports Pune and Pimpri-Chinchwad riders with free online two-wheeler scrap estimates, inspection coordination, and pickup for running or non-running bikes.',
    description:
      'BikeScrap provides bike scrapping and pickup services in Pune. Old, damaged, or non-running motorcycles and scooters accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    nearbyCitySlugs: ['mumbai', 'hyderabad', 'ahmedabad'],
    faqs: [
      {
        q: 'Do you serve Pimpri-Chinchwad?',
        a: 'Yes, we cover major areas of Pune and Pimpri-Chinchwad subject to pickup slot availability. Share your area when submitting an inquiry.',
      },
      {
        q: 'What documents should I keep ready in Pune?',
        a: 'Keep your Registration Certificate (RC), valid photo ID, and a bank/financier NOC if the bike had an active loan.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    regionNote: 'Greater Hyderabad & Secunderabad',
    nearbyAreas: ['Madhapur', 'Gachibowli', 'Kukatpally', 'Secunderabad', 'LB Nagar'],
    quickAnswer:
      'Across Hyderabad and Secunderabad, BikeScrap provides online scrap valuation and doorstep pickup coordination for old, accident-damaged, and non-running two-wheelers.',
    description:
      'BikeScrap offers bike scrapping services in Hyderabad and Secunderabad. Motorcycles and scooters of all conditions accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    nearbyCitySlugs: ['bangalore', 'pune', 'chennai'],
    faqs: [
      {
        q: 'Do you cover Secunderabad as well as Hyderabad?',
        a: 'Yes, pickup coordination covers Greater Hyderabad including Secunderabad, Gachibowli, Madhapur, and Kukatpally. Contact us to confirm your exact location.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    regionNote: 'Greater Chennai Corporation Area',
    nearbyAreas: ['Anna Nagar', 'Velachery', 'Adyar', 'Tambaram', 'OMR'],
    quickAnswer:
      'BikeScrap helps Chennai owners turn coastal-corroded, old, or non-starting motorcycles and scooters into fair scrap value with transparent inspection and pickup support.',
    description:
      'BikeScrap provides bike scrap valuation and pickup support in Chennai, Tamil Nadu. Get an estimated scrap value for old, rusted, damaged or non-running motorcycles and scooters.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Rusted or coastal-corroded bikes', 'Non-running bikes', 'Scooters', 'Electric two-wheelers'],
    nearbyCitySlugs: ['bangalore', 'hyderabad'],
    faqs: [
      {
        q: 'Are rusted or coastal-damaged bikes accepted in Chennai?',
        a: 'Yes. Corrosion and rust are common in coastal climates and are factored into the condition assessment during physical inspection.',
      },
      {
        q: 'Which areas of Chennai are covered?',
        a: 'Service inquiries are supported across central and suburban Chennai including Anna Nagar, Velachery, Adyar, Tambaram, and OMR.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'haridwar',
    city: 'Haridwar',
    state: 'Uttarakhand',
    regionNote: 'Haridwar District & Surrounding Towns',
    nearbyAreas: ['Jwalapur', 'SIDCUL', 'BHEL Ranipur', 'Kankhal', 'Bahadrabad'],
    quickAnswer:
      'In Haridwar, BikeScrap offers instant scrap value estimates and pickup assistance for old, non-running, and damaged motorcycles and scooters across city and industrial zones.',
    description:
      'BikeScrap provides bike scrapping and scrap value services in Haridwar, Uttarakhand. Old, non-running or damaged motorcycles and scooters accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged motorcycles', 'Old scooters'],
    nearbyCitySlugs: ['roorkee', 'rishikesh', 'dehradun'],
    faqs: [
      {
        q: 'Do you cover nearby areas like Roorkee and SIDCUL?',
        a: 'Yes, we serve Haridwar, SIDCUL, BHEL Ranipur, and nearby Roorkee and Rishikesh corridors. Contact us to confirm scheduling.',
      },
      {
        q: 'What bikes do you accept in Haridwar?',
        a: 'All two-wheelers — commuter motorcycles, cruisers, gearless scooters, and non-running or damaged bikes.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'dehradun',
    city: 'Dehradun',
    state: 'Uttarakhand',
    regionNote: 'Dehradun Valley Region',
    nearbyAreas: ['Rajpur Road', 'Prem Nagar', 'Clement Town', 'Dalanwala', 'Vikasnagar'],
    quickAnswer:
      'Dehradun bike and scooter owners can use BikeScrap to estimate scrap value in under two minutes and book pickup for old or immobile two-wheelers.',
    description:
      'BikeScrap provides bike scrapping services in Dehradun. Get an estimated scrap value for your old, damaged or non-running motorcycle or scooter.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged motorcycles', 'Old scooters'],
    nearbyCitySlugs: ['rishikesh', 'haridwar', 'roorkee'],
    faqs: [
      {
        q: 'Do you cover Rishikesh and nearby areas from Dehradun?',
        a: 'Yes, Rishikesh and neighbouring valley areas are supported depending on schedule availability. Contact us to confirm your locality.',
      },
      {
        q: 'How does bike scrap pickup work in Dehradun?',
        a: 'Use our calculator or contact form to request a pickup. Our team coordinates a convenient inspection and pickup date.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'noida',
    city: 'Noida',
    state: 'Uttar Pradesh',
    regionNote: 'Noida, Noida Extension & Greater Noida',
    nearbyAreas: ['Sector 18', 'Sector 62', 'Noida Extension', 'Greater Noida', 'Expressway'],
    quickAnswer:
      'BikeScrap assists Noida and Greater Noida residents with instant bike scrap estimation, on-site inspection, and pickup for old, damaged, or non-running two-wheelers.',
    description:
      'BikeScrap offers bike scrapping and pickup services in Noida, Uttar Pradesh. All bike conditions accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    nearbyCitySlugs: ['delhi', 'gurgaon'],
    faqs: [
      {
        q: 'Do you cover Greater Noida and Noida Extension?',
        a: 'Yes, Noida sectors, Noida Extension, and Greater Noida are covered subject to daily pickup routing.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'gurgaon',
    city: 'Gurgaon',
    state: 'Haryana',
    regionNote: 'Gurugram & Sohna Road Corridor',
    nearbyAreas: ['DLF Phase 1–5', 'Sohna Road', 'Golf Course Road', 'MG Road', 'Manesar'],
    quickAnswer:
      'In Gurgaon (Gurugram), BikeScrap provides transparent scrap value estimates and scheduled pickup for old, unused, or accident-damaged motorcycles and scooters.',
    description:
      'BikeScrap provides bike scrapping and scrap valuation services in Gurgaon (Gurugram), Haryana. Get an estimated value and request pickup for old or non-running bikes.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters', 'Electric two-wheelers'],
    nearbyCitySlugs: ['delhi', 'noida'],
    faqs: [
      {
        q: 'Do you pick up bikes from DLF phases, Sohna Road, and Manesar?',
        a: 'Yes, pickup coordination is available across Gurugram sectors, DLF phases, Sohna Road, and nearby Manesar industrial areas.',
      },
      {
        q: 'Do I need to bring my bike to a scrapyard in Gurgaon?',
        a: 'No. If pickup is available in your sector, our team coordinates doorstep inspection and loading—even for non-running bikes.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'ahmedabad',
    city: 'Ahmedabad',
    state: 'Gujarat',
    regionNote: 'Ahmedabad & Gandhinagar Corridor',
    nearbyAreas: ['SG Highway', 'Navrangpura', 'Satellite', 'Maninagar', 'Bopal'],
    quickAnswer:
      'Ahmedabad two-wheeler owners can calculate scrap estimates online with BikeScrap and arrange pickup for old, damaged, or non-functional motorcycles and scooters.',
    description:
      'BikeScrap offers bike scrapping and scrap value estimation in Ahmedabad, Gujarat. Calculate your two-wheeler scrap estimate and request doorstep pickup.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged motorcycles', 'Scooters'],
    nearbyCitySlugs: ['surat', 'jaipur', 'mumbai'],
    faqs: [
      {
        q: 'Which areas of Ahmedabad do you serve?',
        a: 'We support pickup inquiries across West and East Ahmedabad including SG Highway, Satellite, Navrangpura, Bopal, and Maninagar.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    regionNote: 'Jaipur Urban & Industrial Areas',
    nearbyAreas: ['Malviya Nagar', 'Vaishali Nagar', 'Mansarovar', 'Jagatpura', 'Sitapura'],
    quickAnswer:
      'BikeScrap helps Jaipur riders check indicative scrap rates and coordinate doorstep pickup and recycling for old or non-running motorcycles and scooters.',
    description:
      'BikeScrap provides bike scrapping and valuation services in Jaipur, Rajasthan. Get a quick estimate and schedule inspection for old or damaged two-wheelers.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    nearbyCitySlugs: ['delhi', 'gurgaon', 'ahmedabad'],
    faqs: [
      {
        q: 'Can I scrap an old bike without starting it in Jaipur?',
        a: 'Yes, non-running bikes are accepted in Jaipur. Mention the bike condition while booking so appropriate transport is arranged.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'lucknow',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    regionNote: 'Lucknow Municipal & Urban Zones',
    nearbyAreas: ['Gomti Nagar', 'Alambagh', 'Indira Nagar', 'Hazratganj', 'Aliganj'],
    quickAnswer:
      'In Lucknow, BikeScrap provides online two-wheeler scrap estimates and pickup coordination for old commuter bikes, scooters, and accident-damaged motorcycles.',
    description:
      'BikeScrap offers bike scrapping and scrap estimation services in Lucknow, Uttar Pradesh. Old, damaged, and non-running motorcycles and scooters accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    nearbyCitySlugs: ['delhi', 'noida'],
    faqs: [
      {
        q: 'Do you serve Gomti Nagar, Alambagh, and Indira Nagar in Lucknow?',
        a: 'Yes, pickup requests across major Lucknow localities including Gomti Nagar, Indira Nagar, Aliganj, and Alambagh are supported.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'kolkata',
    city: 'Kolkata',
    state: 'West Bengal',
    regionNote: 'Kolkata Metropolitan Area',
    nearbyAreas: ['Salt Lake', 'New Town', 'Behala', 'Garia', 'Howrah'],
    quickAnswer:
      'BikeScrap assists Kolkata motorcycle and scooter owners with free online scrap valuation, inspection scheduling, and responsible recycling across major neighbourhoods.',
    description:
      'BikeScrap provides bike scrap valuation and pickup support in Kolkata, West Bengal. All two-wheeler makes and conditions accepted for responsible recycling.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    nearbyCitySlugs: ['lucknow', 'hyderabad'],
    faqs: [
      {
        q: 'Do you cover Salt Lake, New Town, and Howrah?',
        a: 'Yes, inquiries from Kolkata city as well as Salt Lake, New Town, Behala, and Howrah are supported subject to pickup slot availability.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'surat',
    city: 'Surat',
    state: 'Gujarat',
    regionNote: 'Surat City & Industrial Belt',
    nearbyAreas: ['Adajan', 'Vesu', 'Varachha', 'Katargam', 'Udhna'],
    quickAnswer:
      'In Surat, BikeScrap offers fast online scrap value estimation and pickup coordination for unused, damaged, or non-running bikes and scooters.',
    description:
      'BikeScrap provides bike scrapping and valuation services in Surat, Gujarat. Get an indicative scrap value for your old motorcycle or scooter.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    nearbyCitySlugs: ['ahmedabad', 'mumbai'],
    faqs: [
      {
        q: 'How long does bike scrap pickup take in Surat?',
        a: 'Once you submit your details and confirm pickup availability, coordination typically takes 24 to 48 hours depending on your area in Surat.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'rishikesh',
    city: 'Rishikesh',
    state: 'Uttarakhand',
    regionNote: 'Rishikesh & Surrounding Foothills',
    nearbyAreas: ['Tapovan', 'Laxman Jhula', 'AIIMS Road', 'Shyampur', 'Muni Ki Reti'],
    quickAnswer:
      'BikeScrap supports Rishikesh residents with online two-wheeler scrap valuation and coordinated pickup for old, non-running, or damaged motorcycles and scooters.',
    description:
      'BikeScrap offers bike scrapping and scrap value estimation in Rishikesh, Uttarakhand. Old, damaged, and non-functional two-wheelers accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Old scooters'],
    nearbyCitySlugs: ['dehradun', 'haridwar', 'roorkee'],
    faqs: [
      {
        q: 'Can you pick up a non-running bike from Rishikesh?',
        a: 'Yes, we coordinate pickup from Rishikesh and nearby Haridwar/Dehradun corridors. Share your exact location when submitting your inquiry.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'roorkee',
    city: 'Roorkee',
    state: 'Uttarakhand',
    regionNote: 'Roorkee & Haridwar District',
    nearbyAreas: ['Civil Lines', 'IIT Roorkee Area', 'Malviya Chowk', 'Ramnagar', 'Manglaur'],
    quickAnswer:
      'Roorkee two-wheeler owners can estimate their old or broken bike scrap value on BikeScrap and request doorstep pickup across Civil Lines and nearby areas.',
    description:
      'BikeScrap provides bike scrapping services in Roorkee, Uttarakhand. Get an estimated scrap value for your old, damaged or non-running motorcycle or scooter.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Old scooters'],
    nearbyCitySlugs: ['haridwar', 'dehradun', 'rishikesh'],
    faqs: [
      {
        q: 'Do you serve student and residential areas near IIT Roorkee?',
        a: 'Yes, pickup coordination is available across Civil Lines, IIT Roorkee surroundings, Ramnagar, and nearby localities.',
      },
    ],
    lastModified: '2026-12-16',
  },
  {
    slug: 'chandigarh',
    city: 'Chandigarh',
    state: 'Chandigarh',
    regionNote: 'Chandigarh Tricity (Mohali & Panchkula)',
    nearbyAreas: ['Sector 17', 'Sector 22', 'Sector 35', 'Mohali', 'Panchkula'],
    quickAnswer:
      'In Chandigarh, Mohali, and Panchkula, BikeScrap offers instant scrap value estimation and transparent pickup support for old, over-age, and non-running two-wheelers.',
    description:
      'BikeScrap provides bike scrapping and valuation services in Chandigarh Tricity. Old, damaged, or non-running motorcycles and scooters accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters', 'Electric two-wheelers'],
    nearbyCitySlugs: ['delhi', 'dehradun'],
    faqs: [
      {
        q: 'Do you cover Mohali and Panchkula along with Chandigarh?',
        a: 'Yes, inquiries across Chandigarh sectors as well as Mohali and Panchkula are supported subject to pickup slot availability.',
      },
    ],
    lastModified: '2026-12-16',
  },
]

export const CITY_BY_SLUG: Record<string, CityLocation> = Object.fromEntries(
  LOCATIONS_LIST.map((loc) => [loc.slug, loc])
)

export const VALID_CITY_SLUGS = LOCATIONS_LIST.map((loc) => loc.slug)

export function getCityBySlug(slug: string): CityLocation | null {
  return CITY_BY_SLUG[slug] || null
}
