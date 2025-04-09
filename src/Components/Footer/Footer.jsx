import React from 'react';

const Footer = () => {
    return (
        <div className='py-[100px] text-center'>
            <div className="container mx-auto">
                <img className='w-[200px] mx-auto' src="/public/assets/AuctionGallery.png" alt="AuctionGallery" />
                <ul className='flex gap-5 justify-center mt-3'>
                    <li className='font-medium'>Bid.</li>
                    <li className='font-medium'>Win.</li>
                    <li className='font-medium'>Own.</li>
                </ul>
                <ul className="mt-3 flex gap-5 justify-center">
                    <li className='cursor-pointer'>Home</li>
                    <li className='cursor-pointer'>Auctions</li>
                    <li className='cursor-pointer'>Categories</li>
                    <li className='cursor-pointer'>How to works</li>
                </ul>
                <p className='mt-3'> &copy; 2025 AuctionHub. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Footer;