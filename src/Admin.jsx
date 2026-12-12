
import { useEffect, useState } from "react";
import "./Admin.css";

const API_URL = "http://127.0.0.1:5000/api";

function Admin() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [section, setSection] = useState("destinations");
  const [destinations, setDestinations] = useState([]);
  const [bucket, setBucket] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState("");
  const [form, setForm] = useState({
    name: "",
    country: "",
    category: "City",
    price: 0,
    days: 1,
    emoji: "🌍",
    image: "",
    description: "",
    bestTime: "",
    tip: ""
  });

  async function login(event) {
    event.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed.");
      }

      setToken(data.token);
      setPassword("");
      setMessage("Login successful!");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function request(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        ...options.headers
      }
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Request failed.");
    }

    return data;
  }

  async function loadDestinations() {
    const data = await request("/destinations");
    setDestinations(data.data || []);
  }

  async function loadBucket() {
    const data = await request("/admin/bucket-list");
    setBucket(data.data || []);
  }

  async function loadWishlist() {
    const data = await request("/admin/wishlist");
    setWishlist(data.data || []);
  }

  async function loadSection() {
    try {
      if (section === "destinations") await loadDestinations();
      if (section === "bucket") await loadBucket();
      if (section === "wishlist") await loadWishlist();
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    if (token) loadSection();
  }, [token, section]);

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: ["price", "days"].includes(name)
        ? Number(value)
        : value
    }));
  }

  function resetForm() {
    setEditingId("");
    setForm({
      name: "",
      country: "",
      category: "City",
      price: 0,
      days: 1,
      emoji: "🌍",
      image: "",
      description: "",
      bestTime: "",
      tip: ""
    });
  }

  function editDestination(destination) {
    setEditingId(destination._id);
    setForm({
      name: destination.name || "",
      country: destination.country || "",
      category: destination.category || "City",
      price: destination.price || 0,
      days: destination.days || 1,
      emoji: destination.emoji || "🌍",
      image: destination.image || "",
      description: destination.description || "",
      bestTime: destination.bestTime || "",
      tip: destination.tip || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveDestination(event) {
    event.preventDefault();
    setMessage("");

    try {
      const editing = Boolean(editingId);
      const path = editing
        ? `/admin/destinations/${editingId}`
        : "/admin/destinations";

      await request(path, {
        method: editing ? "PUT" : "POST",
        body: JSON.stringify(form)
      });

      setMessage(
        editing
          ? "Destination updated successfully."
          : "Destination added successfully."
      );

      resetForm();
      await loadDestinations();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteDestination(id) {
    if (!window.confirm("Delete this destination? Its saved Bucket List and Wishlist entries will also be deleted.")) return;

    try {
      await request(`/admin/destinations/${id}`, {
        method: "DELETE"
      });

      setMessage("Destination deleted.");
      await loadDestinations();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteListItem(type, id) {
    if (!window.confirm("Delete this saved entry?")) return;

    try {
      await request(`/admin/${type}/${id}`, {
        method: "DELETE"
      });

      setMessage("Entry deleted.");

      if (type === "bucket-list") await loadBucket();
      if (type === "wishlist") await loadWishlist();
    } catch (error) {
      setMessage(error.message);
    }
  }

 if (!token) {
  return (
    <main className="admin-page">
      <button
        type="button"
        className="admin-home-btn"
        onClick={() => {
          window.location.href = "/";
        }}
      >
        ← Back to Home
      </button>

      <form className="admin-login" onSubmit={login}>
          <p className="admin-eyebrow">TRAVEL BUCKET LIST</p>
          <h1>Admin Login</h1>
          <p>Sign in to manage your travel destinations.</p>

          <label>Username</label>
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
            autoComplete="username"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
          />

          <button className="admin-primary" type="submit">
            Login
          </button>

          {message && <p className="admin-message">{message}</p>}
        </form>
      </main>
    );
  }

  return (
  <main className="admin-page">
    <button
      type="button"
      className="admin-home-btn"
      onClick={() => {
        window.location.href = "/";
      }}
    >
      ← Back to Home
    </button>

    <header className="admin-header">
        <div>
          <p className="admin-eyebrow">TRAVEL BUCKET LIST CONTROL PANEL</p>
          <h1>Admin Dashboard</h1>
        </div>

        <button
          className="admin-secondary"
          onClick={() => {
            setToken("");
            setMessage("");
            resetForm();
          }}
        >
          Logout
        </button>
      </header>

      <nav className="admin-tabs">
        <button onClick={() => setSection("destinations")}>
          Destinations
        </button>
        <button onClick={() => setSection("bucket")}>
          Bucket List
        </button>
        <button onClick={() => setSection("wishlist")}>
          Wishlist
        </button>
      </nav>

      {message && <p className="admin-message">{message}</p>}

      {section === "destinations" && (
        <>
          <form className="admin-form" onSubmit={saveDestination}>
            <h2>{editingId ? "Edit Destination" : "Add Destination"}</h2>

            <div className="admin-form-grid">
              <label>
                Destination Name *
                <input name="name" value={form.name} onChange={updateField} required />
              </label>

              <label>
                Country
                <input name="country" value={form.country} onChange={updateField} />
              </label>

              <label>
                Category
                <select name="category" value={form.category} onChange={updateField}>
                  <option>Beach</option>
                  <option>Mountains</option>
                  <option>City</option>
                  <option>Culture</option>
                  <option>Nature</option>
                </select>
              </label>

              <label>
                Price (₹)
                <input type="number" min="0" name="price" value={form.price} onChange={updateField} />
              </label>

              <label>
                Days
                <input type="number" min="1" name="days" value={form.days} onChange={updateField} />
              </label>

              <label>
                Emoji
                <input name="emoji" value={form.emoji} onChange={updateField} />
              </label>

              <label className="admin-full">
                Image URL or Unsplash photo ID
                <input name="image" value={form.image} onChange={updateField} placeholder="https://... or photo-..." />
              </label>

              <label className="admin-full">
                Description
                <textarea name="description" value={form.description} onChange={updateField} />
              </label>

              <label>
                Best time to visit
                <input name="bestTime" value={form.bestTime} onChange={updateField} />
              </label>

              <label>
                Travel tip
                <input name="tip" value={form.tip} onChange={updateField} />
              </label>
            </div>

            <div className="admin-actions">
              <button className="admin-primary" type="submit">
                {editingId ? "Save Changes" : "Add Destination"}
              </button>

              {editingId && (
                <button type="button" className="admin-secondary" onClick={resetForm}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          <h2>Saved Destinations ({destinations.length})</h2>

          <div className="admin-list">
            {destinations.map((destination) => (
              <article className="admin-item" key={destination._id}>
                <div>
                  <h3>{destination.emoji} {destination.name}</h3>
                  <p>{destination.country} · {destination.category}</p>
                  <p>₹{Number(destination.price || 0).toLocaleString("en-IN")} · {destination.days} days</p>
                </div>

                <div className="admin-actions">
                  <button className="admin-secondary" onClick={() => editDestination(destination)}>
                    Edit
                  </button>
                  <button className="admin-danger" onClick={() => deleteDestination(destination._id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {section === "bucket" && (
        <>
          <h2>Bucket List Entries ({bucket.length})</h2>
          <div className="admin-list">
            {bucket.map((item) => (
              <article className="admin-item" key={item._id}>
                <div>
                  <h3>{item.destinationName}</h3>
                  <p>Saved: {new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
                <button className="admin-danger" onClick={() => deleteListItem("bucket-list", item._id)}>
                  Delete
                </button>
              </article>
            ))}
          </div>
        </>
      )}

      {section === "wishlist" && (
        <>
          <h2>Wishlist Entries ({wishlist.length})</h2>
          <div className="admin-list">
            {wishlist.map((item) => (
              <article className="admin-item" key={item._id}>
                <div>
                  <h3>{item.destinationName}</h3>
                  <p>Saved: {new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
                <button className="admin-danger" onClick={() => deleteListItem("wishlist", item._id)}>
                  Delete
                </button>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default Admin;
