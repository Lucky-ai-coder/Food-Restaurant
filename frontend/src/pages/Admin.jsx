import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const [expandedCard, setExpandedCard] = useState(null);
  const navigate = useNavigate();

  const goToLogin = () => navigate("/login");

  const handleEdit = (index) => {
    console.log(`Edit food item at index: ${index}`);
  };

  const handleDelete = (index) => {
    console.log(`Delete food item at index: ${index}`);
  };

  const foodData = [
    {
      name: "Fresh Garden Salad",
      price: "$12.99",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=880&q=80",
      prep: "15 mins",
      description:
        "A refreshing mix of organic greens, cherry tomatoes, cucumber, avocado, and our signature dressing.",
    },
    {
      name: "Margherita Pizza",
      price: "$15.99",
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=880&q=80",
      prep: "25 mins",
      description:
        "Classic pizza with tomato sauce, fresh mozzarella, basil, and a drizzle of olive oil on our hand-tossed crust.",
    },
    {
      name: "Creamy Pasta",
      price: "$14.50",
      img: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=880&q=80",
      prep: "20 mins",
      description:
        "Fettuccine pasta with a rich creamy Alfredo sauce, mushrooms, and parmesan cheese.",
    },
    {
      name: "Classic Burger",
      price: "$11.99",
      img: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=880&q=80",
      prep: "15 mins",
      description:
        "Juicy beef patty with cheddar cheese, lettuce, tomato, onion, and special sauce on a brioche bun.",
    },
    {
      name: "Buddha Bowl",
      price: "$13.75",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=880&q=80",
      prep: "20 mins",
      description:
        "Nutritious bowl with quinoa, roasted sweet potatoes, avocado, kale, chickpeas, and tahini dressing.",
    },
    {
      name: "Chocolate Cake",
      price: "$8.99",
      img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=880&q=80",
      prep: "10 mins",
      description:
        "Decadent chocolate cake with layers of rich chocolate ganache and a dusting of cocoa powder.",
    },
  ];

  return (
    <div className="bg-gray-100 font-sans min-h-screen">
     
      <nav className="bg-green-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-xl">FoodHub</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="bg-green-800 hover:bg-green-900 px-4 py-2 rounded-lg transition">
              Profile
            </button>
            <button
              onClick={goToLogin}
              className="bg-black hover:bg-gray-800 px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Today's Specials
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {foodData.map((food, index) => {
            const isExpanded = expandedCard === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition-all duration-500 ${
                  isExpanded ? "scale-105" : "scale-90"
                }`}
                onClick={() =>
                  setExpandedCard(isExpanded ? null : index)
                }
              >
                <div className="relative">
                  <img
                    src={food.img}
                    alt={food.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-green-700 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {food.price}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {food.name}
                  </h3>

                  {/* Expanding thingyy */}
                  <div
                    className={`transition-all duration-500 ease-in-out overflow-hidden ${
                      isExpanded
                        ? "max-h-[500px] opacity-100 mt-3"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-gray-600 mb-3">{food.description}</p>
                    <div className="text-sm text-gray-500 mb-3">
                      Prep: {food.prep}
                    </div>
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition">
                      Add to Order
                    </button>
                    <div className="items-center mt-4 flex space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(index);
                        }}
                        className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(index);
                          confirm("Are you sure you want to delete this item?");
                        }}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Admin;
