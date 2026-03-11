import { useState, useEffect } from "react";
import {
  HiOutlineHome,
  HiOutlineShoppingCart,
  HiOutlineUser,
  HiOutlineLocationMarker,
  HiOutlineSearch,
  HiOutlineStar,
  HiOutlineClock,
  HiOutlineChevronRight,
  HiOutlineCreditCard,
  HiOutlineBell,
  HiOutlineCog,
  HiOutlineHeart,
  HiOutlineTruck,
  HiOutlineCheckCircle,
  HiOutlineX,
  HiOutlinePlus,
  HiOutlineMinus,
  HiOutlineMap,
  HiOutlineBookmark,
} from "react-icons/hi";
import { FiMapPin, FiPackage } from "react-icons/fi";

const restaurants = [
  {
    id: 1,
    name: "Sakura Kitchen",
    cuisine: "Japanese",
    rating: 4.8,
    deliveryTime: "20-30 min",
    price: "$$",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
    tag: "Popular",
    distance: "1.2 km",
    coverImage: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Bella Napoli",
    cuisine: "Italian",
    rating: 4.6,
    deliveryTime: "25-35 min",
    price: "$$$",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    tag: "New",
    distance: "0.8 km",
    coverImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Spice Route",
    cuisine: "Indian",
    rating: 4.9,
    deliveryTime: "30-40 min",
    price: "$$",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
    tag: "Top Rated",
    distance: "2.1 km",
    coverImage: "https://images.unsplash.com/photo-1517244468967-5f8b5d1b3b3a?w=800&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Golden Dragon",
    cuisine: "Chinese",
    rating: 4.5,
    deliveryTime: "15-25 min",
    price: "$",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop",
    tag: "Fast",
    distance: "0.5 km",
    coverImage: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=800&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Taco Loco",
    cuisine: "Mexican",
    rating: 4.7,
    deliveryTime: "20-30 min",
    price: "$$",
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&h=300&fit=crop",
    tag: "Popular",
    distance: "1.8 km",
    coverImage: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=400&fit=crop",
  },
  {
    id: 6,
    name: "The Burger Lab",
    cuisine: "American",
    rating: 4.4,
    deliveryTime: "15-20 min",
    price: "$",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop",
    tag: "Fast",
    distance: "0.3 km",
    coverImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&h=400&fit=crop",
  },
];

const menuItems = [
  {
    id: 1,
    name: "Dragon Roll",
    desc: "Spicy tuna, cucumber, avocado",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1617196035154-1e7e6e28b0db?w=200&h=200&fit=crop",
    category: "Sushi",
  },
  {
    id: 2,
    name: "Ramen Deluxe",
    desc: "Rich broth, chashu pork, soft egg",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop",
    category: "Noodles",
  },
  {
    id: 3,
    name: "Gyoza (8pcs)",
    desc: "Pan-fried pork dumplings",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=200&h=200&fit=crop",
    category: "Starters",
  },
  {
    id: 4,
    name: "Teriyaki Bowl",
    desc: "Glazed chicken, steamed rice",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1525755662776-989d8cabb6b4?w=200&h=200&fit=crop",
    category: "Bowls",
  },
  {
    id: 5,
    name: "Miso Soup",
    desc: "Tofu, wakame, green onion",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744e7c?w=200&h=200&fit=crop",
    category: "Sides",
  },
  {
    id: 6,
    name: "Matcha Latte",
    desc: "Ceremonial grade matcha",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1536256263959-77016a1e6fcd?w=200&h=200&fit=crop",
    category: "Drinks",
  },
];

