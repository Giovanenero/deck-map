import DeckGL from "@deck.gl/react";
import { ScatterplotLayer } from "@deck.gl/layers";
import { Map } from "react-map-gl/maplibre";

import { BrushingExtension } from "@deck.gl/extensions";

const INITIAL_VIEW_STATE = {
  longitude: -46.6333,
  latitude: -23.5505,
  zoom: 10,
  pitch: 60,   // inclinação da câmera
  bearing: 20, // rotação do mapa
};

export default function App() {
  const layer = new ScatterplotLayer({
    id: "points",
    data: [
      { position: [-46.6333, -23.5505], size: 100 },
      { position: [-46.64, -23.55], size: 150 },
    ],
    getPosition: d => d.position,
    getRadius: d => d.size,
    getFillColor: [255, 0, 0],

  });

  return (  
    <DeckGL 
      controller={true} //permite zooms
      initialViewState={INITIAL_VIEW_STATE}
      layers={[layer]}
      style={{ width: "100vw", height: "100vh", overflow: 'hidden'}}
    >
      <Map mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json" />
    </DeckGL>
  );
}
