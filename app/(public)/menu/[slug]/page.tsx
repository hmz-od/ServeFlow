import { notFound } from "next/navigation"
import { getRestaurantBySlug } from "@/services/restaurant.service"
import { getMenuByRestaurant } from "@/services/menu.service"
import MenuClient from "@/components/menu/MenuClient"

export default async function MenuPage({ params }: { params: { slug: string } }) {
  const { slug } = params

  const restaurant = await getRestaurantBySlug(slug)

  if (!restaurant) {
    notFound()
  }

  const menu = await getMenuByRestaurant(restaurant.id)

  return (
    <MenuClient
      restaurant={restaurant}
      menu={menu}
    />
  )
}
