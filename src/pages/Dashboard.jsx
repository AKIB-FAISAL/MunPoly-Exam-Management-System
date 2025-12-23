import React, { useState } from 'react';
import { Search, Edit, Trash2, X, Check } from 'lucide-react';
import dashboardData from '../data/dashboard.json'; 

const Dashboard = () => {
  const [data, setData] = useState(dashboardData);
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState({ id: null, title: '', publishDate: '' });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleEditClick = (item) => {
    setCurrentItem(item);
    setIsEditing(true);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    setData(data.map(item => item.id === currentItem.id ? currentItem : item));
    setIsEditing(false);
  };

  return (
    <div className="p-4 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#003049]">Dashboard Overview</h1>
        <p className="text-sm text-gray-500 mt-1">Manage recent notices and activities</p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search notices..."
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#003049]"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* --- Responsive Table (ExamRoutine এর মতো স্ক্রলযোগ্য) --- */}
      <div className="w-full bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead className="bg-[#E9F1F3]">
              <tr>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Title</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Publish Date</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data
                .filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm text-gray-700 font-semibold">{item.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{item.publishDate}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-6">
                        <button onClick={() => handleEditClick(item)} className="text-blue-500 hover:text-blue-700">
                          <Edit size={20} />
                        </button>
                        <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
            <div className="p-5 border-b flex justify-between items-center">
              <h3 className="font-bold text-[#003049]">Edit Notice</h3>
              <button onClick={() => setIsEditing(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <input 
                type="text" 
                value={currentItem.title}
                onChange={(e) => setCurrentItem({...currentItem, title: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
              />
              <input 
                type="text" 
                value={currentItem.publishDate}
                onChange={(e) => setCurrentItem({...currentItem, publishDate: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button type="submit" className="w-full bg-[#004D61] text-white py-2 rounded-lg font-bold">
                Update Notice
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;