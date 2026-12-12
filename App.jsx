
import { useState } from "react";
import "./App.css";

const destinations = [
  {
    id: 1, name: "Bali, Indonesia", country: "Indonesia",
    category: "Beach", price: 35000, days: 5, emoji: "🌴",
    image: "photo-1537996194471-e657df975ab4",
    description: "Discover tropical beaches, beautiful temples, green rice terraces and unforgettable sunsets."
  },
  {
    id: 2, name: "Swiss Alps", country: "Switzerland",
    category: "Mountains", price: 85000, days: 7, emoji: "🏔️",
    image: "photo-1531366936337-7c912a4589a7",
    description: "Explore snowy peaks, peaceful lakes, scenic train rides and charming mountain villages."
  },
  {
    id: 3, name: "Paris, France", country: "France",
    category: "City", price: 95000, days: 5, emoji: "🗼",
    image: "photo-1502602898657-3e91760cbb34",
    description: "Experience iconic landmarks, romantic streets, art museums and wonderful French cuisine."
  },
  {
    id: 4, name: "Kyoto, Japan", country: "Japan",
    category: "Culture", price: 90000, days: 6, emoji: "⛩️",
    image: "photo-1493976040374-85c8e12f0c0e",
    description: "Visit traditional temples, bamboo forests, beautiful gardens and historic streets."
  },
  {
    id: 5, name: "Manali, India", country: "India",
    category: "Mountains", price: 12000, days: 4, emoji: "🏞️",
    image: "photo-1626621341517-bbf3d9990a23",
    description: "Enjoy mountain views, pine forests, local cafes and adventurous Himalayan escapes."
  },
  {
    id: 6, name: "Maldives", country: "Maldives",
    category: "Beach", price: 55000, days: 4, emoji: "🐚",
    image: "photo-1514282401047-d79a71a590e8",
    description: "Relax on white sandy beaches and enjoy crystal-clear turquoise water."
  },
  {
    id: 7, name: "Dubai, UAE", country: "UAE",
    category: "City", price: 45000, days: 4, emoji: "🌆",
    image: "photo-1512453979798-5ea266f8880c",
    description: "Discover spectacular architecture, desert adventures and vibrant city life."
  },
  {
    id: 8, name: "Santorini, Greece", country: "Greece",
    category: "Beach", price: 100000, days: 6, emoji: "🌅",
    image: "photo-1533105079780-92b9be482077",
    description: "Explore whitewashed villages, blue domes and breathtaking Mediterranean sunsets."
  }
];

const imageUrl = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

