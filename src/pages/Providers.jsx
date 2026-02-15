import { Check, X, Plus, Edit } from 'lucide-react';
import { motion } from 'framer-motion';

const providers = [
  { id: 1, name: 'John Smith', service: 'Plumbing', status: 'Pending' },
  { id: 2, name: 'Sarah Johnson', service: 'Electrical', status: 'Pending' },
  { id: 3, name: 'Mike Williams', service: 'Carpentry', status: 'Approved' },
  { id: 4, name: 'Emily Brown', service: 'Cleaning', status: 'Pending' },
  { id: 5, name: 'David Lee', service: 'Painting', status: 'Rejected' },
  { id: 6, name: 'Lisa Anderson', service: 'HVAC', status: 'Pending' },
];

export default function Providers() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Provider Approval</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Add New Provider
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {providers.map((provider) => (
                <tr key={provider.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{provider.name}</td>
                  <td className="px-6 py-4 text-gray-500">{provider.service}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                      ${provider.status === 'Approved' ? 'bg-green-100 text-green-700' : ''}
                      ${provider.status === 'Rejected' ? 'bg-red-100 text-red-700' : ''}
                      ${provider.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : ''}
                    `}>
                      {provider.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-3">
                      <button className="text-green-500 hover:text-green-700 p-1 rounded-full hover:bg-green-50 transition-colors border border-green-200" title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded-md text-xs font-medium hover:bg-green-700 transition-colors shadow-sm">
                        <Check className="w-3 h-3" /> Approve
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded-md text-xs font-medium hover:bg-red-700 transition-colors shadow-sm">
                         <X className="w-3 h-3" /> Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}