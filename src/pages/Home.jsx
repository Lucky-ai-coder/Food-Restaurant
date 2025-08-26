import React from "react";
import { useNavigate } from "react-router-dom";
function Home() {

  const navigate = useNavigate(); 


   const goToLogin = () => {
    navigate("/login"); 
  };


   const goToCreate = () => {
    navigate("/create"); 
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-12 lg:px-24">
      {/* Text Content */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
          Welcome to <span className="text-green-600">FoodHub</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-lg">
          Discover the best food in town, delivered right to your doorstep. Order now and satisfy your cravings!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button onClick={goToCreate}
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-lg transition duration-300">
            Sign Up
          </button>
          <button onClick={goToLogin}
          className="bg-white hover:bg-gray-100 text-gray-800 font-medium py-3 px-8 rounded-lg border border-gray-300 transition duration-300">
             
            Login
          </button>
        </div>
      </div>

      {/* Image */}
      <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
          alt="Delicious food"
          className="rounded-xl shadow-xl max-w-md w-full h-auto object-cover"
        />
      </div>
    </div>
  );
}

export default Home;