function App() {
  const [page, setPage] = useState("Home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [bucket, setBucket] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState("");

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const goTo = (nextPage) => {
    setPage(nextPage);
    setSearch("");
    setCategory("All");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addBucket = (id) => {
    if (bucket.includes(id)) {
      notify("Already in your Bucket List!");
      return;
    }
    setBucket((prev) => [...prev, id]);
    notify("Added to your Bucket List!");
  };

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist((prev) => prev.filter((item) => item !== id));
      notify("Removed from Wishlist");
    } else {
      setWishlist((prev) => [...prev, id]);
      notify("Added to Wishlist!");
    }
  };

  const filtered = destinations.filter((d) => {
    const matchesSearch = `${d.name} ${d.country}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || d.category === category;

    const matchesPage =
      page === "Bucket List"
        ? bucket.includes(d.id)
        : page === "Wishlist"
          ? wishlist.includes(d.id)
          : true;

    return matchesSearch && matchesCategory && matchesPage;
  });

  return (
    <div className="app">
      <header className="navbar">
        <button className="brand" onClick={() => goTo("Home")}>
          <span className="brand-icon">✈</span>
          <span>Wander<span className="brand-accent">List</span></span>
        </button>

        <nav className="nav-links">
          {["Home", "Explore", "Bucket List", "Wishlist", "About"].map((item) => (
            <button
              key={item}
              className={page === item ? "nav-link active" : "nav-link"}
              onClick={() => goTo(item)}
            >
              {item}
              {item === "Bucket List" && bucket.length > 0 && (
                <span className="nav-count">{bucket.length}</span>
              )}
            </button>
          ))}
        </nav>

        <button className="nav-cta" onClick={() => goTo("Explore")}>
          Plan a trip ↗
        </button>
      </header>

      {page === "Home" && (
        <>
          <section className="hero">
            <img
              className="hero-image"
              src={imageUrl("photo-1464822759023-fed622ff2c3b")}
              alt="Beautiful mountain landscape"
            />
            <div className="hero-overlay" />
            <div className="hero-content">
              <div className="eyebrow">
                <span /> YOUR NEXT CHAPTER STARTS HERE
              </div>

              <h1>The world is big.<br />Your dreams are <em>bigger.</em></h1>

              <p>
                Collect places, plan adventures, and turn your someday
                destinations into unforgettable memories.
              </p>

              <div className="hero-actions">
                <button className="primary-btn" onClick={() => goTo("Explore")}>
                  Explore destinations ↗
                </button>
                <button className="outline-btn" onClick={() => goTo("Bucket List")}>
                  My bucket list ♡
                </button>
              </div>

              <div className="hero-note">✦ YOUR JOURNEY, YOUR RULES</div>
            </div>

            <div className="hero-bottom">
              <span>✳ MADE FOR THE CURIOUS</span>
              <span>08 DESTINATIONS TO DREAM ABOUT</span>
            </div>
          </section>

          <section className="intro section-wrap">
            <div>
              <p className="section-kicker">LIFE IS SHORT. TRAVEL OFTEN.</p>
              <h2>Your next great story<br />is <em>out there.</em></h2>
            </div>
            <p className="intro-copy">
              From peaceful beaches to lively cities, discover places that
              make you feel alive. Save your favourites and build a bucket
              list that feels like you.
            </p>
          </section>
        </>
      )}

      {page === "About" && (
        <section className="about-page section-wrap">
          <p className="section-kicker">OUR LITTLE IDEA</p>
          <h1>Made for people who<br />dream <em>beyond borders.</em></h1>
          <p>
            Travel Bucket List is your personal space to discover destinations,
            save places you love, and keep all your travel dreams together.
            Start small, dream big, and make your someday happen.
          </p>
          <button className="primary-btn" onClick={() => goTo("Explore")}>
            Find your next adventure ↗
          </button>
        </section>
      )}

      {page !== "About" && (
        <section className="destinations-section section-wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">
                {page === "Bucket List"
                  ? "YOUR FUTURE ADVENTURES"
                  : page === "Wishlist"
                    ? "PLACES YOU LOVE"
                    : "FIND YOUR NEXT ESCAPE"}
              </p>

              <h2>
                {page === "Bucket List"
                  ? <>Your bucket <em>list.</em></>
                  : page === "Wishlist"
                    ? <>Your <em>wishlist.</em></>
                    : page === "Explore"
                      ? <>Explore the <em>world.</em></>
                      : <>Places worth <em>dreaming of.</em></>}
              </h2>
            </div>

            <span className="destination-total">
              {filtered.length.toString().padStart(2, "0")} PLACES
            </span>
          </div>

          <div className="filters">
            <div className="search-box">
              <span>⌕</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search destinations..."
                aria-label="Search destinations"
              />
            </div>

            <div className="category-filters">
              {["All", "Beach", "Mountains", "City", "Culture"].map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={category === c ? "filter-chip selected" : "filter-chip"}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div>🧭</div>
              <h3>No destinations found</h3>
              <p>Try another search, or explore more places.</p>
              <button
                className="primary-btn"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  if (page !== "Explore") goTo("Explore");
                }}
              >
                Explore destinations
              </button>
            </div>
          ) : (
            <div className="destination-grid">
              {filtered.map((d, index) => (
                <article className="destination-card" key={d.id}>
                  <div className="card-image-wrap">
                    <img src={imageUrl(d.image)} alt={d.name} loading="lazy" />
                    <span className="card-category">{d.category}</span>

                    <button
                      className={wishlist.includes(d.id) ? "heart-btn saved" : "heart-btn"}
                      onClick={() => toggleWishlist(d.id)}
                      aria-label="Toggle wishlist"
                    >
                      {wishlist.includes(d.id) ? "♥" : "♡"}
                    </button>

                    <span className="card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="card-body">
                    <p className="card-country">{d.emoji} &nbsp; {d.country}</p>
                    <h3>{d.name}</h3>
                    <p className="card-description">{d.description}</p>

                    <div className="card-meta">
                      <span>◷ {d.days} days</span>
                      <span>
                        From <strong>₹{d.price.toLocaleString("en-IN")}</strong>
                      </span>
                    </div>

                    <div className="card-actions">
                      <button className="details-btn" onClick={() => setSelected(d)}>
                        View details ↗
                      </button>
                      <button
                        className={bucket.includes(d.id) ? "add-btn added" : "add-btn"}
                        onClick={() => addBucket(d.id)}
                      >
                        {bucket.includes(d.id) ? "✓ Added" : "+ Bucket"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {page === "Home" && (
            <div className="view-all-row">
              <button className="view-all-btn" onClick={() => goTo("Explore")}>
                View all destinations ↗
              </button>
            </div>
          )}
        </section>
      )}

      {page !== "Home" && page !== "About" && (
        <section className="stats-strip section-wrap">
          <div><strong>{destinations.length}</strong><span>DESTINATIONS</span></div>
          <div><strong>{bucket.length}</strong><span>BUCKET LIST</span></div>
          <div><strong>{wishlist.length}</strong><span>WISHLIST SAVES</span></div>
        </section>
      )}

      <footer className="footer">
        <button className="brand footer-brand" onClick={() => goTo("Home")}>
          <span className="brand-icon">✈</span>
          <span>Wander<span className="brand-accent">List</span></span>
        </button>
        <p>Collect moments. Not things.</p>
        <span>© 2026 TRAVEL BUCKET LIST</span>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            <img src={imageUrl(selected.image)} alt={selected.name} />

            <div className="modal-content">
              <p className="section-kicker">
                {selected.category} · {selected.country}
              </p>
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>

              <div className="modal-facts">
                <span>◷ {selected.days} days recommended</span>
                <strong>From ₹{selected.price.toLocaleString("en-IN")}</strong>
              </div>

              <button
                className="primary-btn"
                onClick={() => {
                  addBucket(selected.id);
                  setSelected(null);
                }}
              >
                + Add to my Bucket List
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
q