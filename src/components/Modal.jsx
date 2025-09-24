export default function Modal({ open, onClose, children, title = 'Details' }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-[92%] p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <button className="px-3 py-1 rounded-lg bg-gray-100" onClick={onClose}>Close</button>
        </div>
        {children}
      </div>
    </div>
  )
}