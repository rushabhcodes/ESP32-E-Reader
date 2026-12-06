import { assembly } from "tscircuit";
import connection from "../assets/enclosure/display-connection.json";
import { cadAssetUrl } from "../cad-asset-url";

const modelUrl = cadAssetUrl("assets/enclosure/display-panel.glb");

/** The authored panel/flex model is relative to J2's CAD origin. Mount it
 * explicitly: assembly.screen now anchors at the cable insertion edge,
 * which would shift this already routed model by 2.15 mm. */
export const Waveshare_3_97inch_ePaper_G = () => (
  <assembly.cadassembly
    name="EPD1"
    cadModel={{
      glbUrl: modelUrl,
      modelUnitToMmScale: 1,
      positionOffset: {
        x: connection.connector.centerX,
        y: connection.connector.centerY,
        z: connection.connector.boardSurfaceZ,
      },
      rotationOffset: { x: 0, y: 0, z: connection.connector.screenCadRotationZ },
    }}
  />
);
