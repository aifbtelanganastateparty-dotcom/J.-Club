export type ProductCategory = 'Outerwear' | 'Formal' | 'Casual' | 'Accessories'

export type Product = {
  id: string
  name: string
  description: string
  price: number
  category: ProductCategory
  image: string
  badge?: string
  highlights?: string[]
  details?: string[]
  colors?: string[]
  sizes?: string[]
  rating?: number
  badges?: string[]
}

export type CartItem = {
  product: Product
  quantity: number
}

