import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";

const Products = ({
  products,
  handleFavoriteBtn,
  handleTotalPrice,
  favorite,
}) => {
  return (
    <div>
      <table className="bg-white rounded-xl">
        <thead className="text-left ">
          <tr>
            <th className="font-normal text-xl p-3">Items</th>
            <th className="font-normal text-xl p-3">Current Bid</th>
            <th className="font-normal text-xl p-3">Time Left</th>
            <th className="font-normal text-xl p-3">Bid Now</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            return (
              <tr
                key={product.id}
                className="text-[#0E2954] border-t-2 border-[#0E2954]"
              >
                <td className="flex gap-3 p-3">
                  <img
                    className="w-15 h-10"
                    src={product.image}
                    alt="product"
                  />
                  <p className="hidden lg:block">{product.title} </p>
                </td>
                <td className="p-3 text-center">
                  $ <span>{product.currentBidPrice}</span>
                </td>
                <td className="p-3 text-center">{product.timeLeft}</td>
                <td className="p-3">
                  <div className="flex justify-center items-center text-2xl cursor-pointer">
                    {favorite.find((item) => item.id === product.id) ? (
                      <button disabled className="cursor-not-allowed">
                        <FaHeart color="#FF0000" />
                      </button>
                    ) : (
                      <CiHeart
                        onClick={() => {
                          handleFavoriteBtn(product);
                          handleTotalPrice(product.currentBidPrice);
                        }}
                      />
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
