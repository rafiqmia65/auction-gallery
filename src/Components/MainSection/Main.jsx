import React from 'react';
import ProductsContent from './ProductsContent/ProductsContent';

const Main = () => {
    return (
        <div className='bg-[#EBF0F5] py-[100px]'>
            <div className="container mx-auto">
                <h2 className='font-medium text-3xl text-[#0E2954]'>
                Active Auctions
                </h2>
                <p className='mt-5 mb-5 text-xl'>Discover and bid on extraordinary items</p>
                <ProductsContent></ProductsContent>
            </div>
        </div>
    );
};

export default Main;