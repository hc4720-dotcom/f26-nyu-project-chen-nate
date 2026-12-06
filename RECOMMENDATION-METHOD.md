# NYC by Mood recommendation method

## Scope

The current prototype contains 72 Manhattan places: 36 cafés and 36 parks. Each type includes 12 Downtown, 12 Midtown, and 12 Uptown options. Every place has a location, ranked mood tags, a short evidence-based rationale, a typical crowd pattern, and an individual black-ink illustration.

## Mood definitions

- **Quiet:** recurring evidence of manageable noise, spatial separation, or calmer off-peak periods.
- **Creative:** visually distinctive architecture, planting, art, music, history, or street context.
- **Social:** enough shared seating, circulation, and background energy for meeting or conversation.
- **Romantic:** intimate scale, atmosphere, views, gardens, water, or details that make a visit feel intentional.
- **Productive:** usable tables or benches, sufficient seating, manageable noise, and enough comfort to complete a focused task. For cafés, Wi-Fi and outlets strengthen the fit when they are repeatedly documented.
- **Adventurous:** an unusual route, hidden setting, landscape, historic feature, or neighborhood experience that rewards exploration.

## Evidence and crowd notes

Mood order is editorially ranked rather than randomly assigned. Café signals were synthesized from recurring review and guide observations about seating, Wi-Fi, outlets, noise, room size, atmosphere, and when seats are hardest to find. Park signals were based on official park descriptions, signature landscapes, amenities, and recurring visitor patterns.

Google explains that Popular Times and live visit information are produced from aggregated, anonymized opted-in location data. Because that information is not consistently available for every place and can change, this prototype records **typical crowd patterns**, not live occupancy. Users still receive direct Google Maps and Yelp links so they can verify current hours, reviews, and conditions.

## Recommendation behavior

The site filters by area, type, and mood. It then ranks matches by the position of the selected mood in each place's mood list; the first tag is the strongest fit. Ties are alphabetical. “Try another place” advances to the next ranked match and cycles only after all matches have been shown. No random function is used.

## Core research sources

- Google Business Profile Help — Popular Times, wait times, and visit duration: https://support.google.com/business/answer/6263531
- The Infatuation — NYC coffee shops with Wi-Fi: https://www.theinfatuation.com/new-york/guides/coffee-shops-nyc-for-doing-work
- Half Half Travel — laptop-friendly cafés in Manhattan: https://www.halfhalftravel.com/travel-guides/laptop-friendly-cafes-in-manhattan.html
- Study Near Me — NYC study café signals: https://studynearme.com/ny/new-york/
- NYC Parks directory: https://www.nycgovparks.org/parks
- Hudson River Park locations: https://hudsonriverpark.org/explore-the-park/locations/
- Greenacre Park: https://greenacrepark.org/
- Tudor City Greens: https://www.tudorcitygreens.org/thegreens

This is a classroom prototype, so location-level notes should be rechecked before any public production release.
