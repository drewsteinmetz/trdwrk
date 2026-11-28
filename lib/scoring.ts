export type InstallRating = { craftsmanship: number; code: number; layout: number; cleanliness: number };
export function installScore(rating: InstallRating): number {
  const { craftsmanship, code, layout, cleanliness } = rating;
  if (![craftsmanship, code, layout, cleanliness].every(value => Number.isInteger(value) && value >= 1 && value <= 10)) {
    throw new RangeError("Each category must be an integer between 1 and 10");
  }
  return craftsmanship * 2.5 + code * 3 + layout * 2.5 + cleanliness * 2;
}
