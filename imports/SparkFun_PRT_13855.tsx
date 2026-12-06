import design from "../assets/enclosure/pla/design.json";
import { assembly } from "tscircuit";
import { cadAssetUrl } from "../cad-asset-url";

const packUrl = cadAssetUrl("assets/enclosure/battery-pack.glb");
const leadsUrl = cadAssetUrl("assets/enclosure/pla/battery-leads.glb");
const plugUrl = cadAssetUrl("assets/enclosure/battery-plug.glb");

/** External pack and installed harness; BT1 is the separately assembled header. */
export function SparkFun_PRT_13855() {
	return <>
		<assembly.cadassembly name="battery_pack" cadModel={{ glbUrl: packUrl, modelUnitToMmScale: 1, positionOffset: {x:design.battery_offset_mm[0],y:design.battery_offset_mm[1],z:design.battery_offset_mm[2]} }} />
		<assembly.cadassembly name="battery_leads" cadModel={{ glbUrl: leadsUrl, modelUnitToMmScale: 1 }} />
		<assembly.cadassembly name="battery_plug" cadModel={{ glbUrl: plugUrl, modelUnitToMmScale: 1 }} />
	</>;
}
