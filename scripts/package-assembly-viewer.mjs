/** Bundle the viewer and checksum-verified, chunked native assembly for static hosting. */
import {readFile,writeFile,readdir,copyFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),out=path.join(root,'assets/enclosure/pla');
const glb=await readFile(path.join(root,'dist/index/assembly.glb'));
const packed=gzipSync(glb,{level:9,mtime:0}).toString('base64');const chunks=[];
for(let i=0;i<packed.length;i+=2_000_000){const name=`assembly-data-${chunks.length+1}.json`;await writeFile(path.join(out,name),JSON.stringify({data:packed.slice(i,i+2_000_000)})+'\n');chunks.push(name);}
await writeFile(path.join(out,'assembly-model.json'),JSON.stringify({format:'gzip-base64-chunks',bytes:glb.length,sha256:createHash('sha256').update(glb).digest('hex'),chunks},null,2)+'\n');
await copyFile(path.join(root,'node_modules/three/LICENSE'),path.join(out,'THIRD_PARTY_NOTICES.txt'));
await copyFile(path.join(root,'viewer/assembly.html'),path.join(out,'assembly.html'));
const result=await Bun.build({entrypoints:[path.join(root,'viewer/assembly.js')],target:'browser',format:'esm',minify:true});
if(!result.success)throw new Error(result.logs.join('\n'));
await writeFile(path.join(out,'assembly-viewer.js'),Buffer.from(await result.outputs[0].arrayBuffer()).toString().replace(/[ \t]+$/gm, ""));
console.log(`Packaged native assembly (${glb.length} bytes) in ${chunks.length} safe source chunks and bundled viewer.`);

await copyFile(path.join(root,'viewer/fit-simulation.html'),path.join(out,'fit-simulation.html'));
const fit=await Bun.build({entrypoints:[path.join(root,'viewer/fit-simulation.js')],target:'browser',format:'esm',minify:true});
if(!fit.success)throw new Error(fit.logs.join('\n'));
await writeFile(path.join(out,'fit-simulation.js'),Buffer.from(await fit.outputs[0].arrayBuffer()).toString().replace(/[ \t]+$/gm, ""));
console.log('Bundled the supplier-model fit simulation viewer.');
