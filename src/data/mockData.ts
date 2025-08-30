// Mock data for hydrogen ecosystem

export interface HydrogenSite {
  id: string;
  name: string;
  type: 'renewable' | 'storage' | 'demand' | 'pipeline';
  lat: number;
  lng: number;
  capacity?: string;
  status: 'operational' | 'planned' | 'construction';
  url?: string; // <-- New URL field
  details: {
    description: string;
    operator: string;
    yearBuilt?: number;
    technology?: string;
    energySource?: string;
    outputCapacity?: string;
    storageCapacity?: string;
    demandType?: string;
  };
}

export const mockHydrogenSites: HydrogenSite[] = [
  // Renewable Energy Sites
  {
    id: 'ren-001',
    name: 'WindH2 Production Facility',
    type: 'renewable',
    lat: 37.7749,
    lng: -122.4194,
    capacity: '150 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Jaisalmer,+Rajasthan+345001/@26.9025577,70.8897835,3231m/data=!3m1!1e3!4m6!3m5!1s0x3947bc28aa1b396b:0xf5ef9bd660d66ee3!8m2!3d26.9157487!4d70.9083443!16zL20vMDQ3a3hf!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Large-scale wind-powered hydrogen production facility using advanced electrolysis technology.',
      operator: 'Green Energy Corp',
      yearBuilt: 2022,
      technology: 'PEM Electrolysis',
      energySource: 'Wind',
      outputCapacity: '150 MW'
    }
  },
  {
    id: 'ren-002',
    name: 'Solar Valley H2 Plant',
    type: 'renewable',
    lat: 34.0522,
    lng: -118.2437,
    capacity: '200 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Jamsar+Rd,+Bherookheera,+Rajasthan+334001/@28.2389836,73.2978091,709m/data=!3m2!1e3!4b1!4m9!1m2!2m1!1sBikaner,+Rajasthan+%E2%80%93+Strong+solar+resource+region!3m5!1s0x393fd1b558817557:0x89ff8ba16e9232e9!8m2!3d28.238979!4d73.30268!16s%2Fg%2F11mvnmdbst!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Solar-powered hydrogen production with integrated battery storage for continuous operation.',
      operator: 'SolarTech Industries',
      yearBuilt: 2023,
      technology: 'Alkaline Electrolysis',
      energySource: 'Solar',
      outputCapacity: '200 MW'
    }
  },
  {
    id: 'ren-003',
    name: 'Coastal Wind H2 Hub',
    type: 'renewable',
    lat: 40.7128,
    lng: -74.0060,
    capacity: '300 MW',
    status: 'construction',
    url: 'https://www.google.com/maps/place/Barmer+rural,+Rajasthan+344001/@25.7417235,71.3294359,5803m/data=!3m2!1e3!4b1!4m6!3m5!1s0x394430119016ad63:0x68e42fe1002d858d!8m2!3d25.7436556!4d71.3675927!16s%2Fg%2F12hv9wtk2!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Offshore wind-powered hydrogen production hub with direct pipeline connections.',
      operator: 'Atlantic Energy Solutions',
      technology: 'PEM Electrolysis',
      energySource: 'Offshore Wind',
      outputCapacity: '300 MW'
    }
  },
  {
    id: 'ren-004',
    name: 'SolarH2 Plant Beta',
    type: 'renewable',
    lat: 40.7128,
    lng: -74.006,
    capacity: '80 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Pavagada,+Karnataka+561202/@14.1004425,77.266866,655m/data=!3m1!1e3!4m6!3m5!1s0x3bb1037d5fc98a13:0xc0b4bf624a56c74e!8m2!3d14.1030998!4d77.2807423!16zL20vMGY1enNr!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Medium-scale solar-powered hydrogen plant with smart energy management.',
      operator: 'BrightSun Hydrogen',
      yearBuilt: 2023,
      technology: 'PEM Electrolysis',
      energySource: 'Solar',
      outputCapacity: '80 MW'
    }
  },
  {
    id: 'ren-005',
    name: 'HydroH2 Facility Delta',
    type: 'renewable',
    lat: 47.6062,
    lng: -122.3321,
    capacity: '200 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Kalaburagi,+Karnataka/@17.3306473,76.7471858,6150m/data=!3m1!1e3!4m6!3m5!1s0x3bc8c7455b824e57:0x44cbe3366957ed9f!8m2!3d17.329731!4d76.8342957!16zL20vMDE0Z3N3!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Hydroelectric-powered hydrogen production plant using advanced electrolysis.',
      operator: 'HydroGreen Energy',
      yearBuilt: 2019,
      technology: 'Alkaline Electrolysis',
      energySource: 'Hydro',
      outputCapacity: '200 MW'
    }
  },
  {
    id: 'ren-006',
    name: 'WindH2 Plant Charlie',
    type: 'renewable',
    lat: 39.7392,
    lng: -104.9903,
    capacity: '90 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/2,+Lakshmi+Nagar,+Anantapur,+Andhra+Pradesh+515001/@14.6781719,77.5903523,780m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x3bb14ac2e6404f37:0xb810d064e2ce70e8!2sAnantapur,+Andhra+Pradesh!3b1!8m2!3d14.6824455!4d77.6017089!16zL20vMDNnbDcy!3m5!1s0x3bb14ac15ee9792f:0x713f67283932bed4!8m2!3d14.678098!4d77.5904179!16s%2Fg%2F11b8y6xc50!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Community-scale wind hydrogen production with grid integration.',
      operator: 'WindTech Hydrogen',
      yearBuilt: 2022,
      technology: 'PEM Electrolysis',
      energySource: 'Wind',
      outputCapacity: '90 MW'
    }
  },
  {
    id: 'ren-007',
    name: 'SolarH2 Plant Gamma',
    type: 'renewable',
    lat: 32.7157,
    lng: -117.1611,
    capacity: '110 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Bekar+Katta,+Badi+Beedh,+Kurnool,+Andhra+Pradesh+518001/@15.8204491,78.0535737,776m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x3bb5ddf506b7c6c9:0x19a7ac74f858d6f2!2sKurnool,+Andhra+Pradesh!3b1!8m2!3d15.8281257!4d78.0372792!16zL20vMDQwbjA0!3m5!1s0x3bb5dd88a97cfb65:0xbfed015d4ecc4d32!8m2!3d15.8204491!4d78.0535737!16s%2Fg%2F11g644fknp!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Large-scale solar hydrogen facility with battery storage integration.',
      operator: 'SolarHydro Ltd',
      yearBuilt: 2021,
      technology: 'Alkaline Electrolysis',
      energySource: 'Solar',
      outputCapacity: '110 MW'
    }
  },
  {
    id: 'ren-008',
    name: 'HydroH2 Facility Echo',
    type: 'renewable',
    lat: 45.5152,
    lng: -122.6784,
    capacity: '180 MW',
    status: 'operational',
    url: 'http://google.com/maps/place/Vedurupavuluru,+Andhra+Pradesh/@16.5303799,80.6880335,9076m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3a35eff9482d944b:0x939b7e84ab4a0265!2sVijayawada,+Andhra+Pradesh!3b1!8m2!3d16.5061743!4d80.6480153!16zL20vMDM4NWs3!3m5!1s0x3a35e37fe639e6ff:0xf4de3f35a4857b1b!8m2!3d16.5517865!4d80.7310524!16s%2Fg%2F121rvnzb!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Hydroelectric-powered hydrogen production facility for industrial use.',
      operator: 'RiverFlow Energy',
      yearBuilt: 2020,
      technology: 'PEM Electrolysis',
      energySource: 'Hydro',
      outputCapacity: '180 MW'
    }
  },
  {
    id: 'ren-009',
    name: 'WindH2 Plant Delta',
    type: 'renewable',
    lat: 29.7604,
    lng: -95.3698,
    capacity: '130 MW',
    status: 'operational',
    url: 'http://google.com/maps/place/Naduvakurichi,+Tamil+Nadu/@8.7371414,77.7756352,6377m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3b0411625053c519:0xad791b361b359a4d!2sTirunelveli,+Tamil+Nadu!3b1!8m2!3d8.715018!4d77.765628!16zL20vMDQ4aGhz!3m5!1s0x3b040e892654c341:0x504d49a0245a9304!8m2!3d8.7446315!4d77.8081252!16s%2Fg%2F1pxxxh5vb!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Wind-powered hydrogen production plant for regional distribution.',
      operator: 'WindForce Hydrogen',
      yearBuilt: 2023,
      technology: 'PEM Electrolysis',
      energySource: 'Wind',
      outputCapacity: '130 MW'
    }
  },
  {
    id: 'ren-010',
    name: 'SolarH2 Plant Delta',
    type: 'renewable',
    lat: 25.7617,
    lng: -80.1918,
    capacity: '95 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Bekar+Katta,+Badi+Beedh,+Kurnool,+Andhra+Pradesh+518001/@15.8204491,78.0535737,776m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x3bb5ddf506b7c6c9:0x19a7ac74f858d6f2!2sKurnool,+Andhra+Pradesh!3b1!8m2!3d15.8281257!4d78.0372792!16zL20vMDQwbjA0!3m5!1s0x3bb5dd88a97cfb65:0xbfed015d4ecc4d32!8m2!3d15.8204491!4d78.0535737!16s%2Fg%2F11g644fknp!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Solar hydrogen plant optimized for peak solar hours production.',
      operator: 'SunHydrogen Corp',
      yearBuilt: 2022,
      technology: 'PEM Electrolysis',
      energySource: 'Solar',
      outputCapacity: '95 MW'
    }
  },
  {
    id: 'ren-011',
    name: 'HydroH2 Facility Foxtrot',
    type: 'renewable',
    lat: 41.8781,
    lng: -87.6298,
    capacity: '170 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Barmer+rural,+Rajasthan+344001/@25.7417235,71.3294359,5803m/data=!3m2!1e3!4b1!4m6!3m5!1s0x394430119016ad63:0x68e42fe1002d858d!8m2!3d25.7436556!4d71.3675927!16s%2Fg%2F12hv9wtk2!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Hydroelectric hydrogen facility supplying industrial clients.',
      operator: 'H2River Energy',
      yearBuilt: 2021,
      technology: 'Alkaline Electrolysis',
      energySource: 'Hydro',
      outputCapacity: '170 MW'
    }
  },
  {
    id: 'ren-012',
    name: 'WindH2 Plant Echo',
    type: 'renewable',
    lat: 33.4484,
    lng: -112.074,
    capacity: '140 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Kalaburagi,+Karnataka/@17.3306473,76.7471858,6150m/data=!3m1!1e3!4m6!3m5!1s0x3bc8c7455b824e57:0x44cbe3366957ed9f!8m2!3d17.329731!4d76.8342957!16zL20vMDE0Z3N3!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Wind hydrogen plant integrated with nearby solar generation.',
      operator: 'EcoWind Solutions',
      yearBuilt: 2020,
      technology: 'PEM Electrolysis',
      energySource: 'Wind',
      outputCapacity: '140 MW'
    }
  },
  {
    id: 'ren-013',
    name: 'SolarH2 Plant Epsilon',
    type: 'renewable',
    lat: 39.9526,
    lng: -75.1652,
    capacity: '105 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Pavagada,+Karnataka+561202/@14.1004425,77.266866,655m/data=!3m1!1e3!4m6!3m5!1s0x3bb1037d5fc98a13:0xc0b4bf624a56c74e!8m2!3d14.1030998!4d77.2807423!16zL20vMGY1enNr!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Solar hydrogen production facility supporting regional grid balancing.',
      operator: 'SunEnergy Hydrogen',
      yearBuilt: 2023,
      technology: 'PEM Electrolysis',
      energySource: 'Solar',
      outputCapacity: '105 MW'
    }
  },
  {
    id: 'ren-014',
    name: 'HydroH2 Facility Golf',
    type: 'renewable',
    lat: 29.4241,
    lng: -98.4936,
    capacity: '160 MW',
    status: 'operational',
    url: 'http://google.com/maps/place/Naduvakurichi,+Tamil+Nadu/@8.7371414,77.7756352,6377m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3b0411625053c519:0xad791b361b359a4d!2sTirunelveli,+Tamil+Nadu!3b1!8m2!3d8.715018!4d77.765628!16zL20vMDQ4aGhz!3m5!1s0x3b040e892654c341:0x504d49a0245a9304!8m2!3d8.7446315!4d77.8081252!16s%2Fg%2F1pxxxh5vb!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Hydroelectric hydrogen plant for industrial and transportation use.',
      operator: 'HydroGen Energy',
      yearBuilt: 2022,
      technology: 'Alkaline Electrolysis',
      energySource: 'Hydro',
      outputCapacity: '160 MW'
    }
  },
  {
    id: 'ren-015',
    name: 'WindH2 Plant Foxtrot',
    type: 'renewable',
    lat: 30.2672,
    lng: -97.7431,
    capacity: '125 MW',
    status: 'operational',
    url: 'http://google.com/maps/place/Vedurupavuluru,+Andhra+Pradesh/@16.5303799,80.6880335,9076m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3a35eff9482d944b:0x939b7e84ab4a0265!2sVijayawada,+Andhra+Pradesh!3b1!8m2!3d16.5061743!4d80.6480153!16zL20vMDM4NWs3!3m5!1s0x3a35e37fe639e6ff:0xf4de3f35a4857b1b!8m2!3d16.5517865!4d80.7310524!16s%2Fg%2F121rvnzb!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Wind-powered hydrogen production plant integrated with smart grid.',
      operator: 'WindPower H2',
      yearBuilt: 2021,
      technology: 'PEM Electrolysis',
      energySource: 'Wind',
      outputCapacity: '125 MW'
    }
  },
  {
    id: 'ren-016',
    name: 'SolarH2 Plant Zeta',
    type: 'renewable',
    lat: 38.9072,
    lng: -77.0369,
    capacity: '115 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Reha+Nana,+Gujarat+370105/@23.150345,69.731275,11864m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x3950e209000b6f17:0x7077f358af0774a6!2sBhuj,+Gujarat!3b1!8m2!3d23.2419997!4d69.6669324!16zL20vMDQ1ZDdq!3m5!1s0x3950de3853515587:0x7512b83a3190a64b!8m2!3d23.1520719!4d69.7227356!16s%2Fg%2F12hnfy31x!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Solar hydrogen plant designed for efficient energy storage.',
      operator: 'SolarTech Hydrogen',
      yearBuilt: 2020,
      technology: 'Alkaline Electrolysis',
      energySource: 'Solar',
      outputCapacity: '115 MW'
    }
  },
  {
    id: 'ren-017',
    name: 'HydroH2 Facility Hotel',
    type: 'renewable',
    lat: 42.3601,
    lng: -71.0589,
    capacity: '190 MW',
    status: 'operational',
    url: 'http://google.com/maps/place/Vedurupavuluru,+Andhra+Pradesh/@16.5303799,80.6880335,9076m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3a35eff9482d944b:0x939b7e84ab4a0265!2sVijayawada,+Andhra+Pradesh!3b1!8m2!3d16.5061743!4d80.6480153!16zL20vMDM4NWs3!3m5!1s0x3a35e37fe639e6ff:0xf4de3f35a4857b1b!8m2!3d16.5517865!4d80.7310524!16s%2Fg%2F121rvnzb!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Hydroelectric hydrogen production plant supplying urban centers.',
      operator: 'H2Hydro Power',
      yearBuilt: 2023,
      technology: 'PEM Electrolysis',
      energySource: 'Hydro',
      outputCapacity: '190 MW'
    }
  },
  {
    id: 'ren-018',
    name: 'WindH2 Plant Golf',
    type: 'renewable',
    lat: 36.1627,
    lng: -86.7816,
    capacity: '135 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Reha+Nana,+Gujarat+370105/@23.150345,69.731275,11864m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x3950e209000b6f17:0x7077f358af0774a6!2sBhuj,+Gujarat!3b1!8m2!3d23.2419997!4d69.6669324!16zL20vMDQ1ZDdq!3m5!1s0x3950de3853515587:0x7512b83a3190a64b!8m2!3d23.1520719!4d69.7227356!16s%2Fg%2F12hnfy31x!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Wind hydrogen plant supporting local industrial demand.',
      operator: 'EcoWind H2',
      yearBuilt: 2022,
      technology: 'PEM Electrolysis',
      energySource: 'Wind',
      outputCapacity: '135 MW'
    }
  },
  {
    id: 'ren-019',
    name: 'SolarH2 Plant Eta',
    type: 'renewable',
    lat: 39.7684,
    lng: -86.1581,
    capacity: '100 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Jaisalmer,+Rajasthan+345001/@26.9123841,70.8733761,180m/data=!3m1!1e3!4m6!3m5!1s0x3947bc28aa1b396b:0xf5ef9bd660d66ee3!8m2!3d26.9157487!4d70.9083443!16zL20vMDQ3a3hf!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Solar-powered hydrogen facility with grid balancing integration.',
      operator: 'SunHydrogen Energy',
      yearBuilt: 2021,
      technology: 'Alkaline Electrolysis',
      energySource: 'Solar',
      outputCapacity: '100 MW'
    }
  },
  {
    id: 'ren-020',
    name: 'HydroH2 Facility India',
    type: 'renewable',
    lat: 35.2271,
    lng: -80.8431,
    capacity: '175 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Jamsar+Rd,+Bherookheera,+Rajasthan+334001/@28.2389836,73.2978091,709m/data=!3m2!1e3!4b1!4m9!1m2!2m1!1sBikaner,+Rajasthan+%E2%80%93+Strong+solar+resource+region!3m5!1s0x393fd1b558817557:0x89ff8ba16e9232e9!8m2!3d28.238979!4d73.30268!16s%2Fg%2F11mvnmdbst!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Hydroelectric hydrogen plant supporting industrial and transportation sectors.',
      operator: 'HydroGen Corp',
      yearBuilt: 2020,
      technology: 'PEM Electrolysis',
      energySource: 'Hydro',
      outputCapacity: '175 MW'
    }
  },

  // Storage Facilities
  {
    id: 'stor-001',
    name: 'Central Valley Storage Hub',
    type: 'storage',
    lat: 36.7783,
    lng: -119.4179,
    capacity: '1000 tons',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Nanda+Bet/@23.5505886,71.1145663,11829m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x39511e0750db4489:0x2049bf8ec25dea88!2sKachchh,+Gujarat!3b1!8m2!3d23.7337326!4d69.8597406!16zL20vMDNnanRj!3m5!1s0x395a521170baee7b:0xdf8b99719e8fb907!8m2!3d23.5491346!4d71.1151431!16s%2Fg%2F12hkbwv_g!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Underground hydrogen storage facility with high-pressure compression systems.',
      operator: 'HydroStore Technologies',
      yearBuilt: 2021,
      technology: 'Compressed Gas Storage',
      storageCapacity: '1000 tons'
    }
  },
  {
    id: 'stor-002',
    name: 'Mountain Peak Storage',
    type: 'storage',
    lat: 39.7392,
    lng: -104.9903,
    capacity: '750 tons',
    status: 'operational',
    url: 'http://google.com/maps/place/Vedurupavuluru,+Andhra+Pradesh/@16.5303799,80.6880335,9076m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3a35eff9482d944b:0x939b7e84ab4a0265!2sVijayawada,+Andhra+Pradesh!3b1!8m2!3d16.5061743!4d80.6480153!16zL20vMDM4NWs3!3m5!1s0x3a35e37fe639e6ff:0xf4de3f35a4857b1b!8m2!3d16.5517865!4d80.7310524!16s%2Fg%2F121rvnzb!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'High-altitude hydrogen storage facility with advanced safety systems.',
      operator: 'Alpine Storage Corp',
      yearBuilt: 2022,
      technology: 'Liquid Hydrogen Storage',
      storageCapacity: '750 tons'
    }
  },
  {
    id: 'stor-003',
    name: 'Desert Reserve Facility',
    type: 'storage',
    lat: 33.4484,
    lng: -112.0740,
    capacity: '1200 tons',
    status: 'planned',
    url: 'https://www.google.com/maps/place/Kalaburagi,+Karnataka/@17.3306473,76.7471858,6150m/data=!3m1!1e3!4m6!3m5!1s0x3bc8c7455b824e57:0x44cbe3366957ed9f!8m2!3d17.329731!4d76.8342957!16zL20vMDE0Z3N3!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Large-scale underground storage facility for regional hydrogen distribution.',
      operator: 'Desert Energy Storage',
      technology: 'Salt Cavern Storage',
      storageCapacity: '1200 tons'
    }
  },

  // Demand Centers
  {
    id: 'dem-001',
    name: 'Industrial District H2 Hub',
    type: 'demand',
    lat: 41.8781,
    lng: -87.6298,
    capacity: '50 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Nanda+Bet/@23.5505886,71.1145663,11829m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x39511e0750db4489:0x2049bf8ec25dea88!2sKachchh,+Gujarat!3b1!8m2!3d23.7337326!4d69.8597406!16zL20vMDNnanRj!3m5!1s0x395a521170baee7b:0xdf8b99719e8fb907!8m2!3d23.5491346!4d71.1151431!16s%2Fg%2F12hkbwv_g!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Industrial hydrogen distribution center serving manufacturing facilities.',
      operator: 'Industrial H2 Services',
      yearBuilt: 2020,
      demandType: 'Industrial Manufacturing',
      outputCapacity: '50 MW'
    }
  },
  {
    id: 'dem-002',
    name: 'Transport Fuel Station',
    type: 'demand',
    lat: 47.6062,
    lng: -122.3321,
    capacity: '25 MW',
    status: 'operational',
    url: 'https://www.google.com/maps/place/Jamsar+Rd,+Bherookheera,+Rajasthan+334001/@28.2389836,73.2978091,709m/data=!3m2!1e3!4b1!4m9!1m2!2m1!1sBikaner,+Rajasthan+%E2%80%93+Strong+solar+resource+region!3m5!1s0x393fd1b558817557:0x89ff8ba16e9232e9!8m2!3d28.238979!4d73.30268!16s%2Fg%2F11mvnmdbst!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Hydrogen fueling station for commercial vehicles and public transportation.',
      operator: 'Clean Transit Solutions',
      yearBuilt: 2023,
      demandType: 'Transportation',
      outputCapacity: '25 MW'
    }
  },
  {
    id: 'dem-003',
    name: 'Steel Production Facility',
    type: 'demand',
    lat: 42.3601,
    lng: -71.0589,
    capacity: '100 MW',
    status: 'construction',
    url: 'https://www.google.com/maps/place/Bekar+Katta,+Badi+Beedh,+Kurnool,+Andhra+Pradesh+518001/@15.8204491,78.0535737,776m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x3bb5ddf506b7c6c9:0x19a7ac74f858d6f2!2sKurnool,+Andhra+Pradesh!3b1!8m2!3d15.8281257!4d78.0372792!16zL20vMDQwbjA0!3m5!1s0x3bb5dd88a97cfb65:0xbfed015d4ecc4d32!8m2!3d15.8204491!4d78.0535737!16s%2Fg%2F11g644fknp!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Green steel production facility using hydrogen for emissions reduction.',
      operator: 'SteelGreen Industries',
      demandType: 'Steel Production',
      outputCapacity: '100 MW'
    }
  },

  // Pipeline Infrastructure
  {
    id: 'pip-001',
    name: 'West Coast H2 Pipeline',
    type: 'pipeline',
    lat: 36.1699,
    lng: -115.1398,
    status: 'operational',
    url: 'https://www.google.com/maps/place/Reha+Nana,+Gujarat+370105/@23.150345,69.731275,11864m/data=!3m2!1e3!4b1!4m15!1m8!3m7!1s0x3950e209000b6f17:0x7077f358af0774a6!2sBhuj,+Gujarat!3b1!8m2!3d23.2419997!4d69.6669324!16zL20vMDQ1ZDdq!3m5!1s0x3950de3853515587:0x7512b83a3190a64b!8m2!3d23.1520719!4d69.7227356!16s%2Fg%2F12hnfy31x!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Major hydrogen pipeline connecting production facilities to demand centers.',
      operator: 'H2 Pipeline Corp',
      yearBuilt: 2021,
      technology: 'High-Pressure Pipeline'
    }
  },
  {
    id: 'pip-002',
    name: 'Midwest H2 Corridor',
    type: 'pipeline',
    lat: 39.0458,
    lng: -76.6413,
    status: 'construction',
    url: 'https://www.google.com/maps/place/Kalaburagi,+Karnataka/@17.3306473,76.7471858,6150m/data=!3m1!1e3!4m6!3m5!1s0x3bc8c7455b824e57:0x44cbe3366957ed9f!8m2!3d17.329731!4d76.8342957!16zL20vMDE0Z3N3!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D',
    details: {
      description: 'Interstate hydrogen pipeline system for regional distribution.',
      operator: 'MidAmerica Energy Transport',
      technology: 'Dedicated H2 Pipeline'
    }
  }
];

