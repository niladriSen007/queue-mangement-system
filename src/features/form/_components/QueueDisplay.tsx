import type { Customer } from "../_types"


const QueueDisplay = ({ queue, updateQueue, deleteFromQueue }: {
  queue: Customer[],
  updateQueue: (customerId: string, status: string) => void,
  deleteFromQueue: (customerId: string) => void
}) => {
  return (
    <div className="space-y-3">
      {queue.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <p>No customers in the queue.</p>
        </div>
      ) : (
        queue.map((customer: Customer) => (
          <div key={customer.id} className="group bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 flex items-center justify-between hover:bg-slate-800/60 transition-all hover:border-slate-600">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-semibold text-white">{customer.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${customer.status === 'Completed'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                  {customer.status}
                </span>
              </div>
              <p className="text-sm text-slate-400 capitalize">{customer.service}</p>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                className="p-2 text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors"
                onClick={() => updateQueue(customer.id, "Completed")}
                title="Mark as Completed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </button>
              <button
                className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                onClick={() => deleteFromQueue(customer.id)}
                title="Remove"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default QueueDisplay