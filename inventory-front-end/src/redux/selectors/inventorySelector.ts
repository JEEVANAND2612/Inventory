import { RootState } from "@/redux/store"

export type InventoryItem = {
  id: number
  name: string
  quantity: number
  status: string
}

export const selectInventory = (
  state: RootState
): InventoryItem[] => {
  return state.stock.items.map(item => {
    let status = "In Stock"

    if (item.quantity === 0) status = "Out of Stock"
    else if (item.quantity <= 5) status = "Low Stock"

    return {
      id: item.id,
      name: item.itemName,
      quantity: item.quantity,
      status,
    }
  })
}
