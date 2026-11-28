/** TRDWRKS base install score. All category ratings use a 0–10 scale. */
export type InstallRating = {
  craftsmanship: number;
  code: number;
  layout: number;
  cleanliness: number;
};

export function installScore(rating: InstallRating): number {
  const { craftsmanship, code, layout, cleanliness } = rating;
  if (![craftsmanship, code, layout, cleanliness].every(
    value => Number.isFinite(value) && value >= 0 && value <= 10
  )) {
    throw new RangeError("Each category must be between 0 and 10");
  }
  return craftsmanship * 2.5 + code * 3 + layout * 2.5 + cleanliness * 2;
}
