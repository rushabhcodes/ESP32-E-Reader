import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
const host=document.querySelector('#canvas'),status=document.querySelector('#status');
const definitions=[
 {id:'bezel',label:'Front bezel',color:'#b8ad99',shift:-40},
 {id:'side-controls',label:'Side keys & slider cap',color:'#ac5b34',shift:55},
 {id:'keys',label:'Solid rocker buttons',color:'#ac5b34',shift:-29},
 {id:'display',label:'Screen & padding',color:'#c9c8b7',shift:-19},
 {id:'carrier',label:'Screen / PCB carrier',color:'#526260',shift:-5},
 {id:'board',label:'PCB & components',color:'#3e7048',shift:12},
 {id:'battery',label:'Battery & harness',color:'#a6aaad',shift:40},
 {id:'rear',label:'Rear shell & antenna',color:'#738886',shift:70},
];
function category(name){
 if(name==='front_chassis')return 'bezel';
 if(name==='navigation_rockers')return 'keys';
 if(name==='side_controls')return 'side-controls';
 if(['EPD1','display_cushioning'].includes(name))return 'display';
 if(name==='display_carrier')return 'carrier';
 if(name.startsWith('battery_'))return 'battery';
 if(['rear_cover','wifi_antenna_envelope'].includes(name))return 'rear';
 return 'board';
}
let scene,renderer,camera,controls,model;const parts=[];
function render(){if(model)renderer.render(scene,camera);}
function resize(){const {width,height}=host.getBoundingClientRect();renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();render();}
function reset(){camera.position.set(-190,-260,205);controls.target.set(0,12,7);controls.update();render();}
function separate(value){
 for(const part of parts)part.object.position.y=part.y+part.definition.shift*value;
 document.querySelector('#explode').value=String(Math.round(value*100));document.querySelector('#amount').value=Math.round(value*100)+'%';
 document.querySelector('#assembled').setAttribute('aria-pressed',String(value===0));document.querySelector('#exploded').setAttribute('aria-pressed',String(value===1));
 host.dataset.separation=String(value);render();
}
async function load(){
 scene=new THREE.Scene();scene.background=new THREE.Color('#e8ece5');
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;host.append(renderer.domElement);
 camera=new THREE.PerspectiveCamera(34,1,.1,2000);camera.up.set(0,0,1);controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.minDistance=80;controls.maxDistance=750;reset();
 scene.add(new THREE.HemisphereLight(0xffffff,0x6c786b,2.5));for(const [pos,power] of [[[-120,-190,180],3],[[140,80,30],2],[[-50,120,-90],1.5]]){const light=new THREE.DirectionalLight(0xffffff,power);light.position.set(...pos);scene.add(light);}
 const manifest=await fetch('assembly-model.json').then(check).then(r=>r.json());
 const chunks=await Promise.all(manifest.chunks.map(name=>fetch(name).then(check).then(r=>r.json()).then(d=>d.data)));
 const raw=atob(chunks.join('')),compressed=Uint8Array.from(raw,c=>c.charCodeAt(0));
 const buffer=await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),v=>v.toString(16).padStart(2,'0')).join('');
 if(digest!==manifest.sha256)throw new Error('Assembly checksum mismatch');
 model=(await new GLTFLoader().parseAsync(buffer,'./')).scene;scene.add(model);
 for(const object of model.children){const definition=definitions.find(d=>d.id===category(object.name));parts.push({object,definition,y:object.position.y});}
 for(const d of definitions){
  const label=document.createElement('label');label.className='layer';label.innerHTML=`<input type="checkbox" checked data-layer="${d.id}"><span class="dot" style="--color:${d.color}"></span>${d.label}`;
  label.querySelector('input').addEventListener('change',e=>{for(const p of parts.filter(p=>p.definition===d))p.object.visible=e.target.checked;render();});document.querySelector('#layers').append(label);
 }
 document.querySelector('#assembled').onclick=()=>separate(0);document.querySelector('#exploded').onclick=()=>separate(1);document.querySelector('#reset').onclick=reset;
 document.querySelector('#explode').oninput=e=>separate(Number(e.target.value)/100);separate(0);resize();new ResizeObserver(resize).observe(host);
 status.textContent='Drag to rotate · pinch or scroll to zoom';host.dataset.ready='true';host.dataset.parts=String(parts.length);
 controls.addEventListener('change',render);render();
}
function check(r){if(!r.ok)throw new Error('Could not load '+r.url);return r;}
load().catch(error=>{console.error(error);status.textContent='3D view unavailable. See the assembly images below or reload this page.';host.dataset.error='true';});