const orderStatuses = [
  { step: "Order Confirmed", icon: HiOutlineCheckCircle, time: "2:31 PM", done: true },
  { step: "Preparing", icon: FiPackage, time: "2:35 PM", done: true },
  { step: "On the way", icon: HiOutlineTruck, time: "2:48 PM", done: true },
  { step: "Delivered", icon: HiOutlineHome, time: "~3:05 PM", done: false },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [cart, setCart] = useState({});
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [notification, setNotification] = useState(null);
  const [address, setAddress] = useState("123 Maple Street, Brooklyn");
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const item = menuItems.find(i => i.id === parseInt(id));
    return total + (item ? item.price * qty : 0);
  }, 0);

  const addToCart = (item) => {
    setCart(prev => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
    showNotification(`${item.name} added to cart`);
  };

  const removeFromCart = (itemId) => {
    setCart(prev => {
      const updated = { ...prev };
      if (updated[itemId] > 1) updated[itemId]--;
      else delete updated[itemId];
      return updated;
    });
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const categories = ["All", "Japanese", "Italian", "Indian", "Chinese", "Mexican", "American"];
  const filteredRestaurants = restaurants.filter(r =>
    (filterCategory === "All" || r.cuisine === filterCategory) &&
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const NavItem = ({ icon: Icon, label, id, badge }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`nav-item ${activeTab === id ? 'active' : ''}`}
    >
      <div className="nav-icon-wrapper">
        <Icon size={24} />
        {badge > 0 && <span className="badge">{badge}</span>}
      </div>
      <span className="nav-label">{label}</span>
    </button>
  );

  // Desktop layout with sidebar
  if (isDesktop) {
    return (
      <div className="desktop-layout">
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: #0d0d0d;
          }

          .desktop-layout {
            display: flex;
            min-height: 100vh;
            background: #0d0d0d;
            color: #f0ece4;
          }

          /* Sidebar */
          .sidebar {
            width: 280px;
            background: #141414;
            border-right: 1px solid #222;
            padding: 32px 20px;
            display: flex;
            flex-direction: column;
            position: fixed;
            height: 100vh;
            overflow-y: auto;
          }

          .logo {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 40px;
            padding-left: 12px;
            background: linear-gradient(135deg, #ff6b35, #ff3d00);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .nav-menu {
            display: flex;
            flex-direction: column;
            gap: 8px;
            flex: 1;
          }

          .nav-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            border: none;
            background: transparent;
            color: #888;
            cursor: pointer;
            border-radius: 12px;
            transition: all 0.2s;
            width: 100%;
            text-align: left;
            font-size: 15px;
          }

          .nav-item:hover {
            background: #1e1e1e;
            color: #f0ece4;
          }

          .nav-item.active {
            background: #ff6b35;
            color: white;
          }

          .nav-icon-wrapper {
            position: relative;
            display: flex;
            align-items: center;
          }

          .badge {
            position: absolute;
            top: -8px;
            right: -8px;
            background: #ff6b35;
            color: white;
            border-radius: 50%;
            width: 18px;
            height: 18px;
            font-size: 11px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
          }

          .user-info {
            margin-top: auto;
            padding: 20px 16px;
            background: #1a1a1a;
            border-radius: 16px;
            border: 1px solid #222;
          }

          .user-name {
            font-weight: 600;
            margin-bottom: 4px;
          }

          .user-email {
            font-size: 12px;
            color: #666;
          }

          /* Main Content */
          .main-content {
            flex: 1;
            margin-left: 280px;
            padding: 32px 40px;
            max-width: calc(100vw - 280px);
          }

          .content-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 32px;
          }

          .address-section {
            display: flex;
            align-items: center;
            gap: 8px;
            background: #1a1a1a;
            padding: 10px 18px;
            border-radius: 50px;
            border: 1px solid #222;
            cursor: pointer;
          }

          .search-bar {
            display: flex;
            align-items: center;
            gap: 12px;
            background: #1a1a1a;
            padding: 12px 20px;
            border-radius: 50px;
            border: 1px solid #222;
            width: 400px;
          }

          .search-bar input {
            background: none;
            border: none;
            color: #f0ece4;
            font-size: 14px;
            width: 100%;
            outline: none;
          }

          /* Grid Layouts */
          .categories-grid {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 32px;
          }

          .category-btn {
            padding: 10px 24px;
            border-radius: 50px;
            border: 1px solid #222;
            background: #1a1a1a;
            color: #888;
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
            transition: all 0.2s;
          }

          .category-btn.active {
            background: #ff6b35;
            color: white;
            border-color: #ff6b35;
          }

          .restaurants-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 24px;
            margin-top: 24px;
          }

          .restaurant-card {
            background: #141414;
            border: 1px solid #222;
            border-radius: 20px;
            overflow: hidden;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
          }

          .restaurant-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 20px 30px -10px rgba(255,107,53,0.2);
          }

          .card-image {
            height: 180px;
            background-size: cover;
            background-position: center;
            position: relative;
          }

          .card-tag {
            position: absolute;
            top: 16px;
            left: 16px;
            background: #ff6b35;
            color: white;
            padding: 4px 12px;
            border-radius: 50px;
            font-size: 12px;
            font-weight: 600;
          }

          .card-content {
            padding: 20px;
          }

          .card-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 8px;
          }

          .restaurant-name {
            font-size: 18px;
            font-weight: 600;
          }

          .restaurant-meta {
            display: flex;
            gap: 16px;
            margin-top: 12px;
            color: #666;
            font-size: 13px;
            align-items: center;
          }

          .rating {
            background: #1e2e1a;
            color: #7ecf5a;
            padding: 4px 10px;
            border-radius: 8px;
            font-weight: 600;
          }

          /* Menu Grid */
          .menu-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 20px;
            margin-top: 24px;
          }

          .menu-item {
            background: #141414;
            border: 1px solid #222;
            border-radius: 16px;
            padding: 16px;
            display: flex;
            gap: 16px;
          }

          .menu-item-image {
            width: 80px;
            height: 80px;
            border-radius: 12px;
            background-size: cover;
            background-position: center;
            flex-shrink: 0;
          }

          .menu-item-info {
            flex: 1;
          }

          .menu-item-name {
            font-weight: 600;
            margin-bottom: 4px;
          }

          .menu-item-desc {
            font-size: 12px;
            color: #666;
            margin-bottom: 8px;
          }

          .menu-item-price {
            color: #ff6b35;
            font-weight: 600;
            font-size: 16px;
          }

          .quantity-controls {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 8px;
          }

          .quantity-btn {
            width: 28px;
            height: 28px;
            border-radius: 8px;
            border: 1px solid #333;
            background: #1e1e1e;
            color: #f0ece4;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
          }

          .quantity-btn:hover {
            background: #ff6b35;
            border-color: #ff6b35;
          }

          /* Cart Layout */
          .cart-layout {
            display: grid;
            grid-template-columns: 1fr 380px;
            gap: 24px;
          }

          .cart-items {
            background: #141414;
            border: 1px solid #222;
            border-radius: 20px;
            padding: 24px;
          }

          .cart-summary {
            background: #141414;
            border: 1px solid #222;
            border-radius: 20px;
            padding: 24px;
            height: fit-content;
            position: sticky;
            top: 32px;
          }

          .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 12px;
            color: #888;
          }

          .total-row {
            font-size: 20px;
            font-weight: 700;
            margin-top: 16px;
            padding-top: 16px;
            border-top: 1px solid #222;
          }

          .place-order-btn {
            width: 100%;
            padding: 16px;
            background: linear-gradient(135deg, #ff6b35, #ff3d00);
            border: none;
            border-radius: 16px;
            color: white;
            font-weight: 600;
            font-size: 16px;
            cursor: pointer;
            margin-top: 24px;
            transition: transform 0.2s;
          }

          .place-order-btn:hover {
            transform: scale(1.02);
          }

          /* Notification */
          .notification {
            position: fixed;
            top: 24px;
            right: 24px;
            background: #ff6b35;
            color: white;
            padding: 12px 24px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease;
          }

          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }

          /* Tracking Page */
          .tracking-layout {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
          }

          .map-placeholder {
            background: linear-gradient(135deg, #0f1e0f, #1a2e1a);
            border-radius: 20px;
            height: 400px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid #1e3a1e;
            position: relative;
            overflow: hidden;
          }

          .progress-timeline {
            background: #141414;
            border: 1px solid #222;
            border-radius: 20px;
            padding: 24px;
          }

          .timeline-item {
            display: flex;
            gap: 16px;
            margin-bottom: 16px;
          }

          .timeline-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #1e1e1e;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #666;
          }

          .timeline-icon.done {
            background: #ff6b35;
            color: white;
          }

          .timeline-content {
            flex: 1;
          }

          .timeline-title {
            font-weight: 600;
            margin-bottom: 4px;
          }

          .timeline-time {
            font-size: 12px;
            color: #666;
          }

          .timeline-line {
            width: 2px;
            height: 30px;
            background: #333;
            margin-left: 19px;
          }

          .timeline-line.done {
            background: #ff6b35;
          }

          /* Profile Page */
          .profile-layout {
            display: grid;
            grid-template-columns: 280px 1fr;
            gap: 24px;
          }

          .profile-sidebar {
            background: #141414;
            border: 1px solid #222;
            border-radius: 20px;
            padding: 24px;
            text-align: center;
          }

          .profile-avatar {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: linear-gradient(135deg, #ff6b35, #ff3d00);
            margin: 0 auto 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            color: white;
          }

          .profile-menu {
            background: #141414;
            border: 1px solid #222;
            border-radius: 20px;
            padding: 16px;
          }

          .profile-menu-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px;
            border-bottom: 1px solid #222;
            cursor: pointer;
            transition: background 0.2s;
          }

          .profile-menu-item:last-child {
            border-bottom: none;
          }

          .profile-menu-item:hover {
            background: #1e1e1e;
          }
        `}</style>

        {/* Sidebar */}
        <div className="sidebar">
          <div className="logo">Foodie</div>
          
          <div className="nav-menu">
            <NavItem icon={HiOutlineHome} label="Home" id="home" />
            <NavItem icon={HiOutlineTruck} label="Track" id="track" />
            <NavItem icon={HiOutlineShoppingCart} label="Cart" id="cart" badge={cartCount} />
            <NavItem icon={HiOutlineUser} label="Profile" id="profile" />
          </div>

          <div className="user-info">
            <div className="user-name">Alex Johnson</div>
            <div className="user-email">alex@example.com</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Header */}
          <div className="content-header">
            <div className="address-section" onClick={() => setIsEditingAddress(!isEditingAddress)}>
              <HiOutlineLocationMarker size={18} color="#ff6b35" />
              <span>{address}</span>
            </div>
            
            <div className="search-bar">
              <HiOutlineSearch size={18} color="#666" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search restaurants, cuisines..."
              />
            </div>
          </div>

          {/* Notification */}
          {notification && (
            <div className="notification">
              {notification}
            </div>
          )}

          {/* Dynamic Content */}
          {activeTab === "home" && (
            <div>
              {/* Hero Banner */}
              <div style={{
                background: "linear-gradient(135deg, #ff6b35 0%, #ff3d00 100%)",
                borderRadius: 24,
                padding: 40,
                marginBottom: 32,
                position: "relative",
                overflow: "hidden"
              }}>
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: 2, marginBottom: 12, opacity: 0.9 }}>
                    LIMITED TIME OFFER
                  </div>
                  <div style={{ fontSize: 48, fontWeight: 900, marginBottom: 16 }}>
                    Free Delivery<br />This Week
                  </div>
                  <button style={{
                    background: "rgba(0,0,0,0.2)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    color: "white",
                    padding: "12px 32px",
                    borderRadius: 50,
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: "pointer",
                    backdropFilter: "blur(10px)"
                  }}>
                    Order Now
                  </button>
                </div>
              </div>

              {/* Categories */}
              <div className="categories-grid">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`category-btn ${filterCategory === cat ? 'active' : ''}`}
                    onClick={() => setFilterCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Restaurants Grid */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ fontSize: 20, fontWeight: 600 }}>{filteredRestaurants.length} Restaurants</h2>
              </div>

              <div className="restaurants-grid">
                {filteredRestaurants.map(r => (
                  <div
                    key={r.id}
                    className="restaurant-card"
                    onClick={() => { setSelectedRestaurant(r); setActiveTab("menu"); }}
                  >
                    <div className="card-image" style={{ backgroundImage: `url(${r.image})` }}>
                      <span className="card-tag">{r.tag}</span>
                    </div>
                    <div className="card-content">
                      <div className="card-header">
                        <div>
                          <div className="restaurant-name">{r.name}</div>
                          <div style={{ color: "#666", fontSize: 13, marginTop: 2 }}>
                            {r.cuisine} · {r.price}
                          </div>
                        </div>
                        <div className="rating">★ {r.rating}</div>
                      </div>
                      <div className="restaurant-meta">
                        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <HiOutlineClock size={14} />
                          {r.deliveryTime}
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <HiOutlineLocationMarker size={14} />
                          {r.distance}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "menu" && selectedRestaurant && (
            <div>
              {/* Restaurant Header */}
              <div style={{
                backgroundImage: `url(${selectedRestaurant.coverImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: 300,
                borderRadius: 24,
                marginBottom: 32,
                position: "relative",
              }}>
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                  borderRadius: 24,
                  padding: 32,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                }}>
                  <button
                    onClick={() => setActiveTab("home")}
                    style={{
                      position: "absolute",
                      top: 24,
                      left: 24,
                      background: "rgba(0,0,0,0.5)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      color: "white",
                      padding: "8px 16px",
                      borderRadius: 50,
                      fontSize: 14,
                      cursor: "pointer",
                      backdropFilter: "blur(10px)",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    ← Back
                  </button>
                  <div>
                    <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>{selectedRestaurant.name}</h1>
                    <div style={{ display: "flex", gap: 16, fontSize: 14 }}>
                      <span>{selectedRestaurant.cuisine}</span>
                      <span>★ {selectedRestaurant.rating}</span>
                      <span>{selectedRestaurant.deliveryTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Menu Grid */}
              <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20 }}>Menu</h2>
              <div className="menu-grid">
                {menuItems.map(item => (
                  <div key={item.id} className="menu-item">
                    <div
                      className="menu-item-image"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="menu-item-info">
                      <div className="menu-item-name">{item.name}</div>
                      <div className="menu-item-desc">{item.desc}</div>
                      <div className="menu-item-price">${item.price.toFixed(2)}</div>
                      <div className="quantity-controls">
                        {cart[item.id] ? (
                          <>
                            <button
                              className="quantity-btn"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <HiOutlineMinus size={14} />
                            </button>
                            <span style={{ minWidth: 20, textAlign: "center" }}>
                              {cart[item.id]}
                            </span>
                          </>
                        ) : null}
                        <button
                          className="quantity-btn"
                          onClick={() => addToCart(item)}
                        >
                          <HiOutlinePlus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "cart" && (
            <div className="cart-layout">
              <div className="cart-items">
                <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Your Cart</h2>
                {cartCount === 0 ? (
                  <div style={{ textAlign: "center", padding: "60px 0", color: "#666" }}>
                    <HiOutlineShoppingCart size={48} style={{ margin: "0 auto 16px", opacity: 0.5 }} />
                    <h3 style={{ fontSize: 18, marginBottom: 8 }}>Your cart is empty</h3>
                    <p style={{ marginBottom: 24 }}>Add items to get started</p>
                    <button
                      onClick={() => setActiveTab("home")}
                      style={{
                        background: "#ff6b35",
                        border: "none",
                        color: "white",
                        padding: "12px 32px",
                        borderRadius: 50,
                        fontSize: 14,
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Browse Restaurants
                    </button>
                  </div>
                ) : (
                  <>
                    {Object.entries(cart).map(([id, qty]) => {
                      const item = menuItems.find(i => i.id === parseInt(id));
                      if (!item) return null;
                      return (
                        <div
                          key={id}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                            padding: "16px 0",
                            borderBottom: "1px solid #222",
                          }}
                        >
                          <div
                            style={{
                              width: 60,
                              height: 60,
                              borderRadius: 12,
                              backgroundImage: `url(${item.image})`,
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                              flexShrink: 0,
                            }}
                          />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600 }}>{item.name}</div>
                            <div style={{ fontSize: 13, color: "#666" }}>
                              ${item.price} × {qty}
                            </div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <button
                              onClick={() => removeFromCart(parseInt(id))}
                              className="quantity-btn"
                            >
                              <HiOutlineMinus size={14} />
                            </button>
                            <span style={{ fontWeight: 600 }}>{qty}</span>
                            <button
                              onClick={() => addToCart(item)}
                              className="quantity-btn"
                            >
                              <HiOutlinePlus size={14} />
                            </button>
                          </div>
                          <div style={{ fontWeight: 600, color: "#ff6b35", minWidth: 70, textAlign: "right" }}>
                            ${(item.price * qty).toFixed(2)}
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>

              {cartCount > 0 && (
                <div className="cart-summary">
                  <h3 style={{ fontSize: 18, marginBottom: 20 }}>Order Summary</h3>
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Delivery Fee</span>
                    <span style={{ color: "#7ecf5a" }}>Free</span>
                  </div>
                  <div className="summary-row">
                    <span>Taxes (8%)</span>
                    <span>${(cartTotal * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="total-row summary-row">
                    <span>Total</span>
                    <span style={{ color: "#ff6b35" }}>
                      ${(cartTotal + cartTotal * 0.08).toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setCart({});
                      setActiveTab("track");
                      showNotification("Order placed successfully!");
                    }}
                    className="place-order-btn"
                  >
                    Place Order
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "track" && (
            <div>
              <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Order Tracking</h1>
              <p style={{ color: "#666", marginBottom: 32 }}>Order #FD-2847 · Sakura Kitchen</p>

              <div className="tracking-layout">
                <div className="map-placeholder">
                  <div style={{ textAlign: "center" }}>
                    <HiOutlineMap size={48} style={{ marginBottom: 16, opacity: 0.5 }} />
                    <p>Live Map Tracking</p>
                    <div style={{ marginTop: 24, position: "relative" }}>
                      <HiOutlineTruck size={32} color="#ff6b35" />
                      <div style={{
                        position: "absolute",
                        bottom: -20,
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "#ff6b35",
                        padding: "4px 12px",
                        borderRadius: 50,
                        fontSize: 12,
                        whiteSpace: "nowrap",
                      }}>
                        Driver is 5 mins away
                      </div>
                    </div>
                  </div>
                </div>

                <div className="progress-timeline">
                  <h3 style={{ fontSize: 18, marginBottom: 24 }}>Delivery Progress</h3>
                  {orderStatuses.map((status, i) => {
                    const Icon = status.icon;
                    return (
                      <div key={i}>
                        <div className="timeline-item">
                          <div className={`timeline-icon ${status.done ? 'done' : ''}`}>
                            {status.done ? (
                              <HiOutlineCheckCircle size={20} />
                            ) : (
                              <Icon size={20} />
                            )}
                          </div>
                          <div className="timeline-content">
                            <div className="timeline-title">{status.step}</div>
                            <div className="timeline-time">{status.time}</div>
                          </div>
                        </div>
                        {i < orderStatuses.length - 1 && (
                          <div className={`timeline-line ${status.done ? 'done' : ''}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="profile-layout">
              <div className="profile-sidebar">
                <div className="profile-avatar">
                  <HiOutlineUser size={48} />
                </div>
                <h3 style={{ fontSize: 20, marginBottom: 4 }}>Alex Johnson</h3>
                <p style={{ color: "#666", marginBottom: 16 }}>alex@example.com</p>
                <button style={{
                  background: "transparent",
                  border: "1px solid #ff6b35",
                  color: "#ff6b35",
                  padding: "8px 24px",
                  borderRadius: 50,
                  fontSize: 14,
                  cursor: "pointer",
                }}>
                  Edit Profile
                </button>
              </div>

              <div className="profile-menu">
                {[
                  { icon: FiPackage, label: "Order History", value: "12 orders" },
                  { icon: HiOutlineLocationMarker, label: "Saved Addresses", value: "3 addresses" },
                  { icon: HiOutlineCreditCard, label: "Payment Methods", value: "Visa ···4242" },
                  { icon: HiOutlineHeart, label: "Favorites", value: "8 restaurants" },
                  { icon: HiOutlineBell, label: "Notifications", value: "Enabled" },
                  { icon: HiOutlineCog, label: "Settings", value: "" },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="profile-menu-item">
                      <Icon size={20} color="#666" />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500 }}>{item.label}</div>
                        {item.value && <div style={{ fontSize: 12, color: "#666" }}>{item.value}</div>}
                      </div>
                      <HiOutlineChevronRight size={16} color="#444" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Mobile layout (original with icons replaced)
  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#0d0d0d", minHeight: "100vh", color: "#f0ece4", maxWidth: 420, margin: "0 auto", position: "relative", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:wght@700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 0; }
        .tab-content { animation: slideUp 0.35s cubic-bezier(0.16,1,0.3,1) both; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .hero-text { animation: fadeIn 0.8s ease both; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: pointer; }
        .card-hover:active { transform: scale(0.97); }
        .btn-press:active { transform: scale(0.94); }
        .pulse { animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        .scroll-x { overflow-x: auto; scrollbar-width: none; }
        .notif { animation: notifIn 0.4s cubic-bezier(0.16,1,0.3,1) both; }
        @keyframes notifIn { from { opacity: 0; transform: translateY(-20px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .track-line { background: linear-gradient(to bottom, #ff6b35, #ff6b3520); }
        input { outline: none; }
      `}</style>

      {/* Notification */}
      {notification && (
        <div className="notif" style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: "#ff6b35", color: "#fff", padding: "10px 20px", borderRadius: 50, fontSize: 13, fontWeight: 600, zIndex: 9999, whiteSpace: "nowrap", boxShadow: "0 8px 30px rgba(255,107,53,0.4)", display: "flex", alignItems: "center", gap: 8 }}>
          <HiOutlineShoppingCart size={16} />
          {notification}
        </div>
      )}

      {/* HOME TAB */}
      {activeTab === "home" && (
        <div className="tab-content" style={{ paddingBottom: 90 }}>
          {/* Header */}
          <div style={{ padding: "52px 20px 0", background: "linear-gradient(160deg, #1a0a00 0%, #0d0d0d 60%)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 11, color: "#ff6b35", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Deliver to</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }} onClick={() => setIsEditingAddress(!isEditingAddress)}>
                  <HiOutlineLocationMarker size={16} color="#ff6b35" />
                  <span style={{ fontSize: 15, fontWeight: 600, color: "#f0ece4" }}>{address.substring(0, 22)}...</span>
                </div>
              </div>
              <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setActiveTab("cart")}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: "#1e1e1e", border: "1px solid #2a2a2a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <HiOutlineShoppingCart size={22} color="#f0ece4" />
                </div>
                {cartCount > 0 && <div style={{ position: "absolute", top: -6, right: -6, background: "#ff6b35", color: "#fff", borderRadius: 50, width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>{cartCount}</div>}
              </div>
            </div>

            {/* Hero Banner */}
            <div className="hero-text" style={{ background: "linear-gradient(135deg, #ff6b35 0%, #ff3d00 100%)", borderRadius: 20, padding: "24px 20px", marginBottom: 24, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", right: -10, top: -10, fontSize: 90, opacity: 0.15 }}>🍕</div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.8)", marginBottom: 6 }}>Limited Time</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 900, lineHeight: 1.1, marginBottom: 12 }}>Free Delivery<br/>This Week 🎉</div>
              <div style={{ background: "rgba(0,0,0,0.25)", backdropFilter: "blur(10px)", display: "inline-block", padding: "8px 18px", borderRadius: 50, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                Order Now →
              </div>
            </div>

            {/* Search */}
            <div style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <HiOutlineSearch size={18} color="#666" />
              <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search restaurants, cuisines..." style={{ background: "none", border: "none", color: "#f0ece4", fontSize: 14, width: "100%", fontFamily: "'DM Sans', sans-serif" }} />
            </div>

            {/* Category Filter */}
            <div className="scroll-x" style={{ display: "flex", gap: 8, paddingBottom: 20 }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setFilterCategory(cat)} className="btn-press" style={{ background: filterCategory === cat ? "#ff6b35" : "#1a1a1a", border: filterCategory === cat ? "none" : "1px solid #2a2a2a", color: filterCategory === cat ? "#fff" : "#888", padding: "8px 16px", borderRadius: 50, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", cursor: "pointer", transition: "all 0.2s" }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Restaurants */}
          <div style={{ padding: "0 20px" }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#555", marginBottom: 16 }}>
              {filteredRestaurants.length} Restaurants
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filteredRestaurants.map(r => (
                <div key={r.id} className="card-hover" onClick={() => { setSelectedRestaurant(r); setActiveTab("menu"); }} style={{ background: "#141414", border: "1px solid #222", borderRadius: 18, overflow: "hidden" }}>
                  <div style={{ height: 110, position: "relative", backgroundImage: `url(${r.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                    <div style={{ position: "absolute", top: 10, left: 12, background: "#ff6b35", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 50, letterSpacing: 0.5 }}>{r.tag}</div>
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 3 }}>{r.name}</div>
                        <div style={{ fontSize: 12, color: "#666" }}>{r.cuisine} · {r.price}</div>
                      </div>
                      <div style={{ background: "#1e2e1a", color: "#7ecf5a", fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 8, display: "flex", alignItems: "center", gap: 2 }}>
                        <HiOutlineStar size={12} /> {r.rating}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
                      <span style={{ fontSize: 11, color: "#555", display: "flex", alignItems: "center", gap: 2 }}>
                        <HiOutlineClock size={12} /> {r.deliveryTime}
                      </span>
                      <span style={{ fontSize: 11, color: "#555", display: "flex", alignItems: "center", gap: 2 }}>
                        <HiOutlineLocationMarker size={12} /> {r.distance}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MENU TAB */}
      {activeTab === "menu" && selectedRestaurant && (
        <div className="tab-content" style={{ paddingBottom: 90 }}>
          <div style={{ background: `linear-gradient(160deg, #2a1a0e 0%, #0d0d0d 50%)`, padding: "52px 20px 20px" }}>
            <button onClick={() => setActiveTab("home")} style={{ background: "#1e1e1e", border: "1px solid #2a2a2a", color: "#f0ece4", padding: "8px 16px", borderRadius: 50, fontSize: 13, cursor: "pointer", marginBottom: 20, display: "flex", alignItems: "center", gap: 4 }}>
              <HiOutlineChevronRight size={14} style={{ transform: "rotate(180deg)" }} /> Back
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 60, height: 60, borderRadius: 12, backgroundImage: `url(${selectedRestaurant.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700 }}>{selectedRestaurant.name}</div>
                <div style={{ fontSize: 12, color: "#888", marginTop: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span>{selectedRestaurant.cuisine}</span>
                  <span>•</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <HiOutlineStar size={12} /> {selectedRestaurant.rating}
                  </span>
                  <span>•</span>
                  <span>{selectedRestaurant.deliveryTime}</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: "0 20px" }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#555", margin: "20px 0 14px" }}>Menu</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {menuItems.map(item => (
                <div key={item.id} style={{ background: "#141414", border: "1px solid #222", borderRadius: 16, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 12, backgroundImage: `url(${item.image})`, backgroundSize: "cover", backgroundPosition: "center", flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: "#555", marginBottom: 6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.desc}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#ff6b35" }}>${item.price.toFixed(2)}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                    {cart[item.id] ? (
                      <>
                        <button onClick={() => removeFromCart(item.id)} style={{ width: 28, height: 28, borderRadius: 8, background: "#2a1a0e", border: "1px solid #ff6b3540", color: "#ff6b35", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <HiOutlineMinus size={14} />
                        </button>
                        <span style={{ fontSize: 14, fontWeight: 700, minWidth: 16, textAlign: "center" }}>{cart[item.id]}</span>
                      </>
                    ) : null}
                    <button onClick={() => addToCart(item)} className="btn-press" style={{ width: 28, height: 28, borderRadius: 8, background: "#ff6b35", border: "none", color: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
                      <HiOutlinePlus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CART TAB */}
      {activeTab === "cart" && (
        <div className="tab-content" style={{ padding: "52px 20px 90px" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, marginBottom: 24 }}>Your Cart</div>
          {cartCount === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#444" }}>
              <HiOutlineShoppingCart size={60} style={{ margin: "0 auto 16px", opacity: 0.5 }} />
              <div style={{ fontSize: 16, fontWeight: 500 }}>Your cart is empty</div>
              <div style={{ fontSize: 13, marginTop: 6 }}>Add items to get started</div>
              <button onClick={() => setActiveTab("home")} style={{ marginTop: 20, background: "#ff6b35", border: "none", color: "#fff", padding: "12px 28px", borderRadius: 50, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Browse Restaurants</button>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                {Object.entries(cart).map(([id, qty]) => {
                  const item = menuItems.find(i => i.id === parseInt(id));
                  if (!item) return null;
                  return (
                    <div key={id} style={{ background: "#141414", border: "1px solid #222", borderRadius: 16, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 8, backgroundImage: `url(${item.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>${item.price.toFixed(2)} × {qty}</div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button onClick={() => removeFromCart(parseInt(id))} style={{ width: 28, height: 28, borderRadius: 8, background: "#1e1e1e", border: "1px solid #333", color: "#ccc", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <HiOutlineMinus size={12} />
                        </button>
                        <span style={{ fontWeight: 700 }}>{qty}</span>
                        <button onClick={() => addToCart(item)} style={{ width: 28, height: 28, borderRadius: 8, background: "#ff6b35", border: "none", color: "#fff", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <HiOutlinePlus size={12} />
                        </button>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#ff6b35", minWidth: 50, textAlign: "right" }}>${(item.price * qty).toFixed(2)}</div>
                    </div>
                  );
                })}
              </div>

              {/* Summary */}
              <div style={{ background: "#141414", border: "1px solid #222", borderRadius: 18, padding: 20, marginBottom: 20 }}>
                <div style={{ fontWeight: 700, marginBottom: 14, color: "#888", fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>Order Summary</div>
                {[["Subtotal", `$${cartTotal.toFixed(2)}`], ["Delivery Fee", "Free 🎉"], ["Taxes", `$${(cartTotal * 0.08).toFixed(2)}`]].map(([label, val]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 }}>
                    <span style={{ color: "#666" }}>{label}</span>
                    <span style={{ fontWeight: 600 }}>{val}</span>
                  </div>
                ))}
                <div style={{ height: 1, background: "#222", margin: "12px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700 }}>
                  <span>Total</span>
                  <span style={{ color: "#ff6b35" }}>${(cartTotal + cartTotal * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <button onClick={() => { setCart({}); setActiveTab("track"); showNotification("Order placed successfully!"); }} className="btn-press" style={{ width: "100%", background: "linear-gradient(135deg, #ff6b35, #ff3d00)", border: "none", color: "#fff", padding: "16px", borderRadius: 16, fontSize: 16, fontWeight: 700, cursor: "pointer", transition: "all 0.15s" }}>
                Place Order · ${(cartTotal + cartTotal * 0.08).toFixed(2)}
              </button>
            </>
          )}
        </div>
      )}

      {/* TRACK TAB */}
      {activeTab === "track" && (
        <div className="tab-content" style={{ padding: "52px 20px 90px" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, marginBottom: 6 }}>Order Tracking</div>
          <div style={{ color: "#555", fontSize: 13, marginBottom: 28 }}>Order #FD-2847 · Sakura Kitchen</div>

          {/* Map Placeholder */}
          <div style={{ background: "linear-gradient(135deg, #0f1e0f, #1a2e1a)", borderRadius: 20, height: 180, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28, position: "relative", overflow: "hidden", border: "1px solid #1e3a1e" }}>
            <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,107,53,0.03) 20px, rgba(255,107,53,0.03) 40px)" }} />
            <div style={{ textAlign: "center" }}>
              <HiOutlineMap size={40} style={{ marginBottom: 8, opacity: 0.7 }} />
              <div style={{ fontSize: 12, color: "#4a6a4a", fontWeight: 600 }}>Live Map Tracking</div>
              <div style={{ marginTop: 12 }}>
                <HiOutlineTruck size={24} color="#ff6b35" />
              </div>
              <div className="pulse" style={{ fontSize: 11, color: "#ff6b35", marginTop: 4, fontWeight: 600 }}>Driver is 5 mins away</div>
            </div>
          </div>

          {/* Progress */}
          <div style={{ background: "#141414", border: "1px solid #222", borderRadius: 20, padding: 22 }}>
            <div style={{ fontWeight: 700, marginBottom: 20 }}>Delivery Progress</div>
            {orderStatuses.map((status, i) => {
              const Icon = status.icon;
              return (
                <div key={i} style={{ display: "flex", gap: 16, marginBottom: i < orderStatuses.length - 1 ? 0 : 0 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 50, background: status.done ? "#ff6b35" : "#1e1e1e", border: status.done ? "none" : "2px solid #333", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", flexShrink: 0 }}>
                      {status.done ? <HiOutlineCheckCircle size={18} /> : <Icon size={18} />}
                    </div>
                    {i < orderStatuses.length - 1 && <div style={{ width: 2, height: 32, background: status.done ? "#ff6b35" : "#222", margin: "4px 0", borderRadius: 2 }} />}
                  </div>
                  <div style={{ paddingTop: 8, paddingBottom: i < orderStatuses.length - 1 ? 24 : 0 }}>
                    <div style={{ fontSize: 14, fontWeight: status.done ? 600 : 400, color: status.done ? "#f0ece4" : "#444" }}>{status.step}</div>
                    <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>{status.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PROFILE TAB */}
      {activeTab === "profile" && (
        <div className="tab-content" style={{ padding: "52px 20px 90px" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ width: 80, height: 80, borderRadius: 50, background: "linear-gradient(135deg, #ff6b35, #ff3d00)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
              <HiOutlineUser size={40} color="white" />
            </div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700 }}>Alex Johnson</div>
            <div style={{ color: "#555", fontSize: 13, marginTop: 4 }}>alex@example.com</div>
          </div>

          {[
            { icon: FiPackage, label: "Order History", sub: "12 orders" },
            { icon: HiOutlineLocationMarker, label: "Saved Addresses", sub: "3 addresses" },
            { icon: HiOutlineCreditCard, label: "Payment Methods", sub: "Visa ···4242" },
            { icon: HiOutlineHeart, label: "Favorites", sub: "8 restaurants" },
            { icon: HiOutlineBell, label: "Notifications", sub: "Enabled" },
            { icon: HiOutlineCog, label: "Settings", sub: "" },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} style={{ background: "#141414", border: "1px solid #222", borderRadius: 14, padding: "16px 18px", display: "flex", alignItems: "center", gap: 14, marginBottom: 10, cursor: "pointer" }}>
              <Icon size={20} color="#ff6b35" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
                {sub && <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>{sub}</div>}
              </div>
              <HiOutlineChevronRight size={16} color="#444" />
            </div>
          ))}
        </div>
      )}

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 420, background: "#0d0d0d", borderTop: "1px solid #1e1e1e", padding: "12px 20px 20px", display: "flex", justifyContent: "space-around" }}>
        {[
          { id: "home", icon: HiOutlineHome, label: "Home" },
          { id: "track", icon: HiOutlineTruck, label: "Track" },
          { id: "cart", icon: HiOutlineShoppingCart, label: "Cart", badge: cartCount },
          { id: "profile", icon: HiOutlineUser, label: "Profile" },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ background: "none", border: "none", color: activeTab === tab.id ? "#ff6b35" : "#444", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, position: "relative", transition: "color 0.2s" }}>
            <tab.icon size={22} />
            <div style={{ fontSize: 10, fontWeight: 600 }}>{tab.label}</div>
            {tab.badge > 0 && <div style={{ position: "absolute", top: -4, right: -4, background: "#ff6b35", color: "#fff", borderRadius: 50, width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>{tab.badge}</div>}
          </button>
        ))}
      </div>
    </div>
  );
}