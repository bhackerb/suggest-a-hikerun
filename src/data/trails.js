// Sample trail data for hikes and runs
// Coordinates are based on Pacific Northwest region (Seattle area as reference)

export const trails = [
  {
    id: 1,
    name: "Rattlesnake Ledge",
    type: "hike",
    distance: 4.0, // miles round trip
    elevationGain: 1160, // feet
    difficulty: "moderate",
    estimatedTime: "2-3 hours",
    driveTime: 35, // minutes from Seattle
    coordinates: {
      lat: 47.4340,
      lng: -121.7713
    },
    features: ["views", "lake", "forest"],
    description: "Popular trail with stunning views of Rattlesnake Lake and the surrounding Cascade foothills. Well-maintained trail with a rewarding vista at the top.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    trailheadAddress: "Rattlesnake Lake Recreation Area, North Bend, WA 98045"
  },
  {
    id: 2,
    name: "Discovery Park Loop",
    type: "run",
    distance: 2.8,
    elevationGain: 250,
    difficulty: "easy",
    estimatedTime: "30-45 min",
    driveTime: 15,
    coordinates: {
      lat: 47.6573,
      lng: -122.4057
    },
    features: ["views", "beach", "lighthouse", "forest"],
    description: "Urban trail through Seattle's largest park featuring beach access, historic lighthouse, and stunning Puget Sound views.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    trailheadAddress: "3801 Discovery Park Blvd, Seattle, WA 98199"
  },
  {
    id: 3,
    name: "Mount Si",
    type: "hike",
    distance: 8.0,
    elevationGain: 3150,
    difficulty: "hard",
    estimatedTime: "5-7 hours",
    driveTime: 40,
    coordinates: {
      lat: 47.4879,
      lng: -121.7234
    },
    features: ["views", "forest", "wildlife"],
    description: "Challenging climb through old-growth forest to panoramic views of the Snoqualmie Valley. The iconic haystack adds extra adventure for scramblers.",
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80",
    trailheadAddress: "Mt Si Trailhead, North Bend, WA 98045"
  },
  {
    id: 4,
    name: "Burke-Gilman Trail",
    type: "run",
    distance: 5.0,
    elevationGain: 100,
    difficulty: "easy",
    estimatedTime: "45-60 min",
    driveTime: 10,
    coordinates: {
      lat: 47.6697,
      lng: -122.3278
    },
    features: ["lake", "urban", "paved"],
    description: "Flat, paved multi-use trail perfect for running along the Ship Canal and past Gas Works Park with city skyline views.",
    image: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=800&q=80",
    trailheadAddress: "Burke-Gilman Trail, Fremont, Seattle, WA 98103"
  },
  {
    id: 5,
    name: "Twin Falls",
    type: "hike",
    distance: 2.6,
    elevationGain: 500,
    difficulty: "easy",
    estimatedTime: "1-2 hours",
    driveTime: 45,
    coordinates: {
      lat: 47.4535,
      lng: -121.7062
    },
    features: ["waterfall", "forest", "river"],
    description: "Family-friendly trail through lush forest to a spectacular 150-foot waterfall. Bridge crossing offers perfect photo opportunities.",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80",
    trailheadAddress: "Twin Falls State Park, North Bend, WA 98045"
  },
  {
    id: 6,
    name: "Carkeek Park Trail",
    type: "run",
    distance: 3.2,
    elevationGain: 350,
    difficulty: "moderate",
    estimatedTime: "35-50 min",
    driveTime: 20,
    coordinates: {
      lat: 47.7118,
      lng: -122.3742
    },
    features: ["beach", "forest", "creek", "wildlife"],
    description: "Varied terrain through forest ravines down to Puget Sound beach. Watch for salmon in Piper's Creek during fall runs.",
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80",
    trailheadAddress: "950 NW Carkeek Park Rd, Seattle, WA 98177"
  },
  {
    id: 7,
    name: "Lake Serene",
    type: "hike",
    distance: 7.2,
    elevationGain: 2000,
    difficulty: "hard",
    estimatedTime: "4-6 hours",
    driveTime: 55,
    coordinates: {
      lat: 47.7934,
      lng: -121.5673
    },
    features: ["lake", "waterfall", "forest", "views"],
    description: "Climb through forest to a pristine alpine lake beneath towering Mt. Index. Side trip to Bridal Veil Falls adds to the adventure.",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80",
    trailheadAddress: "Lake Serene Trailhead, Gold Bar, WA 98251"
  },
  {
    id: 8,
    name: "Green Lake Loop",
    type: "run",
    distance: 2.8,
    elevationGain: 50,
    difficulty: "easy",
    estimatedTime: "25-35 min",
    driveTime: 12,
    coordinates: {
      lat: 47.6803,
      lng: -122.3299
    },
    features: ["lake", "urban", "paved", "wildlife"],
    description: "Seattle's most popular running loop around scenic Green Lake. Flat, paved path with excellent people-watching and wildlife.",
    image: "https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=800&q=80",
    trailheadAddress: "Green Lake Park, 7201 E Green Lake Dr N, Seattle, WA 98115"
  },
  {
    id: 9,
    name: "Poo Poo Point",
    type: "hike",
    distance: 7.2,
    elevationGain: 1858,
    difficulty: "moderate",
    estimatedTime: "3-4 hours",
    driveTime: 30,
    coordinates: {
      lat: 47.5025,
      lng: -122.0207
    },
    features: ["views", "forest", "paragliders"],
    description: "Popular Issaquah hike to a paraglider launch point with sweeping views of Lake Sammamish, Seattle, and the Olympics.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    trailheadAddress: "Chirico Trail, Issaquah, WA 98027"
  },
  {
    id: 10,
    name: "Cougar Mountain Loop",
    type: "run",
    distance: 6.0,
    elevationGain: 800,
    difficulty: "moderate",
    estimatedTime: "1-1.5 hours",
    driveTime: 25,
    coordinates: {
      lat: 47.5433,
      lng: -122.1182
    },
    features: ["forest", "wildlife", "creek"],
    description: "Trail running through dense forest with varied terrain. Old coal mining history adds interest to this wilderness so close to the city.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    trailheadAddress: "Red Town Trailhead, Cougar Mountain Regional Wildland Park, WA"
  },
  {
    id: 11,
    name: "Snow Lake",
    type: "hike",
    distance: 6.2,
    elevationGain: 1800,
    difficulty: "moderate",
    estimatedTime: "4-5 hours",
    driveTime: 60,
    coordinates: {
      lat: 47.4460,
      lng: -121.4341
    },
    features: ["lake", "alpine", "views", "forest"],
    description: "Classic Snoqualmie Pass hike to a beautiful alpine lake surrounded by rugged peaks. Wildflowers bloom in summer.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    trailheadAddress: "Alpental Road, Snoqualmie Pass, WA 98068"
  },
  {
    id: 12,
    name: "Seward Park Loop",
    type: "run",
    distance: 2.4,
    elevationGain: 150,
    difficulty: "easy",
    estimatedTime: "25-30 min",
    driveTime: 15,
    coordinates: {
      lat: 47.5494,
      lng: -122.2566
    },
    features: ["lake", "forest", "old-growth", "wildlife"],
    description: "Run through old-growth forest on a peninsula jutting into Lake Washington. Eagles often spotted soaring overhead.",
    image: "https://images.unsplash.com/photo-1476842634003-7dcca8f832de?w=800&q=80",
    trailheadAddress: "5900 Lake Washington Blvd S, Seattle, WA 98118"
  }
];

export const features = [
  { id: "views", label: "Scenic Views", icon: "🏔️" },
  { id: "lake", label: "Lake", icon: "💧" },
  { id: "forest", label: "Forest", icon: "🌲" },
  { id: "waterfall", label: "Waterfall", icon: "💦" },
  { id: "beach", label: "Beach", icon: "🏖️" },
  { id: "wildlife", label: "Wildlife", icon: "🦌" },
  { id: "alpine", label: "Alpine", icon: "⛰️" },
  { id: "river", label: "River", icon: "🌊" },
  { id: "creek", label: "Creek", icon: "🏞️" },
  { id: "old-growth", label: "Old Growth", icon: "🌳" },
  { id: "lighthouse", label: "Lighthouse", icon: "🏠" },
  { id: "urban", label: "Urban", icon: "🏙️" },
  { id: "paved", label: "Paved Path", icon: "🛤️" },
  { id: "paragliders", label: "Paragliders", icon: "🪂" }
];

export const difficulties = [
  { id: "easy", label: "Easy", color: "#22c55e" },
  { id: "moderate", label: "Moderate", color: "#f59e0b" },
  { id: "hard", label: "Hard", color: "#ef4444" }
];
