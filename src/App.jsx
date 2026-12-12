import TravelMap from "./TravelMap.jsx";
import Reviews from "./Reviews.jsx";
import { useEffect, useState } from "react";
import "./App.css";
import Admin from "./Admin.jsx";

const API_URL = "http://127.0.0.1:5000/api";

const destinations = [
  {

    id: 1,
    name: "Bali",
    country: "Indonesia",
    category: "Beach",
    price: 25000,
    days: 5,
    image: "photo-1537996194471-e657df975ab4",
    description: "Discover tropical beaches, green rice terraces, beautiful temples and relaxing island life.",
    foods: [
      { name: "Nasi Goreng", info: "Indonesian fried rice cooked with vegetables, seasonings and often egg or chicken." },
      { name: "Satay", info: "Grilled, marinated meat skewers commonly served with peanut sauce." },
      { name: "Mie Goreng", info: "A popular Indonesian stir-fried noodle dish with vegetables and seasonings." }
    ],
    bestTime: "April to October",
    tip: "Visit Ubud for rice terraces and cultural experiences."
  },
  {
    id: 2,
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Mountains",
    price: 85000,
    days: 7,
    image: "photo-1531366936337-7c912a4589a7",
    description: "Experience snow-covered mountains, alpine villages, scenic train rides and crystal-clear lakes.",
    foods: [
      { name: "Cheese Fondue", info: "Melted Swiss cheese served in a shared pot, traditionally eaten with bread." },
      { name: "Rösti", info: "A crispy potato dish that is a well-known Swiss comfort food." },
      { name: "Swiss Chocolate", info: "Swiss chocolate is famous for its smooth texture and rich cocoa flavour." }
    ],
    bestTime: "June to September",
    tip: "Check mountain railway schedules before travelling."
  },
  {
    id: 3,
    name: "Paris",
    country: "France",
    category: "City",
    price: 65000,
    days: 6,
    image: "photo-1502602898657-3e91760cbb34",
    description: "Explore the Eiffel Tower, art museums, romantic streets, charming cafes and French culture.",
    foods: [
      { name: "Croissant", info: "A buttery, flaky pastry commonly enjoyed at breakfast." },
      { name: "Crêpes", info: "Thin pancakes served with sweet fillings such as chocolate or fruit." },
      { name: "French Onion Soup", info: "A traditional soup made with caramelised onions and usually topped with bread and cheese." }
    ],
    bestTime: "April to June",
    tip: "Explore smaller streets and bakeries beyond the main tourist attractions."
  },
  {
    id: 4,
    name: "Kyoto",
    country: "Japan",
    category: "Culture",
    price: 75000,
    days: 6,
    image: "photo-1493976040374-85c8e12f0c0e",
    description: "Visit traditional temples, peaceful gardens, bamboo forests and historic Japanese streets.",
    foods: [
      { name: "Matcha Desserts", info: "Cakes, ice creams and sweets made using finely ground green tea powder." },
      { name: "Yudofu", info: "A traditional Kyoto dish of tofu gently simmered in a light broth." },
      { name: "Ramen", info: "Japanese noodle soup served with broth and toppings that vary by region." }
    ],
    bestTime: "March to May",
    tip: "Visit Arashiyama Bamboo Grove early to avoid crowds."
  },
  {
    id: 5,
    name: "Manali",
    country: "India",
    category: "Mountains",
    price: 12000,
    days: 4,
    image: "photo-1626621341517-bbf3d9990a23",
    description: "Enjoy Himalayan mountain views, pine forests, snow activities and peaceful valleys.",
    foods: [
      { name: "Siddu", info: "A traditional Himachali steamed bread often served with ghee." },
      { name: "Dham", info: "A festive Himachali meal featuring regional lentil, rice and curry preparations." },
      { name: "Trout Fish", info: "A popular regional dish prepared with locally sourced trout." }
    ],
    bestTime: "March to June",
    tip: "Carry warm clothing because mountain weather can change quickly."
  },
  {
    id: 6,
    name: "Maldives",
    country: "Maldives",
    category: "Beach",
    price: 55000,
    days: 5,
    image: "photo-1514282401047-d79a71a590e8",
    description: "Relax on white-sand beaches, explore coral reefs and enjoy turquoise tropical waters.",
    foods: [
      { name: "Mas Huni", info: "A traditional breakfast made with tuna, coconut, onion and chilli." },
      { name: "Garudhiya", info: "A clear fish broth commonly prepared with tuna." },
      { name: "Bis Keemiya", info: "A savoury pastry filled with ingredients such as egg, cabbage or tuna." }
    ],
    bestTime: "November to April",
    tip: "Respect local customs when visiting inhabited islands."
  },
  {
    id: 7,
    name: "Dubai",
    country: "United Arab Emirates",
    category: "City",
    price: 45000,
    days: 5,
    image: "photo-1512453979798-5ea266f8880c",
    description: "Experience modern architecture, desert safaris, shopping destinations and waterfront views.",
    foods: [
      { name: "Shawarma", info: "Seasoned meat wrapped in flatbread with vegetables and sauces." },
      { name: "Machboos", info: "A regional rice dish cooked with spices and meat or seafood." },
      { name: "Luqaimat", info: "Small, sweet fried dumplings often drizzled with date syrup." }
    ],
    bestTime: "November to March",
    tip: "Book outdoor activities for cooler morning or evening hours."
  },
  {
    id: 8,
    name: "Santorini",
    country: "Greece",
    category: "Beach",
    price: 70000,
    days: 6,
    image: "photo-1613395877344-13d4a8e0d49e",
    description: "Discover whitewashed villages, blue-domed churches, volcanic landscapes and sunset views.",
    foods: [
      { name: "Fava", info: "A creamy Greek dish made from yellow split peas, especially associated with Santorini." },
      { name: "Tomatokeftedes", info: "Local tomato fritters made with tomatoes and herbs." },
      { name: "Greek Salad", info: "A refreshing salad with tomato, cucumber, olives and feta cheese." }
    ],
    bestTime: "May to October",
    tip: "Explore the island beyond Oia to discover quieter villages."
  },
  {
    id: 9,
    name: "Jaipur",
    country: "India",
    category: "Culture",
    price: 10000,
    days: 3,
    image: "photo-1599661046827-dacff0c0f09a",
    description: "Explore royal palaces, colourful bazaars, historic forts and Rajasthan's rich heritage.",
    foods: [
      { name: "Dal Baati Churma", info: "A traditional meal of lentils, baked wheat balls and sweetened crushed wheat." },
      { name: "Ghewar", info: "A disc-shaped Rajasthani sweet, especially popular during festivals." },
      { name: "Pyaaz Kachori", info: "A crispy pastry filled with spiced onion." }
    ],
    bestTime: "October to March",
    tip: "Visit Hawa Mahal and Amber Fort early in the day."
  },
  {
    id: 10,
    name: "Mumbai",
    country: "India",
    category: "City",
    price: 14000,
    days: 3,
    image: "photo-1570168007204-dfb528c6958f",
    description: "Experience Marine Drive, historic architecture, bustling markets and a lively coastal atmosphere.",
    foods: [
      { name: "Vada Pav", info: "A spicy potato fritter served inside a bread roll with chutneys." },
      { name: "Pav Bhaji", info: "A buttery vegetable curry served with toasted bread rolls." },
      { name: "Bombay Sandwich", info: "A layered vegetable sandwich often prepared with chutney and spices." }
    ],
    bestTime: "November to February",
    tip: "Use local trains carefully and allow extra time during rush hour."
  },
  {
    id: 11,
    name: "Rome",
    country: "Italy",
    category: "Culture",
    price: 60000,
    days: 5,
    image: "photo-1552832230-c0197dd311b5",
    description: "Explore the Colosseum, ancient ruins, grand piazzas and famous Italian neighbourhoods.",
    foods: [
      { name: "Carbonara", info: "A Roman pasta traditionally made with eggs, Pecorino Romano, guanciale and black pepper." },
      { name: "Supplì", info: "Fried rice croquettes often filled with mozzarella." },
      { name: "Pizza al Taglio", info: "Roman pizza baked in trays and sold by the slice or weight." }
    ],
    bestTime: "April to June",
    tip: "Reserve tickets in advance for popular historic sites."
  },
  {
    id: 12,
    name: "Tokyo",
    country: "Japan",
    category: "City",
    price: 80000,
    days: 6,
    image: "photo-1540959733332-eab4deabeeaf",
    description: "Discover neon-lit streets, traditional shrines, shopping districts and modern Japanese culture.",
    foods: [
      { name: "Sushi", info: "Vinegared rice served with seafood, vegetables or other toppings." },
      { name: "Ramen", info: "Noodles served in a flavourful broth with a variety of toppings." },
      { name: "Tempura", info: "Seafood or vegetables lightly battered and deep-fried." }
    ],
    bestTime: "March to May",
    tip: "Get an IC transport card to make local travel easier."
  },
  {
    id: 13,
    name: "London",
    country: "United Kingdom",
    category: "City",
    price: 90000,
    days: 6,
    image: "photo-1513635269975-59663e0ac1ad",
    description: "Visit royal landmarks, world-famous museums, riverside attractions and historic neighbourhoods.",
    foods: [
      { name: "Fish and Chips", info: "Battered fried fish served with chips, a classic British meal." },
      { name: "Sunday Roast", info: "Roasted meat or an alternative served with potatoes, vegetables and gravy." },
      { name: "Afternoon Tea", info: "Tea served with small sandwiches, scones and sweet treats." }
    ],
    bestTime: "May to September",
    tip: "Many major museums offer free general admission."
  },
  {
    id: 14,
    name: "New York",
    country: "USA",
    category: "City",
    price: 120000,
    days: 7,
    image: "photo-1496442226666-8d4d0e62e6e9",
    description: "Experience skyscrapers, Central Park, Broadway, museums and diverse neighbourhoods.",
    foods: [
      { name: "New York Pizza", info: "Large, thin slices of pizza with a foldable crust." },
      { name: "Bagels", info: "Ring-shaped bread commonly served with cream cheese or other fillings." },
      { name: "Cheesecake", info: "A rich dessert made with a creamy cheese-based filling." }
    ],
    bestTime: "April to June",
    tip: "Use the subway to travel around the city efficiently."
  },
  {
    id: 15,
    name: "Iceland",
    country: "Iceland",
    category: "Nature",
    price: 110000,
    days: 7,
    image: "photo-1476610182048-b716b8518aae",
    description: "Explore waterfalls, glaciers, volcanic landscapes, hot springs and dramatic coastlines.",
    foods: [
      { name: "Icelandic Lamb Soup", info: "A hearty soup traditionally prepared with lamb and vegetables." },
      { name: "Skyr", info: "A thick Icelandic dairy product often eaten with fruit." },
      { name: "Plokkfiskur", info: "A comforting fish dish mixed with potatoes and a creamy sauce." }
    ],
    bestTime: "June to August",
    tip: "Check road and weather conditions before long drives."
  },
  {
    id: 16,
    name: "Agra",
    country: "India",
    category: "Culture",
    price: 8000,
    days: 2,
    image: "photo-1564507592333-c60657eea523",
    description: "Discover the Taj Mahal, Mughal architecture, historic gardens and traditional markets.",
    foods: [
      { name: "Petha", info: "A famous Agra sweet traditionally made from ash gourd." },
      { name: "Bedai and Jalebi", info: "A popular breakfast combination of spicy fried bread and sweet jalebi." },
      { name: "Mughlai Cuisine", info: "Rich regional dishes influenced by Mughal cooking traditions." }
    ],
    bestTime: "October to March",
    tip: "Check the Taj Mahal's weekly closing day before planning your visit."
  },
  {
    id: 17,
    name: "Goa",
    country: "India",
    category: "Beach",
    price: 16000,
    days: 4,
    image: "photo-1512343879784-a960bf40e7f2",
    description: "Enjoy sandy beaches, Portuguese-influenced architecture, coastal scenery and vibrant markets.",
    foods: [
      { name: "Goan Fish Curry", info: "A coastal curry commonly prepared with fish, coconut and spices." },
      { name: "Bebinca", info: "A traditional layered Goan dessert." },
      { name: "Ros Omelette", info: "An omelette served with a spicy curry gravy." }
    ],
    bestTime: "November to February",
    tip: "Explore local markets and heritage areas as well as beaches."
  },
  {
    id: 18,
    name: "Ahmedabad",
    country: "India",
    category: "Culture",
    price: 7000,
    days: 2,
    image: "photo-1595658658481-d53d3f999875",
    description: "Explore the old city, stepwells, riverside attractions and Gujarat's vibrant food culture.",
    foods: [
      { name: "Dhokla", info: "A soft, savoury steamed snack commonly made from fermented gram flour." },
      { name: "Fafda-Jalebi", info: "A popular Gujarati combination of crispy savoury strips and sweet jalebi." },
      { name: "Gujarati Thali", info: "A traditional meal with several dishes, often including dal, vegetables, roti and rice." }
    ],
    bestTime: "November to February",
    tip: "Explore the old city heritage area and local food markets."
  },
  {
    id: 19,
    name: "Singapore",
    country: "Singapore",
    category: "City",
    price: 55000,
    days: 4,
    image: "photo-1525625293386-3f8f99389edd",
    description: "Visit waterfront gardens, modern landmarks, multicultural neighbourhoods and lively food centres.",
    foods: [
      { name: "Hainanese Chicken Rice", info: "Poached chicken served with fragrant rice and dipping sauces." },
      { name: "Chilli Crab", info: "Crab cooked in a rich, spicy-sweet tomato-based sauce." },
      { name: "Laksa", info: "A noodle soup with a spiced broth, often made with coconut milk." }
    ],
    bestTime: "February to April",
    tip: "Visit hawker centres to sample a variety of local dishes."
  },
  {
    id: 20,
    name: "Istanbul",
    country: "Turkey",
    category: "Culture",
    price: 50000,
    days: 5,
    image: "photo-1524231757912-21f4fe3a7200",
    description: "Experience historic mosques, bustling bazaars, Bosphorus views and a blend of cultures.",
    foods: [
      { name: "Döner Kebab", info: "Seasoned meat cooked on a rotating spit and served in bread or on a plate." },
      { name: "Baklava", info: "A sweet pastry made with layers of thin dough, nuts and syrup." },
      { name: "Simit", info: "A circular sesame-crusted bread commonly enjoyed as a snack." }
    ],
    bestTime: "April to May",
    tip: "Allow time to explore both the historic and modern parts of the city."
  }
];

