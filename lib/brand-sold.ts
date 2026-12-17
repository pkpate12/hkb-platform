/**
 * Whether a portfolio brand-logo tile should show the SOLD tag.
 *
 * Hotel cards already read Sanity `status == "sold"`. Brand tiles are one logo
 * per flag, so a tile is sold only when every Sanity hotel of that flag is
 * sold. A flag with both an active and a sold hotel stays untagged, because
 * one badge would mark the active property sold.
 *
 * Both Hotel 12 tiles (12-midtown, 12-downtown) are sold and have no Sanity
 * hotel document, so they are tagged here rather than by a status field.
 */
export interface BrandStatusHotel {
  name: string;
  status: string;
}

const HOTEL_12_TILES = new Set(["12-midtown", "12-downtown"]);

/** Red Roof Plus was converted to another brand. It is not a Sanity status. */
const CONVERTED_TILES = new Set(["Red Roof PLUS+"]);

export function isBrandTileConverted(brandName: string): boolean {
  return CONVERTED_TILES.has(brandName);
}

function matchesBrand(brandName: string, hotelName: string): boolean | null {
  const name = hotelName.trim();
  switch (brandName) {
    case "Holiday Inn":
      return /holiday inn(?! express)/i.test(name);
    case "Holiday Inn Express":
      return /holiday inn express/i.test(name);
    case "Crowne Plaza":
      return /crowne plaza/i.test(name);
    case "Radisson":
      return /radisson/i.test(name);
    case "Wyndham":
      return /^wyndham\b/i.test(name);
    case "Hyatt Place":
      return /hyatt place/i.test(name);
    case "Courtyard by Marriott":
      return /courtyard/i.test(name);
    case "Sonesta Select":
      return /sonesta/i.test(name);
    case "Best Western":
      return /best western/i.test(name);
    case "Ramada by Wyndham":
      return /ramada/i.test(name);
    case "Bhagat Hotels":
      return /bhagat/i.test(name);
    case "Baymont by Wyndham":
      return /baymont/i.test(name);
    case "Comfort Inn":
      return /comfort/i.test(name);
    case "Country Inn & Suites":
      return /country inn/i.test(name);
    case "Days Inn by Wyndham":
      return /days inn/i.test(name);
    case "Motel 6":
      return /motel 6/i.test(name);
    case "Quality Inn & Suites":
      return /quality inn/i.test(name);
    case "Red Roof PLUS+":
      return /red roof/i.test(name);
    case "WoodSpring Suites":
      return /woodspring/i.test(name);
    case "Wingate by Wyndham":
      return /wingate/i.test(name);
    default:
      return null;
  }
}

export function isBrandTileSold(brandName: string, hotels: readonly BrandStatusHotel[]): boolean {
  if (HOTEL_12_TILES.has(brandName)) return true;

  const related: BrandStatusHotel[] = [];
  for (const hotel of hotels) {
    const matched = matchesBrand(brandName, hotel.name);
    if (matched) related.push(hotel);
  }
  if (related.length === 0) return false;
  return related.every((hotel) => hotel.status.toLowerCase() === "sold");
}
