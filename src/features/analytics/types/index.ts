// ─── Analytics Types ───
// Maps to DummyJSON /products and /carts endpoints.

export interface DummyJsonProduct {
  id: number
  title: string
  price: number
  rating: number
  stock: number
  category: string
  thumbnail: string
}

export interface DummyJsonProductsResponse {
  products: DummyJsonProduct[]
  total: number
}

export interface DummyJsonCart {
  id: number
  total: number
  discountedTotal: number
  totalProducts: number
  totalQuantity: number
}

export interface DummyJsonCartsResponse {
  carts: DummyJsonCart[]
  total: number
}

export interface AnalyticsOverview {
  totalRevenue: number
  totalOrders: number
  avgRating: number
  totalProducts: number
}

export type DateRangePreset = '7d' | '30d' | '90d'
