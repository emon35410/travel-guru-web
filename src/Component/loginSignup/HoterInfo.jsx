import React from 'react';

import { useLoaderData, useNavigation, useParams } from 'react-router';
import CircularText from '../Animation/CircularText ';
import mapimg from "../../assets/image 1.png"

const HoterInfo = () => {

    const { name } = useParams();
    const navigation = useNavigation()
    const hotel = useLoaderData();
    const activePlace = hotel.find(place => place.place == name)
    const { hotels } = activePlace;
    console.log(hotels)
    console.log(activePlace)
    if (navigation.state === "loading") {

        <CircularText
            text="INTERSTELLER*INCEPTION"
            onHover="speedUp"
            spinDuration={20}
            className="custom-class"
        />
    }

    return (
        <div className='w-11/12 mx-auto mt-8'>
            <h1 className='text-amber-50 text-4xl font-bold mb-8'>Stay in {activePlace.place}</h1>
            <div className='flex flex-col md:flex-row gap-10'>

                {/* Hotels List */}
                <div className='flex-1 grid grid-cols-1 gap-6'>
                    {hotels.map((resort, index) => (
                        <div key={index} className='flex gap-4 bg-gray-800 rounded-2xl p-4 hover:scale-105 transition-transform duration-300 shadow-lg'>

                            <img
                                className='w-60 h-50 object-cover rounded-xl'
                                src={resort.image}
                                alt={resort.name}
                            />

                            <div className='flex flex-col justify-between text-amber-50'>
                                <h2 className='text-xl font-semibold'>{resort.name}</h2>

                                <p className='text-sm'><span className='font-medium'>Guests:</span> {resort.guests}</p>
                                <p className='text-sm'><span className='font-medium'>Bedrooms:</span> {resort.bedrooms}</p>
                                <p className='text-sm'><span className='font-medium'>Bathrooms:</span> {resort.bathrooms}</p>

                                <p className='text-sm'><span className='font-medium'>Rating:</span> {resort.rating} ⭐</p>
                                <p className='text-sm'><span className='font-medium'>Price:</span> ${resort.pricePerNight}/night</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Map or Image */}
                <div className='flex-1'>
                    <img className='w-full h-full rounded-2xl object-cover' src={mapimg} alt="Map" />
                </div>

            </div>
        </div>

    );
};

export default HoterInfo;