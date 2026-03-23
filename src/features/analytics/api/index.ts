// ─── Analytics API Layer ───
// Fetches real data from DummyJSON /products and /carts.

import { api } from '@startline/shared'
import type {
  DummyJsonProductsResponse,
  DummyJsonCartsResponse,
  AnalyticsOverview,
  DummyJsonProduct,
} from '../types'

/** Fetch products for analytics (ratings, prices, stock) */
export async function fetchProducts(limit = 20) {
  const { data } = await api.get<DummyJsonProductsResponse>('/products', {
    params: { limit, select: 'id,title,price,rating,stock,category,thumbnail' },
  })
  return data
}

/** Fetch carts for revenue analytics */
export async function fetchCarts() {
  const { data } = await api.get<DummyJsonCartsResponse>('/carts', {
    params: { limit: 20 },
  })
  return data
}

/** Compute overview stats from products + carts */
export async function fetchOverview(): Promise<AnalyticsOverview> {
  const [products, carts] = await Promise.all([fetchProducts(100), fetchCarts()])

  const totalRevenue = carts.carts.reduce((sum, c) => sum + c.discountedTotal, 0)
  const totalOrders = carts.total
  const avgRating = products.products.reduce((sum, p) => sum + p.rating, 0) / products.products.length
  const totalProducts = products.total

  return { totalRevenue, totalOrders, avgRating, totalProducts }
}

/** Get top products by rating */
export function getTopProducts(products: DummyJsonProduct[], limit = 5) {
  return [...products].sort((a, b) => b.rating - a.rating).slice(0, limit)
}
