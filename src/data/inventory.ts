export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  color: string;
  fuel: string;
  transmission: string;
  engine: string;
  horsepower: number;
  torque: number;
  acceleration: string;
  topSpeed: number;
  category: string;
  condition: 'New' | 'Used' | 'Certified';
  badge?: 'Hot' | 'New' | 'Featured';
  image: string;
  images: string[];
  interiorImage: string;
  description: string;
  features: string[];
  specs: {
    engine: string;
    displacement: string;
    cylinders: string;
    fuel: string;
    transmission: string;
    drivetrain: string;
    seats: number;
    doors: number;
    weight: string;
    length: string;
  };
  colors: { name: string; hex: string }[];
  videoUrl?: string;
}

export const inventory: Car[] = [
  {
    id: 'car-001',
    make: 'Toyota',
    model: 'Land Cruiser Prado',
    year: 2022,
    price: 185000000,
    mileage: 28000,
    color: 'Pearl White',
    fuel: 'Diesel',
    transmission: 'Automatic',
    engine: '2.8L Turbo Diesel',
    horsepower: 204,
    torque: 500,
    acceleration: '9.0s',
    topSpeed: 175,
    category: 'SUV',
    condition: 'Used',
    badge: 'Hot',
    image: 'https://images.pexels.com/photos/19868893/pexels-photo-19868893.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/19868893/pexels-photo-19868893.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/33145485/pexels-photo-33145485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8307341/pexels-photo-8307341.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    interiorImage: 'https://images.pexels.com/photos/33145485/pexels-photo-33145485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'The legendary Toyota Land Cruiser Prado in immaculate condition. Fully loaded with premium features, making it perfect for Uganda\'s diverse terrain.',
    features: ['4WD System', 'Crawl Control', 'Panoramic Sunroof', '360° Camera', 'Heated Seats', 'Apple CarPlay', 'Adaptive Cruise', 'Blind Spot Monitor'],
    specs: {
      engine: '1GD-FTV',
      displacement: '2.8L',
      cylinders: 'Inline-4 Turbo',
      fuel: 'Diesel',
      transmission: '6-Speed Automatic',
      drivetrain: '4WD',
      seats: 7,
      doors: 5,
      weight: '2,150 kg',
      length: '4,825 mm',
    },
    colors: [
      { name: 'Pearl White', hex: '#F0F0F0' },
      { name: 'Graphite Grey', hex: '#4B5563' },
      { name: 'Black', hex: '#111827' },
      { name: 'Silver', hex: '#9CA3AF' },
    ],
  },
  {
    id: 'car-002',
    make: 'Mercedes-Benz',
    model: 'GLE 450',
    year: 2023,
    price: 320000000,
    mileage: 12000,
    color: 'Obsidian Black',
    fuel: 'Petrol',
    transmission: 'Automatic',
    engine: '3.0L Inline-6 Turbo',
    horsepower: 367,
    torque: 500,
    acceleration: '5.6s',
    topSpeed: 250,
    category: 'SUV',
    condition: 'Used',
    badge: 'Featured',
    image: 'https://images.pexels.com/photos/8307341/pexels-photo-8307341.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/8307341/pexels-photo-8307341.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/18198200/pexels-photo-18198200.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    interiorImage: 'https://images.pexels.com/photos/18198200/pexels-photo-18198200.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Experience German engineering excellence. This GLE 450 combines luxury, performance, and cutting-edge technology in one magnificent package.',
    features: ['MBUX System', 'Air Suspension', 'Burmester Sound', 'Night Vision', 'Distronic Plus', 'Massage Seats', 'Ambient Lighting', 'Keyless Go'],
    specs: {
      engine: 'M256',
      displacement: '3.0L',
      cylinders: 'Inline-6 Turbo',
      fuel: 'Petrol + EQ Boost',
      transmission: '9G-TRONIC',
      drivetrain: '4MATIC AWD',
      seats: 5,
      doors: 5,
      weight: '2,075 kg',
      length: '4,924 mm',
    },
    colors: [
      { name: 'Obsidian Black', hex: '#1a1a1a' },
      { name: 'Polar White', hex: '#FAFAFA' },
      { name: 'Selenite Grey', hex: '#6B7280' },
      { name: 'Brilliant Blue', hex: '#1E40AF' },
    ],
  },
  {
    id: 'car-003',
    make: 'BMW',
    model: 'X5 xDrive40i',
    year: 2022,
    price: 275000000,
    mileage: 35000,
    color: 'Alpine White',
    fuel: 'Petrol',
    transmission: 'Automatic',
    engine: '3.0L TwinPower Turbo',
    horsepower: 340,
    torque: 450,
    acceleration: '5.3s',
    topSpeed: 245,
    category: 'SUV',
    condition: 'Certified',
    badge: 'New',
    image: 'https://images.pexels.com/photos/20249734/pexels-photo-20249734.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/20249734/pexels-photo-20249734.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/15223424/pexels-photo-15223424.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    interiorImage: 'https://images.pexels.com/photos/15223424/pexels-photo-15223424.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'The BMW X5 delivers the perfect balance of athletic performance and premium luxury. Certified pre-owned with full BMW warranty.',
    features: ['iDrive 8', 'Panoramic Sky Lounge', 'Harman/Kardon', 'Parking Assistant Pro', 'Comfort Access', 'Heated/Ventilated Seats', 'Head-Up Display', 'Driving Assistant Pro'],
    specs: {
      engine: 'B58',
      displacement: '3.0L',
      cylinders: 'Inline-6 Turbo',
      fuel: 'Petrol',
      transmission: '8-Speed Steptronic',
      drivetrain: 'xDrive AWD',
      seats: 7,
      doors: 5,
      weight: '2,090 kg',
      length: '4,922 mm',
    },
    colors: [
      { name: 'Alpine White', hex: '#F9FAFB' },
      { name: 'Black Sapphire', hex: '#0F172A' },
      { name: 'Carbon Black', hex: '#1F2937' },
      { name: 'Phytonic Blue', hex: '#2563EB' },
    ],
  },
  {
    id: 'car-004',
    make: 'Volvo',
    model: 'XC90 Recharge',
    year: 2023,
    price: 295000000,
    mileage: 8000,
    color: 'Luminous Sand',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    engine: '2.0L Plug-in Hybrid',
    horsepower: 455,
    torque: 709,
    acceleration: '4.9s',
    topSpeed: 230,
    category: 'SUV',
    condition: 'Used',
    image: 'https://images.pexels.com/photos/15513825/pexels-photo-15513825.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/15513825/pexels-photo-15513825.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/15223424/pexels-photo-15223424.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    interiorImage: 'https://images.pexels.com/photos/15223424/pexels-photo-15223424.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Scandinavian luxury meets sustainable performance. The XC90 Recharge offers electric range for city driving with hybrid power for long journeys.',
    features: ['Google Built-In', 'Bowers & Wilkins', 'Air Purifier', 'Pilot Assist', 'City Safety', 'Heated Steering', 'Crystal Gear Lever', 'Orrefors Crystals'],
    specs: {
      engine: 'B5254T65',
      displacement: '2.0L',
      cylinders: 'Inline-4 Supercharged/Turbocharged',
      fuel: 'Petrol/Electric',
      transmission: '8-Speed Geartronic',
      drivetrain: 'AWD',
      seats: 7,
      doors: 5,
      weight: '2,200 kg',
      length: '4,950 mm',
    },
    colors: [
      { name: 'Luminous Sand', hex: '#D4C5A9' },
      { name: 'Crystal White', hex: '#F8FAFC' },
      { name: 'Thunder Grey', hex: '#374151' },
      { name: 'Pine Grey', hex: '#1F2937' },
    ],
  },
  {
    id: 'car-005',
    make: 'Volkswagen',
    model: 'Touareg R-Line',
    year: 2021,
    price: 198000000,
    mileage: 45000,
    color: 'Pure White',
    fuel: 'Diesel',
    transmission: 'Automatic',
    engine: '3.0L V6 TDI',
    horsepower: 286,
    torque: 600,
    acceleration: '6.1s',
    topSpeed: 225,
    category: 'SUV',
    condition: 'Used',
    image: 'https://images.pexels.com/photos/16646415/pexels-photo-16646415.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/16646415/pexels-photo-16646415.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/33145485/pexels-photo-33145485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    interiorImage: 'https://images.pexels.com/photos/33145485/pexels-photo-33145485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'The Volkswagen Touareg R-Line combines sporty aesthetics with premium German engineering. A versatile SUV for Kampala\'s urban roads.',
    features: ['Innovision Cockpit', 'IQ.Light Matrix LED', 'Night View Assist', 'Area View 360°', 'Massage Seats', 'Dynaudio Sound', 'Trailer Assist', 'Electromechanical ACC'],
    specs: {
      engine: 'EA896',
      displacement: '3.0L',
      cylinders: 'V6 Turbo Diesel',
      fuel: 'Diesel',
      transmission: '8-Speed Tiptronic',
      drivetrain: '4MOTION AWD',
      seats: 5,
      doors: 5,
      weight: '1,995 kg',
      length: '4,878 mm',
    },
    colors: [
      { name: 'Pure White', hex: '#F9FAFB' },
      { name: 'Deep Black', hex: '#111827' },
      { name: 'Pyrite Silver', hex: '#9CA3AF' },
      { name: 'Manganese Grey', hex: '#4B5563' },
    ],
  },
  {
    id: 'car-006',
    make: 'Audi',
    model: 'Q7 Quattro',
    year: 2022,
    price: 310000000,
    mileage: 22000,
    color: 'Florett Silver',
    fuel: 'Petrol',
    transmission: 'Automatic',
    engine: '3.0L TFSI V6',
    horsepower: 335,
    torque: 500,
    acceleration: '5.9s',
    topSpeed: 250,
    category: 'SUV',
    condition: 'Certified',
    badge: 'Featured',
    image: 'https://images.pexels.com/photos/33268786/pexels-photo-33268786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/33268786/pexels-photo-33268786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/18198200/pexels-photo-18198200.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    interiorImage: 'https://images.pexels.com/photos/18198200/pexels-photo-18198200.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'The Audi Q7 quattro is the epitome of refinement and quattro all-wheel-drive capability. Seven seats, spacious luxury, unmatched performance.',
    features: ['MMI Navigation Plus', 'Bang & Olufsen 3D', 'Air Suspension', 'Matrix LED', 'Virtual Cockpit Plus', 'Adaptive Cruise Assist', 'Night Vision', 'Audi Pre Sense 360°'],
    specs: {
      engine: 'EA839',
      displacement: '3.0L',
      cylinders: 'V6 Supercharged',
      fuel: 'Petrol',
      transmission: '8-Speed Tiptronic',
      drivetrain: 'Quattro AWD',
      seats: 7,
      doors: 5,
      weight: '2,145 kg',
      length: '5,063 mm',
    },
    colors: [
      { name: 'Florett Silver', hex: '#D1D5DB' },
      { name: 'Mythos Black', hex: '#111827' },
      { name: 'Glacier White', hex: '#F8FAFC' },
      { name: 'Navarra Blue', hex: '#1E3A5F' },
    ],
  },
];

export const makes = [...new Set(inventory.map(car => car.make))];
export const categories = [...new Set(inventory.map(car => car.category))];
export const fuelTypes = [...new Set(inventory.map(car => car.fuel))];
