import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {isIP} from 'node:net';
const sources = 'openai anthropic google-gemini github microsoft google telegram geoip/telegram apple steam@cn steam cn geolocation-!cn geoip/cn category-ai-!cn'.split(' ');
const names = 'OpenAI Claude Gemini GitHub Microsoft Google Telegram TelegramIP Apple SteamCN Steam China Global ChinaIPs category-ai-!cn'.split(' ');
const min = [10,8,10,20,300,500,8,5,700,8,25,50000,12000,2500,120];
const curl = url => execFileSync('curl',['-fsSL','--retry','3','--max-time','60',url],{encoding:'utf8',maxBuffer:16000000});
const rev = execFileSync('git',['ls-remote','--exit-code','https://github.com/MetaCubeX/meta-rules-dat.git','refs/heads/meta'],{encoding:'utf8'}).slice(0,40);
if(!/^[a-f0-9]{40}$/.test(rev)) throw Error('Invalid upstream revision');
console.log(rev);
const files = sources.map((source,i)=>{
 const ip = source.startsWith('geoip/');
 const path = (ip ? source : 'geosite/'+source)+'.list';
 const raw = curl('https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/'+rev+'/geo/'+path);
 const rows = raw.trim().split(/\r?\n/).map(value=>{
   let kind;
   if(ip){
     const [addr,bits,...extra]=value.split('/');
     const family=isIP(addr);
     if(!family || extra.length || !/^\d+$/.test(bits) || +bits<1 || +bits>(family===4?32:128)) throw Error(value);
     kind=family===4?'ip-cidr':'ip6-cidr';
   }else{
     kind=value.startsWith('+.')?'host-suffix':'host';
     value=value.replace(/^\+\./,'');
     if(!/^[a-z0-9_-]+(?:\.[a-z0-9_-]+)*$/i.test(value)) throw Error(value);
   }
   return kind+', '+value+', '+names[i];
 });
 const file='QuantumultX/'+names[i]+'.list';
 const old=fs.existsSync(file)?fs.readFileSync(file,'utf8').trim().split('\n').length:0;
 if(rows.length<Math.max(min[i],old*.75)) throw Error('Unexpected drop in '+file);
 console.log(file, rows.length);
 return [file,'# MetaCubeX/meta-rules-dat meta/geo/'+path+' | GPL-3.0 | use force-policy\n'+rows.join('\n')+'\n'];
});
// Keep upstream lists intact. Emit additional lists for ordered routing.
const seen = new Set();
const key = row => row.slice(0,row.lastIndexOf(',')).toLowerCase();
for (const name of ['GitHub','category-ai-!cn','Microsoft','SteamCN','Steam','Google','Apple','Telegram','Global']) {
  const [path,body] = files.find(([path])=>path==='QuantumultX/'+name+'.list');
  const [header,...rows] = body.trimEnd().split('\n');
  const keep = rows.filter(row=>!seen.has(key(row)));
  for(const row of keep) seen.add(key(row));
  if (['GitHub','SteamCN'].includes(name)) continue;
  if (!keep.length) throw Error('Empty routing list: '+name);
  console.log(name, 'retained', keep.length, 'removed', rows.length-keep.length);
  files.push([path.replace('.list','-route.list'),header+' | routing subset\n'+keep.join('\n')+'\n']);
}
for(const [file,data] of files) fs.writeFileSync(file,data);
