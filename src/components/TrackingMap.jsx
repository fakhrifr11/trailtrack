import { MapContainer, TileLayer, Polyline, CircleMarker, useMap } from "react-leaflet";
import { useEffect } from "react";

function Recenter({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, map.getZoom() < 15 ? 16 : map.getZoom());
  }, [position]);
  return null;
}

export default function TrackingMap({ points, height = 420 }) {
  const positions = points.map((p) => [p.lat, p.lng]);
  const current = positions.length ? positions[positions.length - 1] : [ -6.9175, 107.6191 ]; // Bandung fallback

  return (
    <div
      style={{
        height,
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid rgba(132,169,140,0.25)",
      }}
    >
      <MapContainer
        center={current}
        zoom={16}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains="abcd"
          maxZoom={20}
        />
        {positions.length > 1 && (
          <Polyline positions={positions} pathOptions={{ color: "#e3b23c", weight: 4 }} />
        )}
        {positions.length > 0 && (
          <CircleMarker
            center={current}
            radius={7}
            pathOptions={{ color: "#e3b23c", fillColor: "#e3b23c", fillOpacity: 1 }}
          />
        )}
        <Recenter position={positions.length ? current : null} />
      </MapContainer>
    </div>
  );
}