export const filterOptions = {
  types: [
    { value: 'all', label: 'All Types' },
    { value: 'renewable', label: 'Renewable Production' },
    { value: 'storage', label: 'Storage Facilities' },
    { value: 'demand', label: 'Demand Centers' },
    { value: 'pipeline', label: 'Pipeline Infrastructure' }
  ],
  status: [
    { value: 'all', label: 'All Status' },
    { value: 'operational', label: 'Operational' },
    { value: 'construction', label: 'Under Construction' },
    { value: 'planned', label: 'Planned' }
  ],
  capacity: [
    { value: 'all', label: 'All Capacities' },
    { value: 'small', label: '< 50 MW' },
    { value: 'medium', label: '50-150 MW' },
    { value: 'large', label: '> 150 MW' }
  ]
};

export const filterPresets = [
  {
    id: 'operational',
    name: 'Operational Sites',
    filters: { status: 'operational', type: 'all', capacity: 'all' }
  },
  {
    id: 'renewable',
    name: 'Renewable Production',
    filters: { status: 'all', type: 'renewable', capacity: 'all' }
  },
  {
    id: 'large-scale',
    name: 'Large Scale (>150MW)',
    filters: { status: 'all', type: 'all', capacity: 'large' }
  },
  {
    id: 'under-construction',
    name: 'Under Development',
    filters: { status: 'construction', type: 'all', capacity: 'all' }
  }
];
