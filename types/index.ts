export interface Restaurant {
  id: string
  name: string
  slug: string
  logo_url?: string
  created_at: string
}

export interface MenuItem {
  id: string
  restaurant_id: string
  name: string
  description?: string
  price: number
  category: string
  image_url?: string
  is_available: boolean
  created_at: string
}

export interface Order {
  id: string
  restaurant_id: string
  table_number: string
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
  total: number
  created_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  menu_item_id: string
  quantity: number
  price: number
  menu_item?: MenuItem
}
