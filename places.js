const NYC_BY_MOOD_LABELS = {
  moods: {
    quiet: "Quiet",
    creative: "Creative",
    social: "Social",
    romantic: "Romantic",
    productive: "Productive",
    adventurous: "Adventurous"
  },
  types: { cafe: "Café", park: "Park" },
  areas: {
    downtown: "Downtown",
    midtown: "Midtown",
    uptown: "Uptown",
    anywhere: "Anywhere"
  }
};

/*
  Curated December 2026. Every place is pre-classified by the moods it fits;
  the recommender randomly selects only from the matching mood, place type,
  and area. Crowd notes combine Google Popular Times when available with
  recurring review signals about seating, queues, noise, Wi-Fi and laptop use.
  They are planning guidance, not live occupancy data.
*/
const P = (id, name, neighborhood, area, type, moods, detail, crowd, landmark, extras = {}) => ({
  id, name, neighborhood, area, type, moods, detail, crowd, landmark, ...extras,
  sketch: `assets/venue-sketches/${id}.jpg`
});

const NYC_BY_MOOD_PLACES = [
  // Downtown cafés
  P("black-fox-pine", "Black Fox Coffee", "Financial District", "downtown", "cafe", ["productive", "quiet", "creative"], "A polished room with reliable tables for a focused coffee stop.", "Calmest early; the weekday commuter rush is the main peak.", "the Pine Street storefront and long coffee bar"),
  P("la-colombe-soho", "La Colombe SoHo", "SoHo", "downtown", "cafe", ["social", "adventurous", "creative"], "A lively, central room that works best when you want background energy.", "Usually busiest late morning through afternoon; seating turns over quickly.", "the corner storefront and bright industrial interior"),
  P("cafe-kitsune", "Café Kitsuné", "West Village", "downtown", "cafe", ["romantic", "quiet", "creative"], "Compact, design-forward and better for a considered short visit than a long workday.", "Small room; visit early or off-peak for a quieter table.", "the West Village façade and fox-marked awning"),
  P("conwell", "Conwell Coffee Hall", "Financial District", "downtown", "cafe", ["productive", "quiet", "adventurous"], "Guides repeatedly note couches, spread-out lamp-lit tables, outlets and Wi-Fi.", "Roomy outside the lunch window; weekday lunch is the busiest period.", "the former-bank reading hall with green desk lamps"),
  P("787-west-village", "787 Coffee", "West Village", "downtown", "cafe", ["productive", "creative", "social"], "Reviews emphasize dependable Wi-Fi, outlets and music that stays below conversation level.", "Popular with laptop users; earlier mornings offer the easiest seat.", "the narrow brick storefront and hanging coffee bags"),
  P("amano", "Amano Café", "Greenwich Village", "downtown", "cafe", ["productive", "quiet", "social"], "Student and remote-work reviews mention outlets, Wi-Fi and meeting-friendly tables.", "Crowds build on rainy days and afternoons; go early for a table.", "the village corner windows and compact work tables"),
  P("the-bean", "The Bean", "East Village", "downtown", "cafe", ["social", "productive", "adventurous"], "Many closely spaced seats and a broad menu make it energetic and practical rather than intimate.", "Frequently busy and elbow-to-elbow; quieter just after opening.", "the Second Avenue storefront and rows of small tables"),
  P("ludlow-coffee", "Ludlow Coffee Supply", "Lower East Side", "downtown", "cafe", ["creative", "productive", "social"], "A music-forward LES room associated with laptop work and people-watching.", "Seats fill early; Wi-Fi reports vary, so it is better for flexible work.", "the black Ludlow Street façade and record-store mood"),
  P("dr-smood-soho", "Dr Smood", "SoHo", "downtown", "cafe", ["quiet", "productive", "romantic"], "Review guides describe the SoHo location as elegant, comparatively quiet and Wi-Fi friendly.", "Normally calmer than nearby SoHo cafés outside lunch hours.", "the dark minimalist storefront and warm wood interior"),
  P("coffee-project-seaport", "Coffee Project NY", "Seaport", "downtown", "cafe", ["productive", "creative", "quiet"], "Specialty coffee and a study-oriented atmosphere support focused solo visits.", "Moderate daytime traffic; weekdays before lunch are easiest.", "the Seaport brick façade and brewing counter"),
  P("maman-soho", "maman SoHo", "SoHo", "downtown", "cafe", ["romantic", "social", "creative"], "A pretty, food-forward room that suits conversation and daytime dates more than laptop work.", "Often busy at brunch and weekend peaks; weekday afternoons are gentler.", "the blue floral storefront and rustic French interior"),
  P("caffe-reggio", "Caffè Reggio", "Greenwich Village", "downtown", "cafe", ["romantic", "creative", "adventurous"], "Historic, dim and character-rich, with antique details that reward an unhurried visit.", "Small tables and evening popularity make it intimate rather than spacious.", "the green MacDougal Street façade and antique espresso machine"),

  // Midtown cafés
  P("remi", "REMI Flower & Coffee", "Turtle Bay", "midtown", "cafe", ["romantic", "creative", "quiet"], "Coffee and flowers share one light-filled room, making a Midtown pause feel intentional.", "Popular at lunch; mornings and later afternoons are more relaxed.", "the flower-filled arched storefront", { sketch: "assets/venue-sketches/remi.png" }),
  P("culture-espresso", "Culture Espresso", "Garment District", "midtown", "cafe", ["social", "creative", "adventurous"], "A compact central stop with city energy, strong coffee and quick turnover.", "Busy during commuter and lunch periods; not designed for long laptop stays.", "the Garment District window and tiled counter"),
  P("black-fox-madison", "Black Fox · 550 Madison", "Midtown East", "midtown", "cafe", ["quiet", "productive", "social"], "The adjacent garden and public seating make this more flexible than a typical kiosk.", "Weekday office peaks are busiest; garden seating opens up between rushes.", "the 550 Madison garden kiosk beneath the tower"),
  P("variety-chelsea", "Variety Coffee", "Chelsea", "midtown", "cafe", ["social", "productive", "creative"], "Reviews confirm outlets, free Wi-Fi and a consistently energetic work-café atmosphere.", "Almost always busy; early arrival is the best chance of a seat.", "the corner façade and small quartz tables"),
  P("coffee-project-chelsea", "Coffee Project NY", "Chelsea", "midtown", "cafe", ["productive", "quiet", "creative"], "Guides highlight its unusually spacious, plant-filled room and laptop-friendly layout.", "Roomier than most Manhattan cafés; midday still draws a work crowd.", "the bright plant-filled Chelsea interior"),
  P("seven-grams", "Seven Grams Caffè", "Chelsea", "midtown", "cafe", ["productive", "social", "creative"], "Minimal seating, coffee and pastries make it good for a defined work session.", "Laptop seats fill quickly and there is no customer bathroom.", "the minimalist Seventh Avenue façade"),
  P("capital-one-herald", "Capital One Café", "Herald Square", "midtown", "cafe", ["productive", "social", "quiet"], "A large public café explicitly designed for working, relaxing alone or meeting a group.", "Large capacity absorbs crowds better than small cafés; lunch remains busiest.", "the spacious Herald Square lounge and communal tables"),
  P("stumptown-ace", "Stumptown · Ace Hotel", "NoMad", "midtown", "cafe", ["social", "productive", "creative"], "The hotel-lobby setting provides more space and atmosphere than a narrow coffee bar.", "The lobby can be lively at peak hotel hours; mornings are best for focus.", "the Ace Hotel lobby and long espresso counter"),
  P("devocion-flatiron", "Devoción Flatiron", "Flatiron", "midtown", "cafe", ["creative", "social", "productive"], "A dramatic plant-filled interior makes the room visually stimulating and spacious.", "Popular and often full; weekday Wi-Fi rules and time limits should be checked.", "the skylit green wall and Colombian coffee bar"),
  P("felix-park-ave", "Felix Roasting Co.", "Park Avenue South", "midtown", "cafe", ["romantic", "creative", "social"], "Ornate interiors and lounge-like seating favor a stylish meeting or date.", "Photo-driven weekend crowds are common; quieter on weekday mornings.", "the theatrical pink-and-blue interior"),
  P("grace-street", "Grace Street", "Koreatown", "midtown", "cafe", ["social", "adventurous", "romantic"], "A bright dessert café with room for groups and a naturally energetic atmosphere.", "Evenings and weekends are lively and often crowded.", "the broad Koreatown dessert hall and shaved-ice tables"),
  P("ground-central", "Ground Central", "Hell's Kitchen", "midtown", "cafe", ["productive", "quiet", "creative"], "Books, deeper seating and Wi-Fi make it a better fit for focused work than a grab-and-go bar.", "Weekday mornings are active; the back seating is usually calmer later.", "the book-lined back room and subway-inspired storefront"),

  // Uptown cafés
  P("hungarian-pastry", "Hungarian Pastry Shop", "Morningside Heights", "uptown", "cafe", ["creative", "romantic", "quiet"], "A literary, old-school room suited to reading, writing and long conversation.", "Often full near Columbia; early mornings and late afternoons are calmer.", "the red awning and pastry cases across from the cathedral"),
  P("plowshares", "Plowshares Coffee", "Upper West Side", "uptown", "cafe", ["productive", "quiet", "social"], "A neighborhood roaster with practical seating for a defined solo session or meeting.", "Moderate neighborhood traffic; mornings are busiest.", "the Upper West Side roasting bar and front windows"),
  P("dear-mama", "Dear Mama", "West Harlem", "uptown", "cafe", ["productive", "social", "creative", "adventurous"], "A welcoming, larger café where food, conversation and laptop work can coexist.", "Lunch and weekend brunch are busiest; weekday mornings are easier.", "the West Harlem corner room and colorful mural"),
  P("asano", "Asano", "Upper East Side", "uptown", "cafe", ["productive", "quiet", "creative"], "Work-café guides highlight it for Wi-Fi, focus and a composed neighborhood atmosphere.", "Small-to-medium room; arrive before the afternoon laptop peak.", "the restrained Japanese-influenced counter"),
  P("el-barrista", "El Barrista", "East Harlem", "uptown", "cafe", ["productive", "social", "creative"], "A back workspace, communal table and printer make its work function explicit.", "Community events can raise the noise level; daytime work hours are steadier.", "the rope-lit bar and communal back workspace"),
  P("townhouse-cafe", "The Townhouse Café", "East Harlem", "uptown", "cafe", ["productive", "quiet", "romantic"], "Reviews mention outlets, Wi-Fi, charming pastries and a small heated patio.", "Usually manageable outside lunch; patio seating helps when the front fills.", "the townhouse façade and heated rear patio"),
  P("kaafi", "Kaafi", "Harlem", "uptown", "cafe", ["social", "productive", "adventurous"], "Music, chai and late hours create a communal room with useful Wi-Fi and outlets.", "Crowded around lunch; early morning or evening is better for focused work.", "the framed music wall and armchair corner"),
  P("buunni-pinehurst", "Buunni Coffee", "Washington Heights", "uptown", "cafe", ["quiet", "productive", "creative"], "The Pinehurst room offers natural light, a communal table and Ethiopian coffee.", "The Inwood branch is larger; Pinehurst is calmest before midday.", "the sunlit communal table and Ethiopian coffee display"),
  P("nbhd-brulee", "NBHD Brûlée", "Harlem", "uptown", "cafe", ["social", "creative", "productive"], "A community-focused room with seating, Wi-Fi and a lively neighborhood identity.", "Music can be loud and lunch is busy; quieter weekend mornings are reported.", "the Frederick Douglass Boulevard storefront"),
  P("picky-barista", "Picky Barista", "Upper West Side", "uptown", "cafe", ["productive", "quiet", "social"], "A straightforward neighborhood café used for laptop sessions and casual meetings.", "Seat availability is best earlier in the day.", "the Upper West Side corner storefront"),
  P("charlotte-cafe", "Charlotte Café", "Upper West Side", "uptown", "cafe", ["productive", "quiet", "romantic"], "A cozy neighborhood room repeatedly recommended for working with a laptop.", "Small but calmer than destination cafés; avoid weekend brunch hours.", "the warm neighborhood façade and window seating"),
  P("madame-bonte", "Madame Bonté", "Upper East Side", "uptown", "cafe", ["romantic", "quiet", "productive"], "A refined, intimate café for a short date, reading break or focused hour.", "Limited seating; mornings and mid-afternoons are the safest windows.", "the Parisian-style façade and compact marble tables"),

  // Downtown parks
  P("the-battery", "The Battery", "Lower Manhattan", "downtown", "park", ["quiet", "romantic", "adventurous"], "Harbor paths and open lawns lead to long views toward the Statue of Liberty.", "Tour groups peak midday; early morning and sunset edges are calmer.", "Castle Clinton framed by harbor water and the Statue of Liberty", { sketch: "assets/venue-sketches/the-battery.png" }),
  P("washington-square", "Washington Square Park", "Greenwich Village", "downtown", "park", ["social", "creative", "adventurous"], "Music, chess, performance and people-watching make this Manhattan's outdoor living room.", "Consistently lively; mornings are calmer than afternoons and evenings.", "the Washington Arch, fountain and village skyline", { sketch: "assets/venue-sketches/washington-square.png" }),
  P("pier-26", "Hudson River Park · Pier 26", "Tribeca", "downtown", "park", ["quiet", "adventurous", "social"], "The tide deck, native habitat walk and broad Hudson view reward exploration.", "Popular at sunset and warm weekends; weekday mornings are spacious.", "the cantilevered tide deck over the Hudson", { sketch: "assets/venue-sketches/pier-26.png" }),
  P("little-island", "Little Island", "Meatpacking District", "downtown", "park", ["creative", "adventurous", "romantic"], "Sculptural tulip columns, elevated paths and performance spaces make the park feel theatrical.", "High tourist traffic on warm weekends and at sunset.", "the tulip-shaped columns rising over the Hudson", { sketch: "assets/venue-sketches/little-island.png" }),
  P("teardrop", "Teardrop Park", "Battery Park City", "downtown", "park", ["quiet", "creative", "adventurous"], "Rock walls, shaded paths and water features form a surprisingly immersive landscape.", "Usually calmer than waterfront destinations; after-school family use is the peak.", "the dramatic rock wall and narrow water channel", { sketch: "assets/venue-sketches/teardrop.png" }),
  P("rockefeller-park", "Rockefeller Park", "Battery Park City", "downtown", "park", ["quiet", "productive", "social"], "Large lawns and river-facing benches offer room to read, reset or meet without crowding.", "Lunch and weekend family periods are active; edges stay quieter.", "the broad lawn with Hudson and ferry views", { sketch: "assets/venue-sketches/rockefeller-park.png" }),
  P("city-hall-park", "City Hall Park", "Civic Center", "downtown", "park", ["creative", "productive", "quiet"], "Historic civic architecture and a central fountain create a composed short pause.", "Busy during weekday commute and lunch; weekends are calmer.", "the fountain framed by City Hall and Woolworth Building", { sketch: "assets/venue-sketches/city-hall-park.png" }),
  P("tompkins-square", "Tompkins Square Park", "East Village", "downtown", "park", ["social", "creative", "adventurous"], "Old elms, chess, a famous dog run and neighborhood events keep the park expressive.", "Lively afternoons and event days; perimeter benches are quieter in the morning.", "the elm-lined paths and central Temperance Fountain", { sketch: "assets/venue-sketches/tompkins-square.png" }),
  P("east-river-park", "East River Park", "Lower East Side", "downtown", "park", ["adventurous", "social", "productive"], "The waterfront esplanade supports movement, exercise and wide East River views.", "Access can shift with construction; check current NYC Parks advisories.", "the river esplanade with Williamsburg Bridge views", { sketch: "assets/venue-sketches/east-river-park.png" }),
  P("seward-park", "Seward Park", "Lower East Side", "downtown", "park", ["social", "productive", "creative"], "A neighborhood park with active recreation, shade and strong local life.", "After-school and weekend activity is high; mornings are steadier.", "the historic pavilion and tree-lined playground", { sketch: "assets/venue-sketches/seward-park.png" }),
  P("sara-d-roosevelt", "Sara D. Roosevelt Park", "Lower East Side", "downtown", "park", ["social", "adventurous", "creative"], "A long, active corridor of courts, gardens and neighborhood gathering spaces.", "Busy after school and during league play; quieter at the garden edges.", "the narrow park axis with courts and Lower East Side buildings", { sketch: "assets/venue-sketches/sara-d-roosevelt.png" }),
  P("elevated-acre", "The Elevated Acre", "Financial District", "downtown", "park", ["quiet", "romantic", "adventurous"], "A hidden escalator leads to lawn, amphitheater steps and East River views.", "Office lunch is the main peak; evenings and weekends can feel nearly private.", "the elevated lawn overlooking the East River", { sketch: "assets/venue-sketches/elevated-acre.png" }),

  // Midtown parks
  P("bryant-park", "Bryant Park", "Midtown", "midtown", "park", ["productive", "social", "romantic"], "Movable chairs, tables and the library backdrop make outdoor reading and work unusually practical.", "Very busy at lunch, holidays and events; mornings are calmer.", "the lawn framed by the New York Public Library", { sketch: "assets/venue-sketches/bryant-park.png" }),
  P("madison-square", "Madison Square Park", "Flatiron", "midtown", "park", ["creative", "social", "romantic"], "Public art, mature trees and Flatiron views create an easy cultural meeting place.", "Lunch and Shake Shack lines bring crowds; perimeter paths stay more fluid.", "the park canopy with the Flatiron Building beyond", { sketch: "assets/venue-sketches/madison-square.png" }),
  P("greenacre", "Greenacre Park", "Midtown East", "midtown", "park", ["quiet", "romantic", "creative"], "Its 25-foot waterfall masks traffic and gives the pocket park an intimate enclosure.", "Limited seats and seasonal hours; arrive outside lunch for tranquility.", "the tiered 25-foot waterfall behind café tables", { sketch: "assets/venue-sketches/greenacre.png" }),
  P("paley", "Paley Park", "Midtown East", "midtown", "park", ["quiet", "romantic", "creative"], "A wall of falling water, honey locust canopy and movable chairs soften Midtown noise.", "Small and popular at lunch; early and later visits feel calmer.", "the full-width waterfall and ivy-covered side walls", { sketch: "assets/venue-sketches/paley.png" }),
  P("tudor-city", "Tudor City Greens", "Tudor City", "midtown", "park", ["quiet", "romantic", "creative"], "Landmarked gardens and elevated views toward the UN feel secluded from nearby avenues.", "Generally low-key; small events and lunch are the busiest times.", "the garden stairs with Tudor towers and UN view", { sketch: "assets/venue-sketches/tudor-city.png" }),
  P("high-line", "The High Line", "Chelsea", "midtown", "park", ["creative", "adventurous", "social"], "Planting, art and architecture turn a walk into a changing urban exhibition.", "Extremely busy on warm weekends; early weekday mornings are best.", "the elevated rails, planting beds and city canyon", { sketch: "assets/venue-sketches/high-line.png" }),
  P("union-square", "Union Square Park", "Union Square", "midtown", "park", ["social", "creative", "adventurous"], "Markets, performers, chess and constant movement make this a high-energy public square.", "Market days and commute hours are crowded; rarely truly quiet.", "the George Washington statue and Greenmarket stalls", { sketch: "assets/venue-sketches/union-square.png" }),
  P("stuyvesant-square", "Stuyvesant Square Park", "Gramercy", "midtown", "park", ["quiet", "romantic", "productive"], "Two leafy squares behind historic cast-iron fences offer benches and neighborhood calm.", "Moderate local traffic; quieter than major destination parks.", "the fountain, cast-iron fence and St. George's Church", { sketch: "assets/venue-sketches/stuyvesant-square.png" }),
  P("bellevue-south", "Bellevue South Park", "Kips Bay", "midtown", "park", ["social", "productive", "quiet"], "A redesigned neighborhood park balances lawn, tables and active play.", "Lunchtime hospital traffic and after-school play are the main peaks.", "the central lawn and geometric seating terraces", { sketch: "assets/venue-sketches/bellevue-south.png" }),
  P("chelsea-waterside", "Chelsea Waterside Park", "Chelsea", "midtown", "park", ["social", "adventurous", "productive"], "Sports, a playground and Hudson access make this an active, flexible waterfront stop.", "Busy after school and on warm weekends; weekday mornings are open.", "the granite-arch seating and Hudson-side play landscape", { sketch: "assets/venue-sketches/chelsea-waterside.png" }),
  P("pier-84", "Hudson River Park · Pier 84", "Hell's Kitchen", "midtown", "park", ["social", "adventurous", "romantic"], "The park's largest public pier pairs open river views with boating and sunset activity.", "Warm evenings and weekends are popular; the pier's scale disperses visitors.", "the long pier, Intrepid and Hudson sunset", { sketch: "assets/venue-sketches/pier-84.png" }),
  P("sutton-place", "Sutton Place Park", "Sutton Place", "midtown", "park", ["quiet", "romantic", "creative"], "Small East River terraces frame one of the clearest Queensboro Bridge views.", "A local pocket park with limited seats; usually calm outside lunch.", "the Queensboro Bridge seen over the East River railing", { sketch: "assets/venue-sketches/sutton-place.png" }),

  // Uptown parks
  P("central-park", "Central Park", "Upper Manhattan", "uptown", "park", ["romantic", "quiet", "adventurous"], "Bow Bridge, the Reservoir, woods and meadows provide distinct experiences within one park.", "Major sights are crowded midday; North Woods and early hours are quieter.", "Bow Bridge reflected in the Lake with skyline beyond", { sketch: "assets/venue-sketches/central-park.png" }),
  P("fort-tryon", "Fort Tryon Park", "Washington Heights", "uptown", "park", ["romantic", "quiet", "adventurous"], "Heather Garden paths, stone terraces and Hudson views make the trip feel removed from Manhattan.", "Weekends gather near the Cloisters; side paths stay comparatively calm.", "the Cloisters tower above Heather Garden and Hudson", { sketch: "assets/venue-sketches/fort-tryon.png" }),
  P("riverside-park", "Riverside Park", "Upper West Side", "uptown", "park", ["quiet", "productive", "social"], "A long waterfront landscape gives walkers, readers and groups room to spread out.", "Popular at sunset and on warm weekends; the park's length prevents one single peak.", "Cherry Walk beside the Hudson and Riverside viaduct", { sketch: "assets/venue-sketches/riverside-park.png" }),
  P("morningside-park", "Morningside Park", "Morningside Heights", "uptown", "park", ["quiet", "adventurous", "creative"], "Rocky slopes, a pond and waterfall create a landscape that feels larger than its footprint.", "Playgrounds are busiest after school; northern paths are calmer.", "the stone cascade descending toward Morningside Pond", { sketch: "assets/venue-sketches/morningside-park.png" }),
  P("marcus-garvey", "Marcus Garvey Park", "Harlem", "uptown", "park", ["social", "creative", "adventurous"], "Community events, an amphitheater and the hilltop fire watchtower give the park a strong identity.", "Event days are lively; the upper paths are quieter between programs.", "the Mount Morris fire watchtower above Harlem brownstones", { sketch: "assets/venue-sketches/marcus-garvey.png" }),
  P("jackie-robinson", "Jackie Robinson Park", "Harlem", "uptown", "park", ["social", "adventurous", "productive"], "A long hillside park combines a bandshell, recreation and neighborhood gathering spaces.", "Pool season and events are busiest; mornings favor walking and exercise.", "the bandshell and WPA pool set against the escarpment", { sketch: "assets/venue-sketches/jackie-robinson.png" }),
  P("inwood-hill", "Inwood Hill Park", "Inwood", "uptown", "park", ["adventurous", "quiet", "creative"], "Manhattan's old-growth forest, glacial features and river overlooks reward exploration.", "Trail use rises on weekends; woodland sections remain more dispersed.", "the forest trail opening to Henry Hudson Bridge views", { sketch: "assets/venue-sketches/inwood-hill.png" }),
  P("isham-park", "Isham Park", "Inwood", "uptown", "park", ["quiet", "creative", "adventurous"], "Rock outcrops, lawns and neighborhood views create a small geological retreat.", "Mostly local use and rarely destination-level crowds.", "the exposed Manhattan schist above the Inwood streetscape", { sketch: "assets/venue-sketches/isham-park.png" }),
  P("carl-schurz", "Carl Schurz Park", "Yorkville", "uptown", "park", ["romantic", "quiet", "social"], "River promenades, gardens and Gracie Mansion make it suited to conversation and slow walks.", "Dog run and weekend family peaks are lively; upper terraces stay calmer.", "the East River promenade beside Gracie Mansion", { sketch: "assets/venue-sketches/carl-schurz.png" }),
  P("sakura-park", "Sakura Park", "Morningside Heights", "uptown", "park", ["romantic", "quiet", "creative"], "Cherry trees and a classical pavilion create a small, composed garden near Riverside Church.", "Cherry-blossom season is crowded; otherwise generally calm.", "the stone pavilion beneath spring cherry blossoms", { sketch: "assets/venue-sketches/sakura-park.png" }),
  P("riverbank-state", "Riverbank State Park", "West Harlem", "uptown", "park", ["productive", "social", "adventurous"], "Tracks, sports facilities and high Hudson overlooks support active, goal-oriented visits.", "Sports programs create peaks, but the large deck distributes activity.", "the elevated track with Hudson and Palisades beyond", { sketch: "assets/venue-sketches/riverbank-state.png" }),
  P("muscota-marsh", "Muscota Marsh", "Inwood", "uptown", "park", ["quiet", "creative", "adventurous"], "A small wetland deck opens to the Henry Hudson Bridge, marsh grasses and Palisades.", "Usually quiet and locally used; birding periods bring small groups.", "the marsh boardwalk beneath Henry Hudson Bridge", { sketch: "assets/venue-sketches/muscota-marsh.png" }),
];

