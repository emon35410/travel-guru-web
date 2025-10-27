import React, { useRef, useState } from 'react';
import { MdArrowBackIos, MdArrowForwardIos } from 'react-icons/md';
import { Link, useLoaderData } from 'react-router';
import "../Component/CSS/Home.css"
import CircularText from './Animation/CircularText ';

const Home = () => {
    const TravelData = useLoaderData();
    const scrollRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    // ✅ Guard clause - handle loading/empty state
    if (!TravelData || TravelData.length === 0) {
        return (
            <div className="text-white text-center mt-20 text-2xl">
                <CircularText
                    text="INTERSTELLER*INCEPTION"
                    onHover="speedUp"
                    spinDuration={10}
                    className="custom-class"
                />
            </div>
        );
    }

    const handleScroll = () => {
        const container = scrollRef.current;
        if (!container || container.children.length === 0) return;
        const card = container.children[0];
        const cardWidth = card.offsetWidth + 20;
        const index = Math.round(container.scrollLeft / cardWidth);
        setActiveIndex(index);
    };

    const scrollLeft = () => {
        const container = scrollRef.current;
        if (!container || !container.children[0]) return;
        const card = container.children[0];
        const cardWidth = card.offsetWidth + 20;
        const newIndex = Math.max(activeIndex - 1, 0);
        container.scrollTo({
            left: newIndex * cardWidth,
            behavior: 'smooth'
        });
        setActiveIndex(newIndex);
    };

    const scrollRight = () => {
        const container = scrollRef.current;
        if (!container || !container.children[0]) return;
        const card = container.children[0];
        const cardWidth = card.offsetWidth + 20;
        const newIndex = Math.min(activeIndex + 1, TravelData.length - 1);
        container.scrollTo({
            left: newIndex * cardWidth,
            behavior: 'smooth'
        });
        setActiveIndex(newIndex);
    };

    const handleCardClick = (index) => {
        const container = scrollRef.current;
        if (!container || !container.children[0]) return;
        const card = container.children[0];
        const cardWidth = card.offsetWidth + 20;
        container.scrollTo({
            left: index * cardWidth,
            behavior: 'smooth'
        });
        setActiveIndex(index);
    };

    const activeCard = TravelData[activeIndex];
    console.log(activeCard)

    return (
        <div className='w-11/12 page-enter mx-auto mt-10 flex flex-col md:mt-33 md:grid md:grid-cols-12 gap-6'>
            {/* ✅ Left Text with CSS animations */}
            <div className='space-y-6 col-span-4'>
                <h1
                    key={`title-${activeIndex}`}
                    className='text-white text-5xl font-bold animate-slideIn'
                >
                    {activeCard?.name}
                </h1>

                <p
                    key={`desc-${activeIndex}`}
                    className='text-white animate-fadeIn'
                >
                    {activeCard?.description}
                </p>

                <Link
                    to={`/destination/${activeCard?.id}`}
                    className="inline-block px-4 py-2 rounded-md font-medium hover:bg-blue-600 border-0 bg-[#F9A51A] transition-all duration-300 hover:scale-105 active:scale-95"
                >
                    Booking <i className="fa-solid fa-arrow-right"></i>
                </Link>
            </div>

            {/* ✅ Right Scrollable Cards */}
            <div className='col-span-8 ml-5 relative'>
                <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className='flex gap-5 overflow-x-auto w-full scroll-smooth snap-mandatory'
                >
                    {TravelData.map((Destination, idx) => (
                        <div
                            key={idx}
                            onClick={() => handleCardClick(idx)}
                            className={`relative flex-shrink-0 w-64 md:w-72 lg:w-80 h-96 rounded-xl shadow-lg cursor-pointer snap-start transition-all duration-300 ease-in-out hover:scale-105
                                ${idx === activeIndex ? 'scale-100 shadow-2xl border-4 border-gray-200' : 'scale-90 opacity-80'}`}
                            style={{
                                backgroundImage: `url(${Destination.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        >
                            <div className="absolute bottom-4 left-7 text-white text-xl font-bold">
                                {Destination.name}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ✅ Arrow Buttons */}
                <div className='flex gap-7 ml-10 mb-5 mt-4'>
                    <div
                        onClick={scrollLeft}
                        className='bg-white text-gray-900 p-5 rounded-full hover:cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[#F9A51A] active:scale-90'
                    >
                        <MdArrowBackIos />
                    </div>
                    <div
                        onClick={scrollRight}
                        className='bg-white text-gray-900  p-5 rounded-full hover:cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[#F9A51A] active:scale-90'
                    >
                        <MdArrowForwardIos />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;