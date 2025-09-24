import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-cover bg-center"
         style={{backgroundImage:'url(https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2000)'}}>
      <div className="bg-white/80 p-10 rounded-2xl shadow-2xl max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4">BudgetEase Conference Planner</h1>
        <p className="text-lg mb-6">Planifica salas, equipamiento y catering con precios en tiempo real.</p>
        <Link className="inline-block px-6 py-3 rounded-xl bg-black text-white hover:opacity-90" to="/planner">
          Get Started
        </Link>
      </div>
    </div>
  )
}