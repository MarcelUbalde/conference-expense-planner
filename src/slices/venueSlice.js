import { createSlice } from '@reduxjs/toolkit'

const initialState = [
  { img: '', name: 'Auditorium Hall (Capacity:200)', cost: 5500, quantity: 0 },
  { img: '', name: 'Conference Room (Capacity:15)', cost: 3500, quantity: 0 },
  { img: '', name: 'Presentation Room (Capacity:50)', cost: 700, quantity: 0 },
  { img: '', name: 'Large Meeting Room (Capacity:10)', cost: 900, quantity: 0 },
  { img: '', name: 'Small Meeting Room (Capacity:5)', cost: 1100, quantity: 0 },
]

const venueSlice = createSlice({
  name: 'venue',
  initialState,
  reducers: {
    incrementQuantity: (state, action) => {
      const index = action.payload
      if (!state[index]) return
      // Máximo 3 auditorios, el resto sin límite
      if (state[index].name.startsWith('Auditorium Hall') && state[index].quantity >= 3) return
      state[index].quantity++
    },
    decrementQuantity: (state, action) => {
      const index = action.payload
      if (state[index] && state[index].quantity > 0) state[index].quantity--
    },
    resetVenue: () => initialState,
  },
})

export const { incrementQuantity, decrementQuantity, resetVenue } = venueSlice.actions
export default venueSlice.reducer