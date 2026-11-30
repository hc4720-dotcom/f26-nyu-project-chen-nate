const NYC_BY_MOOD_PLACES = {
  downtown: {
    cafe: ["Black Fox Coffee", "Financial District", "A polished coffee stop that works for a quiet reset or a quick conversation."],
    bookstore: ["McNally Jackson Seaport", "South Street Seaport", "An independent bookstore with room to browse, pause, and follow your curiosity."],
    museum: ["New Museum", "Bowery", "A compact contemporary-art destination for an adventurous or creative afternoon."],
    park: ["The Battery", "Lower Manhattan", "Harbor views and open paths make this an easy outdoor break from a busy day."],
    library: ["New Amsterdam Library", "Lower Manhattan", "A practical neighborhood library for reading, focusing, or slowing down."],
    restaurant: ["Rubirosa", "Nolita", "A lively neighborhood restaurant that fits a social dinner or an unhurried city date."]
  },
  midtown: {
    cafe: ["REMI Flower & Coffee", "Turtle Bay", "Coffee, pastries, and flowers come together in a plant-filled stop for a slower moment."],
    bookstore: ["Kinokuniya New York", "Bryant Park", "Books, art supplies, and city views make this a useful stop for creative browsing."],
    museum: ["The Museum of Modern Art", "Midtown", "A central collection of modern art for a focused visit or a creative reset."],
    park: ["Bryant Park", "Midtown", "A compact green space with seating, people-watching, and an easy break between plans."],
    library: ["Stavros Niarchos Foundation Library", "Midtown", "Bright reading rooms and work areas offer a calm place to focus in the center of the city."],
    restaurant: ["Urban Hawker", "Midtown", "A lively food hall with many choices for a social meal that does not require a long plan."]
  },
  uptown: {
    cafe: ["Hungarian Pastry Shop", "Morningside Heights", "A relaxed neighborhood cafe suited to reading, conversation, and an unhurried afternoon."],
    bookstore: ["Westsider Rare & Used Books", "Upper West Side", "Tall shelves and used books create a quiet, curious stop away from the busiest streets."],
    museum: ["The Metropolitan Museum of Art", "Upper East Side", "A wide-ranging collection that can support either a focused visit or an afternoon of discovery."],
    park: ["Fort Tryon Park", "Washington Heights", "Elevated paths and river views make this a restorative destination for a longer walk."],
    library: ["George Bruce Library", "Harlem", "A welcoming neighborhood branch for a productive hour or a calm reading break."],
    restaurant: ["Jacob's Pickles", "Upper West Side", "Comfort food and a lively room make this a strong fit for an energetic social meal."]
  }
};

const NYC_BY_MOOD_LABELS = {
  moods: { quiet: "Quiet", creative: "Creative", social: "Social", romantic: "Romantic", productive: "Productive", adventurous: "Adventurous" },
  types: { cafe: "Cafe", bookstore: "Bookstore", museum: "Museum", park: "Park", library: "Library", restaurant: "Restaurant" },
  areas: { downtown: "Downtown", midtown: "Midtown", uptown: "Uptown", anywhere: "Anywhere" },
  icons: { cafe: "☕", bookstore: "▤", museum: "◇", park: "♧", library: "▥", restaurant: "✦" }
};

function getNYCRecommendation(choices) {
  const areaKey = choices.area === "anywhere" ? "midtown" : choices.area;
  const record = NYC_BY_MOOD_PLACES[areaKey][choices.type];

  return {
    name: record[0],
    neighborhood: `${record[1]}, Manhattan`,
    description: record[2],
    areaLabel: NYC_BY_MOOD_LABELS.areas[choices.area],
    typeLabel: NYC_BY_MOOD_LABELS.types[choices.type],
    moodLabel: NYC_BY_MOOD_LABELS.moods[choices.mood],
    icon: NYC_BY_MOOD_LABELS.icons[choices.type]
  };
}
