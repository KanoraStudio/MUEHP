import {readFile, access} from 'node:fs/promises';
import {resolve} from 'node:path';

const root=process.cwd();
const html=await readFile(resolve(root,'index.html'),'utf8');
const ids=new Set();
const problems=[];
for(const [,id] of html.matchAll(/\bid="([^"]+)"/g)){
  if(ids.has(id)) problems.push('Duplicate ID '+id);
  ids.add(id);
}
for(const [,id] of html.matchAll(/href="#([^"]+)"/g)){
  if(!ids.has(id)) problems.push('Missing anchor '+id);
}
for(const [,path] of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)){
  try{await access(resolve(root,path));}catch{problems.push('Missing asset '+path);}
}
if(problems.length){console.error(problems.join('\n'));process.exitCode=1;}
else console.log('Site links and assets checked.');
