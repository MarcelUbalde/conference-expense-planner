import { createSlice } from '@reduxjs/toolkit'

const initialState = [
  { name: 'Breakfast', cost: 50, selected: false },
  { name: 'Lunch', cost: 60, selected: false },
  { name: 'High Tea', cost: 25, selected: false },
  { name: 'Dinner', cost: 70, selected: false },
]

const mealsSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {
    toggleMealSelection: (state, action) => {
      const idx = action.payload
      state[idx].selected = !state[idx].selected
    },
    resetMeals: () => initialState,
  },
})

export const { toggleMealSelection, resetMeals } = mealsSlice.actions
export default mealsSlice.reducer