import { createClient } from "@/lib/supabaseServer"

export async function getMenuByRestaurant(restaurantId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("restaurant_id", restaurantId)

  if (error) return []

  return data
}
