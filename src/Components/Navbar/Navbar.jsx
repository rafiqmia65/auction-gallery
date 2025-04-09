import React from "react";

const Navbar = () => {
  return (
    <div className="">
      <div className="navbar bg-base-100 shadow-sm fixed z-10">
        <div className="container mx-auto flex">
          <div className="navbar-start">
            <a href="#">
              <img
                src="assets/AuctionGallery.png"
                alt="ActionGallery"
                className="w-[150px]"
              />
            </a>
          </div>
          <div className="navbar-center">
            <a className="btn btn-ghost text-xl font-normal">Home</a>
            <a className="btn btn-ghost text-xl font-normal">Auctions</a>
            <a className="btn btn-ghost text-xl font-normal">Categories</a>
            <a className="btn btn-ghost text-xl font-normal">How to works</a>
          </div>
          <div className="navbar-end">
            <div className="flex-none ">
              <div className="dropdown dropdown-end mr-5 bg-[#EBF0F5] rounded-full">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle"
                >
                  <div className="indicator">
                    <img
                      className=""
                      src="assets/fi-rr-bell.png"
                      alt="fi-rr-bell"
                    />
                    <span className="badge badge-sm indicator-item bg-[#0E2954] text-white rounded-full">
                      9
                    </span>
                  </div>
                </div>
              </div>
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full">
                    <img alt="Ellipse" src="assets/Ellipse.png" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