const imageUrl = (photo) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=80`;

function readSaved(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function App() {
  const [page, setPage] = useState("Home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [apiDestinations, setApiDestinations] = useState([]);
  const [user, setUser] = useState(null);
const [userToken, setUserToken] = useState(
  () => localStorage.getItem("wanderlistUserToken") || ""
);

const [authMode, setAuthMode] = useState("login");
const [authName, setAuthName] = useState("");
const [authEmail, setAuthEmail] = useState("");
const [authPassword, setAuthPassword] = useState("");
const [authLoading, setAuthLoading] = useState(false);

  const [bucket, setBucket] = useState([]);
const [wishlist, setWishlist] = useState([]);

  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState("");
  useEffect(() => {
  async function fetchDestinations() {
  
// Load destinations
useEffect(() => {
  async function fetchDestinations() {
    try {
      const response = await fetch(`${API_URL}/destinations`);
      const data = await response.json();

      if (response.ok && data.success) {
        setApiDestinations(data.data || []);
      }
    } catch (error) {
      console.error("Could not load destinations:", error);
    }
  }

  fetchDestinations();
}, []);

// Verify logged-in user
useEffect(() => {
  async function checkLogin() {
    if (!userToken) return;

    try {
      const response = await authFetch(`${API_URL}/auth/me`);
      const data = await response.json();

      if (response.ok && data.success) {
        setUser(data.user);
      } else {
        logoutUser();
      }
    } catch (error) {
      console.error("Login verification failed:", error);
    }
  }

  checkLogin();
}, [userToken]);
 
    try {
      const response = await fetch(`${API_URL}/destinations`);
      const data = await response.json();

      if (response.ok && data.success) {
        setApiDestinations(data.data || []);
      }
    } catch (error) {
      console.error("Could not load destinations:", error);
    }
  }

  fetchDestinations();
}, []);

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((response) => response.json())
      .then((data) => {
        console.log("Backend connection:", data);
      })
      .catch((error) => {
        console.error("Backend connection failed:", error);
      });
  }, []);
async function handleAuth(event) {
  event.preventDefault();

  setAuthLoading(true);

  try {
    const endpoint =
      authMode === "register"
        ? `${API_URL}/auth/register`
        : `${API_URL}/auth/login`;

    const body =
      authMode === "register"
        ? {
            name: authName,
            email: authEmail,
            password: authPassword,
          }
        : {
            email: authEmail,
            password: authPassword,
          };

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Authentication failed.");
    }

    localStorage.setItem("wanderlistUserToken", data.token);

    setUserToken(data.token);
    setUser(data.user);

    setAuthName("");
    setAuthEmail("");
    setAuthPassword("");

    setBucket([]);
    setWishlist([]);

    goTo("Home");
    notify(
      authMode === "register"
        ? "Account created successfully!"
        : "Login successful!"
    );
  } catch (error) {
    notify(error.message || "Something went wrong.");
  } finally {
    setAuthLoading(false);
  }
}

function logoutUser() {
  localStorage.removeItem("wanderlistUserToken");

  setUserToken("");
  setUser(null);
  setBucket([]);
  setWishlist([]);

  goTo("Home");
  notify("Logged out successfully.");
}

async function authFetch(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${userToken}`,
    },
  });

  if (response.status === 401) {
    logoutUser();
    throw new Error("Session expired. Please login again.");
  }

  return response;
}
  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  }

  function goTo(nextPage) {
  if (
    !user &&
    (nextPage === "Bucket List" || nextPage === "Wishlist")
  ) {
    setAuthMode("login");
    setPage("Login");
    setSelected(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  setPage(nextPage);
  setSelected(null);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

  async function addBucket(destination) {
const exists = bucket.some(
  (item) => Number(item.id) === Number(destination.id)
);

console.log("Destination clicked:", destination.name, destination.id);
console.log("Current bucket:", bucket);
console.log("Bali exists:", exists);

if (exists) {
  notify("Already in your Bucket List!");
  return;
}

    try {
     const response = await authFetch(`${API_URL}/bucket-list`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          destinationName: destination.name
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to add destination"
        );
      }

      const updated = [...bucket, destination];

      setBucket(updated);

      localStorage.setItem(
        "wanderlistBucketList",
        JSON.stringify(updated)
      );

      notify(`${destination.name} added to your Bucket List!`);
    } catch (error) {
      console.error("Add to Bucket List failed:", error);

      notify(
        error.message ||
          "Could not save to database. Please try again."
      );
    }
  }

  async function removeBucket(id) {
  const destination = bucket.find(
    (item) => String(item.id) === String(id)
  );

  if (!destination) return;

  try {
    const response = await authFetch(
      `${API_URL}/bucket-list/name/${encodeURIComponent(destination.name)}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to remove destination.");
    }

    const updated = bucket.filter(
      (item) => String(item.id) !== String(id)
    );

    setBucket(updated);

    localStorage.setItem(
      "wanderlistBucketList",
      JSON.stringify(updated)
    );

    notify(`${destination.name} removed from Bucket List!`);
  } catch (error) {
    console.error("Remove from Bucket List failed:", error);
    notify(error.message || "Could not remove destination.");
  }
}

  

async function toggleWishlist(destination) {
  try {
    // Get the logged-in user's Wishlist from MongoDB
    const listResponse = await authFetch(`${API_URL}/wishlist`);
    const listData = await listResponse.json();

    if (!listResponse.ok || !listData.success) {
      throw new Error(
        listData.message || "Could not load Wishlist."
      );
    }

    const savedItems = listData.data || [];

    const savedItem = savedItems.find(
      (item) =>
        item.destinationName?.toLowerCase() ===
        destination.name.toLowerCase()
    );

    if (savedItem) {
      // Remove existing Wishlist item
      const deleteResponse = await authFetch(
        `${API_URL}/wishlist/${savedItem._id}`,
        {
          method: "DELETE",
        }
      );

      const deleteData = await deleteResponse.json();

      if (!deleteResponse.ok || !deleteData.success) {
        throw new Error(
          deleteData.message || "Could not remove Wishlist item."
        );
      }

      const updated = wishlist.filter(
        (item) =>
          item.name?.toLowerCase() !==
          destination.name.toLowerCase()
      );

      setWishlist(updated);

      localStorage.setItem(
        "wanderlistWishlist",
        JSON.stringify(updated)
      );

      notify("Removed from Wishlist.");
    } else {
      // Add new Wishlist item
      const response = await authFetch(`${API_URL}/wishlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destinationName: destination.name,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Could not save Wishlist item."
        );
      }

      const updated = [
        ...wishlist.filter(
          (item) =>
            item.name?.toLowerCase() !==
            destination.name.toLowerCase()
        ),
        destination,
      ];

      setWishlist(updated);

      localStorage.setItem(
        "wanderlistWishlist",
        JSON.stringify(updated)
      );

      notify(`${destination.name} saved to Wishlist!`);
    }
  } catch (error) {
    console.error("Wishlist error:", error);
    notify(error.message || "Wishlist update failed.");
  }
}


  const categories = [
    "All",
    "Beach",
    "Mountains",
    "City",
    "Culture",
    "Nature"
  ];

