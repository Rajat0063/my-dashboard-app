// src/components/layout/TopHeader.jsx
import { Icon, AddTaskIcon } from '../ui/Icon';

const TopHeader = ({ setActiveTab, requestCount, user }) => (
    <header className="sticky top-0 z-10 flex items-center h-20 px-4 bg-white border-b border-zinc-200 shadow-sm">
        <div className="flex-1">
            {/* Left spacer */}
        </div>
        <div className="relative flex-1 max-w-lg mx-4">
            <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 pl-10 rounded-full bg-zinc-100 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200"
            />
            <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400 h-5 w-5" path="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" viewBox="0 0 24 24" />
        </div>
        <div className="flex-1 flex justify-end">
            <div className="flex items-center space-x-4">
                <button className="relative p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors duration-200" onClick={() => setActiveTab('Requests')}>
                    <Icon className="h-6 w-6 text-zinc-600" path="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    {requestCount > 0 && (
                        <span className="absolute top-0 right-0 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                    )}
                </button>
                <button className="relative p-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-colors duration-200" onClick={() => setActiveTab('Add Task')}>
                    <AddTaskIcon className="h-6 w-6" />
                </button>
                <button onClick={() => setActiveTab('Settings')} className="rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    <img src={user.image} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
                </button>
            </div>
        </div>
    </header>
);

export default TopHeader;