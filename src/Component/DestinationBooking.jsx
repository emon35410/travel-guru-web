
import React, { useState } from 'react';
import { Link, useLoaderData, useNavigate, useParams } from 'react-router';
import SplitText from './Animation/SplitText';
import ElectricBorder from './Animation/ElectricBorder';

const DestinationBooking = () => {
    const TravelData = useLoaderData();
    const { id } = useParams();

    const destination = TravelData.find(item => item.id === Number(id));
    const navigate = useNavigate();

    if (!destination) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-white text-center">
                    <h1 className="text-4xl font-bold mb-4">Destination Not Found</h1>
                    <button
                        onClick={() => navigate(-1)}
                        className="px-4 py-2  rounded-md hover:cursor-pointer font-medium bg-[#F9A51A] hover:bg-blue-600 transition-all"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    const [formData, setFormData] = useState({
        origin: 'Dhaka',
        destination: destination?.name,
        fromDate: '',
        toDate: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Booking data:', formData);
        alert('Booking submitted! Check console.');
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className='flex page-enter flex-col md:flex-row justify-around items-center mt-20 w-11/12 mx-auto gap-8'>
            <div className='text-white flex-1'>
                <SplitText
                    text={destination.name}
                    className="text-6xl font-bold"
                    delay={100}
                    duration={0.6}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="left"
                />
                <SplitText
                    text={destination.description}
                    className="mt-5"
                    delay={7}
                    duration={0.6}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="left"
                />
                <Link
                    onClick={() => navigate(-1)}
                    className='inline-block mt-5 px-4 py-2 hover:cursor-pointer rounded-md font-medium hover:bg-blue-600 border-0 bg-[#F9A51A] transition-all duration-300 hover:scale-105 active:scale-95'
                >
                    Go Back
                </Link>
                <Link
                    to={`/destination/${id}/${destination.name}`}
                    className='ml-5 inline-block mt-5 px-4 py-2 hover:cursor-pointer rounded-md font-medium hover:bg-blue-600 border-0 bg-[#F9A51A] transition-all duration-300 hover:scale-105 active:scale-95'
                >
                    Availavle Hotel
                </Link>
            </div>

            <div className="flex items-center justify-center p-4">
                <ElectricBorder
                    color="#80aaff"
                    speed={1}
                    chaos={0.3}
                    thickness={5}
                    style={{ borderRadius: 16 }}
                >
                    <div className="max-w-sm w-full  rounded-lg shadow-lg p-6">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Origin */}
                            <div>
                                <label className="block text-gray-500 text-sm mb-2">Origin</label>
                                <select
                                    name="origin"
                                    value={formData.origin}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 cursor-pointer"
                                >
                                    <option value="Dhaka">Dhaka</option>
                                    <option value="Sylhet">Sylhet</option>
                                    <option value="Chittogang">Chittogang</option>
                                    <option value="Barishal">Barishal</option>
                                    <option value="Khulna">Khulna</option>
                                    <option value="Rajshahi">Rajshahi</option>
                                    <option value="Feni">Feni</option>
                                </select>
                            </div>

                            {/* Destination */}
                            <div>
                                <label className="block text-gray-500 text-sm mb-2">Destination</label>
                                <input
                                    type="text"
                                    name="destination"
                                    value={formData.destination}
                                    readOnly
                                    className="w-full px-4 py-3 bg-gray-100 rounded-md text-gray-900"
                                />
                            </div>

                            {/* Date Range */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-500 text-sm mb-2">From</label>
                                    <input
                                        type="date"
                                        name="fromDate"
                                        value={formData.fromDate}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-200 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 cursor-pointer"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-500 text-sm mb-2">To</label>
                                    <input
                                        type="date"
                                        name="toDate"
                                        value={formData.toDate}
                                        onChange={handleChange}
                                        required
                                        min={formData.fromDate}
                                        className="w-full px-4 py-3 bg-gray-200 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 cursor-pointer"
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-[#F9A51A] text-white font-semibold py-3 rounded-md hover:bg-yellow-600 transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                                Start Booking
                            </button>
                        </form>
                    </div>
                </ElectricBorder>
            </div>

        </div>
    );
};

export default DestinationBooking;