const MOOD_REASONS = {
  quiet: "It offers enough visual and physical space to let the city soften around you.",
  creative: "The setting gives you details to notice without telling you exactly what to think.",
  social: "It has the kind of energy that makes a shared hour feel easy rather than overplanned.",
  romantic: "The atmosphere makes an ordinary stop feel a little more intentional.",
  productive: "It supports a focused visit through usable tables or benches, sufficient seating, manageable noise, and room to stay long enough to finish something.",
  adventurous: "It gives you a reason to take a different route and see what happens along the way."
};

function matchingPlaces(choices) {
  const exact = NYC_BY_MOOD_PLACES.filter((place) => {
    const areaMatches = choices.area === "anywhere" || place.area === choices.area;
    return areaMatches && place.type === choices.type && place.moods.includes(choices.mood);
  });

  return exact;
}

function randomIndex(limit) {
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === "function") {
    const value = new Uint32Array(1);
    globalThis.crypto.getRandomValues(value);
    return value[0] % limit;
  }
  return Math.floor(Math.random() * limit);
}

function shufflePlaceIds(ids) {
  const shuffled = [...ids];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function nextRandomPlace(matches, choices) {
  const storageKey = ["nyc-by-mood", choices.mood, choices.type, choices.area].join(":");
  const validIds = new Set(matches.map((place) => place.id));
  let saved = { remaining: [], last: null };

  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey));
    if (parsed && Array.isArray(parsed.remaining)) saved = parsed;
  } catch (error) {
    saved = { remaining: [], last: null };
  }

  let remaining = saved.remaining.filter((id) => validIds.has(id) && id !== choices.avoid);
  if (!remaining.length) {
    const availableIds = matches
      .map((place) => place.id)
      .filter((id) => matches.length === 1 || id !== choices.avoid);
    remaining = shufflePlaceIds(availableIds);
    const lastShown = choices.avoid || saved.last;
    if (remaining.length > 1 && remaining[0] === lastShown) {
      [remaining[0], remaining[1]] = [remaining[1], remaining[0]];
    }
  }

  const selectedId = remaining.shift();
  try {
    localStorage.setItem(storageKey, JSON.stringify({ remaining, last: selectedId }));
  } catch (error) {
    // The recommendation still works when storage is unavailable.
  }
  return matches.find((place) => place.id === selectedId) || matches[0];
}

function getNYCRecommendation(choices) {
  const matches = matchingPlaces(choices);
  if (!matches.length) throw new Error("No classified places match these choices.");
  const requestedPlace = matches.find((place) => place.id === choices.place);
  const place = requestedPlace || nextRandomPlace(matches, choices);

  return {
    ...place,
    matchCount: matches.length,
    areaLabel: NYC_BY_MOOD_LABELS.areas[choices.area],
    typeLabel: NYC_BY_MOOD_LABELS.types[choices.type],
    moodLabel: NYC_BY_MOOD_LABELS.moods[choices.mood],
    why: MOOD_REASONS[choices.mood] + " " + place.detail,
  };
}
