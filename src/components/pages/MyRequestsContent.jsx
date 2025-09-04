// src/components/pages/MyRequestsContent.jsx
import { Icon } from '../ui/Icon';

// The requestCount prop and useState for the banner are removed
const MyRequestsContent = ({ myRequests }) => {

    const getStatusClass = (status) => {
        switch (status) {
            case 'Accepted': return 'bg-green-100 text-green-800 border border-green-200';
            case 'Pending': return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
            case 'Declined': return 'bg-red-100 text-red-800 border border-red-200';
            default: return 'bg-zinc-100 text-zinc-800 border border-zinc-200';
        }
    };

    const getInitials = (name) => {
        if (!name) return '';
        const names = name.split(' ');
        if (names.length > 1) {
            return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
        }
        return `${names[0][0]}`.toUpperCase();
    }

    return (
        // The main container now has flex-1 and overflow-auto to fill the space below the banner
        <main className="flex-1 overflow-y-auto bg-zinc-50 p-4 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto">
                {/* Page Header */}
                <h1 className="text-3xl font-bold text-zinc-800">My Requests</h1>
                <p className="mt-1 text-zinc-500">Track the help requests you've sent.</p>

                {/* The notification banner JSX has been removed from here */}

                {/* List of Sent Requests */}
                <div className="mt-6 space-y-6">
                    {myRequests.length > 0 ? myRequests.map(request => (
                        <div key={request.id} className="bg-white rounded-xl shadow-lg p-6 border border-zinc-200">
                            <div className="flex items-start space-x-4">
                                {/* Avatar */}
                                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-zinc-200 rounded-full text-zinc-600 font-bold text-xl">
                                    {getInitials(request.taskOwner)}
                                </div>

                                {/* Main Content */}
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center space-x-2">
                                                <h2 className="text-xl font-bold text-zinc-900">{request.title}</h2>
                                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 capitalize">{request.type}</span>
                                            </div>
                                            <p className="text-sm text-zinc-500 mt-1">Task owner: {request.taskOwner}</p>
                                        </div>
                                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusClass(request.status)}`}>
                                            {request.status}
                                        </span>
                                    </div>

                                    {/* Message */}
                                    <div className="mt-4">
                                        <p className="text-sm font-medium text-zinc-600">Your message:</p>
                                        <blockquote className="mt-2 p-4 bg-zinc-50 border-l-4 border-zinc-300 text-zinc-700 italic rounded-r-md">
                                            {request.message}
                                        </blockquote>
                                    </div>

                                    {/* Task Image */}
                                    <div className="mt-4 rounded-lg overflow-hidden">
                                        <img src={request.image} alt={request.title} className="w-full h-auto object-cover" />
                                    </div>
                                </div>
                            </div>

                            {/* Card Footer */}
                            <div className="mt-4 pt-4 border-t border-zinc-200 flex items-center justify-end text-sm text-zinc-500 space-x-6">
                               <div className="flex items-center space-x-2">
                                    <Icon path="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" className="h-4 w-4"/>
                                    <span>{request.sentDate}</span>
                               </div>
                               <div className="flex items-center space-x-2">
                                    <Icon path="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" className="h-4 w-4"/>
                                    <span>{request.location}</span>
                               </div>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-12 bg-white rounded-xl shadow-lg">
                            <h2 className="text-xl font-semibold text-zinc-700">No Sent Requests</h2>
                            <p className="text-zinc-500 mt-2">Apply for a task in the feed to see your requests here.</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
};

export default MyRequestsContent;