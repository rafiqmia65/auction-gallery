import { CiHeart } from "react-icons/ci";
import { MdClose } from "react-icons/md";

const Favorite = ({
  favorite,
  handleTotalPrice,
  price,
  favoriteItemHandle,
}) => {
  return (
    <div>
      <div className="bg-white rounded-xl">
        <div className="flex gap-5 justify-center items-center text-2xl text-[#0E2954] py-3 border-b-2 border-[#0E2954]">
          <CiHeart />
          <h2>Favorite Items</h2>
        </div>

        {favorite.length === 0 ? (
          <div className="py-5 px-14 text-[#0E2954] text-center border-b-2 border-[#0E2954]">
            <h3 className="text-2xl">No favorites yet</h3>
            <p className="mt-3">
              Click the heart icon on any item to add it to your favorites
            </p>
          </div>
        ) : (
          <table>
            <tbody>
              {favorite.map((fav) => {
                return (
                  <tr key={fav.id} className="border-b-2 border-[#0E2954]">
                    <td className="flex gap-3 p-3 items-center">
                      <img
                        className="w-14 h-14"
                        src={fav.image}
                        alt="products"
                      />
                      <div>
                        <p>{fav.title}</p>
                        <div className="flex gap-3">
                          <p>
                            <span>$ {fav.currentBidPrice}</span>
                          </p>
                          <p>Bids: {fav.bidsCount}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => {
                          handleTotalPrice(-fav.currentBidPrice);
                          favoriteItemHandle(fav.id , fav.title);
                        }}
                        className="text-2xl cursor-pointer"
                      >
                        <MdClose />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        <div className="flex justify-between p-5 text-xl text-[#0E2954]">
          <h3>Total bids Amount</h3>
          <h3>
            $ <span>{price}</span>
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Favorite;
