# SEARCH_METHODS

## Search APIs / Methods for This Implementation

### 1) Web Search (`google_web_search`)
- Provider: Google Search (web results page scraping)
- Method: HTTP GET + HTML scraping
- URL pattern: `https://www.google.com/search?q=<search>`
- Notes:
  - Use URL-encoded query.
  - Parse result cards (`title`, `url`, `snippet`) from HTML.
  - Add timeout/retry and anti-fragile selectors.

### 2) Image Search (`google_images_search`)
- Provider: Google Images (image results page scraping)
- Method: HTTP GET + HTML scraping
- URL pattern: `https://www.google.com/search?tbm=isch&q=<search>`
- Notes:
  - Parse image URL, page URL, title/alt when available.
  - Return normalized image fields (`thumbnail`, `url`, `title`).

### 3) Wikipedia Search (`wikipedia_search`)
- Primary provider flow:
  1. Search URL: `https://en.wikipedia.org/w/index.php?search=<search>&title=Special%3ASearch&wprov=acrw1_-1`
  2. Follow redirect to canonical article URL when it resolves directly.
  3. Scrape main page info from article HTML (lead paragraphs + image).
- Optional stability fallback:
  - `https://en.wikipedia.org/api/rest_v1/page/summary/<Title>` for consistent lead extract + image metadata.

## Live Validation: Wikipedia query `ISS`

### Redirect behavior
- Search URL used:
  - `https://en.wikipedia.org/w/index.php?search=ISS&title=Special%3ASearch&wprov=acrw1_-1`
- Resolved page:
  - `https://en.wikipedia.org/wiki/International_Space_Station`

### Scraped main page info (text)

The International Space Station (ISS)[c] is a space station in low Earth orbit (LEO). It is the product of the International Space Station program and is operated by five partner space agencies: NASA (United States), Roscosmos (Russia), ESA (Europe), JAXA (Japan), and CSA (Canada).[13] It is the first space station built, maintained and crewed through international cooperation and the largest human spacecraft ever constructed.[14][15] It is an orbital research station, where scientific experiments in microgravity are conducted and the space environment is studied.[15] Since 2 November 2000, it has hosted the longest continuous presence of humans in space.[16] Alongside Tiangong, it is one of the only two currently operational space stations.[17]

The station orbits between 51.64° north and south, at about 400 kilometres (250 miles)[18] above Earth, below the Van Allen radiation belts and most space debris.[19] Its orbit takes it at 7.67 km/s (27,600 km/h; 17,200 mph) roughly every 93 minutes around Earth, 15.5 times a day.[20] Measuring 109 m (358 ft) (with solar arrays) by 73 m (239 ft),[21] it is as large as a full-sized football or soccer field,[22] and has a pressurised internal volume of 1,005 m3 (35,491 ft3), comparable to a Boeing 747 airliner.[21]

The station is a modular space station divided into two main sections: the Russian Orbital Segment (ROS), developed by Roscosmos, and the US Orbital Segment (USOS), built by NASA, ESA, JAXA, and CSA. A notable feature of the ISS is the Integrated Truss Structure, which connects the station's vast system of solar panels and radiators to its pressurized modules. These modules support diverse functions, including scientific research, crew habitation, storage, spacecraft control, and airlock operations. The ISS has eight docking and berthing ports for visiting spacecraft. In total, the station consists of 43 different modules and elements.[23]

The ISS is the political product of the development of international cooperation in space throughout the space age. The station combines two previously planned crewed Earth-orbiting stations: the United States' Space Station Freedom and the Soviet Union's Mir-2. The first ISS module was launched in 1998, with major components delivered by Proton and Soyuz rockets and the Space Shuttle. Long-term occupancy began with the arrival of the Expedition 1 crew on 2 November 2000. Since then, the ISS has remained continuously inhabited for 25 years and 188 days, the longest continuous human presence in space. As of August 2025, 290 individuals from 26 countries had visited the station.[24]

Future plans for the ISS include the addition of at least one module, the Payload Power Thermal Module by Axiom Space, forming the commercial segment of the station. The station is expected to remain operational until the end of 2030, by which parts of it are to be used for Axiom Station and the Russian Orbital Service Station. After this the ISS is planned to be de-orbited using the US Deorbit Vehicle,[25] but critique of this plan and the proposal of parking the station at a more stable higher orbit has gathered congressional support as of 2026.

### Scraped main page image
- `https://en.wikipedia.org/wiki/International_Space_Station#/media/File:The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg`

### Implementation note
- For `wikipedia_search`, the MCP/API response should include:
  - `resolved_url`
  - `title`
  - `summary_text`
  - `main_image_url`
  - `source` (`wikipedia`)
