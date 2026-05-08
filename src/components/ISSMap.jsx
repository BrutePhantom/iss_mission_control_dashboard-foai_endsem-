import { useEffect } from "react";
import { MapContainer, Marker, Polyline, Popup, TileLayer, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";
import { formatFullDateTime } from "../utils/formatTime.js";

const issIcon = L.divIcon({
  className: "iss-marker",
  html: "<div class='iss-marker-core'>ISS</div>",
  iconSize: [54, 54],
  iconAnchor: [27, 27]
});

function MapAutoCenter({ position }) {
  const map = useMap();

  useEffect(() => {
    if (!position) {
      return;
    }

    // Whenever a new ISS position arrives, gently pan the map to that point.
    map.flyTo([position.lat, position.lng], map.getZoom(), {
      animate: true,
      duration: 1.2
    });
  }, [map, position]);

  return null;
}

function ISSMap({ currentPosition, positions, speed }) {
  const pathPositions = positions.map((point) => [point.lat, point.lng]);
  const mapCenter = currentPosition
    ? [currentPosition.lat, currentPosition.lng]
    : [0, 0];

  return (
    <section className="panel map-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Live orbital map</p>
          <h2>ISS Position</h2>
        </div>
        <span className="panel-badge">{positions.length} points</span>
      </div>

      <div className="map-shell">
        <MapContainer center={mapCenter} zoom={3} scrollWheelZoom className="iss-map">
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {currentPosition && (
            <>
              <MapAutoCenter position={currentPosition} />
              <Marker
                position={[currentPosition.lat, currentPosition.lng]}
                icon={issIcon}
              >
                <Tooltip direction="top" offset={[0, -22]} opacity={1}>
                  ISS live position
                </Tooltip>
                <Popup>
                  <strong>International Space Station</strong>
                  <br />
                  Latitude: {currentPosition.lat.toFixed(4)}
                  <br />
                  Longitude: {currentPosition.lng.toFixed(4)}
                  <br />
                  Speed: {speed ? Math.round(speed).toLocaleString() : "Calculating"} km/h
                  <br />
                  Time: {formatFullDateTime(currentPosition.timestamp)}
                </Popup>
              </Marker>
            </>
          )}

          {pathPositions.length > 1 && (
            <Polyline positions={pathPositions} pathOptions={{ color: "#f28c38", weight: 4 }} />
          )}
        </MapContainer>
      </div>
    </section>
  );
}

export default ISSMap;
