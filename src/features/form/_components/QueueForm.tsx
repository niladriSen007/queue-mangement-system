import { useState, type ChangeEvent } from "react"
import type { Customer, QueurFormProps } from "../_types"

const QueueForm = ({
  addToQueue
}: QueurFormProps) => {
  const [formData, setFormData] = useState<Partial<Customer>>({
    name: "",
    service: "",
    status: ""
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!formData.name || !formData.service) return;

    addToQueue({
      ...formData,
      id: Date.now().toString(),
      status: "Pending"
    } as Customer)
    setFormData({
      name: "",
      service: "",
      status: ""
    })
  }
  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="space-y-1">
          <label htmlFor="name" className="text-sm font-medium text-slate-300">Full Name</label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="e.g. John Doe"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-slate-950/50 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="services" className="text-sm font-medium text-slate-300">Service Type</label>
          <div className="relative">
            <select
              name="service"
              id="services"
              value={formData.service}
              onChange={handleSelectChange}
              className="w-full bg-slate-950/50 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none transition-all"
            >
              <option value="" disabled>Select Service</option>
              <option value="consulting">Consulting</option>
              <option value="billing">Billing</option>
              <option value="payment">Payment</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 w-full bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold py-3 px-4 rounded-lg shadow-lg shadow-indigo-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Add to Queue
        </button>
      </form>
    </div>
  )
}

export default QueueForm