import "./App.css";
import Footer from "./Components/Footer/Footer";
import Hero from "./Components/HeroSection/Hero";
import Main from "./Components/MainSection/Main";
import Navbar from "./Components/Navbar/Navbar";
import { ToastContainer , Bounce } from "react-toastify";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Main></Main>
      <Footer></Footer>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
}

export default App;
