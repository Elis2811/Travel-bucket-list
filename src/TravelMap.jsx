
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./TravelMap.css";

 
const locations = {
  Bali: [-8.4095, 115.1889],
  "Swiss Alps": [46.8182, 8.2275],
  Paris: [48.8566, 2.3522],
  Kyoto: [35.0116, 135.7681],
  Manali: [32.2396, 77.1887],
  Maldives: [3.2028, 73.2207],
  Dubai: [25.2048, 55.2708],
  Santorini: [36.3932, 25.4615],
  Jaipur: [26.9124, 75.7873],
  Mumbai: [19.076, 72.8777],
  Rome: [41.9028, 12.4964],
  Tokyo: [35.6762, 139.6503],
  London: [51.5072, -0.1276],
  "New York": [40.7128, -74.006],
  Iceland: [64.9631, -19.0208],
  Agra: [27.1767, 78.0081],
  Goa: [15.2993, 74.124],
  Ahmedabad: [23.0225, 72.5714],
  Singapore: [1.3521, 103.8198],
  Istanbul: [41.0082, 28.9784],
};


export default function TravelMap({ destinations = [], onSelect }) {
  return (
    <section className="travel-map-section">
      <div className="travel-map-heading">
        <p className="eyebrow">EXPLORE THE WORLD</p>
        <h2>Your Travel Map ✈️</h2>
        <p>Select a marker to explore a destination.</p>
      </div>

      <div className="travel-map">
        <MapContainer
          center={[25, 15]}
          zoom={2}
          minZoom={2}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {destinations.map((destination) => {
            const position = locations[destination.name];
            if (!position) return null;

            return (
              <Marker
                key={destination.id || destination._id || destination.name}
                position={position}
                icon={L.divIcon({
                  className: "wander-map-marker",
                  html: "<span>✈</span>",
                  iconSize: [34, 34],
                  iconAnchor: [17, 17],
                })}
              >
                <Popup>
                  <strong>{destination.name}</strong>
                  <p>{destination.country}</p>
                  <button
                    type="button"
                    onClick={() => onSelect?.(destination)}
                  >
                    View Details
                  </button>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      <p className="map-note">
        Destination locations are approximate.
      </p>
    </section>
  );
}
