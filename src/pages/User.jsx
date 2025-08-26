import { useState } from "react";
import { useNavigate } from "react-router-dom";

const User = () => {
  const [expandedCard, setExpandedCard] = useState(null);
  const navigate = useNavigate();

  const goToLogin = () => navigate("/login");

  const foodData = [
    {
      name: "Fresh Garden Salad",
      price: "$12.99",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80",
      prep: "15 mins",
      description: "A refreshing mix of organic greens, cherry tomatoes, cucumber, avocado, and our signature dressing."
    },
    {
      name: "Margherita Pizza",
      price: "$15.99",
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80",
      prep: "25 mins",
      description: "Classic pizza with tomato sauce, fresh mozzarella, basil, and a drizzle of olive oil on our hand-tossed crust."
    },
    {
      name: "Creamy Pasta",
      price: "$14.50",
      img: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80",
      prep: "20 mins",
      description: "Fettuccine pasta with a rich creamy Alfredo sauce, mushrooms, and parmesan cheese."
    },
    {
      name: "Classic Burger",
      price: "$11.99",
      img: "https://images.unsplash.com/photo-1559847844-5315695dadae?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80",
      prep: "15 mins",
      description: "Juicy beef patty with cheddar cheese, lettuce, tomato, onion, and special sauce on a brioche bun."
    },
    {
      name: "Buddha Bowl",
      price: "$13.75",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80",
      prep: "20 mins",
      description: "Nutritious bowl with quinoa, roasted sweet potatoes, avocado, kale, chickpeas, and tahini dressing."
    },
    {
      name: "Chocolate Cake",
      price: "$8.99",
      img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80",
      prep: "10 mins",
      description: "Decadent chocolate cake with layers of rich chocolate ganache and a dusting of cocoa powder."
    }
  ];

  return (
    <div className="bg-gray-100 font-sans min-h-screen">
      {/* Navbar */}
      <nav className="bg-green-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-xl">FoodHub</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="bg-green-800 hover:bg-green-900 px-4 py-2 rounded-lg transition">
              Profile
            </button>
            <button onClick={goToLogin} className="bg-black hover:bg-gray-800 px-4 py-2 rounded-lg transition">
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Food Cards */}
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Today's Specials</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {foodData.map((food, index) => {
            const isExpanded = expandedCard === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-300 ${isExpanded ? "scale-105 z-10" : ""}`}
                onClick={() => setExpandedCard(isExpanded ? null : index)}
              >
                <div className="relative">
                  <img src={food.img} alt={food.name} className="w-full h-48 object-cover" />
                  <div className="absolute top-2 right-2 bg-green-700 text-white px-2 py-1 rounded-full text-xs font-semibold">{food.price}</div>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{food.name}</h3>
                  {isExpanded && (
                    <div>
                      <p className="text-gray-600 mb-3">{food.description}</p>
                      <div className="text-sm text-gray-500 mb-3">Prep: {food.prep}</div>
                      <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition">
                        Add to Order
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default User;
