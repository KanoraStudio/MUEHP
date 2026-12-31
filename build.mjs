import {mkdir,copyFile,cp,rm} from 'node:fs/promises';
import {build} from 'esbuild';
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
for(const f of ['index.html','style.css','script.js','version.txt','MinecraftUnityEdition.apk']) await copyFile(f,'dist/'+f);
await cp('assets','dist/assets',{recursive:true});
await build({entryPoints:['src/auth.js'],bundle:true,minify:true,platform:'browser',
  format:'iife',outfile:'dist/auth.bundle.js',target:['es2022']});