const allDestinations = [
  ...destinations,
  ...apiDestinations
    .filter(
      (apiItem) =>
        !destinations.some(
          (item) =>
            item.name.toLowerCase() ===
            apiItem.name.toLowerCase()
        )
    )
    .map((item) => ({
      ...item,
      id: item._id || item.id,
      image: item.image || "",
      foods: item.foods || [],
      bestTime: item.bestTime || "",
      tip: item.tip || "",
      description: item.description || "",
    })),
];

const filteredDestinations = allDestinations.filter((destination) => {
  const matchesSearch =
    destination.name.toLowerCase().includes(search.toLowerCase()) ||
    destination.country.toLowerCase().includes(search.toLowerCase());

  const matchesCategory =
    category === "All" || destination.category === category;

  return matchesSearch && matchesCategory;
});

useEffect(() => {
  async function refreshSavedLists() {
    if (!userToken || !user) {
      setBucket([]);
      setWishlist([]);
      return;
    }

    try {
      const [bucketResponse, wishlistResponse] = await Promise.all([
        authFetch(`${API_URL}/bucket-list`),
        authFetch(`${API_URL}/wishlist`),
      ]);

      const bucketData = await bucketResponse.json();
      const wishlistData = await wishlistResponse.json();

      if (bucketResponse.ok && bucketData.success) {
        const savedBucket = (bucketData.data || [])
          .map((item) => {
            const name = item.destinationName || item.name;

            return allDestinations.find(
              (destination) =>
                destination.name.toLowerCase() ===
                String(name || "").toLowerCase()
            );
          })
          .filter(Boolean);

        setBucket(savedBucket);
      }

      if (wishlistResponse.ok && wishlistData.success) {
        const savedWishlist = (wishlistData.data || [])
          .map((item) => {
            const name = item.destinationName || item.name;

            return allDestinations.find(
              (destination) =>
                destination.name.toLowerCase() ===
                String(name || "").toLowerCase()
            );
          })
          .filter(Boolean);

        setWishlist(savedWishlist);
      }
    } catch (error) {
      console.error("Could not refresh saved lists:", error);
    }
  }

  refreshSavedLists();
}, [user, userToken, apiDestinations]); 

    function DestinationCard({ destination }) {
    const isInBucket = bucket.some(
      (item) => item.id === destination.id
    );

    const isInWishlist = wishlist.some(
      (item) => item.id === destination.id
    );

    return (
      <article className="destination-card">
        <div className="destination-image-wrap">
          <img
            className="destination-image"
            src={imageUrl(destination.image)}
            alt={destination.name}
            loading="lazy"
          />

          <span className="destination-category">
            {destination.category}
          </span>

          <button
            className="heart-btn"
            onClick={() => toggleWishlist(destination)}
            aria-label={
              isInWishlist
                ? "Remove from Wishlist"
                : "Add to Wishlist"
            }
            title={
              isInWishlist
                ? "Remove from Wishlist"
                : "Add to Wishlist"
            }
          >
            {isInWishlist ? "♥" : "♡"}
          </button>
        </div>

        <div className="destination-info">
          <p className="country">{destination.country}</p>

          <h3>{destination.name}</h3>

          <p className="destination-description">
            {destination.description}
          </p>

          <div className="destination-meta">
            <span>📅 {destination.days} days</span>

            <strong>
              ₹{destination.price.toLocaleString("en-IN")}
            </strong>
          </div>

          <p className="food-preview">
            <strong>🍽️ Famous food:</strong>{" "}
            {destination.foods
              .map((food) => food.name)
              .join(", ")}
          </p>

          <div className="card-actions">
            <button
              className="add-btn"
              onClick={() => addBucket(destination)}
              disabled={isInBucket}
            >
              {isInBucket ? "✓ Added" : "+ Bucket List"}
            </button>

            <button
              className="details-btn"
              onClick={() => setSelected(destination)}
            >
              View Details
            </button>
          </div>
        </div>
      </article>
    );
  }

  function renderDestinations(items, emptyMessage) {
    if (items.length === 0) {
      return (
        <p className="empty-state">
          {emptyMessage}
        </p>
      );
    }

    return (
      <div className="destination-grid">
        {items.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
          />
        ))}
      </div>
    );
  }

  if (page === "Admin") {
    return <Admin onExit={() => goTo("Home")} />;
  }

  return (
    <div className="app">
    {page === "Login" && (
  <section className="section page-section auth-section">
    <div className="auth-card">
      <p className="eyebrow">WELCOME TO TRAVEL BUCKET LIST</p>

      <h2>
        {authMode === "login"
          ? "Welcome Back!"
          : "Create Your Account"}
      </h2>

      <p>
        {authMode === "login"
          ? "Login to access your personal travel lists."
          : "Register to start saving your dream destinations."}
      </p>

      <form onSubmit={handleAuth}>
        {authMode === "register" && (
          <input
            type="text"
            placeholder="Your Name"
            value={authName}
            onChange={(event) => setAuthName(event.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={authEmail}
          onChange={(event) => setAuthEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password (minimum 6 characters)"
          value={authPassword}
          onChange={(event) => setAuthPassword(event.target.value)}
          minLength={6}
          required
        />

        <button
          className="primary-btn"
          type="submit"
          disabled={authLoading}
        >
          {authLoading
            ? "Please wait..."
            : authMode === "login"
              ? "Login"
              : "Create Account"}
        </button>
      </form>

      <p className="auth-switch">
        {authMode === "login"
          ? "Don't have an account?"
          : "Already have an account?"}

        <button
          type="button"
          onClick={() =>
            setAuthMode(
              authMode === "login" ? "register" : "login"
            )
          }
        >
          {authMode === "login" ? " Register" : " Login"}
        </button>
      </p>
    </div>
  </section>
)}
     
<header className="navbar">
  <button
    className="brand"
    onClick={() => goTo("Home")}
  >
    <span className="brand-icon">✈</span>

    <span>
      Travel <span className="brand-accent">Bucket List</span>
    </span>
  </button>

  <nav className="nav-links">
    <button onClick={() => goTo("Home")}>
      Home
    </button>

    

    <button onClick={() => goTo("Bucket List")}>
      My Bucket List
    </button>

 <button onClick={() => goTo("Wishlist")}>
  Wishlist
</button>

<button onClick={() => goTo("Travel Map")}>
  Travel Map
</button>

<button onClick={() => goTo("Admin")}>
  Admin
</button>
    {user ? (
      <>
        <span>Hi, {user.name}</span>
        <button onClick={logoutUser}>Logout</button>
      </>
    ) : (
      <>
        <button onClick={() => {
          setAuthMode("login");
          goTo("Login");
        }}>
          Login
        </button>

        <button onClick={() => {
          setAuthMode("register");
          goTo("Register");
        }}>
          Register
        </button>
      </>
    )}
  </nav>
</header>

      {page === "Home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="eyebrow">
                YOUR NEXT ADVENTURE STARTS HERE
              </p>

              <h1>
                Collect moments,
                <br />
                not just destinations.
              </h1>

              <p>
                Discover beautiful places, explore local food
                and build your personal travel Bucket List.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-btn"
                  onClick={() => goTo("Explore")}
                >
                  Explore Destinations →
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => goTo("Bucket List")}
                >
                  My Bucket List
                </button>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">START EXPLORING</p>
                <h2>Popular Destinations</h2>

                <p>
                  Find your next adventure and discover what
                  to eat there.
                </p>
              </div>

              <button
                className="view-all-btn"
                onClick={() => goTo("Explore")}
              >
                View All →
              </button>
            </div>

            {renderDestinations(
             allDestinations.slice(0, 6),
              "No destinations available."
            )}
          </section>

          <section className="food-banner">
            <p className="eyebrow">TRAVEL THROUGH TASTE</p>

            <h2>
              Every destination has a delicious story.
            </h2>

            <p>
              Explore famous local dishes and discover new
              flavours wherever you go.
            </p>

            <button
              className="primary-btn"
              onClick={() => goTo("Explore")}
            >
              Discover Destinations
            </button>
          </section>
        </>
      )}

      {page === "Explore" && (
        <section className="section page-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FIND YOUR NEXT TRIP</p>
              <h2>Explore Destinations</h2>

              <p>
                Search by destination, country or famous food.
              </p>
            </div>
          </div>

          <input
            className="search-input"
            type="search"
            placeholder="Search cities, countries or foods..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="category-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {renderDestinations(
            filteredDestinations,
            "No destinations found. Try another search."
          )}
        </section>
      )}

            {page === "Bucket List" && (
        <section className="section page-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR DREAM TRIPS</p>
              <h2>My Bucket List ✈️</h2>

              <p>
                All the places you want to explore, collected
                in one place.
              </p>
            </div>
          </div>

          <p className="list-summary">
            {bucket.length}{" "}
            {bucket.length === 1
              ? "destination"
              : "destinations"}{" "}
            saved
          </p>

          {bucket.length === 0 ? (
            <div className="empty-state">
              <h3>
                Your Bucket List is waiting for adventures!
              </h3>

              <p>Add destinations you dream of visiting.</p>

              <button
                className="primary-btn"
                onClick={() => goTo("Explore")}
              >
                Explore Destinations
              </button>
            </div>
          ) : (
            <div className="destination-grid">
              {bucket.map((destination) => (
                <article
                  className="destination-card"
                  key={destination.id}
                >
                  <div className="destination-image-wrap">
                    <img
                      className="destination-image"
                      src={imageUrl(destination.image)}
                      alt={destination.name}
                      loading="lazy"
                    />

                    <span className="destination-category">
                      {destination.category}
                    </span>
                  </div>

                  <div className="destination-info">
                    <p className="country">
                      {destination.country}
                    </p>

                    <h3>{destination.name}</h3>

                    <p className="destination-description">
                      {destination.description}
                    </p>

                    <div className="destination-meta">
                      <span>📅 {destination.days} days</span>

                      <strong>
                        ₹{destination.price.toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div className="food-details">
                      <h4>🍽️ Famous Foods</h4>

                      {destination.foods.map((food) => (
                        <p key={food.name}>
                          <strong>{food.name}:</strong>{" "}
                          {food.info}
                        </p>
                      ))}
                    </div>

                    <div className="card-actions">
                      <button
                        className="details-btn"
                        onClick={() => setSelected(destination)}
                      >
                        View Details
                      </button>

                      <button
                        className="remove-btn"
                        onClick={() => removeBucket(destination.id)}
                      >
                        🗑 Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {page === "Wishlist" && (
        <section className="section page-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SAVED FOR LATER</p>
              <h2>My Wishlist ♥</h2>

              <p>
                Your favourite destinations, ready when you are.
              </p>
            </div>
          </div>

          {renderDestinations(
            wishlist,
            "Your Wishlist is empty. Explore destinations and tap the heart to save favourites."
          )}
        </section>
      )}

{page === "Travel Map" && (
  <section className="section page-section">
<TravelMap
  destinations={allDestinations}
  onSelect={(destination) => setSelected(destination)}
/>
  </section>
)}

      {page === "About" && (
        <section className="section page-section about-section">
          <p className="eyebrow">ABOUT TRAVEL BUCKET LIST</p>

          <h2>Travel planning made personal.</h2>

          <p>
            Travel Bucket List helps travellers discover destinations,
            learn about local cuisine and organise places they
            dream of visiting.
          </p>

          <h3>What you can do</h3>

          <ul>
            <li>Explore destinations around the world.</li>
            <li>Discover famous local foods and their stories.</li>
            <li>Create and manage a personal Bucket List.</li>
            <li>Save favourite places in your Wishlist.</li>
            <li>Search destinations by city, country or food.</li>
          </ul>

          <button
            className="primary-btn"
            onClick={() => goTo("Explore")}
          >
            Start Exploring
          </button>
        </section>
      )}

      <footer className="footer">
        <h3>Travel Bucket List ✈️</h3>

        <p>
          Make memories around the world, one destination at a time.
        </p>

        <div className="footer-links">
          <button onClick={() => goTo("Home")}>
            Home
          </button>

          <button onClick={() => goTo("Explore")}>
            Explore
          </button>

          <button onClick={() => goTo("About")}>
            About Us
          </button>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Travel Bucket List.
          Plan your next adventure.
        </p>
      </footer>

      {selected && (
        <div
          className="modal-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="destination-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              ×
            </button>

            <img
              className="modal-image"
              src={imageUrl(selected.image)}
              alt={selected.name}
            />

            <div className="modal-content">
              <p className="eyebrow">
                {selected.country} · {selected.category}
              </p>

              <h2>{selected.name}</h2>

              <p>{selected.description}</p>

              <p>
                <strong>Estimated budget:</strong>{" "}
                ₹{selected.price.toLocaleString("en-IN")}
              </p>

              <p>
                <strong>Suggested duration:</strong>{" "}
                {selected.days} days
              </p>

              <p>
                <strong>Best time to visit:</strong>{" "}
                {selected.bestTime}
              </p>

              <p>
                <strong>Travel tip:</strong> {selected.tip}
              </p>

              <h3>Famous Foods to Try 🍽️</h3>

              {selected.foods.map((food) => (
                <div className="food-item" key={food.name}>
                  <h4>{food.name}</h4>
                  <p>{food.info}</p>
                </div>
              ))}

             
<div className="card-actions">
  <button
    className="add-btn"
    onClick={() => addBucket(selected)}
  >
    + Add to Bucket List
  </button>

  <button
    className="details-btn"
    onClick={() => toggleWishlist(selected)}
  >
    ♥ Wishlist
  </button>
</div>

<Reviews destination={selected} />

            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast-message">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;