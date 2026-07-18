import type { Experience } from "@/types/experience";

/**
 * 100 curated travel experiences used throughout the app.
 * Generated deterministically (see scripts/gen.mjs) — this is the local
 * dataset the PM asked us to produce with an AI assistant.
 */
export const experiences: Experience[] = [
  {
    "id": "exp-001",
    "title": "Coastal Sailing Adventure in Split",
    "description": "Set sail across turquoise waters, anchoring at hidden coves for a swim. A curated adventure experience in Split, Croatia.",
    "category": "Adventure",
    "destination": {
      "city": "Split",
      "country": "Croatia"
    },
    "price": 25,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-001/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Split, Croatia",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-002",
    "title": "Old Town Walking Tour in Kyoto",
    "description": "Wander cobblestone lanes while a local storyteller unpacks the city's past. A curated culture experience in Kyoto, Japan.",
    "category": "Culture",
    "destination": {
      "city": "Kyoto",
      "country": "Japan"
    },
    "price": 110,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-002/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Kyoto, Japan",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-003",
    "title": "Street-Food Tour in Bangkok",
    "description": "Graze your way through legendary stalls with a food-obsessed local. A curated food experience in Bangkok, Thailand.",
    "category": "Food",
    "destination": {
      "city": "Bangkok",
      "country": "Thailand"
    },
    "price": 195,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-003/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Bangkok, Thailand",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-004",
    "title": "Sunrise Yoga Retreat in Lisbon",
    "description": "Flow through a gentle practice as the sun crests the horizon. A curated wellness experience in Lisbon, Portugal.",
    "category": "Wellness",
    "destination": {
      "city": "Lisbon",
      "country": "Portugal"
    },
    "price": 50,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-004/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Lisbon, Portugal",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-005",
    "title": "Rainforest Wildlife Safari in Marrakech",
    "description": "Track exotic wildlife with a naturalist through lush jungle trails. A curated nature experience in Marrakech, Morocco.",
    "category": "Nature",
    "destination": {
      "city": "Marrakech",
      "country": "Morocco"
    },
    "price": 135,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-005/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Marrakech, Morocco",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-006",
    "title": "Whitewater Rafting Expedition in Reykjavik",
    "description": "Paddle through roaring rapids with an expert guide leading the way. A curated adventure experience in Reykjavik, Iceland.",
    "category": "Adventure",
    "destination": {
      "city": "Reykjavik",
      "country": "Iceland"
    },
    "price": 220,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-006/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Reykjavik, Iceland",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-007",
    "title": "Ancient Temple Discovery in Queenstown",
    "description": "Explore centuries-old temples and the rituals that keep them alive. A curated culture experience in Queenstown, New Zealand.",
    "category": "Culture",
    "destination": {
      "city": "Queenstown",
      "country": "New Zealand"
    },
    "price": 75,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-007/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Queenstown, New Zealand",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-008",
    "title": "Authentic Cooking Class in Cusco",
    "description": "Shop the market, then cook a regional feast from scratch. A curated food experience in Cusco, Peru.",
    "category": "Food",
    "destination": {
      "city": "Cusco",
      "country": "Peru"
    },
    "price": 160,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-008/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Cusco, Peru",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-009",
    "title": "Thermal Spa Day in Ubud",
    "description": "Unwind between mineral pools, steam rooms, and quiet gardens. A curated wellness experience in Ubud, Indonesia.",
    "category": "Wellness",
    "destination": {
      "city": "Ubud",
      "country": "Indonesia"
    },
    "price": 245,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-009/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Ubud, Indonesia",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-010",
    "title": "National Park Guided Hike in Cape Town",
    "description": "Summit scenic viewpoints with a ranger who knows every ridgeline. A curated nature experience in Cape Town, South Africa.",
    "category": "Nature",
    "destination": {
      "city": "Cape Town",
      "country": "South Africa"
    },
    "price": 100,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-010/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Cape Town, South Africa",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-011",
    "title": "Sunrise Summit Trek in Barcelona",
    "description": "Hike to a scenic ridge before dawn and watch the sky ignite over the peaks. A curated adventure experience in Barcelona, Spain.",
    "category": "Adventure",
    "destination": {
      "city": "Barcelona",
      "country": "Spain"
    },
    "price": 185,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-011/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Barcelona, Spain",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-012",
    "title": "Historic Palace Tour in Oaxaca",
    "description": "Step inside opulent halls and hear the intrigues of former royals. A curated culture experience in Oaxaca, Mexico.",
    "category": "Culture",
    "destination": {
      "city": "Oaxaca",
      "country": "Mexico"
    },
    "price": 40,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-012/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Oaxaca, Mexico",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-013",
    "title": "Wine & Cheese Tasting in Hanoi",
    "description": "Sample small-batch wines paired with artisan cheeses. A curated food experience in Hanoi, Vietnam.",
    "category": "Food",
    "destination": {
      "city": "Hanoi",
      "country": "Vietnam"
    },
    "price": 125,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-013/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Hanoi, Vietnam",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-014",
    "title": "Meditation & Mindfulness Session in Chiang Mai",
    "description": "Reset with a guided practice in a serene natural setting. A curated wellness experience in Chiang Mai, Thailand.",
    "category": "Wellness",
    "destination": {
      "city": "Chiang Mai",
      "country": "Thailand"
    },
    "price": 210,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-014/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Chiang Mai, Thailand",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-015",
    "title": "Whale Watching Cruise in Interlaken",
    "description": "Head offshore to spot breaching whales and playful dolphins. A curated nature experience in Interlaken, Switzerland.",
    "category": "Nature",
    "destination": {
      "city": "Interlaken",
      "country": "Switzerland"
    },
    "price": 65,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-015/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Interlaken, Switzerland",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-016",
    "title": "Canopy Ziplining Adventure in Santorini",
    "description": "Soar between treetops on a network of high-speed ziplines. A curated adventure experience in Santorini, Greece.",
    "category": "Adventure",
    "destination": {
      "city": "Santorini",
      "country": "Greece"
    },
    "price": 150,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-016/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Santorini, Greece",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-017",
    "title": "Artisan Craft Workshop in Istanbul",
    "description": "Learn a traditional craft hands-on from a master maker. A curated culture experience in Istanbul, Turkey.",
    "category": "Culture",
    "destination": {
      "city": "Istanbul",
      "country": "Turkey"
    },
    "price": 235,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-017/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Istanbul, Turkey",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-018",
    "title": "Night Market Food Crawl in Rishikesh",
    "description": "Follow the lantern light from one sizzling stall to the next. A curated food experience in Rishikesh, India.",
    "category": "Food",
    "destination": {
      "city": "Rishikesh",
      "country": "India"
    },
    "price": 90,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-018/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Rishikesh, India",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-019",
    "title": "Forest Bathing Walk in Banff",
    "description": "Slow down and reconnect on a guided walk through ancient woods. A curated wellness experience in Banff, Canada.",
    "category": "Wellness",
    "destination": {
      "city": "Banff",
      "country": "Canada"
    },
    "price": 175,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-019/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Banff, Canada",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-020",
    "title": "Northern Lights Chase in Florence",
    "description": "Journey beyond the city glow to hunt the dancing aurora. A curated nature experience in Florence, Italy.",
    "category": "Nature",
    "destination": {
      "city": "Florence",
      "country": "Italy"
    },
    "price": 30,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-020/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Florence, Italy",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-021",
    "title": "Sea Kayaking Escape in Porto",
    "description": "Glide along the coastline, exploring sea caves and quiet lagoons. A curated adventure experience in Porto, Portugal.",
    "category": "Adventure",
    "destination": {
      "city": "Porto",
      "country": "Portugal"
    },
    "price": 115,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-021/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Porto, Portugal",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-022",
    "title": "Museum & Gallery Hop in Dubrovnik",
    "description": "Skip the lines and see the highlights with an art historian. A curated culture experience in Dubrovnik, Croatia.",
    "category": "Culture",
    "destination": {
      "city": "Dubrovnik",
      "country": "Croatia"
    },
    "price": 200,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-022/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Dubrovnik, Croatia",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-023",
    "title": "Farm-to-Table Dinner in Zanzibar",
    "description": "Dine among the fields on a menu harvested hours earlier. A curated food experience in Zanzibar, Tanzania.",
    "category": "Food",
    "destination": {
      "city": "Zanzibar",
      "country": "Tanzania"
    },
    "price": 55,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-023/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Zanzibar, Tanzania",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-024",
    "title": "Ayurvedic Wellness Ritual in Wadi Musa",
    "description": "Restore balance with a personalized treatment and herbal tea. A curated wellness experience in Wadi Musa, Jordan.",
    "category": "Wellness",
    "destination": {
      "city": "Wadi Musa",
      "country": "Jordan"
    },
    "price": 140,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-024/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Wadi Musa, Jordan",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-025",
    "title": "Botanical Garden Stroll in Kathmandu",
    "description": "Meander through rare flora with a resident botanist. A curated nature experience in Kathmandu, Nepal.",
    "category": "Nature",
    "destination": {
      "city": "Kathmandu",
      "country": "Nepal"
    },
    "price": 225,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-025/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Kathmandu, Nepal",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-026",
    "title": "Paragliding Flight in Ha Long",
    "description": "Launch from a mountain ridge for a bird's-eye view of the landscape. A curated adventure experience in Ha Long, Vietnam.",
    "category": "Adventure",
    "destination": {
      "city": "Ha Long",
      "country": "Vietnam"
    },
    "price": 80,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-026/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Ha Long, Vietnam",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-027",
    "title": "Traditional Dance Evening in Seville",
    "description": "Enjoy an intimate evening of music, costume, and timeless choreography. A curated culture experience in Seville, Spain.",
    "category": "Culture",
    "destination": {
      "city": "Seville",
      "country": "Spain"
    },
    "price": 165,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-027/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Seville, Spain",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-028",
    "title": "Coffee Roastery Experience in Buenos Aires",
    "description": "Cup and roast beside a champion barista in a working roastery. A curated food experience in Buenos Aires, Argentina.",
    "category": "Food",
    "destination": {
      "city": "Buenos Aires",
      "country": "Argentina"
    },
    "price": 250,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-028/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Buenos Aires, Argentina",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-029",
    "title": "Hot Spring Soak in Sedona",
    "description": "Ease into steaming natural pools framed by mountains. A curated wellness experience in Sedona, United States.",
    "category": "Wellness",
    "destination": {
      "city": "Sedona",
      "country": "United States"
    },
    "price": 105,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-029/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Sedona, United States",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-030",
    "title": "Coral Reef Snorkeling in Nelson",
    "description": "Float above vivid reefs teeming with tropical fish. A curated nature experience in Nelson, New Zealand.",
    "category": "Nature",
    "destination": {
      "city": "Nelson",
      "country": "New Zealand"
    },
    "price": 190,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-030/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Nelson, New Zealand",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-031",
    "title": "Dune Buggy Safari in Split",
    "description": "Race across rugged terrain and finish with tea as the sun sets. A curated adventure experience in Split, Croatia.",
    "category": "Adventure",
    "destination": {
      "city": "Split",
      "country": "Croatia"
    },
    "price": 45,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-031/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Split, Croatia",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-032",
    "title": "Heritage Village Visit in Kyoto",
    "description": "Meet artisans and farmers keeping age-old customs alive. A curated culture experience in Kyoto, Japan.",
    "category": "Culture",
    "destination": {
      "city": "Kyoto",
      "country": "Japan"
    },
    "price": 130,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-032/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Kyoto, Japan",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-033",
    "title": "Harborside Seafood Feast in Bangkok",
    "description": "Feast on the day's catch grilled at the water's edge. A curated food experience in Bangkok, Thailand.",
    "category": "Food",
    "destination": {
      "city": "Bangkok",
      "country": "Thailand"
    },
    "price": 215,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-033/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Bangkok, Thailand",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-034",
    "title": "Sound Healing Ceremony in Lisbon",
    "description": "Drift into deep calm surrounded by singing bowls and gongs. A curated wellness experience in Lisbon, Portugal.",
    "category": "Wellness",
    "destination": {
      "city": "Lisbon",
      "country": "Portugal"
    },
    "price": 70,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-034/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Lisbon, Portugal",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-035",
    "title": "Glacier Discovery Walk in Marrakech",
    "description": "Crunch across ancient ice and blue crevasses with a guide. A curated nature experience in Marrakech, Morocco.",
    "category": "Nature",
    "destination": {
      "city": "Marrakech",
      "country": "Morocco"
    },
    "price": 155,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-035/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Marrakech, Morocco",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-036",
    "title": "Via Ferrata Climbing Route in Reykjavik",
    "description": "Scale sheer cliffs on a secured iron path with panoramic rewards. A curated adventure experience in Reykjavik, Iceland.",
    "category": "Adventure",
    "destination": {
      "city": "Reykjavik",
      "country": "Iceland"
    },
    "price": 240,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-036/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Reykjavik, Iceland",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-037",
    "title": "Street Art & Murals Tour in Queenstown",
    "description": "Decode the city's vibrant murals with a resident artist. A curated culture experience in Queenstown, New Zealand.",
    "category": "Culture",
    "destination": {
      "city": "Queenstown",
      "country": "New Zealand"
    },
    "price": 95,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-037/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Queenstown, New Zealand",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-038",
    "title": "Spice Market Tasting Walk in Cusco",
    "description": "Follow the aromas through a historic spice bazaar. A curated food experience in Cusco, Peru.",
    "category": "Food",
    "destination": {
      "city": "Cusco",
      "country": "Peru"
    },
    "price": 180,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-038/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Cusco, Peru",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-039",
    "title": "Coastal Wellness Getaway in Ubud",
    "description": "Combine breathwork, movement, and rest by the sea. A curated wellness experience in Ubud, Indonesia.",
    "category": "Wellness",
    "destination": {
      "city": "Ubud",
      "country": "Indonesia"
    },
    "price": 35,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-039/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Ubud, Indonesia",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-040",
    "title": "Wild Stargazing Night in Cape Town",
    "description": "Escape light pollution for a guided tour of the night sky. A curated nature experience in Cape Town, South Africa.",
    "category": "Nature",
    "destination": {
      "city": "Cape Town",
      "country": "South Africa"
    },
    "price": 120,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-040/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Cape Town, South Africa",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-041",
    "title": "Coastal Sailing Adventure in Barcelona",
    "description": "Set sail across turquoise waters, anchoring at hidden coves for a swim. A curated adventure experience in Barcelona, Spain.",
    "category": "Adventure",
    "destination": {
      "city": "Barcelona",
      "country": "Spain"
    },
    "price": 205,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-041/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Barcelona, Spain",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-042",
    "title": "Old Town Walking Tour in Oaxaca",
    "description": "Wander cobblestone lanes while a local storyteller unpacks the city's past. A curated culture experience in Oaxaca, Mexico.",
    "category": "Culture",
    "destination": {
      "city": "Oaxaca",
      "country": "Mexico"
    },
    "price": 60,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-042/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Oaxaca, Mexico",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-043",
    "title": "Street-Food Tour in Hanoi",
    "description": "Graze your way through legendary stalls with a food-obsessed local. A curated food experience in Hanoi, Vietnam.",
    "category": "Food",
    "destination": {
      "city": "Hanoi",
      "country": "Vietnam"
    },
    "price": 145,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-043/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Hanoi, Vietnam",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-044",
    "title": "Sunrise Yoga Retreat in Chiang Mai",
    "description": "Flow through a gentle practice as the sun crests the horizon. A curated wellness experience in Chiang Mai, Thailand.",
    "category": "Wellness",
    "destination": {
      "city": "Chiang Mai",
      "country": "Thailand"
    },
    "price": 230,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-044/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Chiang Mai, Thailand",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-045",
    "title": "Rainforest Wildlife Safari in Interlaken",
    "description": "Track exotic wildlife with a naturalist through lush jungle trails. A curated nature experience in Interlaken, Switzerland.",
    "category": "Nature",
    "destination": {
      "city": "Interlaken",
      "country": "Switzerland"
    },
    "price": 85,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-045/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Interlaken, Switzerland",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-046",
    "title": "Whitewater Rafting Expedition in Santorini",
    "description": "Paddle through roaring rapids with an expert guide leading the way. A curated adventure experience in Santorini, Greece.",
    "category": "Adventure",
    "destination": {
      "city": "Santorini",
      "country": "Greece"
    },
    "price": 170,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-046/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Santorini, Greece",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-047",
    "title": "Ancient Temple Discovery in Istanbul",
    "description": "Explore centuries-old temples and the rituals that keep them alive. A curated culture experience in Istanbul, Turkey.",
    "category": "Culture",
    "destination": {
      "city": "Istanbul",
      "country": "Turkey"
    },
    "price": 25,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-047/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Istanbul, Turkey",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-048",
    "title": "Authentic Cooking Class in Rishikesh",
    "description": "Shop the market, then cook a regional feast from scratch. A curated food experience in Rishikesh, India.",
    "category": "Food",
    "destination": {
      "city": "Rishikesh",
      "country": "India"
    },
    "price": 110,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-048/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Rishikesh, India",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-049",
    "title": "Thermal Spa Day in Banff",
    "description": "Unwind between mineral pools, steam rooms, and quiet gardens. A curated wellness experience in Banff, Canada.",
    "category": "Wellness",
    "destination": {
      "city": "Banff",
      "country": "Canada"
    },
    "price": 195,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-049/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Banff, Canada",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-050",
    "title": "National Park Guided Hike in Florence",
    "description": "Summit scenic viewpoints with a ranger who knows every ridgeline. A curated nature experience in Florence, Italy.",
    "category": "Nature",
    "destination": {
      "city": "Florence",
      "country": "Italy"
    },
    "price": 50,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-050/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Florence, Italy",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-051",
    "title": "Sunrise Summit Trek in Porto",
    "description": "Hike to a scenic ridge before dawn and watch the sky ignite over the peaks. A curated adventure experience in Porto, Portugal.",
    "category": "Adventure",
    "destination": {
      "city": "Porto",
      "country": "Portugal"
    },
    "price": 135,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-051/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Porto, Portugal",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-052",
    "title": "Historic Palace Tour in Dubrovnik",
    "description": "Step inside opulent halls and hear the intrigues of former royals. A curated culture experience in Dubrovnik, Croatia.",
    "category": "Culture",
    "destination": {
      "city": "Dubrovnik",
      "country": "Croatia"
    },
    "price": 220,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-052/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Dubrovnik, Croatia",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-053",
    "title": "Wine & Cheese Tasting in Zanzibar",
    "description": "Sample small-batch wines paired with artisan cheeses. A curated food experience in Zanzibar, Tanzania.",
    "category": "Food",
    "destination": {
      "city": "Zanzibar",
      "country": "Tanzania"
    },
    "price": 75,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-053/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Zanzibar, Tanzania",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-054",
    "title": "Meditation & Mindfulness Session in Wadi Musa",
    "description": "Reset with a guided practice in a serene natural setting. A curated wellness experience in Wadi Musa, Jordan.",
    "category": "Wellness",
    "destination": {
      "city": "Wadi Musa",
      "country": "Jordan"
    },
    "price": 160,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-054/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Wadi Musa, Jordan",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-055",
    "title": "Whale Watching Cruise in Kathmandu",
    "description": "Head offshore to spot breaching whales and playful dolphins. A curated nature experience in Kathmandu, Nepal.",
    "category": "Nature",
    "destination": {
      "city": "Kathmandu",
      "country": "Nepal"
    },
    "price": 245,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-055/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Kathmandu, Nepal",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-056",
    "title": "Canopy Ziplining Adventure in Ha Long",
    "description": "Soar between treetops on a network of high-speed ziplines. A curated adventure experience in Ha Long, Vietnam.",
    "category": "Adventure",
    "destination": {
      "city": "Ha Long",
      "country": "Vietnam"
    },
    "price": 100,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-056/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Ha Long, Vietnam",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-057",
    "title": "Artisan Craft Workshop in Seville",
    "description": "Learn a traditional craft hands-on from a master maker. A curated culture experience in Seville, Spain.",
    "category": "Culture",
    "destination": {
      "city": "Seville",
      "country": "Spain"
    },
    "price": 185,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-057/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Seville, Spain",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-058",
    "title": "Night Market Food Crawl in Buenos Aires",
    "description": "Follow the lantern light from one sizzling stall to the next. A curated food experience in Buenos Aires, Argentina.",
    "category": "Food",
    "destination": {
      "city": "Buenos Aires",
      "country": "Argentina"
    },
    "price": 40,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-058/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Buenos Aires, Argentina",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-059",
    "title": "Forest Bathing Walk in Sedona",
    "description": "Slow down and reconnect on a guided walk through ancient woods. A curated wellness experience in Sedona, United States.",
    "category": "Wellness",
    "destination": {
      "city": "Sedona",
      "country": "United States"
    },
    "price": 125,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-059/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Sedona, United States",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-060",
    "title": "Northern Lights Chase in Nelson",
    "description": "Journey beyond the city glow to hunt the dancing aurora. A curated nature experience in Nelson, New Zealand.",
    "category": "Nature",
    "destination": {
      "city": "Nelson",
      "country": "New Zealand"
    },
    "price": 210,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-060/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Nelson, New Zealand",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-061",
    "title": "Sea Kayaking Escape in Split",
    "description": "Glide along the coastline, exploring sea caves and quiet lagoons. A curated adventure experience in Split, Croatia.",
    "category": "Adventure",
    "destination": {
      "city": "Split",
      "country": "Croatia"
    },
    "price": 65,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-061/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Split, Croatia",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-062",
    "title": "Museum & Gallery Hop in Kyoto",
    "description": "Skip the lines and see the highlights with an art historian. A curated culture experience in Kyoto, Japan.",
    "category": "Culture",
    "destination": {
      "city": "Kyoto",
      "country": "Japan"
    },
    "price": 150,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-062/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Kyoto, Japan",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-063",
    "title": "Farm-to-Table Dinner in Bangkok",
    "description": "Dine among the fields on a menu harvested hours earlier. A curated food experience in Bangkok, Thailand.",
    "category": "Food",
    "destination": {
      "city": "Bangkok",
      "country": "Thailand"
    },
    "price": 235,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-063/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Bangkok, Thailand",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-064",
    "title": "Ayurvedic Wellness Ritual in Lisbon",
    "description": "Restore balance with a personalized treatment and herbal tea. A curated wellness experience in Lisbon, Portugal.",
    "category": "Wellness",
    "destination": {
      "city": "Lisbon",
      "country": "Portugal"
    },
    "price": 90,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-064/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Lisbon, Portugal",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-065",
    "title": "Botanical Garden Stroll in Marrakech",
    "description": "Meander through rare flora with a resident botanist. A curated nature experience in Marrakech, Morocco.",
    "category": "Nature",
    "destination": {
      "city": "Marrakech",
      "country": "Morocco"
    },
    "price": 175,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-065/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Marrakech, Morocco",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-066",
    "title": "Paragliding Flight in Reykjavik",
    "description": "Launch from a mountain ridge for a bird's-eye view of the landscape. A curated adventure experience in Reykjavik, Iceland.",
    "category": "Adventure",
    "destination": {
      "city": "Reykjavik",
      "country": "Iceland"
    },
    "price": 30,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-066/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Reykjavik, Iceland",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-067",
    "title": "Traditional Dance Evening in Queenstown",
    "description": "Enjoy an intimate evening of music, costume, and timeless choreography. A curated culture experience in Queenstown, New Zealand.",
    "category": "Culture",
    "destination": {
      "city": "Queenstown",
      "country": "New Zealand"
    },
    "price": 115,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-067/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Queenstown, New Zealand",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-068",
    "title": "Coffee Roastery Experience in Cusco",
    "description": "Cup and roast beside a champion barista in a working roastery. A curated food experience in Cusco, Peru.",
    "category": "Food",
    "destination": {
      "city": "Cusco",
      "country": "Peru"
    },
    "price": 200,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-068/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Cusco, Peru",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-069",
    "title": "Hot Spring Soak in Ubud",
    "description": "Ease into steaming natural pools framed by mountains. A curated wellness experience in Ubud, Indonesia.",
    "category": "Wellness",
    "destination": {
      "city": "Ubud",
      "country": "Indonesia"
    },
    "price": 55,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-069/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Ubud, Indonesia",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-070",
    "title": "Coral Reef Snorkeling in Cape Town",
    "description": "Float above vivid reefs teeming with tropical fish. A curated nature experience in Cape Town, South Africa.",
    "category": "Nature",
    "destination": {
      "city": "Cape Town",
      "country": "South Africa"
    },
    "price": 140,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-070/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Cape Town, South Africa",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-071",
    "title": "Dune Buggy Safari in Barcelona",
    "description": "Race across rugged terrain and finish with tea as the sun sets. A curated adventure experience in Barcelona, Spain.",
    "category": "Adventure",
    "destination": {
      "city": "Barcelona",
      "country": "Spain"
    },
    "price": 225,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-071/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Barcelona, Spain",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-072",
    "title": "Heritage Village Visit in Oaxaca",
    "description": "Meet artisans and farmers keeping age-old customs alive. A curated culture experience in Oaxaca, Mexico.",
    "category": "Culture",
    "destination": {
      "city": "Oaxaca",
      "country": "Mexico"
    },
    "price": 80,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-072/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Oaxaca, Mexico",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-073",
    "title": "Harborside Seafood Feast in Hanoi",
    "description": "Feast on the day's catch grilled at the water's edge. A curated food experience in Hanoi, Vietnam.",
    "category": "Food",
    "destination": {
      "city": "Hanoi",
      "country": "Vietnam"
    },
    "price": 165,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-073/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Hanoi, Vietnam",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-074",
    "title": "Sound Healing Ceremony in Chiang Mai",
    "description": "Drift into deep calm surrounded by singing bowls and gongs. A curated wellness experience in Chiang Mai, Thailand.",
    "category": "Wellness",
    "destination": {
      "city": "Chiang Mai",
      "country": "Thailand"
    },
    "price": 250,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-074/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Chiang Mai, Thailand",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-075",
    "title": "Glacier Discovery Walk in Interlaken",
    "description": "Crunch across ancient ice and blue crevasses with a guide. A curated nature experience in Interlaken, Switzerland.",
    "category": "Nature",
    "destination": {
      "city": "Interlaken",
      "country": "Switzerland"
    },
    "price": 105,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-075/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Interlaken, Switzerland",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-076",
    "title": "Via Ferrata Climbing Route in Santorini",
    "description": "Scale sheer cliffs on a secured iron path with panoramic rewards. A curated adventure experience in Santorini, Greece.",
    "category": "Adventure",
    "destination": {
      "city": "Santorini",
      "country": "Greece"
    },
    "price": 190,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-076/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Santorini, Greece",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-077",
    "title": "Street Art & Murals Tour in Istanbul",
    "description": "Decode the city's vibrant murals with a resident artist. A curated culture experience in Istanbul, Turkey.",
    "category": "Culture",
    "destination": {
      "city": "Istanbul",
      "country": "Turkey"
    },
    "price": 45,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-077/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Istanbul, Turkey",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-078",
    "title": "Spice Market Tasting Walk in Rishikesh",
    "description": "Follow the aromas through a historic spice bazaar. A curated food experience in Rishikesh, India.",
    "category": "Food",
    "destination": {
      "city": "Rishikesh",
      "country": "India"
    },
    "price": 130,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-078/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Rishikesh, India",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-079",
    "title": "Coastal Wellness Getaway in Banff",
    "description": "Combine breathwork, movement, and rest by the sea. A curated wellness experience in Banff, Canada.",
    "category": "Wellness",
    "destination": {
      "city": "Banff",
      "country": "Canada"
    },
    "price": 215,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-079/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Banff, Canada",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-080",
    "title": "Wild Stargazing Night in Florence",
    "description": "Escape light pollution for a guided tour of the night sky. A curated nature experience in Florence, Italy.",
    "category": "Nature",
    "destination": {
      "city": "Florence",
      "country": "Italy"
    },
    "price": 70,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-080/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Florence, Italy",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-081",
    "title": "Coastal Sailing Adventure in Porto",
    "description": "Set sail across turquoise waters, anchoring at hidden coves for a swim. A curated adventure experience in Porto, Portugal.",
    "category": "Adventure",
    "destination": {
      "city": "Porto",
      "country": "Portugal"
    },
    "price": 155,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-081/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Porto, Portugal",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-082",
    "title": "Old Town Walking Tour in Dubrovnik",
    "description": "Wander cobblestone lanes while a local storyteller unpacks the city's past. A curated culture experience in Dubrovnik, Croatia.",
    "category": "Culture",
    "destination": {
      "city": "Dubrovnik",
      "country": "Croatia"
    },
    "price": 240,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-082/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Dubrovnik, Croatia",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-083",
    "title": "Street-Food Tour in Zanzibar",
    "description": "Graze your way through legendary stalls with a food-obsessed local. A curated food experience in Zanzibar, Tanzania.",
    "category": "Food",
    "destination": {
      "city": "Zanzibar",
      "country": "Tanzania"
    },
    "price": 95,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-083/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Zanzibar, Tanzania",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-084",
    "title": "Sunrise Yoga Retreat in Wadi Musa",
    "description": "Flow through a gentle practice as the sun crests the horizon. A curated wellness experience in Wadi Musa, Jordan.",
    "category": "Wellness",
    "destination": {
      "city": "Wadi Musa",
      "country": "Jordan"
    },
    "price": 180,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-084/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Wadi Musa, Jordan",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-085",
    "title": "Rainforest Wildlife Safari in Kathmandu",
    "description": "Track exotic wildlife with a naturalist through lush jungle trails. A curated nature experience in Kathmandu, Nepal.",
    "category": "Nature",
    "destination": {
      "city": "Kathmandu",
      "country": "Nepal"
    },
    "price": 35,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-085/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Kathmandu, Nepal",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-086",
    "title": "Whitewater Rafting Expedition in Ha Long",
    "description": "Paddle through roaring rapids with an expert guide leading the way. A curated adventure experience in Ha Long, Vietnam.",
    "category": "Adventure",
    "destination": {
      "city": "Ha Long",
      "country": "Vietnam"
    },
    "price": 120,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-086/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Ha Long, Vietnam",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-087",
    "title": "Ancient Temple Discovery in Seville",
    "description": "Explore centuries-old temples and the rituals that keep them alive. A curated culture experience in Seville, Spain.",
    "category": "Culture",
    "destination": {
      "city": "Seville",
      "country": "Spain"
    },
    "price": 205,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-087/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Seville, Spain",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-088",
    "title": "Authentic Cooking Class in Buenos Aires",
    "description": "Shop the market, then cook a regional feast from scratch. A curated food experience in Buenos Aires, Argentina.",
    "category": "Food",
    "destination": {
      "city": "Buenos Aires",
      "country": "Argentina"
    },
    "price": 60,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-088/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Buenos Aires, Argentina",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-089",
    "title": "Thermal Spa Day in Sedona",
    "description": "Unwind between mineral pools, steam rooms, and quiet gardens. A curated wellness experience in Sedona, United States.",
    "category": "Wellness",
    "destination": {
      "city": "Sedona",
      "country": "United States"
    },
    "price": 145,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-089/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Sedona, United States",
      "Rated 4.0 by past travelers"
    ]
  },
  {
    "id": "exp-090",
    "title": "National Park Guided Hike in Nelson",
    "description": "Summit scenic viewpoints with a ranger who knows every ridgeline. A curated nature experience in Nelson, New Zealand.",
    "category": "Nature",
    "destination": {
      "city": "Nelson",
      "country": "New Zealand"
    },
    "price": 230,
    "rating": 4.7,
    "imageUrl": "https://picsum.photos/seed/exp-090/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Nelson, New Zealand",
      "Rated 4.7 by past travelers"
    ]
  },
  {
    "id": "exp-091",
    "title": "Sunrise Summit Trek in Split",
    "description": "Hike to a scenic ridge before dawn and watch the sky ignite over the peaks. A curated adventure experience in Split, Croatia.",
    "category": "Adventure",
    "destination": {
      "city": "Split",
      "country": "Croatia"
    },
    "price": 85,
    "rating": 4.3,
    "imageUrl": "https://picsum.photos/seed/exp-091/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Split, Croatia",
      "Rated 4.3 by past travelers"
    ]
  },
  {
    "id": "exp-092",
    "title": "Historic Palace Tour in Kyoto",
    "description": "Step inside opulent halls and hear the intrigues of former royals. A curated culture experience in Kyoto, Japan.",
    "category": "Culture",
    "destination": {
      "city": "Kyoto",
      "country": "Japan"
    },
    "price": 170,
    "rating": 5,
    "imageUrl": "https://picsum.photos/seed/exp-092/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Kyoto, Japan",
      "Rated 5.0 by past travelers"
    ]
  },
  {
    "id": "exp-093",
    "title": "Wine & Cheese Tasting in Bangkok",
    "description": "Sample small-batch wines paired with artisan cheeses. A curated food experience in Bangkok, Thailand.",
    "category": "Food",
    "destination": {
      "city": "Bangkok",
      "country": "Thailand"
    },
    "price": 25,
    "rating": 4.6,
    "imageUrl": "https://picsum.photos/seed/exp-093/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Bangkok, Thailand",
      "Rated 4.6 by past travelers"
    ]
  },
  {
    "id": "exp-094",
    "title": "Meditation & Mindfulness Session in Lisbon",
    "description": "Reset with a guided practice in a serene natural setting. A curated wellness experience in Lisbon, Portugal.",
    "category": "Wellness",
    "destination": {
      "city": "Lisbon",
      "country": "Portugal"
    },
    "price": 110,
    "rating": 4.2,
    "imageUrl": "https://picsum.photos/seed/exp-094/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Lisbon, Portugal",
      "Rated 4.2 by past travelers"
    ]
  },
  {
    "id": "exp-095",
    "title": "Whale Watching Cruise in Marrakech",
    "description": "Head offshore to spot breaching whales and playful dolphins. A curated nature experience in Marrakech, Morocco.",
    "category": "Nature",
    "destination": {
      "city": "Marrakech",
      "country": "Morocco"
    },
    "price": 195,
    "rating": 4.9,
    "imageUrl": "https://picsum.photos/seed/exp-095/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Marrakech, Morocco",
      "Rated 4.9 by past travelers"
    ]
  },
  {
    "id": "exp-096",
    "title": "Canopy Ziplining Adventure in Reykjavik",
    "description": "Soar between treetops on a network of high-speed ziplines. A curated adventure experience in Reykjavik, Iceland.",
    "category": "Adventure",
    "destination": {
      "city": "Reykjavik",
      "country": "Iceland"
    },
    "price": 50,
    "rating": 4.5,
    "imageUrl": "https://picsum.photos/seed/exp-096/800/600",
    "duration": "2 hours",
    "highlights": [
      "2 hours guided adventure experience",
      "Small group hosted by a local expert",
      "Set in Reykjavik, Iceland",
      "Rated 4.5 by past travelers"
    ]
  },
  {
    "id": "exp-097",
    "title": "Artisan Craft Workshop in Queenstown",
    "description": "Learn a traditional craft hands-on from a master maker. A curated culture experience in Queenstown, New Zealand.",
    "category": "Culture",
    "destination": {
      "city": "Queenstown",
      "country": "New Zealand"
    },
    "price": 135,
    "rating": 4.1,
    "imageUrl": "https://picsum.photos/seed/exp-097/800/600",
    "duration": "3 hours",
    "highlights": [
      "3 hours guided culture experience",
      "Small group hosted by a local expert",
      "Set in Queenstown, New Zealand",
      "Rated 4.1 by past travelers"
    ]
  },
  {
    "id": "exp-098",
    "title": "Night Market Food Crawl in Cusco",
    "description": "Follow the lantern light from one sizzling stall to the next. A curated food experience in Cusco, Peru.",
    "category": "Food",
    "destination": {
      "city": "Cusco",
      "country": "Peru"
    },
    "price": 220,
    "rating": 4.8,
    "imageUrl": "https://picsum.photos/seed/exp-098/800/600",
    "duration": "Half day",
    "highlights": [
      "Half day guided food experience",
      "Small group hosted by a local expert",
      "Set in Cusco, Peru",
      "Rated 4.8 by past travelers"
    ]
  },
  {
    "id": "exp-099",
    "title": "Forest Bathing Walk in Ubud",
    "description": "Slow down and reconnect on a guided walk through ancient woods. A curated wellness experience in Ubud, Indonesia.",
    "category": "Wellness",
    "destination": {
      "city": "Ubud",
      "country": "Indonesia"
    },
    "price": 75,
    "rating": 4.4,
    "imageUrl": "https://picsum.photos/seed/exp-099/800/600",
    "duration": "Full day",
    "highlights": [
      "Full day guided wellness experience",
      "Small group hosted by a local expert",
      "Set in Ubud, Indonesia",
      "Rated 4.4 by past travelers"
    ]
  },
  {
    "id": "exp-100",
    "title": "Northern Lights Chase in Cape Town",
    "description": "Journey beyond the city glow to hunt the dancing aurora. A curated nature experience in Cape Town, South Africa.",
    "category": "Nature",
    "destination": {
      "city": "Cape Town",
      "country": "South Africa"
    },
    "price": 160,
    "rating": 4,
    "imageUrl": "https://picsum.photos/seed/exp-100/800/600",
    "duration": "Overnight",
    "highlights": [
      "Overnight guided nature experience",
      "Small group hosted by a local expert",
      "Set in Cape Town, South Africa",
      "Rated 4.0 by past travelers"
    ]
  }
];

/** Look up a single experience by its id. */
export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((e) => e.id === id);
}

/** Unique, sorted list of destination countries for the destination filter. */
export const destinations: string[] = Array.from(
  new Set(experiences.map((e) => e.destination.country))
).sort();
