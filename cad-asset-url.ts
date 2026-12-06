import source from "./cad-asset-source.json";

/** Use immutable public model URLs when the circuit is embedded on another host. */
export function cadAssetUrl(projectPath: string): string {
  return `https://raw.githubusercontent.com/${source.repository}/${source.commit}/${projectPath}`;
}

/** Keep the native assembly exporter independent of network access. */
export function localCadAssetPath(url: string): string | null {
  if (url.startsWith("./assets/")) return url.slice(2);
  const prefix = `https://raw.githubusercontent.com/${source.repository}/`;
  if (!url.startsWith(prefix)) return null;
  const path = url.slice(prefix.length).split("/").slice(1).join("/");
  return path.startsWith("assets/") ? path : null;
}
