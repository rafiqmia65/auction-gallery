import React from 'react';
import './Hero.css'

const Hero = () => {
    return (
        <div className='heroSection'>
            <div className="container mx-auto">
                <h1 className='text-5xl font-semibold text-white max-w-[650px]'>
                Bid on Unique Items from Around the World
                </h1>
                <p className='text-2xl text-white mt-5 font-light max-w-[650px]'>
                Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
                </p>
                <button className='mt-5 py-2 px-5 rounded-full text-xl font-medium cursor-pointer hover:bg-transparent hover:text-white border-2 border-white bg-white'>Explore Auctions</button>
            </div>
        </div>
    );
};

export default Hero;