import { createClient } from "@/lib/supabase/server"

export async function getMenuByRestaurant(restaurantId: string) {
  const supabase = createClient()

  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("restaurant_id", restaurantId)

  if (error) return []

  return data
}
