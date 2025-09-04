// src/data/mockData.js

export const initialFeedTasksData = [
  {
    id: 'feed-1',
    title: 'Garden Cleanup',
    type: 'gardening',
    description: 'Looking for someone to help clean up my backyard garden. Weeding, pruning and general cleanup...',
    date: 'Posted Jul 3',
    startTime: '2025-07-06T09:00',
    endTime: '2025-07-06T13:00',
    location: 'Bellevue, WA',
    user: 'Robert Willson',
    userImage: 'https://placehold.co/100x100/fbbf24/ffffff?text=RW',
    image: 'https://placehold.co/400x200/4ade80/ffffff?text=Gardening'
  },
  {
    id: 'feed-2',
    title: 'Help Moving Furniture',
    type: 'moving',
    description: 'Need help moving furniture from my apartment to my new house. It\'s a huge hassle! Will provide snacks...',
    date: 'Posted Jul 3',
    startTime: '2025-07-05T14:00',
    endTime: '2025-07-05T18:00',
    location: 'Downtown Seattle, WA',
    user: 'Sarah Johnson',
    userImage: 'https://placehold.co/100x100/f87171/ffffff?text=SJ',
    image: 'https://placehold.co/400x200/a78bfa/ffffff?text=Moving'
  },
  {
    id: 'feed-3',
    title: 'Room Painting Project',
    type: 'painting',
    description: 'Need help painting two bedrooms. Paint and supplies provided. Looking for someone with painting...',
    date: 'Posted Jul 2',
    startTime: '2025-07-06T09:00',
    endTime: null,
    location: 'Bellevue, WA',
    user: 'Mike Brown',
    userImage: 'https://placehold.co/100x100/60a5fa/ffffff?text=MB',
    image: 'https://placehold.co/400x200/60a5fa/ffffff?text=Painting'
  },
];

export const initialTasksData = {
  todo: [
    { id: 'task-1', text: 'Finalize moving logistics with Sarah', userImage: 'https://placehold.co/100x100/f87171/ffffff?text=SJ' },
    { id: 'task-2', text: 'Buy paint and supplies for bedroom project', userImage: 'https://placehold.co/100x100/60a5fa/ffffff?text=AC' },
  ],
  inProgress: [
    { id: 'task-3', text: 'Weeding and pruning Robert\'s garden', userImage: 'https://placehold.co/100x100/fbbf24/ffffff?text=RW' },
    { id: 'task-4', text: 'Deep clean the kitchen appliances', userImage: 'https://placehold.co/100x100/a78bfa/ffffff?text=MB' },
  ],
  done: [
    { id: 'task-5', text: 'Assemble the new IKEA wardrobe', userImage: 'https://placehold.co/100x100/4ade80/ffffff?text=AC' },
    { id: 'task-6', text: 'Mount the new 65-inch television', userImage: 'https://placehold.co/100x100/818cf8/ffffff?text=JD' },
  ]
};

export const initialRequestsData = [
  {
    id: 'req-1',
    user: 'Robert Willson',
    description: 'Looking for someone to help clean up my backyard garden. Weeding, pruning and general cleanup...',
    requestingFor: 'Garden Cleanup Help',
    type: 'gardening',
    dateTime: 'Jul 6 2025 9:00 AM - 1:00 PM',
    location: 'Bellevue, WA',
  },
  {
    id: 'req-2',
    user: 'David Lee',
    description: 'Need a hand with plumbing. My kitchen sink is leaking and I can\'t seem to fix it.',
    requestingFor: 'Leaky Sink Repair',
    type: 'plumbing',
    dateTime: 'Jul 8 2025 2:00 PM - 4:00 PM',
    location: 'Redmond, WA',
  },
];

export const initialMyRequestsData = [
   {
    id: 'my-req-2',
    title: 'Garden Cleanup',
    type: 'gardening',
    taskOwner: 'Robert Willson',
    message: 'Hi Robert, I saw your post about needing help with garden cleanup. I have my own tools and am available this weekend. Let me know if you\'re interested!',
    status: 'Accepted',
    sentDate: 'Sent Jul 2, 3:45 PM',
    location: 'Bellevue, WA',
    image: 'https://placehold.co/600x300/4ade80/ffffff?text=Gardening'
  }
];