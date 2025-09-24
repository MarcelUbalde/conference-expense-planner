import { useDispatch, useSelector } from 'react-redux'
import { incrementQuantity, decrementQuantity } from '../slices/venueSlice'
import { incrementAvQuantity, decrementAvQuantity } from '../slices/avSlice'
import { toggleMealSelection } from '../slices/mealsSlice'
import { useMemo, useState } from 'react'
import TotalCost from '../components/TotalCost'
import Modal from '../components/Modal'

export default function ConferenceEvent() {
  const dispatch = useDispatch()
  const venueItems = useSelector((s) => s.venue)
  const avItems = useSelector((s) => s.av)
  const mealsItems = useSelector((s) => s.meals)

  const [numberOfPeople, setNumberOfPeople] = useState(1)
  const [open, setOpen] = useState(false)

  const remainingAuditorium = useMemo(() => {
    const a = venueItems.find(i => i.name.startsWith('Auditorium Hall'))
    return 3 - (a?.quantity || 0)
  }, [venueItems])

  const calculateTotalCost = (section) => {
    let total = 0
    if (section === 'venue') {
      venueItems.forEach(i => total += i.cost * i.quantity)
    } else if (section === 'av') {
      avItems.forEach(i => total += i.cost * i.quantity)
    } else if (section === 'meals') {
      mealsItems.forEach(i => { if (i.selected) total += i.cost * numberOfPeople })
    }
    return total
  }

  const venueTotalCost = calculateTotalCost('venue')
  const avTotalCost = calculateTotalCost('av')
  const mealsTotalCost = calculateTotalCost('meals')
  const totalCosts = { venue: venueTotalCost, av: avTotalCost, meals: mealsTotalCost }

  const items = useMemo(() => {
    const selected = []
    venueItems.forEach(i => { if (i.quantity > 0) selected.push({ ...i, type: 'venue' }) })
    avItems.forEach(i => { if (i.quantity > 0) selected.push({ ...i, type: 'av' }) })
    mealsItems.forEach(i => { if (i.selected) selected.push({ ...i, type: 'meals', numberOfPeople }) })
    return selected
  }, [venueItems, avItems, mealsItems, numberOfPeople])

  const ItemsDisplay = ({ items }) => (
    <div className="display_box1">
      {(!items || items.length === 0) && <p>No items selected</p>}
      {items && items.length > 0 && (
        <table className="table_item_data w-full">
          <thead>
            <tr>
              <th className="text-left p-2">Name</th>
              <th className="text-right p-2">Unit Cost</th>
              <th className="text-right p-2">Quantity</th>
              <th className="text-right p-2">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-2">{item.name}</td>
                <td className="p-2 text-right">${item.cost}</td>
                <td className="p-2 text-right">
                  {item.type === 'meals' ? `For ${numberOfPeople} people` : item.quantity}
                </td>
                <td className="p-2 text-right">
                  {item.type === 'meals' ? (item.cost * numberOfPeople) : (item.cost * item.quantity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )

  return (
    <div className="min-h-screen">
      {/* Header / Navbar */}
      <header className="sticky top-0 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <h2 className="text-xl font-semibold">BudgetEase Planner</h2>
          <nav className="flex items-center gap-3">
            <a href="#venue" className="underline">Rooms</a>
            <a href="#addons" className="underline">Add-ons</a>
            <a href="#meals" className="underline">Meals</a>
            <button className="px-4 py-2 rounded-xl bg-black text-white" onClick={() => setOpen(true)}>
              Show Details
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-10">
        {/* VENUE */}
        <section id="venue" className="space-y-4">
          <h3 className="text-2xl font-semibold">Room selection</h3>
          <p className="text-sm text-gray-600">Auditorium remaining: {remainingAuditorium}</p>
          <div className="grid md:grid-cols-2 gap-4">
            {venueItems.map((item, idx) => (
              <div key={idx} className="border rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-600">${item.cost} ea</div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-2 rounded-lg bg-gray-100" onClick={() => dispatch(decrementQuantity(idx))}>-</button>
                  <span className="w-10 text-center">{item.quantity}</span>
                  <button className="px-3 py-2 rounded-lg bg-green-600 text-white" onClick={() => dispatch(incrementQuantity(idx))}>+</button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-right font-semibold">Total Cost: ${venueTotalCost}</div>
        </section>

        {/* AV */}
        <section id="addons" className="space-y-4">
          <h3 className="text-2xl font-semibold">Add-ons (A/V)</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {avItems.map((item, idx) => (
              <div key={idx} className="border rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={item.img} alt={item.name} className="w-14 h-14 object-cover rounded-lg" />
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-gray-600">${item.cost} ea</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-2 rounded-lg bg-gray-100" onClick={() => dispatch(decrementAvQuantity(idx))}>-</button>
                  <span className="w-10 text-center">{item.quantity}</span>
                  <button className="px-3 py-2 rounded-lg bg-green-600 text-white" onClick={() => dispatch(incrementAvQuantity(idx))}>+</button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-right font-semibold">Total Cost: ${avTotalCost}</div>
        </section>

        {/* MEALS */}
        <section id="meals" className="space-y-4">
          <h3 className="text-2xl font-semibold">Meals</h3>
          <div className="flex items-end gap-4">
            <label className="text-sm">Number of People</label>
            <input
              type="number"
              min={1}
              value={numberOfPeople}
              onChange={e => setNumberOfPeople(parseInt(e.target.value || '1', 10))}
              className="border rounded-lg px-3 py-2 w-28"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {mealsItems.map((item, idx) => (
              <label key={idx} className="border rounded-2xl p-4 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-3">
                  <input type="checkbox" checked={item.selected} onChange={() => dispatch(toggleMealSelection(idx))} />
                  <div className="font-medium">{item.name}</div>
                </div>
                <div className="text-sm text-gray-600">${item.cost} per person</div>
              </label>
            ))}
          </div>
          <div className="text-right font-semibold">Total Cost: ${mealsTotalCost}</div>
        </section>
      </main>

      <Modal open={open} onClose={() => setOpen(false)} title="Expense summary">
        <TotalCost totalCosts={totalCosts} ItemsDisplay={() => <ItemsDisplay items={items} />} />
      </Modal>
    </div>
  )
}