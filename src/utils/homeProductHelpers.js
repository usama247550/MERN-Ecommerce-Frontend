export const getTrendingProducts = (products, limit = 8) =>
  [...products]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, limit);

export const getBestSellers = (products, limit = 8) =>
  [...products]
    .sort((a, b) => (b.numOfReviews ?? 0) - (a.numOfReviews ?? 0))
    .slice(0, limit);

export const getNewArrivals = (products, limit = 8) =>
  [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt ?? 0).getTime() -
        new Date(a.createdAt ?? 0).getTime(),
    )
    .slice(0, limit);

export const getFlashSaleProducts = (products, limit = 4) =>
  getBestSellers(products, limit);