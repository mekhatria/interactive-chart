/* ONE list of every collection and chart on mekhatria.github.io/interactive-chart/.
   The main page, the collection pages (/energy/, /anatomy/) and the "All charts" menu are all built from it.
   To add a chart: add one entry to `charts`. To add a collection: add one entry to `categories`
   and create its repo with an index.html like /anatomy/index.html.
   `tiles` fixes the three pictures on a collection's home-page tile (frozen 2026-11-30: new charts must not change them until Mustapha has checked). */
window.CATALOG = {
  base: '/interactive-chart',   // the repo name: mekhatria.github.io/interactive-chart/
  categories: [
    {
      id: 'energy', name: 'Energy', title: 'Energy', accent: '#5B95FA', page: '/energy/',
      blurb: 'How electricity is made and used: power plants, AI data centers, night lights, and where energy is lost.',
      tiles: ['china-dams', 'us-dams', 'oil-gas-flows']
    },
    {
      id: 'anatomy', name: 'Anatomy', title: 'Anatomy', accent: '#F2A65A', page: '/anatomy/',
      blurb: 'Take things apart. Interactive diagrams you can turn and explore, part by part.',
      tiles: ['iss', 'ai-data-center', 'ak-12']
    },
    {
      id: 'history', name: 'History', title: 'History', accent: '#3FBFAD', page: '/history/',
      blurb: 'The past, mapped. Follow famous journeys and events across the world, year by year.',
      tiles: ['dakar-rally', 'mars-rovers', 'great-explorers']
    },
    {
      id: 'transport', name: 'Transport', title: 'Transport', accent: '#C77DFF', page: '/transport/',
      blurb: 'How people, goods and data move: metros, railways and the networks that shape cities.',
      tiles: ['us-airfields', 'africa-fibre-backbone', 'usa-railways']
    },
    {
      id: 'nature', name: 'Nature', title: 'Nature', accent: '#7BC86C', page: '/nature/',
      blurb: 'Wildfires, wildlife and the forces that shape the land, mapped from real data.',
      tiles: ['harrier-migration', 'shorebird-migration', 'us-wildfires']
    },
    {
      id: 'economy', name: 'Economy', title: 'Economy', accent: '#E9B949', page: '/economy/',
      blurb: 'Money, markets and the signals that move them, from official data.',
      tiles: ['us-yield-curve-3d']
    }
  ],

  charts: [
    {
      id: 'a320-vs-737-hydraulics-3d', title: "Airbus A320 vs Boeing 737: Their Hydraulic Systems in 3D", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/a320-vs-737-hydraulics-3d.jpg', href: '/transport/a320-vs-737-hydraulics-3d/',
      desc: "An Airbus A320 and a Boeing 737-800 side by side, each on its maker's own drawings: make a hydraulic system fail on one and see what each aircraft has left."
    },
    {
      id: 'a320-hydraulics-3d', title: "Inside an Airbus A320: Its Three Hydraulic Systems in 3D", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/a320-hydraulics-3d.jpg', href: '/transport/a320-hydraulics-3d/',
      desc: "Green, Blue and Yellow on Airbus's own drawings: what each of the A320's three hydraulic systems moves, and what still works when one or two are lost."
    },
    {
      id: 'us-yield-curve-3d', title: "37 Years of the US Yield Curve in 3D", cats: ['economy'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/us-yield-curve-3d.jpg', href: '/economy/us-yield-curve-3d/',
      desc: "444 month-end US Treasury yield curves, 1990–2026: inverted before the 2001 and 2008 recessions, then for 26 month-ends in a row from 2022 to 2024."
    },
    {
      id: 'himalayan-vultures-3d', title: "Himalayan Vultures Climbing to 6,876 m, in 3D", cats: ['nature'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/himalayan-vultures-3d.jpg', href: '/nature/himalayan-vultures-3d/',
      desc: "1,276 ten-minute flights of 16 GPS-tagged vultures over Bhutan and Tibet, one fix a second: one climbed 1,239 m in under 4 minutes by circling in a thermal."
    },
    {
      id: 'tesla-model-3-electrical', title: "Inside a Tesla Model 3: Its Electrical System in 3D", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/tesla-model-3-electrical.jpg', href: '/transport/tesla-model-3-electrical/',
      desc: "Tesla's own drawings and wiring data in a car you can turn: the 400-volt battery, motors and cables, and 702 low-voltage wires in the colours of their insulation."
    },
    {
      id: 'arteries-3d', title: "The Heart, Arteries and Veins in 3D", cats: ['nature'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/arteries-3d.jpg', href: '/nature/arteries-3d/',
      desc: "383 named arteries and 158 named veins traced from a 3D model of an adult body and drawn at their real width: the arch of the aorta is 23 mm across."
    },
    {
      id: 'busiest-air-routes-3d', title: "America's 25 Busiest Air Routes in 3D", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/busiest-air-routes-3d.jpg', href: '/transport/busiest-air-routes-3d/',
      desc: "The 25 busiest US city pairs of 2025 as 3D arcs, each as thick as its daily passenger trips: Miami to New York leads with 17,612 a day."
    },
    {
      id: 'four-metros-3d', title: "Four Metros in 3D: Montreal, London, Moscow, Beijing", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/four-metros-3d.jpg', href: '/transport/four-metros-3d/',
      desc: "Four metro networks side by side in 3D, each station at its depth: Montreal's deepest platform is 29.6 m down, Moscow's 74 m."
    },
    {
      id: 'moscow-metro-3d', title: "Moscow's Metro in 3D: How Deep Every Station Goes", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/moscow-metro-3d.jpg', href: '/transport/moscow-metro-3d/',
      desc: "Every Moscow Metro line from 1 to 15 at the published depth of its stations, in a 3D chart you can turn: Maryina Roshcha is 74 metres down."
    },
    {
      id: 'nyc-subway-3d', title: "New York's Subway in 3D: Underground, Open Cut or Elevated", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/nyc-subway-3d.jpg', href: '/transport/nyc-subway-3d/',
      desc: "Every NYC Subway line raised or lowered to its MTA structure type, in a 3D chart you can turn: 155 of 475 stations are elevated or on viaducts."
    },
    {
      id: 'beijing-subway-3d', title: "Beijing's Subway in 3D: Which Floor Every Platform Is On", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/beijing-subway-3d.jpg', href: '/transport/beijing-subway-3d/',
      desc: "Every Beijing Subway line drawn on the floor its platforms occupy, B1 to B5 or elevated, in a 3D chart you can turn: most platforms are on B2."
    },
    {
      id: 'london-tube-3d', title: "London's Tube in 3D: How Deep Every Station Goes", cats: ['transport'], isNew: true,
      tags: ["3D"], thumb: '/thumbs/london-tube-3d.jpg', href: '/transport/london-tube-3d/',
      desc: "Every Underground line drawn at the real depth of its platforms, in a 3D chart you can turn: Hampstead's platforms are 58.5 m below the street."
    },
    {
      id: 'tax-map', title: "How Much Do Countries Tax? The World Map, 1990–2024", cats: ['history'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/tax-map.jpg', href: '/history/tax-map/',
      desc: 'Tax revenue as a share of GDP in 143 countries, year by year from 1990, coloured from white through blue to red, with the 38 OECD countries since 1965.'
    },
    {
      id: 'blue-whale-migration', title: "California to the Costa Rica Dome: A Year of Blue Whale Migration", cats: ['nature'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/blue-whale-migration.jpg', href: '/nature/blue-whale-migration/',
      desc: '87 satellite-tagged blue whales as trails of light, feeding off California and Oregon and migrating to the Costa Rica Dome off Central America.'
    },
    {
      id: 'whale-migration', title: "Humpbacks to Antarctica: A Year of Southern Whale Migration", cats: ['nature'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/whale-migration.jpg', href: '/nature/whale-migration/',
      desc: '48 satellite-tagged whales as trails of light: humpbacks from the Great Barrier Reef to Antarctic waters, and the first two Antarctic blue whales ever tagged.'
    },
    {
      id: 'out-of-africa', title: "Out of Africa: How Modern Humans Reached Every Continent", cats: ['history'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/out-of-africa.jpg', href: '/history/out-of-africa/',
      desc: "The oldest dated evidence of Homo sapiens in each region, from Morocco 315,000 years ago to New Zealand, every date from a peer-reviewed study."
    },
    {
      id: 'human-traces', title: "Four Million Years of Human Traces in Africa, Asia and Europe", cats: ['history'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/human-traces.jpg', href: '/history/human-traces/',
      desc: "1,347 dated sites with human fossils or stone tools from the ROAD database, spreading out of Africa over four million years."
    },
    {
      id: 'ancient-dna', title: "Ancient DNA: 17,540 People Who Lived Before Us, Mapped", cats: ['history'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/ancient-dna.jpg', href: '/history/ancient-dna/',
      desc: "Every ancient person in the Allen Ancient DNA Resource, appearing on a world map at the age of their remains, from Neanderthals to the Middle Ages."
    },
    {
      id: 'harrier-migration', title: "Europe to Africa and Back: A Year of Montagu's Harrier Migration", cats: ['nature'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/harrier-migration.jpg', href: '/nature/harrier-migration/',
      desc: '29 Montagu\'s harriers tracked by satellite fly from their nests in northern Europe to West Africa and back, drawn as trails of light over one year.'
    },
    {
      id: 'china-nuclear', title: "Every Nuclear Reactor in China, 1991–2024", cats: ['energy'], isNew: true, noTile: ['energy'],
      tags: ['Map', 'Animated'], thumb: '/thumbs/china-nuclear.jpg', href: '/energy/china-nuclear/',
      desc: "All 85 reactors in China on the IAEA list, plant by plant: from Qinshan in 1991 to 57 operating by 2024, with 28 more under construction."
    },
    {
      id: 'india-nuclear', title: "Every Nuclear Reactor in India, 1969–2024", cats: ['energy'], isNew: true, noTile: ['energy'],
      tags: ['Map', 'Animated'], thumb: '/thumbs/india-nuclear.jpg', href: '/energy/india-nuclear/',
      desc: "All 31 reactors in India on the IAEA list, plant by plant: from Tarapur in 1969 to Kudankulam and Kakrapar, with 7 under construction."
    },
    {
      id: 'russia-nuclear', title: "Every Nuclear Reactor in Russia, 1954–2024", cats: ['energy'], isNew: true, noTile: ['energy'],
      tags: ['Map', 'Animated'], thumb: '/thumbs/russia-nuclear.jpg', href: '/energy/russia-nuclear/',
      desc: "All 51 reactors in Russia on the IAEA list, plant by plant: from Obninsk in 1954 to the floating Akademik Lomonosov in the Arctic."
    },
    {
      id: 'germany-nuclear', title: "Every Nuclear Reactor in Germany, 1966–2023", cats: ['energy'], isNew: true, noTile: ['energy'],
      tags: ['Map', 'Animated'], thumb: '/thumbs/germany-nuclear.jpg', href: '/energy/germany-nuclear/',
      desc: "All 33 reactors in Germany on the IAEA list, plant by plant: from the 1960s to the last three shutdowns in April 2023."
    },
    {
      id: 'france-nuclear', title: "Every Nuclear Reactor in France, 1960–2024", cats: ['energy'], isNew: true, noTile: ['energy'],
      tags: ['Map', 'Animated'], thumb: '/thumbs/france-nuclear.jpg', href: '/energy/france-nuclear/',
      desc: "All 70 reactors in France on the IAEA list, plant by plant: the 1980s build-out to Flamanville 3, connected in December 2024."
    },
    {
      id: 'us-nuclear', title: 'Every Nuclear Reactor in the USA, 1957–2024', cats: ['energy'], isNew: true, noTile: ['energy'],
      tags: ['Map', 'Animated'], thumb: '/thumbs/us-nuclear.jpg', href: '/energy/us-nuclear/',
      desc: 'All 135 US power reactors from the official IAEA list, plant by plant: the 1970s build-out, the long pause, the shutdowns and Vogtle 3 and 4.'
    },
    {
      id: 'china-dams', title: "China's Big Reservoirs, Year by Year", cats: ['energy'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/china-dams.jpg', href: '/energy/china-dams/',
      desc: "3,087 of China's large reservoirs appearing in the year they were completed, sized by storage: from the 1950s irrigation boom to the Three Gorges and Baihetan."
    },
    {
      id: 'us-dams', title: 'Every Dam in America, Year by Year', cats: ['energy'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/us-dams.jpg', href: '/energy/us-dams/',
      desc: 'All 73,573 dated dams in the US National Inventory of Dams, lit up as they were finished, with the biggest reservoirs sized by storage and the 1950s–70s building boom.'
    },
    {
      id: 'wifi-house', title: 'How Wi-Fi Fills a House: Wave Physics vs. the Planning Model', cats: ['energy'], isNew: true, noTile: ['energy'],   // picture kept off the home-page Energy tile
      tags: ['Heatmap', 'Interactive'], thumb: '/thumbs/wifi-house.jpg', href: '/energy/wifi-house/',
      desc: "A Wi-Fi router in a three-room house, computed from Maxwell's equations and with the standard planning model, both using wall data from ITU-R P.2040. Move the router and compare."
    },
    {
      id: 'us-airfields', title: "America's New Airfields and Helipads, 1981–2026", cats: ['transport'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/us-airfields.jpg', href: '/transport/us-airfields/',
      desc: 'All 18,082 US airports, heliports and seaplane bases in the FAA register, lit up in the month each was added: 11,307 since 1981, more than four in ten of them heliports.'
    },
    {
      id: 'dakar-rally', title: 'Every Dakar Rally Route, 1979–2026', cats: ['history'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/dakar-rally.jpg', href: '/history/dakar-rally/',
      desc: 'All 47 Dakar Rally routes as trails of light, stop by stop: across the Sahara from Paris, to South America after 2008, and through Saudi Arabia since 2020.'
    },
    {
      id: 'mars-rovers', title: 'Driving on Mars: Curiosity and Perseverance, 2012–2026', cats: ['history'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/mars-rovers.jpg', href: '/history/mars-rovers/',
      desc: 'Every drive of NASA\'s Curiosity and Perseverance rovers, from landing day to today, as trails of light on orbital images of Mars, with the height each has climbed.'
    },
    {
      id: 'shorebird-migration', title: 'Australia to the Arctic: A Year of Shorebird Migration', cats: ['nature'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/shorebird-migration.jpg', href: '/nature/shorebird-migration/',
      desc: '30 tracked shorebirds fly from southern Australia through East Asia to Arctic Siberia and back, drawn as trails of light over one year.'
    },
    {
      id: 'africa-fibre-backbone', title: "Africa's Fibre Backbone", cats: ['transport'], isNew: true,
      tags: ['Map', 'Interactive'], thumb: '/thumbs/africa-fibre-backbone.jpg', href: '/transport/africa-fibre-backbone/',
      desc: 'About 286,000 km of mapped fibre-optic routes in 40 African countries, from 76 operators. Click a country to zoom in on its network.'
    },
    {
      id: 'us-wildfires', title: 'Timeline of US Wildfires, 1984–2024', cats: ['nature'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/us-wildfires.jpg', href: '/nature/us-wildfires/',
      desc: 'Every large US wildfire since 1984, Alaska included: burning peaks that grow with acres burned, plus a heatmap of where the land keeps burning.'
    },
    {
      id: 'usa-railways', title: "Timeline of America's Railways, 1830–2026", cats: ['transport'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/usa-railways.jpg', href: '/transport/usa-railways/',
      desc: 'Watch US railroads spread west from 1830 to 1911, about 340,000 km of track, then the first high-speed lines: Acela and Brightline.'
    },
    {
      id: 'china-high-speed-rail', title: "Timeline of China's Railways, 1894–2026", cats: ['transport'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/china-high-speed-rail.jpg', href: '/transport/china-high-speed-rail/',
      desc: 'China\'s railways from the 1890s: the great historic lines in blue, then the high-speed network in red from 2003, extending year by year.'
    },
    {
      id: 'metro-growth', title: 'How Six Great Metros Grew', cats: ['transport'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/metro-growth.jpg', href: '/transport/metro-growth/',
      desc: 'Watch six metros grow year by year since 1863, drawn at the same scale: London, Paris, Moscow, Beijing, Tunis and Los Angeles.'
    },
    {
      id: 'oil-gas-flows', title: 'How Oil and Gas Move Around the World', cats: ['energy'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/oil-gas-flows.jpg', href: '/energy/oil-gas-flows/',
      desc: 'Where the world\'s oil and natural gas travel: tanker and LNG routes through Hormuz, Malacca and Suez, and the big oil and gas pipelines.'
    },
    {
      id: 'magnetic-shield', title: "Earth's Magnetic Shield vs. Solar Storms", cats: ['energy'], isNew: true,
      tags: ['Diagram', 'Animated'], thumb: '/thumbs/magnetic-shield.jpg', href: '/energy/magnetic-shield/',
      desc: 'How Earth\'s magnetic field shields us from the solar wind, and what a solar flare and a CME do to it: radio blackouts, squeezed shield, auroras and power grids.'
    },
    {
      id: 'hemoglobin', title: 'Anatomy of Hemoglobin: the Oxygen Carrier in 3D', cats: ['anatomy'], isNew: true,
      tags: ['3D', 'Interactive'], thumb: '/thumbs/hemoglobin.jpg', href: '/anatomy/hemoglobin/',
      desc: 'Real human hemoglobin from X-ray crystal structures: take its four chains apart, give it oxygen and watch one half turn 13°, then see the sickle-cell valine plug into the next molecule.'
    },
    {
      id: 'dna', title: 'Anatomy of DNA: the Double Helix in 3D', cats: ['anatomy'], isNew: true,
      tags: ['3D', 'Interactive'], thumb: '/thumbs/dna.jpg', href: '/anatomy/dna/',
      desc: 'Spin it, unzip it, hover any part. Built on the first 30 letters of the human β-globin gene, including the one-letter change behind sickle-cell disease.'
    },
    {
      id: 'iss', title: 'Anatomy of the International Space Station', cats: ['anatomy'], isNew: true,
      tags: ['3D', 'Exploded view'], thumb: '/thumbs/iss.jpg', href: '/anatomy/iss/',
      desc: 'A 3D International Space Station you can turn and take apart. Hover any module, solar wing or robotic arm to see what it does and when it was added.'
    },
    {
      id: 'great-explorers', title: 'The Journeys of 10 Great Explorers', cats: ['history'], isNew: true,
      tags: ['Map', 'Animated'], thumb: '/thumbs/great-explorers.jpg', href: '/history/great-explorers/',
      desc: 'Every major journey of ten famous explorers, from Leif Erikson to Amundsen. Press play to watch the routes unfold across 900 years.'
    },
    {
      id: 'sailboat', title: 'Anatomy of a Sailboat', cats: ['anatomy'], isNew: true, noTile: true,   // white picture: kept off the home-page Anatomy tile
      tags: ['3D', 'Interactive'], thumb: '/thumbs/sailboat.jpg', href: '/anatomy/sailboat/',
      desc: 'A 3D sailboat you can turn. Hover a part, or switch on every label, to see what each one does.'
    },
    {
      id: 'ai-data-center', title: 'Inside an AI Data Center', cats: ['anatomy'], isNew: true,
      tags: ['Diagram', 'Interactive'], thumb: '/thumbs/ai-data-center.jpg', href: '/anatomy/ai-data-center/',
      desc: 'Compute, storage, networking, power and cooling. Hover any part to see what it does and how it connects.'
    },
    {
      id: 'ak-12', title: 'Anatomy of the AK-12', cats: ['anatomy'], isNew: true,
      tags: ['3D', 'Exploded view'], thumb: '/thumbs/ak-12.jpg', href: '/anatomy/ak-12/',
      desc: 'A 3D model you can turn and take apart. Hover any part, from the muzzle brake to the folding stock, to see what it does.'
    },
    {
      id: 'hk416-a8', title: 'Anatomy of the HK416 A8', cats: ['anatomy'], isNew: true,
      tags: ['3D', 'Exploded view'], thumb: '/thumbs/hk416-a8.jpg', href: '/anatomy/hk416-a8/',
      desc: 'A 3D model you can turn and take apart. Hover any part, from the flash hider to the buffer tube, to see what it does.'
    },
    {
      id: 'us-energy-losses', title: "Where America's Energy Goes", cats: ['energy'],
      tags: ['Sankey', 'Animated'], thumb: '/thumbs/us-energy-losses.jpg', href: '/energy/us-energy-losses/',
      desc: 'All US energy in 2024, from source to use. Follow the particles and a short guided tour: two-thirds of it is lost as heat.'
    },
    {
      id: 'china-night-lights', title: 'China After Dark', cats: ['energy'],
      tags: ['Satellite', 'Animated'], thumb: '/thumbs/china-night-lights.jpg', href: '/energy/china-night-lights/',
      desc: 'Satellite night lights from 1992 to 2024. Watch light spread from a few coastal cities across the country.'
    },
    {
      id: 'us-ai-data-centers-map', title: "America's AI Power Map", cats: ['energy'],
      tags: ['Map', 'Animated'], thumb: '/thumbs/us-ai-data-centers-map.jpg', href: '/energy/us-ai-data-centers-map/',
      desc: '77 US AI data centers, online and planned. Play the timeline from 2023 to 2029 and watch capacity grow past 40 GW.'
    },
    {
      id: 'data-center-power-context', title: 'How Much Power Does AI Need?', cats: ['energy'],
      tags: ['3D', 'Animated'], thumb: '/thumbs/data-center-power-context.jpg', href: '/energy/data-center-power-context/',
      desc: 'One planned AI campus next to everyday power users, from a bus depot to a whole city and a nuclear reactor.'
    },
    {
      id: 'norwegian-power-station-locations', title: "Norway's Power Stations", cats: ['energy'],
      tags: ['Map'], thumb: '/thumbs/norwegian-power-station-locations.jpg', href: '/energy/norwegian-power-station-locations/',
      desc: 'Every generating station with a known location, sized by capacity. 39.2 GW in total, 85% of it from water.'
    }
  ]
};
