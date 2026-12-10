'use client';
import { useState, useEffect } from 'react';

import { 
  User2Icon, 
  PlusCircleIcon, 
  ListIcon, 
  CalendarIcon, 
  SettingsIcon, 
  DollarSignIcon, 
  LogOutIcon ,
  DogIcon,
  PlusIcon,
  PhoneIcon,
  MapPinIcon 
} from 'lucide-react';

interface RawOffer {
  _id: string;
  sitter: { _id: string; name: string; phonenumber: number};
  service: string;
  price: number;
  availability: { day: string; hour: string; numberOfHours: number };
  description: string;
  location: string;
  
}


interface Booking {
  _id: string;
  sitter: string;
  service: string;
  price: number;
  date: string;
  status: string;
  location: string;
}
interface Dog {
  _id: string;
  name: string;
  breed: string;
  age: number;
  size: 'small' | 'medium' | 'large';
  specialNeeds?: string;
}

interface OwnerProfile {
  _id: string;
  name: string;
  email: string;
  phonenumber: number;
}

export default function OwnerDashboard() {
  const ownerId = localStorage.getItem('ownerId');
    if (!ownerId) {
    console.error('Owner ID is missing')};
  const [activeTab, setActiveTab] = useState<'current-offers' | 'create-request' | 'my-dogs'|'profile'>('current-offers');
  const [requests, setRequests] = useState<Booking[]>([]);
  const [ownerDogs, setOwnerDogs] = useState<Dog[]>([]);
  const [isAddDogModalOpen, setIsAddDogModalOpen] = useState(false);
  const [newDog, setNewDog] = useState({
    name: '',
    breed: '',
    age: 0,
    size: 'medium' as 'small' | 'medium' | 'large',
    specialNeeds: ''
  });
  const [newRequest, setNewRequest] = useState({
    owner: '',
    service: '',
    price: 0,
    availability: {
      day: '',
      hour: '',
      numberOfHours: 0,
    },
    dogId:'',
    description: '',
    location: '',
  });
  const [profile, setProfile] = useState<OwnerProfile | null>(null);
 
 const [currentOffers, setCurrentOffers] = useState<RawOffer[]>([]);

  useEffect(() => {

    async function fetchProfile() {
      try {
        const response = await fetch(`http://localhost:5000/api/users/profile/${ownerId}`);
        console.log(response) ;
        if (response.ok) {
          const data: OwnerProfile = await response.json();
          setProfile(data);
        } else {
          console.error('Failed to fetch profile:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    }
  
  
    async function fetchCurrentOffers() {
  try {
    const response = await fetch('http://localhost:5000/api/offers/recent');
    if (response.ok) {
      const fetchedData = await response.json();
      console.log('Fetched data:', fetchedData);

      // Transform the fetched data to match the Booking interface
      const transformedData: RawOffer[] = fetchedData.map((offer: any) => ({
        _id: offer._id,
        sitter: offer.sitter.name,
        phonenumber: offer.sitter.phonenumber,
        service: offer.service,
        price: offer.price,
        date: offer.availability.day, // Map availability day to date
        location: offer.location,
      }));

      console.log('Transformed data:', transformedData);
      setCurrentOffers(transformedData); // Set the transformed data
    } else {
      console.error('Failed to fetch current offers:', response.statusText);
    }
  } catch (error) {
    console.error('Error fetching current offers:', error);
  }
}
    
    async function fetchDogs() {
      try {
        const response = await fetch(`http://localhost:5000/api/dogs/${ownerId}`); // Replace with your endpoint
        const data: Dog[] = await response.json(); // Here, we explicitly type the response
        setOwnerDogs(data);
    } catch (error) {
        console.error('Error fetching dogs:', error);
    }
    }
    fetchDogs();
    fetchProfile();
    fetchCurrentOffers();

  }, []);
  const handleAddDog = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/dogs/add/${ownerId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          owner: ownerId,
          ...newDog
        }),
      });

      if (response.ok) {
        const addedDog = await response.json();
        setOwnerDogs([...ownerDogs, addedDog]);
        
        // Reset form and close modal
        setNewDog({
          name: '',
          breed: '',
          age: 0,
          size: 'medium',
          specialNeeds: ''
        });
        setIsAddDogModalOpen(false);
        
        alert('Dog added successfully!');
      } else {
        const error = await response.json();
        console.error('Error adding dog:', error.message);
        alert(error.message);
      }
    } catch (error) {
      console.error('Error connecting to server:', error);
      alert('Failed to add dog. Please try again.');
    }
  };
  const handleAddRequest = async () => {
    try {
      
      const ownerId = localStorage.getItem('ownerId');
      console.log('ownerId before making request:', ownerId); // Add this at the start of handleAddRequest
      
      const { owner, service, price, availability, description, location, dogId } = newRequest;
      
      console.log('Ownererrrrrrrrr ID:', newRequest.owner);
      console.log('Dog ID:', dogId);

      const response = await fetch('http://localhost:5000/api/requests/addrequest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          owner: ownerId,
          service,
          price,
          availability: {
            day: availability.day, // Assuming day is a string, e.g., 'Monday'
            hour: availability.hour, // Assuming hour is a string representing the hour
            numberOfHours: availability.numberOfHours, // Number of hours as an integer
          },
          dogId,
          description,
          location,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Request created successfully:', data);
        setRequests([...requests, data]);
        setNewRequest({
           owner: ownerId,
           service: '',
           price: 0,
           availability: {
            day: '',
            hour: '',
            numberOfHours: 0,
          },
          dogId: '',
          description: '',
          location: '',
        });
      } else {
        const error = await response.json();
        console.error('Error creating request:', error.message);
        alert(error.message);
      }
    } catch (error) {
      console.error('Error connecting to server:', error);
      alert('Failed to create request. Please try again.');
    }
};
const handleLogout = () => {
  // Clear local storage
  localStorage.removeItem('ownerId');
  localStorage.removeItem('token'); // Remove token if you're using authentication
  window.location.href = '/'; // Use window.location for client-side navigation

  
};


  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--soft-cream)', color: 'var(--dark-charcoal)' }}>
      <div className="w-64 p-6 flex flex-col shadow-xl" style={{ backgroundColor: 'var(--lavender)', borderRight: '1px solid var(--mauve)' }}>
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mb-4 shadow-md" style={{ backgroundColor: 'var(--soft-cream)' }}>
            <User2Icon className="w-12 h-12" style={{ color: 'var(--deep-plum)' }} />
          </div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--dark-charcoal)' }}>
            Welcome, Owner
          </h2>
        </div>

        <nav className="space-y-2">
          {[ 
            { tab: 'current-offers', label: 'Current Offers', icon: <ListIcon className="mr-3 w-5 h-5" /> }, 
            { tab: 'create-request', label: 'Create Request', icon: <PlusCircleIcon className="mr-3 w-5 h-5" /> }, 
            { 
              tab: 'my-dogs', 
              label: 'My Dogs', 
              icon: <DogIcon className="mr-3 w-5 h-5" /> 

            },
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
                  setActiveTab(tab as 'current-offers' | 'create-request' | 'my-dogs' | 'profile');
                }
              }}
            >
              {icon}
              {label}
            </button>
          ))}
        </nav>
      </div>
            
         

      <div className="flex-1 p-10 overflow-y-auto">
        {activeTab === 'current-offers' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold mb-6" style={{ color: 'var(--deep-plum)' }}>
              Current Offers
            </h1>
            <p className="text-center text-gray-500">
    The booking system is not active right now. Please contact the sitter directly to book this offer by his/her phone number for further details.
    </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentOffers.map((offer) => (
                <div key={offer._id} className="rounded-xl shadow-md p-6 transform transition-all duration-300 hover:scale-105" style={{ backgroundColor: 'var(--light-beige)', borderLeft: '4px solid var(--dusty-rose)' }}>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold" style={{ color: 'var(--deep-plum)' }}>
                        Sitter: {offer.sitter}
                      </h3>

                      <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: 'var(--mauve)', color: 'var(--soft-cream)' }}>
                        {offer.service}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <DollarSignIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>Price: ${offer.price}</p>
                    </div>
                    <div className="flex items-center">
                      <CalendarIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>Date: {offer.date}</p>
                    </div>
                    <div className="flex items-center">
                      <MapPinIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>{offer.location}</p>
                    </div>
                    <div className="flex items-center">
                      <PhoneIcon className="mr-2 w-5 h-5" style={{ color: 'var(--deep-plum)' }} />
                      <p>{offer.phonenumber}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        

              {activeTab === 'create-request' && (
          <div className="max-w-2xl mx-auto rounded-xl shadow-md p-8" style={{ backgroundColor: 'var(--light-beige)', borderTop: '4px solid var(--dusty-rose)' }}>
            <h1 className="text-3xl font-bold mb-6 text-center" style={{ color: 'var(--deep-plum)' }}>
              Add a New Request
            </h1>
            
            <form onSubmit={(e) => { e.preventDefault(); handleAddRequest(); }} className="space-y-4">
  <div className="grid grid-cols-2 gap-4">
    <label>
      Service Type:
      <select
        className="w-full p-3 rounded-lg"
        style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
        value={newRequest.service}
        onChange={(e) => setNewRequest({ ...newRequest, service: e.target.value })}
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
        placeholder="Price ($)"
        className="w-full p-3 rounded-lg"
        style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
        value={newRequest.price}
        onChange={(e) => setNewRequest({ ...newRequest, price: parseFloat(e.target.value) })}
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
        value={newRequest.availability.day}
        onChange={(e) => setNewRequest({ ...newRequest, availability: { ...newRequest.availability, day: e.target.value } })}
        required
      />
    </label>

    <label>
      Start Hour:
      <input
        type="time"
        className="w-full p-3 rounded-lg"
        style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
        onChange={(e) => setNewRequest({ ...newRequest, availability: { ...newRequest.availability, hour: e.target.value } })}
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
        onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
        required
      />
    </label>
  </div>
  <label>
          Dog:
          <select
                className="w-full p-3 rounded-lg"
                style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
                value={newRequest.dogId}
                onChange={(e) => setNewRequest({ ...newRequest, dogId: e.target.value })}
                required
            >
                <option value="" disabled>Select Your Dog</option>
                {ownerDogs && ownerDogs.map((dog) => (
                    <option key={dog._id} value={dog._id}>
                        {dog.name}
                    </option>
                ))}
            </select>
        </label>
  <label>
    Location:
    <input
      type="text"
      placeholder="Location"
      className="w-full p-3 rounded-lg"
      style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
      value={newRequest.location}
      onChange={(e) => setNewRequest({ ...newRequest, location: e.target.value })}
      required
    />
  </label>

  <label>
    Description:
    <textarea
      placeholder="Description"
      className="w-full p-3 rounded-lg"
      style={{ backgroundColor: 'var(--soft-cream)', border: '1px solid var(--mauve)', color: 'var(--dark-charcoal)' }}
      value={newRequest.description}
      onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
      required
    />
  </label>

  <button
    type="submit"
    className="w-full p-3 rounded-lg transition-all duration-300"
    style={{ backgroundColor: 'var(--dusty-rose)', color: 'var(--soft-cream)', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transform: 'hover:scale-105' }}
  >
    Add Request
  </button>
</form>
          </div>
        )} 
    
        {activeTab === 'my-dogs' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold mb-6" style={{ color: 'var(--deep-plum)' }}>
                My Dogs
              </h1>
              <button 
                onClick={() => setIsAddDogModalOpen(true)}
                className="flex items-center p-2 rounded-lg transition-all duration-300"
                style={{ 
                  backgroundColor: 'var(--dusty-rose)', 
                  color: 'var(--soft-cream)', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                }}
              >
                <PlusIcon className="mr-2 w-5 h-5" />
                Add Dog
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ownerDogs && ownerDogs.map((dog)  => (
                <div key={dog._id} className="rounded-xl shadow-md p-6 transform transition-all duration-300 hover:scale-105" style={{ backgroundColor: 'var(--light-beige)', borderLeft: '4px solid var(--dusty-rose)' }}>
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold" style={{ color: 'var(--deep-plum)' }}>
                      Name: {dog.name}
                    </h3>
                    <p>Breed: {dog.breed}</p>
                    <p>Age: {dog.age} years</p>
                    <p>Size: {dog.size}</p>
                    <p>Special Needs: {dog.specialNeeds || 'None'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Dog Modal */}
        {isAddDogModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div 
              className="rounded-xl shadow-md p-8 max-w-md w-full"
              style={{ 
                backgroundColor: 'var(--light-beige)', 
                borderTop: '4px solid var(--dusty-rose)' 
              }}
            >
              <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--deep-plum)' }}>
                Add a New Dog
              </h2>
              <form onSubmit={(e) => { e.preventDefault(); handleAddDog(); }} className="space-y-4">
                <label>
                  Name:
                  <input
                    type="text"
                    placeholder="Dog's Name"
                    className="w-full p-3 rounded-lg"
                    style={{ 
                      backgroundColor: 'var(--soft-cream)', 
                      border: '1px solid var(--mauve)', 
                      color: 'var(--dark-charcoal)' 
                    }}
                    value={newDog.name}
                    onChange={(e) => setNewDog({ ...newDog, name: e.target.value })}
                    required
                  />
                </label>

                <label>
                  Breed:
                  <input
                    type="text"
                    placeholder="Dog's Breed"
                    className="w-full p-3 rounded-lg"
                    style={{ 
                      backgroundColor: 'var(--soft-cream)', 
                      border: '1px solid var(--mauve)', 
                      color: 'var(--dark-charcoal)' 
                    }}
                    value={newDog.breed}
                    onChange={(e) => setNewDog({ ...newDog, breed: e.target.value })}
                    required
                  />
                </label>

                <label>
                  Age:
                  <input
                    type="number"
                    placeholder="Dog's Age"
                    className="w-full p-3 rounded-lg"
                    style={{ 
                      backgroundColor: 'var(--soft-cream)', 
                      border: '1px solid var(--mauve)', 
                      color: 'var(--dark-charcoal)' 
                    }}
                    value={newDog.age}
                    onChange={(e) => setNewDog({ ...newDog, age: parseInt(e.target.value) })}
                    min="0"
                    required
                  />
                </label>

                <label>
                  Size:
                  <select
                    className="w-full p-3 rounded-lg"
                    style={{ 
                      backgroundColor: 'var(--soft-cream)', 
                      border: '1px solid var(--mauve)', 
                      color: 'var(--dark-charcoal)' 
                    }}
                    value={newDog.size}
                    onChange={(e) => setNewDog({ ...newDog, size: e.target.value as 'small' | 'medium' | 'large' })}
                    required
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </label>

                <label>
                  Special Needs (Optional):
                  <textarea
                    placeholder="Any special needs or considerations"
                    className="w-full p-3 rounded-lg"
                    style={{ 
                      backgroundColor: 'var(--soft-cream)', 
                      border: '1px solid var(--mauve)', 
                      color: 'var(--dark-charcoal)' 
                    }}
                    value={newDog.specialNeeds}
                    onChange={(e) => setNewDog({ ...newDog, specialNeeds: e.target.value })}
                  />
                </label>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setIsAddDogModalOpen(false)}
                    className="w-full mr-2 p-3 rounded-lg transition-all duration-300"
                    style={{ 
                      backgroundColor: 'var(--mauve)', 
                      color: 'var(--soft-cream)', 
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-full ml-2 p-3 rounded-lg transition-all duration-300"
                    style={{ 
                      backgroundColor: 'var(--dusty-rose)', 
                      color: 'var(--soft-cream)', 
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                    }}
                  >
                    Add Dog
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {activeTab === 'profile' && (
          <div className="rounded-xl shadow-md p-8 max-w-2xl mx-auto" style={{ backgroundColor: 'var(--light-beige)', borderTop: '4px solid var(--dusty-rose)' }}>
            <h1 className="text-3xl font-bold mb-6 text-center" style={{ color: 'var(--deep-plum)' }}>
              Profile Settings
            </h1>
            <div className="space-y-6">
              {profile ? (
                <div>
                  <p>Name: {profile.name}</p>
                  <p>Email: {profile.email}</p>
                  <p>Phone: {profile.phonenumber?.toString()}</p>
                </div>
              ) : (
                <p style={{ color: 'var(--dark-charcoal)' }}>Loading profile...</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
