// src/App.jsx
import { useState, useEffect } from 'react';

// Data
import { 
    initialFeedTasksData, 
    initialTasksData, 
    initialRequestsData, 
    initialMyRequestsData 
} from './data/mockData';

// Layout Components
import Sidebar from './components/layout/Sidebar';
import TopHeader from './components/layout/TopHeader';

// Page Components
import FeedContent from './components/pages/FeedContent';
import TasksContent from './components/pages/TasksContent';
import RequestsContent from './components/pages/RequestsContent';
import MyRequestsContent from './components/pages/MyRequestsContent';
import AddTaskContent from './components/pages/AddTaskContent';
import SettingsContent from './components/pages/SettingsContent';

// UI Components
import { Icon, AddTaskIcon } from './components/ui/Icon';
import RequestModal from './components/ui/RequestModal';

const App = () => {
  // ... (all other state variables remain the same)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Feed');
  const [feedTasks, setFeedTasks] = useState(initialFeedTasksData);
  const [tasksData, setTasksData] = useState(initialTasksData);
  const [requests, setRequests] = useState(initialRequestsData);
  const [myRequests, setMyRequests] = useState(initialMyRequestsData);
  const [requestCount, setRequestCount] = useState(0);
  const [user, setUser] = useState({
    name: 'Rajat Yadav',
    email: 'raajyadav5641@gmail.com',
    phone: '123-456-7890',
    image: 'https://placehold.co/100x100/52525b/ffffff?text=RY',
    bio: 'Helping others and making a difference, one task at a time. Experienced in gardening and home organization.'
  });
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // NEW: State to control the global notification banner's visibility
  const [showNotificationBanner, setShowNotificationBanner] = useState(false);

  // UPDATED: Effect to manage request count and banner visibility
  useEffect(() => {
    const newRequestCount = requests.length;
    setRequestCount(newRequestCount);

    // When the user navigates to the Requests tab, always hide the banner.
    if (activeTab === 'Requests') {
        setShowNotificationBanner(false);
        return; // Exit early
    }
    
    // Otherwise, show the banner if there are new requests.
    if (newRequestCount > 0) {
        setShowNotificationBanner(true);
    } else {
        setShowNotificationBanner(false);
    }
  }, [requests.length, activeTab]);

  // ... (all handler functions like handleUserUpdate, toggleSidebar, etc. remain the same)
  const handleUserUpdate = (updatedUser) => {
    setUser(updatedUser);
    alert('Profile updated successfully!'); 
    setActiveTab('Feed');
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleOpenRequestModal = (task) => {
      setSelectedTask(task);
      setIsRequestModalOpen(true);
  };

  const handleSendRequest = (task, message) => {
      const requestId = `req-${Date.now()}`;
      
      const newMyRequest = {
          id: requestId,
          title: task.title,
          type: task.type,
          taskOwner: task.user,
          message: message,
          status: 'Pending',
          sentDate: `Sent ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}`,
          location: task.location,
          image: task.image
      };
      setMyRequests([newMyRequest, ...myRequests]);

      const newIncomingRequest = {
        id: requestId,
        user: user.name,
        description: message,
        requestingFor: task.title,
        type: task.type,
        dateTime: task.startTime,
        location: task.location,
      };
      setRequests([newIncomingRequest, ...requests]);

      setIsRequestModalOpen(false);
      setSelectedTask(null);
      setActiveTab('My Requests');
  };

  const navItems = [
    { name: 'Feed', icon: <Icon className="h-5 w-5" path="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM5 5h14v14H5V5zm4 4h2v6H9V9zm4 0h2v6h-2V9z" />, count: null },
    { name: 'My Tasks', icon: <Icon className="h-5 w-5" path="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zm0 16H5V5h14v14zM17 8H7v2h10V8zm-2 4H7v2h8v-2z" />, count: null },
    { name: 'Requests', icon: <Icon className="h-5 w-5" path="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />, count: requestCount },
    { name: 'My Requests', icon: <Icon className="h-5 w-5" path="M22 2l-7 20-4-9-9-4 20-7z" />, count: null },
    { name: 'Add Task', icon: <AddTaskIcon className="h-5 w-5" />, count: null },
    { name: 'Settings', icon: <Icon className="h-5 w-5" path="M19.4 12.9l.2-1.2c.1-.5-.2-1-.7-1.1l-1.9-.4c-.2-.5-.4-1-.7-1.4l1.2-1.9c.4-.7.3-1.5-.2-2l-1.4-1.4c-.5-.5-1.3-.6-2-.2l-1.9 1.2c-.4-.3-1-.5-1.4-.7l-.4-1.9c-.1-.5-.6-.8-1.1-.7l-1.2.2c-.5.1-1 .2-1.4.4l-1.9-1.2c-.7-.4-1.5-.3-2 .2l-1.4 1.4c-.5.5-.6 1.3-.2 2l1.2 1.9c-.3.4-.5 1-.7 1.4l-1.9.4c-.5.1-.8.6-.7 1.1l.2 1.2c.1.5.2 1 .4 1.4l-1.2 1.9c-.4.7-.3 1.5.2 2l1.4 1.4c.5.5 1.3.6 2 .2l1.9-1.2c.4.3 1 .5 1.4.7l.4 1.9c.1.5.6.8 1.1.7l1.2-.2c.5-.1 1-.2 1.4-.4l1.9 1.2c.7.4 1.5.3 2-.2l1.4-1.4c-.5-.5.6-1.3.2-2l-1.2-1.9c.3-.4.5-1 .7-1.4l1.9-.4c.5-.1.8-.6.7-1.1zM12 15a3 3 0 100-6 3 3 0 000 6z" />, count: null },
  ];

  const handleAddTask = (newTask) => {
    const newFeedTask = {
      id: `feed-${Date.now()}`,
      title: newTask.title,
      type: newTask.type,
      description: newTask.description,
      date: `Posted ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
      startTime: newTask.startTime,
      endTime: newTask.endTime,
      location: newTask.location,
      user: user.name,
      userImage: user.image,
      image: newTask.image || `https://placehold.co/400x200/52525b/ffffff?text=${newTask.type.toUpperCase()}`
    };
    setFeedTasks([newFeedTask, ...feedTasks]);
    setActiveTab('Feed');
  };

  const handleMoveTask = (taskId, fromColumn, toColumn) => {
    let taskToMove;
    const newFromColumn = tasksData[fromColumn].filter(task => {
        if (task.id === taskId) {
            taskToMove = task;
            return false;
        }
        return true;
    });

    if (taskToMove) {
        const newToColumn = [taskToMove, ...tasksData[toColumn]];
        setTasksData({
            ...tasksData,
            [fromColumn]: newFromColumn,
            [toColumn]: newToColumn,
        });
    }
  };

  const handleAcceptRequest = (requestToAccept) => {
      const newAcceptedTask = {
          id: `task-${Date.now()}`,
          text: `Work on "${requestToAccept.requestingFor}" for ${requestToAccept.user}`,
          userImage: 'https://placehold.co/100x100/34d399/ffffff?text=✓',
      };
      
      setTasksData(prev => ({ ...prev, todo: [newAcceptedTask, ...prev.todo] }));
      
      setMyRequests(myRequests.map(req => 
          req.id === requestToAccept.id ? { ...req, status: 'Accepted' } : req
      ));

      setRequests(prev => prev.filter(req => req.id !== requestToAccept.id));
      alert(`Request accepted! The task has been added to your "My Tasks" board.`);
  };

  const handleDeclineRequest = (requestToDeclineId) => {
    setMyRequests(myRequests.map(req => 
        req.id === requestToDeclineId ? { ...req, status: 'Declined' } : req
    ));
    setRequests(prev => prev.filter(req => req.id !== requestToDeclineId));
  };

  // Renders the main content based on the active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'Feed':
        return <FeedContent tasks={feedTasks} onApply={handleOpenRequestModal} setActiveTab={setActiveTab} />;
      case 'My Tasks':
        return <TasksContent tasksData={tasksData} handleMoveTask={handleMoveTask} />;
      case 'Requests':
        return <RequestsContent requests={requests} handleAccept={handleAcceptRequest} handleDecline={handleDeclineRequest} />;
      case 'My Requests':
        // The requestCount prop is no longer needed here
        return <MyRequestsContent myRequests={myRequests} />;
      case 'Add Task':
        return <AddTaskContent onAddTask={handleAddTask} />;
      case 'Settings':
        return <SettingsContent user={user} onUpdateUser={handleUserUpdate} />;
      default:
        return <FeedContent tasks={feedTasks} onApply={handleOpenRequestModal} />;
    }
  };

  return (
    <div className="h-screen flex bg-zinc-100 font-sans">
        <Sidebar 
            isSidebarOpen={isSidebarOpen}
            toggleSidebar={toggleSidebar}
            navItems={navItems}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            user={user}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
            <TopHeader 
                setActiveTab={setActiveTab} 
                requestCount={requestCount}
                user={user}
            />

            {/* NEW: Global Notification Banner */}
            {showNotificationBanner && (
                <div className="bg-zinc-100 px-4 sm:px-6 md:px-8 pt-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-between bg-indigo-500 text-white text-sm font-medium px-4 py-3 rounded-lg shadow-lg">
                            <span>You have {requestCount} new incoming requests!</span>
                            <button onClick={() => setShowNotificationBanner(false)} className="p-1 rounded-full hover:bg-indigo-600 transition-colors">
                                <Icon path="M6 18L18 6M6 6l12 12" className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {renderContent()}
        </div>
        <RequestModal 
            isOpen={isRequestModalOpen}
            onClose={() => setIsRequestModalOpen(false)}
            task={selectedTask}
            onSendRequest={handleSendRequest}
        />
    </div>
  );
};

export default App;