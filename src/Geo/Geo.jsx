import React, { useCallback, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON, CircleMarker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const GeoJSONMap = ({
  geoJsonData,
  sensorsData,
  onSensorClick,
  selectedSensorId
}) => {
  const mapRef = useRef();

  // Стиль для участков (полигонов)
  const polygonStyle = {
    fillColor: '#4CAF50',
    weight: 1,
    opacity: 1,
    color: 'white',
    fillOpacity: 0.7,
  };

  // Стиль для датчиков (кругов)
  const getSensorStyle = (spotNumber) => {
    const isSelected = spotNumber === selectedSensorId;
    return {
      radius: isSelected ? 8 : 6,
      fillColor: isSelected ? '#FF5722' : '#2196F3',
      color: '#fff',
      weight: 1,
      opacity: 1,
      fillOpacity: 0.8,
    };
  };

  const onEachFeature = useCallback((feature, layer) => {
    if (feature.properties) {
      layer.bindPopup(`<h3>${feature.properties.name}</h3>`);
    }
  }, []);

  // Эффект для центрирования карты
  useEffect(() => {
    if (mapRef.current && geoJsonData) {
      const map = mapRef.current;
      const bounds = L.geoJSON(geoJsonData).getBounds();
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [geoJsonData]);

  return (
    <MapContainer
      ref={mapRef}
      center={[54.9078, 34.997]}
      zoom={15}
      style={{ height: '100%', width: '100%' }}
      whenCreated={(map) => { mapRef.current = map; }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {/* Отображение участков */}
      <GeoJSON
        data={geoJsonData}
        style={polygonStyle}
        onEachFeature={onEachFeature}
      />

      {/* Отображение датчиков как круглых точек */}
      {sensorsData?.features.map(sensor => {
        const [lng, lat] = sensor.geometry.coordinates;
        return (
          <CircleMarker
            key={sensor.properties.spot_number}
            center={[lat, lng]}
            {...getSensorStyle(sensor.properties.spot_number)}
            eventHandlers={{
              click: () => onSensorClick(sensor.properties.spot_id),
              mouseover: (e) => e.target.openPopup(),
              mouseout: (e) => e.target.closePopup(),
            }}
          >
            <Popup>
              <div style={{ fontSize: '12px' }}>
                {sensor.properties.spot_number}
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
};

export default GeoJSONMap;