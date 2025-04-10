import React, { useEffect, useState } from "react";
import Products from "./ProductTable/Products";
import Favorite from "./FavoriteItems/Favorite";
import { toast, Bounce } from "react-toastify";

const ProductsContent = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("products.json").then((res) =>
      res.json().then((data) => setProducts(data))
    );
  }, []);

  const [favorite, setFavorite] = useState([]);

  const handleFavoriteBtn = (data) => {
    setFavorite([...favorite, data]);

    toast.success(`${data.title} has been added to favorite`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  const [price, setTotalPrice] = useState(0);

  const handleTotalPrice = (currentBidPrice) => {
    setTotalPrice(price + currentBidPrice);
  };

  const favoriteItemHandle = (id, title) => {
    const remainingItem = favorite.filter((item) => {
      return item.id !== id;
    });
    setFavorite(remainingItem);

    toast.warn(`${title} has been remove to favorite`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row">
        <div className="lg:w-[70%]">
          <Products
            favorite={favorite}
            handleTotalPrice={handleTotalPrice}
            handleFavoriteBtn={handleFavoriteBtn}
            products={products}
          ></Products>
        </div>
        <div className="lg:w-[30%]">
          <Favorite
            favoriteItemHandle={favoriteItemHandle}
            price={price}
            favorite={favorite}
            handleTotalPrice={handleTotalPrice}
          ></Favorite>
        </div>
      </div>
    </div>
  );
};

export default ProductsContent;
