// src/components/layout/Sidebar.jsx
import { Icon } from '../ui/Icon';
import AppLogo from '../../assets/logo (2).png'; // Assuming you have a logo in src/assets

const Sidebar = ({ isSidebarOpen, toggleSidebar, navItems, activeTab, setActiveTab, user }) => (
    <aside className={`relative bg-white border-r border-zinc-200 flex flex-col transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="h-20 border-b border-zinc-200 flex-shrink-0">
            {isSidebarOpen ? (
                <div className="flex items-center justify-between w-full h-full px-4">
                    <div className="flex items-center">
                        <img src={AppLogo} alt="Logo" className="h-8 w-8" />
                        <h1 className="ml-2 text-2xl font-bold text-zinc-800 whitespace-nowrap">Heir-a-Helper</h1>
                    </div>
                    <button onClick={toggleSidebar} className="p-2 rounded-full text-zinc-600 hover:bg-zinc-100">
                        <Icon className="h-6 w-6" path="M15 19l-7-7 7-7" />
                    </button>
                </div>
            ) : (
                <div className="flex items-center justify-center w-full h-full">
                    <button onClick={toggleSidebar} className="p-2 rounded-full text-zinc-600 hover:bg-zinc-100">
                        <Icon className="h-6 w-6" path="M9 5l7 7-7 7" />
                    </button>
                </div>
            )}
        </div>
        <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => (
                <button
                    key={item.name}
                    onClick={() => setActiveTab(item.name)}
                    className={`w-full flex items-center px-4 py-2.5 rounded-lg transition-colors duration-200 group relative ${activeTab === item.name ? 'bg-indigo-600 text-white shadow-lg' : 'text-zinc-600 hover:bg-zinc-100'} ${!isSidebarOpen && 'justify-center'}`}
                >
                    <div className="flex items-center">
                        {item.icon}
                        {isSidebarOpen && <span className="ml-3">{item.name}</span>}
                    </div>
                    
                    {item.count > 0 && isSidebarOpen && (
                        <span className={`ml-auto text-xs font-semibold px-2 py-0.5 rounded-full ${activeTab === item.name ? 'bg-white text-indigo-600' : 'bg-red-500 text-white'}`}>
                            {item.count}
                        </span>
                    )}

                    {!isSidebarOpen && (
                        <span className="absolute left-full rounded-md px-2 py-1 ml-6 bg-indigo-100 text-indigo-800 text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0">
                            {item.name}
                        </span>
                    )}
                </button>
            ))}
        </nav>
        <div className="p-4 border-t border-zinc-200">
            <div className={`flex items-center ${!isSidebarOpen && 'justify-center'}`}>
                <img src={user.image} alt="User Avatar" className="h-10 w-10 rounded-full object-cover" />
                {isSidebarOpen && (
                    <div className="ml-3">
                        <p className="font-semibold text-zinc-800">{user.name}</p>
                        <p className="text-sm text-zinc-500">{user.email}</p>
                    </div>
                )}
            </div>
        </div>
    </aside>
);

export default Sidebar;