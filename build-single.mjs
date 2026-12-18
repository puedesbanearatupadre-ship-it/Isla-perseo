// Construye la versión de UN SOLO archivo (doble clic, sin servidor) de Isla Perseo.
// Uso: node build-single.mjs [carpeta-juego] [salida.html]
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const gameDir = process.argv[2] || join(process.env.HOME, 'workspace/your_files/aventura-3d');
const outPath = process.argv[3] || join(process.env.HOME, 'workspace/your_files/Isla-Perseo-doble-clic.html');
const html = readFileSync(join(gameDir, 'index.html'), 'utf8');
const imStart = html.indexOf('<script type="importmap">');
const modStart = html.indexOf('<script type="module">');
const modEnd = html.lastIndexOf('</script>');
if (imStart < 0 || modStart < 0 || modEnd < modStart) throw new Error('No se encontró la estructura esperada en index.html');
let shell = html.slice(0, imStart);
const gameCode = html.slice(modStart + '<script type="module">'.length, modEnd);
if (!shell.includes('rel="icon"')) {
  shell = shell.replace('</title>', '</title>\n<link rel="icon" href="data:,">');
}
const b64 = (buf) => Buffer.from(buf).toString('base64');
const fileB64 = (p) => b64(readFileSync(join(gameDir, p)));
const blocks = [];
const addBlock = (id, content) => blocks.push(`<script type="text/plain" id="${id}">\n${content}\n</script>`);
addBlock('m-three', fileB64('lib/three.module.js'));
addBlock('m-copyshader', fileB64('lib/addons/shaders/CopyShader.js'));
addBlock('m-lumshader', fileB64('lib/addons/shaders/LuminosityHighPassShader.js'));
addBlock('m-outputshader', fileB64('lib/addons/shaders/OutputShader.js'));
addBlock('m-bufgeo', fileB64('lib/addons/utils/BufferGeometryUtils.js'));
addBlock('m-pass', fileB64('lib/addons/postprocessing/Pass.js'));
addBlock('m-maskpass', fileB64('lib/addons/postprocessing/MaskPass.js'));
addBlock('m-shaderpass', fileB64('lib/addons/postprocessing/ShaderPass.js'));
addBlock('m-composer', fileB64('lib/addons/postprocessing/EffectComposer.js'));
addBlock('m-renderpass', fileB64('lib/addons/postprocessing/RenderPass.js'));
addBlock('m-unreal', fileB64('lib/addons/postprocessing/UnrealBloomPass.js'));
addBlock('m-outputpass', fileB64('lib/addons/postprocessing/OutputPass.js'));
addBlock('m-gltf', fileB64('lib/addons/loaders/GLTFLoader.js'));
addBlock('m-skeleton', fileB64('lib/addons/utils/SkeletonUtils.js'));
addBlock('m-game', b64(gameCode));
addBlock('g-nena', fileB64('models/nena-animated.glb'));
addBlock('g-nene', fileB64('models/nene-animated.glb'));
addBlock('g-golem', fileB64('models/golem-animated.glb'));
addBlock('g-pet', fileB64('models/pet-dragon.glb'));
addBlock('g-dragonred', fileB64('models/dragon-red.glb'));
addBlock('g-demon', fileB64('models/demon.glb'));
addBlock('g-axe', fileB64('models/axe.glb'));
addBlock('g-tree', fileB64('models/tree.glb'));
const boot = `<script>
(function(){
  function fail(msg){ var d=document.createElement('div');
    d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:99;background:#5a1420;color:#fff;padding:12px 16px;border-radius:10px;font:14px sans-serif';
    d.textContent='\\u26A0\\uFE0F '+msg; document.body.appendChild(d); }
  try{
    function T(id){ var b=document.getElementById(id).textContent.trim();
      var bin=atob(b); var u=new Uint8Array(bin.length);
      for(var i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
      return new TextDecoder().decode(u); }
    function B(s){ return URL.createObjectURL(new Blob([s],{type:'text/javascript'})); }
    function RW(code,pairs){ for(var i=0;i<pairs.length;i++) code=code.split(pairs[i][0]).join(pairs[i][1]); return code; }
    window.__EMBED_GLB={
      'models/nena-animated.glb': document.getElementById('g-nena').textContent.trim(),
      'models/nene-animated.glb': document.getElementById('g-nene').textContent.trim(),
      'models/golem-animated.glb': document.getElementById('g-golem').textContent.trim(),
      'models/pet-dragon.glb': document.getElementById('g-pet').textContent.trim(),
      'models/dragon-red.glb': document.getElementById('g-dragonred').textContent.trim(),
      'models/demon.glb': document.getElementById('g-demon').textContent.trim(),
      'models/axe.glb': document.getElementById('g-axe').textContent.trim(),
      'models/tree.glb': document.getElementById('g-tree').textContent.trim()
    };
    var threeU=B(T('m-three'));
    var base=[["'three'","'"+threeU+"'"]];
    var copyU=B(T('m-copyshader'));
    var lumU=B(RW(T('m-lumshader'),base));
    var outShU=B(T('m-outputshader'));
    var bufU=B(RW(T('m-bufgeo'),base));
    var passU=B(RW(T('m-pass'),base));
    var maskU=B(RW(T('m-maskpass'),base.concat([["'./Pass.js'","'"+passU+"'"]])));
    var shaderPassU=B(RW(T('m-shaderpass'),base.concat([["'./Pass.js'","'"+passU+"'"]])));
    var composerU=B(RW(T('m-composer'),base.concat([
      ["'../shaders/CopyShader.js'","'"+copyU+"'"],
      ["'./ShaderPass.js'","'"+shaderPassU+"'"],
      ["'./MaskPass.js'","'"+maskU+"'"]])));
    var renderPassU=B(RW(T('m-renderpass'),base.concat([["'./Pass.js'","'"+passU+"'"]])));
    var unrealU=B(RW(T('m-unreal'),base.concat([
      ["'./Pass.js'","'"+passU+"'"],
      ["'../shaders/CopyShader.js'","'"+copyU+"'"],
      ["'../shaders/LuminosityHighPassShader.js'","'"+lumU+"'"]])));
    var outputPassU=B(RW(T('m-outputpass'),base.concat([
      ["'./Pass.js'","'"+passU+"'"],
      ["'../shaders/OutputShader.js'","'"+outShU+"'"]])));
    var gltfU=B(RW(T('m-gltf'),base.concat([["'../utils/BufferGeometryUtils.js'","'"+bufU+"'"]])));
    var skelU=B(RW(T('m-skeleton'),base));
    var map={}; map['three']=threeU;
    map['three/addons/postprocessing/EffectComposer.js']=composerU;
    map['three/addons/postprocessing/RenderPass.js']=renderPassU;
    map['three/addons/postprocessing/UnrealBloomPass.js']=unrealU;
    map['three/addons/postprocessing/OutputPass.js']=outputPassU;
    map['three/addons/postprocessing/ShaderPass.js']=shaderPassU;
    map['three/addons/loaders/GLTFLoader.js']=gltfU;
    map['three/addons/utils/SkeletonUtils.js']=skelU;
    var im=document.createElement('script'); im.type='importmap';
    im.textContent=JSON.stringify({imports:map});
    document.head.appendChild(im);
    import(B(T('m-game'))).catch(function(e){ console.error(e); fail('No se pudo iniciar el juego: '+e.message); });
  }catch(e){ console.error(e); fail('Error al preparar el juego: '+e.message); }
})();
</script>`;
const out = shell + blocks.join('\n') + '\n' + boot + '\n</body>\n</html>\n';
writeFileSync(outPath, out);
console.log('OK', outPath, (out.length / 1048576).toFixed(1) + ' MB');
