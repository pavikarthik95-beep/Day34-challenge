import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload
      const existing = state.items.find(i => i.id === item.id)

      state.totalQuantity++
      state.totalPrice += item.price

      if (existing) {
        existing.quantity++
      } else {
        state.items.push({ ...item, quantity: 1 })
      }
    },

    removeFromCart: (state, action) => {
      const id = action.payload

      const itemToRemove = state.items.find(
        item => item.id === id
      )

      if (!itemToRemove) return

      state.totalQuantity -= itemToRemove.quantity
      state.totalPrice -=
        itemToRemove.price * itemToRemove.quantity

      state.items = state.items.filter(
        item => item.id !== id
      )
    }
  }
})

export const { addToCart, removeFromCart } = cartSlice.actions
export default cartSlice.reducer
