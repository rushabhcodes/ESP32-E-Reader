/**
 * ESP32 E-Reader Rev. B
 *
 * Device assembly; board circuitry and layout live in reader-board.tsx.
 */
import design from "./assets/enclosure/pla/design.json";
import { assembly } from "tscircuit";
import { SparkFun_PRT_13855 } from "./imports/SparkFun_PRT_13855";
import { Waveshare_3_97inch_ePaper_G } from "./imports/Waveshare_3_97inch_ePaper_G";
import { EReaderBoard } from "./reader-board";
import { cadAssetUrl } from "./cad-asset-url";

const sideControlsUrl = cadAssetUrl("assets/enclosure/pla/side-controls.glb");
const navigationRockersUrl = cadAssetUrl("assets/enclosure/pla/navigation-rockers.glb");
const antennaEnvelopeUrl = cadAssetUrl("assets/enclosure/antenna-envelope-DO-NOT-PRINT.glb");
const batteryLinerUrl = cadAssetUrl("assets/enclosure/battery-liner-DO-NOT-PRINT.glb");
const batteryAdhesiveUrl = cadAssetUrl("assets/enclosure/battery-adhesive-DO-NOT-PRINT.glb");
const frontChassisUrl = cadAssetUrl("assets/enclosure/pla/front-bezel.glb");
const displayCushioningUrl = cadAssetUrl("assets/enclosure/pla/screen-padding.glb");
const rearCoverUrl = cadAssetUrl("assets/enclosure/pla/rear-shell.glb");
const carrierUrl = cadAssetUrl("assets/enclosure/pla/display-carrier.glb");

export default function ESP32EReader() {
	return (
		<assembly.device name="ESP32_E_READER">
			<EReaderBoard />
			<assembly.cadassembly name="navigation_rockers" cadModel={{glbUrl:navigationRockersUrl,modelUnitToMmScale:1}} />
			<assembly.cadassembly name="side_controls" cadModel={{glbUrl:sideControlsUrl,modelUnitToMmScale:1}} />
			<Waveshare_3_97inch_ePaper_G />
			<SparkFun_PRT_13855 />
			<assembly.cadassembly
				name="wifi_antenna_envelope"
				cadModel={{ glbUrl: antennaEnvelopeUrl, modelUnitToMmScale: 1, positionOffset:{x:design.antenna_offset_mm[0],y:design.antenna_offset_mm[1],z:design.antenna_offset_mm[2]} }}
			/>
			<assembly.cadassembly
				name="front_chassis"
				cadModel={{
					glbUrl: frontChassisUrl,
					modelUnitToMmScale: 1,
				}}
			/>
			<assembly.cadassembly name="display_carrier" cadModel={{ glbUrl: carrierUrl, modelUnitToMmScale: 1 }} />
			<assembly.cadassembly
				name="display_cushioning"
				cadModel={{ glbUrl: displayCushioningUrl, modelUnitToMmScale: 1 }}
			/>
			<assembly.cadassembly
				name="battery_liner"
				cadModel={{ glbUrl: batteryLinerUrl, modelUnitToMmScale: 1, positionOffset:{x:design.battery_offset_mm[0],y:design.battery_offset_mm[1],z:design.battery_offset_mm[2]} }}
			/>
			<assembly.cadassembly
				name="battery_adhesive"
				cadModel={{ glbUrl: batteryAdhesiveUrl, modelUnitToMmScale: 1, positionOffset:{x:design.battery_offset_mm[0],y:design.battery_offset_mm[1],z:design.battery_offset_mm[2]} }}
			/>

			<assembly.cadassembly
				name="rear_cover"
				cadModel={{
					glbUrl: rearCoverUrl,
					modelUnitToMmScale: 1,
				}}
			/>
		</assembly.device>
	);
}
