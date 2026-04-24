import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";

const GEO_URL = "https://unpkg.com/world-atlas@2/countries-110m.json";

const pricesByNumericId = {
  818: { currency: "EGP", price: 450 },
  840: { currency: "USD", price: 19.99 },
  276: { currency: "EUR", price: 17.5 },
  826: { currency: "GBP", price: 15.0 },    
  
};

function formatPrice(entry) {
  if (!entry) return "No price set";
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: entry.currency,
  }).format(entry.price);
}

export default function WorldMap() {
  const [selected, setSelected] = useState(null);
  const [pos, setPos] = useState({ coordinates: [0, 0], zoom: 1 });

  return (
    <div className="map-container">
      <ComposableMap projection="geoMercator">
        <ZoomableGroup zoom={pos.zoom} center={pos.coordinates} onMoveEnd={setPos}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const id = Number(geo.id);
                const entry = pricesByNumericId[id];

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() =>
                      setSelected({
                        name: geo.properties.name,
                        price: formatPrice(entry),
                      })
                    }
                    style={{
                      default: {
                        fill: entry ? "#6366f1" : "#e5e7eb",
                        outline: "none",
                      },
                      hover: {
                        fill: "#4f46e5",
                        outline: "none",
                      },
                      pressed: {
                        fill: "#3730a3",
                        outline: "none",
                      },
                    }}
                    stroke="#fff"
                    strokeWidth={0.3}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      <div className="info-card">
        <h3>Country Price</h3>
        <p><b>Name:</b> {selected?.name || "-"}</p>
        <p><b>Price:</b> {selected?.price || "-"}</p>
      </div>
    </div>
  );
}
