import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import logoKeinText from '../../assets/logo_keintext.png';
// lokal aus dem leaflet-Paket statt von cdnjs: keine externe Anfrage
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const customIcon = new L.Icon({
    iconUrl: logoKeinText,
    iconSize: [51, 51],
    iconAnchor: [25, 51], // Center horizontally and align bottom anchor
    popupAnchor: [0, -51], // Align popup above the icon
    shadowUrl: markerShadow,
    shadowSize: [41, 41]
});

function LeafletMap() {
  const position = [48.52977, 9.3471];

  return (
    <MapContainer center={position} zoom={16} id="map" scrollWheelZoom={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position} icon={customIcon}>
        <Popup>
          <b>Schachverein Dettingen/Erms e.V.</b>
          <br />
          Altes Rathaus (Großer Versammlungsraum)
        </Popup>
      </Marker>
    </MapContainer>
  );
}

export default LeafletMap;
