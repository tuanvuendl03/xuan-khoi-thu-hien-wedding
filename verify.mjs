import assert from 'node:assert/strict';
import { mkdtemp, readFile, unlink, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
const temporary = await mkdtemp(path.join(tmpdir(),'wedding-rsvp-test-'));
process.env.RSVP_DATA_DIR = temporary;
process.env.PORT = '3058';
const {default:server} = await import('./server.mjs');
await new Promise(resolve=>server.listening?resolve():server.once('listening',resolve));
const url='http://127.0.0.1:3058';
try {
  assert.equal((await fetch(url)).status,200);
  assert.equal((await fetch(url+'/assets/photo-01.webp')).status,200);
  assert.equal((await fetch(url+'/data/rsvp.jsonl')).status,404);
  const send = (data,headers={})=>fetch(url+'/api/rsvp',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(data)});
  const sample={name:'Kiểm thử nội bộ',side:'bride',attendance:'yes',date:'25',guests:2,message:'Chúc hạnh phúc!'};
  assert.equal((await send({...sample,name:''})).status,400);
  assert.equal((await send(sample,{Origin:'https://other.example'})).status,403);
  assert.equal((await send(sample)).status,201);
  assert.equal((await send({...sample,attendance:'no'})).status,201);
  const rows=(await readFile(path.join(temporary,'rsvp.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
  assert.equal(rows.length,2); assert.equal(rows[0].guests,2);assert.equal(rows[1].guests,0);assert.equal(rows[0].message,sample.message);
  console.log('PASS: static pages, images, private data, input validation, origin validation, RSVP persistence and absence handling.');
} finally {
  server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
  await unlink(path.join(temporary,'rsvp.jsonl')).catch(()=>{}); await rmdir(temporary);
}
