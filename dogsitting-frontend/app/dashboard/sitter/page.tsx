'use client';
import { useState, useEffect } from 'react';
import { 
  User2Icon, 
  PlusCircleIcon, 
  ListIcon, 
  CalendarIcon, 
  SettingsIcon, 
  DollarSignIcon, 
  MapPinIcon ,
  PhoneIcon ,
    LogOutIcon
} from 'lucide-react';
interface Rawrequest {
  _id: string;
  owner: { _id: string; name: string; phonenumber: number };
  service: string;
  price: number;
  availability: { day: string; hour: string; numberOfHours: number };
  description: string;
  location: string;
  
}

interface Booking {
  _id: string;
  owner: string;
  service: string;
  price: number;
  date: string;
  status: string;
  location: string;
}
interface SitterProfile {
  _id: string;
  name: string;
  email: string;
  phonenumber: number;
  bio: string[];
}
export default function SitterDashboard() {
  const [activeTab, setActiveTab] = useState<'requests' | 'add-offer' | 'profile' | 'my-bookings'>('requests');
  const [requests, setRequests] = useState<Rawrequest[]>([]);
  const [newOffer, setNewOffer] = useState({
            _id: '',
            sitter: '',
            service: '',
            price: 0,
            availability: {
              day: '',
              hour: '',
              numberOfHours: 0,
            },
            description: '',
            location: '',
       
      });
  const [profile, setProfile] = useState<SitterProfile | null>(null);
np
 
  const sitterId = localStorage.getItem('sitterId');
 
if (!sitterId) {
  console.error('Sitter ID is not available in localStorage');
  return;
}
const handleLogout = () => {
  // Clear local storage
  localStorage.removeItem('ownerId');
  localStorage.removeItem('token'); // Remove token if you're using authentication
  window.location.href = '/'; // Use window.location for client-side navigation

  
};
  useEffect(() => {
    async function fetchRecentRequests () {
      try {
          const response = await fetch('http://localhost:5000/api/requests/recent', {
              method: 'GET',
              headers: {
                  'Content-Type': 'application/json',
              },
          });
  
          if (response.ok) {
            const fetchedData = await response.json();
            console.log('Fetched data:', fetchedData);
      
            // Transform the fetched data to match the Booking interface
            const transformedData: Rawrequest[] = fetchedData.map((request: any) => ({
              _id: request._id,
              owner: request.owner.name,
              phonenumber: request.owner.phonenumber, 
              service: request.service,
              price: request.price,
              date: request.availability.day, // Map availability day to date
              location: request.location,
            }));
      
            console.log('Transformed data:', transformedData);
            setRequests(transformedData); // Set the transformed data
          } else {
            console.error('Failed to fetch current offers:', response.statusText);
          }
        } catch (error) {
          console.error('Error fetching current offers:', error);
        }      
  };
      async function fetchProfile() {
      try {
        const response = await fetch(`http://localhost:5000/api/users/profile/${sitterId}`);
        if (response.ok) {
          const data: SitterProfile = await response.json();
          console.log('Fetched Profile:', data); // Debugging log
          setProfile(data);
        } else {
          console.error('Failed to fetch profile:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    }

   

    fetchRecentRequests();
    fetchProfile();
  }, []);

  const handleAddOffer = async () => {
    try {
      const { sitter, service, price, availability, description, location } = newOffer;
  
      const response = await fetch('http://localhost:5000/api/offers/addoffer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sitter: sitterId,
          service,
          price,
          availability: {
            day: availability.day, // Assuming day is a string, e.g., 'Monday'
            hour: availability.hour, // Assuming hour is a string representing the hour
            numberOfHours: availability.numberOfHours, // Number of hours as an integer
          },
          description,
          location,
        }),
      });
  
      if (response.ok) {
        const data = await response.json();
        console.log('Offer created successfully:', data);
        setRequests([...requests, data]);
        setNewOffer({
          _id: '',
          sitter: sitterId,
          service: '',
          price: 0,
          availability: {
            day:'',
            hour:'',
            numberOfHours: 0,
          },
          description: '',
          location: '',
        });
      } else {
        const error = await response.json();
        console.error('Error creating offer:', error.message);
        alert(error.message);
      }
    } catch (error) {
      console.error('Error connecting to server:', error);
      alert('Failed to create offer. Please try again.');
    }
  };
  

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--soft-cream)', color: 'var(--dark-charcoal)' }}>
      <div className="w-64 p-6 flex flex-col shadow-xl" style={{ backgroundColor: 'var(--lavender)', borderRight: '1px solid var(--mauve)' }}>
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mb-4 shadow-md" style={{ backgroundColor: 'var(--soft-cream)' }}>
            <User2Icon className="w-12 h-12" style={{ color: 'var(--deep-plum)' }} />
          </div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--dark-charcoal)' }}>
            Welcome, Sitter
          </h2>
        </div>

        <nav className="space-y-2">
          {[ 
            { tab: 'requests', label: 'Current Requests', icon: <ListIcon className="mr-3 w-5 h-5" /> }, 
            { tab: 'add-offer', label: 'Add Offer', icon: <PlusCircleIcon className="mr-3 w-5 h-5" /> }, 
            { tab: 'profile', label: 'Profile Settings', icon: <SettingsIcon className="mr-3 w-5 h-5" /> },
            { 
              tab: 'logout', 
              label: 'Log out',
              icon: <LogOutIcon className="mr-3 w-5 h-5" /> 
            }
          ].map(({ tab, label, icon }) => (
            <button
              key={tab}
              className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center`}
              style={{
                backgroundColor: activeTab === tab ? 'var(--dusty-rose)' : 'transparent',
                color: activeTab === tab ? 'var(--soft-cream)' : 'var(--dark-charcoal)',
                fontWeight: activeTab === tab ? 'bold' : 'normal',
                boxShadow: activeTab === tab ? '0 4px 6px rgba(0,0,0,0.1)' : 'none',
                transform: activeTab === tab ? 'translateY(-2px)' : 'none'
              }}
               onClick={() => {
                if (tab === 'logout') {
                  handleLogout(); // Call logout function
                } else {
              setActiveTab(tab as 'requests' | 'add-offer' | 'profile' | 'my-bookings');}   }}>  
              {icon}
              {label}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 p-10 overflow-y-auto">
        {activeTab === 'requests' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold mb-6" style={{ color: 'var(--deep-plum)' }}>
              Current Requests
            </h1>
            <p className="text-center text-gray-500">
    The booking system is not active right now. Please contact the owner directly to accept this offer by his/her phone number for further details .
    </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {requests.map((request) => (
                <div key={request._id} className="rounded-xl shadow-md p-6 transform transition-all duration-300 hover:scale-105" style={{ backgroundColor: 'var(--light-beige)', borderLeft: '4px solid var(--dusty-rose)' }}>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold" style={{ color: 'var(--deep-plum)' }}>
                        Owner: {request.owner}
                      </h3>
                      <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: 'var(--mauve)', color: 'var(--soft-cream)' }}>
                        {request.service}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <DollarSignIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>Price: ${request.price}</p>
                    </div>
                    <div className="flex items-center">
                      <CalendarIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>Date: {request.date}</p>
                    </div>
                    <div className="flex items-center">
                      <MapPinIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>{request.location}</p>
                    </div>
                    <div className="flex items-center">
                      <PhoneIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>{request.phonenumber}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'add-offer' && (
          <div className="max-w-2xl mx-auto rounded-xl shadow-md p-8" style={{ backgroundColor: 'var(--light-beige)', borderTop: '4px solid var(--dusty-rose)' }}>
            <h1 className="text-3xl font-bold mb-6 text-center" style={{ color: 'var(--deep-plum)' }}>
              Add a New Offer
            </h1>
            <form onSubmit={(e) => { e.preventDefault(); handleAddOffer(); }} className="space-y-4">
  <div className="grid grid-cols-2 gap-4">
    <label>
      Service Type:
      <select
        className="w-full p-3 rounded-lg"
        style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
        value={newOffer.service}
        onChange={(e) => setNewOffer({ ...newOffer, service: e.target.value })}
        required
      >
        <option value="" disabled>Select Service Type</option>
        <option value="walking">Walking</option>
        <option value="sitting">Sitting</option>
      </select>
    </label>

    <label>
      Price ($):
      <input
  type="number"
  min="0"  // This prevents negative numbers in the input
  placeholder="Price ($)"
  value={newOffer.price}
  onChange={(e) => {
    // Ensure only positive numbers
    const price = Math.max(0, parseFloat(e.target.value));
    setNewOffer({ ...newOffer, price });
  }}
  required
/>
    </label>
  </div>

  <div className="grid grid-cols-2 gap-4">
    <label>
      Start Date:
      <input
        type="date"
        className="w-full p-3 rounded-lg"
        style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
        value={newOffer.availability.day}
        onChange={(e) => setNewOffer({ ...newOffer, availability: { ...newOffer.availability, day: e.target.value } })}
        required
      />
    </label>

    <label>
      Start Hour:
      <input
        type="time"
        className="w-full p-3 rounded-lg"
        style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
        onChange={(e) => setNewOffer({ ...newOffer, availability: { ...newOffer.availability, hour: e.target.value } })}
        required
      />
    </label>
  </div>

  <div>
    <label>
      Number of Hours:
      <input
        type="number"
        placeholder="Number of Hours"
        className="w-full p-3 rounded-lg"
        style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
        onChange={(e) => setNewOffer({ ...newOffer, description: e.target.value })}
        required
      />
    </label>
  </div>

  <label>
    Location:
    <input
      type="text"
      placeholder="Location"
      className="w-full p-3 rounded-lg"
      style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
      value={newOffer.location}
      onChange={(e) => setNewOffer({ ...newOffer, location: e.target.value })}
      required
    />
  </label>

  <label>
    Description:
    <textarea
      placeholder="Description"
      className="w-full p-3 rounded-lg"
      style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
      value={newOffer.description}
      onChange={(e) => setNewOffer({ ...newOffer, description: e.target.value })}
      required
    />
  </label>

  <button
    type="submit"
    className="w-full p-3 rounded-lg transition-all duration-300"
    style={{ backgroundColor: 'var(--dusty-rose)', color: 'var(--soft-cream)', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transform: 'hover:scale-105' }}
  >
    Add Offer
  </button>
</form>


          </div>
        )}

        {activeTab === 'profile' && (
          <div className="rounded-xl shadow-md p-8 max-w-2xl mx-auto" style={{ backgroundColor: 'var(--light-beige)', borderTop: '4px solid var(--dusty-rose)' }}>
            <h1 className="text-3xl font-bold mb-6 text-center" style={{ color: 'var(--deep-plum)' }}>
              Profile Settings
            </h1>
            <div className="space-y-6">
              {myBookings.map((booking) => (
                <div key={booking._id} className="rounded-xl shadow-md p-6 transform transition-all duration-300 hover:scale-105" style={{ backgroundColor: 'var(--light-beige)', borderLeft: '4px solid var(--dusty-rose)' }}>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold" style={{ color: 'var(--deep-plum)' }}>
                        Owner: {booking.owner}
                      </h3>
                      <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: 'var(--mauve)', color: 'var(--soft-cream)' }}>
                        {booking.service}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <DollarSignIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>Price: ${booking.price}</p>
                    </div>
                    <div className="flex items-center">
                      <CalendarIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>Date: {booking.date}</p>
                    </div>
                    <div className="flex items-center">
                      <MapPinIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>{booking.location}</p>
                    </div>
                    <p className="italic" style={{ color: 'var(--dark-charcoal)' }}>
                      Status: {booking.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--deep-plum)' }}>Profile Details</h2>
{profile ? (
  <div style={{ padding: '1rem', border: '1px solid var(--deep-plum)', borderRadius: '8px' }}>
    <p style={{ marginBottom: '0.5rem', color: 'var(--dark-charcoal)', fontWeight: 'bold' }}>Name: {profile.name || 'Name not available'}</p>
    <p style={{ marginBottom: '0.5rem', color: 'var(--dark-charcoal)', fontWeight: 'bold' }}>Email: {profile.email || 'Email not available'}</p>
    <p style={{ marginBottom: '0.5rem', color: 'var(--dark-charcoal)', fontWeight: 'bold' }}>Phone: {profile.phonenumber?.toString()}</p>
    <p style={{ color: 'var(--dark-charcoal)', fontWeight: 'bold' }}>Bio: {profile.bio || 'Bio not available'}</p>
   

  </div>
) : (
  <p style={{ color: 'var(--dark-charcoal)' }}>Loading profile...</p>
)}

            
            
          </div>
        )}
      </div>
    </div>
  );
}
