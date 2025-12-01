import { lazy, useCallback, useState } from "react"
import type { Customer } from "../_types";
import QueueDisplay from "../_components/QueueDisplay";
const QueueForm = lazy(() => import("../_components/QueueForm"))

export const Queue = () => {

  const [queue, setQueue] = useState<Customer[]>([]);
  const addToQueue = useCallback((customer: Customer) => {
    setQueue(prev => [...prev, customer])
  }, [])
  const updateQueue = useCallback((customerId: string, status: string) => {
    setQueue(prev => prev.map((customer) => {
      if (customer.id === customerId) {
        customer.status = status
      }
      return customer
    }))
  }, [])
  const deleteFromQueue = useCallback((customerId: string) => {
    setQueue(prev => prev.filter((customer) => customer.id !== customerId))
  }, [])

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-2">Join the Queue</h2>
            <p className="text-slate-400 mb-6">Enter your details to get started.</p>
            <QueueForm {...{ addToQueue }} />
          </div>
        </div>

        {/* Right Column: Display */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl min-h-[500px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Current Queue</h2>
              <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-sm font-medium border border-indigo-500/30">
                {queue.length} Waiting
              </span>
            </div>
            <QueueDisplay {...{ queue, updateQueue, deleteFromQueue }} />
          </div>
        </div>
      </div>
    </div>
  )
}