import { useState } from 'react';
import { Icon } from '../ui/Icon';

const SettingsContent = ({ user, onUpdateUser }) => {
    const [formData, setFormData] = useState(user);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdateUser(formData);
        // Show success message for a few seconds
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
        }, 3000);
    };

    // Helper for a better file input button, allows direct image upload
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };


    return (
        <main className="flex-1 overflow-y-auto bg-zinc-100 p-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <h1 className="text-3xl font-bold text-zinc-800 mb-6">Profile Settings</h1>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Profile Picture Section */}
                        <div className="flex items-center space-x-6">
                            <img src={formData.image} alt="User" className="h-24 w-24 rounded-full object-cover" />
                            <div>
                                 <label htmlFor="image-upload" className="cursor-pointer px-4 py-2 bg-zinc-200 text-zinc-800 text-sm font-semibold rounded-lg hover:bg-zinc-300 transition-colors">
                                    Change Photo
                                 </label>
                                 <input type="file" id="image-upload" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                 <p className="text-xs text-zinc-500 mt-2">JPG, GIF or PNG. 1MB max.</p>
                            </div>
                        </div>

                        {/* Form Fields */}
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-zinc-700">Full Name</label>
                                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-zinc-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-zinc-700">Phone Number</label>
                                <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-zinc-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                            </div>
                         </div>
                        
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-zinc-700">Email Address</label>
                            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-zinc-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                        </div>
                        
                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium text-zinc-700">Bio</label>
                            <textarea name="bio" id="bio" rows="3" value={formData.bio} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-zinc-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Tell us a little about yourself..."></textarea>
                        </div>
                        
                        <div className="flex justify-end items-center space-x-4">
                             {/* Success Message */}
                            {showSuccess && (
                                <div className="flex items-center text-sm text-green-600">
                                    <Icon path="M22 11.08V12a10 10 0 1 1-5.93-9.14" className="h-5 w-5 mr-2"/>
                                    <span>Profile saved!</span>
                                </div>
                            )}
                            <button type="submit" className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors duration-200">Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
};

export default SettingsContent;

