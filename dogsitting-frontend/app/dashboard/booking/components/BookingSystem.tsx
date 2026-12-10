'use client';
import { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

interface BookingFormData {
    startDate: Date | null;
    endDate: Date | null;
    serviceType: string;
    petDetails: {
        type: string;
        name: string;
        specialNeeds: string;
    };
    notes: string;
}

export default function BookingSystem() {
    const [bookingData, setBookingData] = useState<BookingFormData>({
        startDate: null,
        endDate: null,
        serviceType: '',
        petDetails: {
            type: '',
            name: '',
            specialNeeds: '',
        },
        notes: '',
    });

    const [step, setStep] = useState(1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Add API call to save booking
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                    {[1, 2, 3].map((stepNumber) => (
                        <div
                            key={stepNumber}
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                step >= stepNumber ? 'bg-primary text-white' : 'bg-gray-200'
                            }`}
                        >
                            {stepNumber}
                        </div>
                    ))}
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {step === 1 && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Select Service & Dates</h2>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Service Type</label>
                            <select
                                value={bookingData.serviceType}
                                onChange={(e) => setBookingData({...bookingData, serviceType: e.target.value})}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            >
                                <option value="">Select a service</option>
                                <option value="dog-walking">Dog Walking</option>
                                <option value="pet-sitting">Pet Sitting</option>
                                <option value="house-sitting">House Sitting</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Start Date</label>
                                <DatePicker
                                    selected={bookingData.startDate}
                                    onChange={(date) => setBookingData({...bookingData, startDate: date})}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">End Date</label>
                                <DatePicker
                                    selected={bookingData.endDate}
                                    onChange={(date) => setBookingData({...bookingData, endDate: date})}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Pet Details</h2>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Pet Type</label>
                            <input
                                type="text"
                                value={bookingData.petDetails.type}
                                onChange={(e) => setBookingData({
                                    ...bookingData,
                                    petDetails: {...bookingData.petDetails, type: e.target.value}
                                })}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Pet Name</label>
                            <input
                                type="text"
                                value={bookingData.petDetails.name}
                                onChange={(e) => setBookingData({
                                    ...bookingData,
                                    petDetails: {...bookingData.petDetails, name: e.target.value}
                                })}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            />
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Booking Summary</h2>
                        {/* Add booking summary and confirmation */}
                    </div>
                )}

                <div className="flex justify-between pt-4">
                    {step > 1 && (
                        <button
                            type="button"
                            onClick={() => setStep(step - 1)}
                            className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
                        >
                            Previous
                        </button>
                    )}
                    {step < 3 ? (
                        <button
                            type="button"
                            onClick={() => setStep(step + 1)}
                            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark"
                        >
                            Next
                        </button>
                    ) : (
                        <button
                            type="submit"
                            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark"
                        >
                            Confirm Booking
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}