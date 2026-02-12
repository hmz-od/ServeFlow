import { createClient } from "@/lib/supabaseServer"

export async function getRestaurantBySlug(slug: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("restaurants")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error) return null

  return data
}
