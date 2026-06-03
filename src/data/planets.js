export const planetsData = [
  {
    id: "sun",
    name: "Sun",
    tagline: "The Heart of the Solar System",
    description: "The Sun is a nearly perfect sphere of hot plasma, heated to incandescence by nuclear fusion reactions in its core. It radiates energy mainly as visible light, ultraviolet light, and infrared radiation, and is by far the most important source of energy for life on Earth.",
    color: "#ffaa00",
    glowColor: "#ff4400",
    size: 5.5,
    distanceFromSun: "0 km",
    diameter: "1,392,700 km",
    gravity: "274 m/s² (28g)",
    moons: "0",
    moonsList: [],
    orbitalPeriod: "N/A",
    rotationalPeriod: "25-35 days",
    temperature: "5,500°C (Surface) / 15,000,000°C (Core)",
    atmosphere: "Hydrogen (73%), Helium (25%), Oxygen/Carbon/Iron (2%)",
    atmosphereComposition: [
      { name: "Hydrogen", percentage: 73 },
      { name: "Helium", percentage: 25 },
      { name: "Others", percentage: 2 }
    ],
    funFacts: [
      "The Sun accounts for 99.86% of the mass in the entire Solar System.",
      "Light from the Sun takes approximately 8 minutes and 20 seconds to reach Earth.",
      "The Sun is currently classified as a Yellow Dwarf (G2V) star, roughly halfway through its life cycle.",
      "One million Earths could fit inside the Sun."
    ],
    missions: [
      { name: "SOHO", year: 1995, agency: "ESA/NASA", objective: "Study the Sun's core, outer atmosphere, and solar wind." },
      { name: "Parker Solar Probe", year: 2018, agency: "NASA", objective: "Touch the Sun — flying closer to the corona than any spacecraft before." },
      { name: "Solar Orbiter", year: 2020, agency: "ESA/NASA", objective: "Capture first close-up images of the Sun's polar regions." }
    ]
  },
  {
    id: "mercury",
    name: "Mercury",
    tagline: "The Swift Iron World",
    description: "Mercury is the smallest and closest planet to the Sun. Due to its lack of a thick atmosphere to retain heat, it experiences the most extreme temperature fluctuations in the Solar System, ranging from freezing cold nights to scorching hot days.",
    color: "#888899",
    glowColor: "#aaaaaa",
    size: 0.5,
    orbitRadius: 10,
    orbitSpeed: 0.04,
    rotationSpeed: 0.004,
    distanceFromSun: "57.9 Million km (0.39 AU)",
    diameter: "4,879 km",
    gravity: "3.7 m/s² (0.38g)",
    moons: "0",
    moonsList: [],
    orbitalPeriod: "88 Earth days",
    rotationalPeriod: "59 Earth days",
    temperature: "-180°C to 430°C",
    atmosphere: "Trace elements (Exosphere: Oxygen, Sodium, Hydrogen, Helium)",
    atmosphereComposition: [
      { name: "Oxygen", percentage: 42 },
      { name: "Sodium", percentage: 29 },
      { name: "Hydrogen", percentage: 22 },
      { name: "Helium", percentage: 6 },
      { name: "Others", percentage: 1 }
    ],
    funFacts: [
      "A year on Mercury is just 88 Earth days, but a single day-night cycle takes 176 Earth days!",
      "Mercury is the second densest planet, with a massive metallic core making up 85% of its radius.",
      "Despite being closest to the Sun, it is not the hottest planet — Venus is.",
      "Mercury is shrinking. Its iron core is cooling, causing wrinkles (scarps) up to a mile high on its crust."
    ],
    missions: [
      { name: "Mariner 10", year: 1974, agency: "NASA", objective: "First spacecraft to fly by Mercury and map its cratered surface." },
      { name: "MESSENGER", year: 2004, agency: "NASA", objective: "First spacecraft to orbit Mercury, discovering water ice in polar craters." },
      { name: "BepiColombo", year: 2018, agency: "ESA/JAXA", objective: "Dual-satellite mission to study Mercury's magnetic field and magnetosphere." }
    ]
  },
  {
    id: "venus",
    name: "Venus",
    tagline: "The Toxic Greenhouse",
    description: "Venus is often called Earth's twin due to their similar size, mass, and composition. However, Venus has a runaway greenhouse effect caused by a dense carbon dioxide atmosphere and sulfur clouds, making it a hellish world with crushing pressures.",
    color: "#e3b074",
    glowColor: "#ffaa44",
    size: 0.9,
    orbitRadius: 15,
    orbitSpeed: 0.015,
    rotationSpeed: -0.002, // Retrograde rotation
    distanceFromSun: "108.2 Million km (0.72 AU)",
    diameter: "12,104 km",
    gravity: "8.87 m/s² (0.90g)",
    moons: "0",
    moonsList: [],
    orbitalPeriod: "225 Earth days",
    rotationalPeriod: "243 Earth days (Retrograde)",
    temperature: "462°C (Average)",
    atmosphere: "Extremely thick (Carbon Dioxide, Nitrogen, Sulfuric Acid clouds)",
    atmosphereComposition: [
      { name: "Carbon Dioxide", percentage: 96.5 },
      { name: "Nitrogen", percentage: 3.5 },
      { name: "Others", percentage: 0.0 }
    ],
    funFacts: [
      "Venus rotates backwards (retrograde) compared to most planets. The Sun rises in the west.",
      "The atmospheric pressure on Venus is 92 times that of Earth — equivalent to being 1km deep underwater.",
      "Venus's clouds reflect 75% of sunlight, making it the brightest object in Earth's sky after the Moon.",
      "Soviet Venera probes landed on the surface in the 1970s and 1980s, surviving only a couple of hours before melting."
    ],
    missions: [
      { name: "Venera 9", year: 1975, agency: "USSR", objective: "Returned the first black-and-white images from the surface of Venus." },
      { name: "Magellan", year: 1989, agency: "NASA", objective: "Mapped 98% of Venus's surface using synthetic aperture radar." },
      { name: "Akatsuki", year: 2010, agency: "JAXA", objective: "Study Venus's violent atmosphere and cloud meteorology from orbit." }
    ]
  },
  {
    id: "earth",
    name: "Earth",
    tagline: "The Oasis of Life",
    description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life. It is the only planet in the Solar System with liquid surface water, a strong magnetic shield, and an oxygen-rich atmosphere that sustains biosphere activity.",
    color: "#2a75d3",
    glowColor: "#4ca6ff",
    size: 1.0,
    orbitRadius: 22,
    orbitSpeed: 0.01,
    rotationSpeed: 0.02,
    distanceFromSun: "149.6 Million km (1.00 AU)",
    diameter: "12,742 km",
    gravity: "9.81 m/s² (1.00g)",
    moons: "1",
    moonsList: ["The Moon (Luna)"],
    orbitalPeriod: "365.25 days",
    rotationalPeriod: "24 hours",
    temperature: "-89°C to 58°C",
    atmosphere: "Nitrogen-Oxygen balance (Nitrogen, Oxygen, Argon, Carbon Dioxide)",
    atmosphereComposition: [
      { name: "Nitrogen", percentage: 78.1 },
      { name: "Oxygen", percentage: 20.9 },
      { name: "Argon", percentage: 0.9 },
      { name: "Carbon Dioxide", percentage: 0.04 },
      { name: "Others", percentage: 0.06 }
    ],
    funFacts: [
      "Earth is not a perfect sphere; its rotation causes it to bulge at the equator by about 43 km.",
      "Earth is the only planet not named after a mythological god or goddess.",
      "The Earth's magnetic shield is generated by electric currents in its spinning liquid outer iron core.",
      "Ocean floor covers about 70.8% of the planet's surface, holding 97% of Earth's water."
    ],
    missions: [
      { name: "Hubble Space Telescope", year: 1990, agency: "NASA/ESA", objective: "Revolutionized astronomy with deep space UV/visible imaging." },
      { name: "International Space Station", year: 1998, agency: "Multinational", objective: "Microgravity research laboratory in Low Earth Orbit." },
      { name: "James Webb Space Telescope", year: 2021, agency: "NASA/ESA/CSA", objective: "Premier infrared space observatory peering back to the first stars." }
    ]
  },
  {
    id: "mars",
    name: "Mars",
    tagline: "The Red Frontier",
    description: "Mars is a cold, dry desert world with a very thin carbon dioxide atmosphere. Known as the Red Planet due to the rusting of iron-rich minerals on its surface, it is a primary candidate for future human colonization and astrobiological exploration.",
    color: "#cc5533",
    glowColor: "#ff7744",
    size: 0.6,
    orbitRadius: 30,
    orbitSpeed: 0.008,
    rotationSpeed: 0.018,
    distanceFromSun: "227.9 Million km (1.52 AU)",
    diameter: "6,779 km",
    gravity: "3.71 m/s² (0.38g)",
    moons: "2",
    moonsList: ["Phobos", "Deimos"],
    orbitalPeriod: "687 Earth days (1.88 years)",
    rotationalPeriod: "24.6 hours",
    temperature: "-153°C to 20°C",
    atmosphere: "Thin (Carbon Dioxide, Nitrogen, Argon)",
    atmosphereComposition: [
      { name: "Carbon Dioxide", percentage: 95.3 },
      { name: "Nitrogen", percentage: 2.7 },
      { name: "Argon", percentage: 1.6 },
      { name: "Oxygen", percentage: 0.13 },
      { name: "Others", percentage: 0.27 }
    ],
    funFacts: [
      "Mars has the largest volcano in the Solar System: Olympus Mons, which is 3 times taller than Mount Everest.",
      "Liquid water cannot exist on the surface of Mars due to low atmospheric pressure — it immediately boils or freezes.",
      "Mars has two tiny asteroids-like moons, Phobos and Deimos, which are likely captured main-belt asteroids.",
      "Mars has polar ice caps containing frozen water and dry ice (carbon dioxide) that expand and contract with the seasons."
    ],
    missions: [
      { name: "Viking 1 & 2", year: 1975, agency: "NASA", objective: "First successful landers to transmit high-resolution surface photos and run biology tests." },
      { name: "Curiosity", year: 2011, agency: "NASA", objective: "Car-sized rover exploring Gale Crater, proving Mars once had habitable liquid water lakes." },
      { name: "Perseverance & Ingenuity", year: 2020, agency: "NASA", objective: "Searching for ancient life signs, collecting core samples, and deploying the first helicopter on another planet." }
    ]
  },
  {
    id: "jupiter",
    name: "Jupiter",
    tagline: "The Giant Gas Shield",
    description: "Jupiter is the largest planet in the Solar System, holding more than twice the mass of all other planets combined. As a gas giant, it lacks a defined solid surface, featuring turbulent storm bands, powerful magnetic fields, and a massive retinue of moons.",
    color: "#d4a373",
    glowColor: "#ffccaa",
    size: 2.2,
    orbitRadius: 42,
    orbitSpeed: 0.003,
    rotationSpeed: 0.04, // Very fast rotation
    distanceFromSun: "778.5 Million km (5.20 AU)",
    diameter: "139,820 km",
    gravity: "24.79 m/s² (2.53g)",
    moons: "95",
    moonsList: ["Io", "Europa", "Ganymede", "Callisto", "Amalthea", "Himalia", "Elara", "Pasiphae"],
    orbitalPeriod: "11.86 Earth years",
    rotationalPeriod: "9.9 hours",
    temperature: "-108°C",
    atmosphere: "Deep dense gas layer (Hydrogen, Helium)",
    atmosphereComposition: [
      { name: "Hydrogen", percentage: 89.8 },
      { name: "Helium", percentage: 10.2 },
      { name: "Methane", percentage: 0.3 },
      { name: "Others", percentage: 0.2 }
    ],
    funFacts: [
      "Jupiter rotates faster than any other planet, completing a spin in under 10 hours. This causes it to bulge visibly.",
      "The Great Red Spot is a persistent anticyclonic storm wider than Earth that has been observed for over 300 years.",
      "Ganymede, Jupiter's largest moon, is larger than the planet Mercury and has its own magnetic field.",
      "Jupiter acts as a cosmic vacuum cleaner, attracting or deflecting incoming comets and asteroids from the inner system."
    ],
    missions: [
      { name: "Voyager 1 & 2", year: 1977, agency: "NASA", objective: "Revealed active volcanoes on Io and cracks on Europa's ice shell during flybys." },
      { name: "Galileo", year: 1989, agency: "NASA", objective: "First orbiter to release an atmospheric entry probe, discovering subsurface ocean potential on Europa." },
      { name: "Juno", year: 2011, agency: "NASA", objective: "Probing beneath Jupiter's dense cloud cover to study its composition, gravity, and deep magnetosphere." }
    ]
  },
  {
    id: "saturn",
    name: "Saturn",
    tagline: "The Lord of the Rings",
    description: "Saturn is a gas giant famous for its elaborate, spectacular ring system made of ice particles, rocky debris, and cosmic dust. It is the second-largest planet in the Solar System and has the lowest density of any planet — so low it could float in water.",
    color: "#e6c280",
    glowColor: "#ffeed0",
    size: 1.8,
    orbitRadius: 55,
    orbitSpeed: 0.0015,
    rotationSpeed: 0.035,
    hasRings: true,
    ringInnerRadius: 2.4,
    ringOuterRadius: 4.5,
    distanceFromSun: "1.43 Billion km (9.58 AU)",
    diameter: "116,460 km",
    gravity: "10.44 m/s² (1.06g)",
    moons: "146",
    moonsList: ["Titan", "Enceladus", "Mimas", "Rhea", "Dione", "Tethys", "Iapetus", "Hyperion"],
    orbitalPeriod: "29.45 Earth years",
    rotationalPeriod: "10.7 hours",
    temperature: "-139°C",
    atmosphere: "Gaseous composition (Hydrogen, Helium)",
    atmosphereComposition: [
      { name: "Hydrogen", percentage: 96.3 },
      { name: "Helium", percentage: 3.25 },
      { name: "Methane", percentage: 0.2 },
      { name: "Others", percentage: 0.25 }
    ],
    funFacts: [
      "Saturn's rings are extremely wide (up to 282,000 km) but incredibly thin, averaging only 10 meters in thickness.",
      "Titan is the only moon in the Solar System with a dense atmosphere and liquid hydrocarbon lakes (methane/ethane).",
      "Enceladus shoots active plumes of water vapor and ice particles from cracks in its south pole into space, indicating a global liquid ocean under its ice.",
      "Winds in Saturn's upper atmosphere are incredibly fast, reaching 1,800 km/h."
    ],
    missions: [
      { name: "Pioneer 11", year: 1973, agency: "NASA", objective: "First spacecraft to fly by Saturn and confirm its ring structures." },
      { name: "Voyager 1", year: 1980, agency: "NASA", objective: "Sent first high-detail photos of Saturn's rings and Titan's dense atmosphere." },
      { name: "Cassini-Huygens", year: 1997, agency: "NASA/ESA/ASI", objective: "Decade-long orbital survey. Landed the Huygens probe on Titan, discovering liquid methane lakes." }
    ]
  },
  {
    id: "uranus",
    name: "Uranus",
    tagline: "The Tilted Ice Giant",
    description: "Uranus is an ice giant with a pale cyan color due to atmospheric methane. Uniquely, it rotates on its side with an axial tilt of 98 degrees, causing extreme seasonal shifts where its poles experience 42 years of continuous sunlight and 42 years of darkness.",
    color: "#b9e2eb",
    glowColor: "#cceeff",
    size: 1.3,
    orbitRadius: 68,
    orbitSpeed: 0.0007,
    rotationSpeed: -0.025, // Retrograde rotation
    hasRings: true,
    ringInnerRadius: 1.6,
    ringOuterRadius: 2.2,
    distanceFromSun: "2.87 Billion km (19.18 AU)",
    diameter: "50,724 km",
    gravity: "8.69 m/s² (0.89g)",
    moons: "28",
    moonsList: ["Titania", "Oberon", "Ariel", "Umbriel", "Miranda", "Puck", "Portia", "Cressida"],
    orbitalPeriod: "84 Earth years",
    rotationalPeriod: "17.2 hours (Retrograde)",
    temperature: "-224°C (Coldest)",
    atmosphere: "Icy atmosphere (Hydrogen, Helium, Methane)",
    atmosphereComposition: [
      { name: "Hydrogen", percentage: 82.5 },
      { name: "Helium", percentage: 15.2 },
      { name: "Methane", percentage: 2.3 }
    ],
    funFacts: [
      "Uranus was the first planet discovered using a telescope (by Sir William Herschel in 1781).",
      "Its axis is tilted so far that its rotation resembles a rolling ball orbiting the Sun.",
      "Uranus's magnetic fields are highly asymmetric and tilted 59 degrees away from its rotational axis.",
      "The planetary core is composed of rocky and icy elements, with hot, dense water, ammonia, and methane slush above."
    ],
    missions: [
      { name: "Voyager 2", year: 1986, agency: "NASA", objective: "Only spacecraft to perform a close flyby, capturing images of Uranus, its rings, and its moons." }
    ]
  },
  {
    id: "neptune",
    name: "Neptune",
    tagline: "The Tempestuous Ice Giant",
    description: "Neptune is the most distant planet in our Solar System. An ice giant with a deep cobalt blue color, it has a highly active atmosphere whipped by the fastest supersonic winds recorded in the Solar System, reaching speeds up to 2,100 km/h.",
    color: "#3d62ad",
    glowColor: "#66aaff",
    size: 1.2,
    orbitRadius: 80,
    orbitSpeed: 0.0004,
    rotationSpeed: 0.022,
    hasRings: true,
    ringInnerRadius: 1.5,
    ringOuterRadius: 1.8,
    distanceFromSun: "4.50 Billion km (30.07 AU)",
    diameter: "49,244 km",
    gravity: "11.15 m/s² (1.14g)",
    moons: "16",
    moonsList: ["Triton", "Proteus", "Nereid", "Larissa", "Galatea", "Despina", "Thalassa", "Naiad"],
    orbitalPeriod: "164.8 Earth years",
    rotationalPeriod: "16.1 hours",
    temperature: "-201°C",
    atmosphere: "Supersonic icy gas (Hydrogen, Helium, Methane)",
    atmosphereComposition: [
      { name: "Hydrogen", percentage: 80.0 },
      { name: "Helium", percentage: 19.0 },
      { name: "Methane", percentage: 1.5 },
      { name: "Others", percentage: 0.5 }
    ],
    funFacts: [
      "Neptune is the only planet discovered using mathematical calculations rather than direct observation. Astronomers noticed gravity disturbances in Uranus's orbit.",
      "Its largest moon, Triton, orbits Neptune in the opposite direction of the planet's spin (retrograde), indicating it was captured.",
      "Triton is extremely cold, with volcanic geysers that erupt nitrogen ice and dust plumes 8 km into its thin atmosphere.",
      "Neptune's winds are supersonic, blowing up to three times faster than Earth's strongest hurricanes."
    ],
    missions: [
      { name: "Voyager 2", year: 1989, agency: "NASA", objective: "Only spacecraft to perform a flyby of Neptune, discovering the Great Dark Spot storm and active Triton plumes." }
    ]
  }
];
