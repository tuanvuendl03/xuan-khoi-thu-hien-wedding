import http from 'node:http';
import { readFile, mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const dataRoot = process.env.RSVP_DATA_DIR || path.join(root,'data');
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.webp':'image/webp', '.svg':'image/svg+xml' };
const server = http.createServer(async (req,res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/rsvp' && req.method === 'POST') {
    if (req.headers.origin && req.headers.origin !== `http://${req.headers.host}` && req.headers.origin !== `https://${req.headers.host}`) { res.writeHead(403).end(); return; }
    try {
      let body=''; for await (const chunk of req) { body+=chunk; if (Buffer.byteLength(body)>10000) { res.writeHead(413).end(); return; } }
      const p=JSON.parse(body);
      if (typeof p.name!=='string' || !p.name.trim() || p.name.length>100 || !['groom','bride'].includes(p.side) || !['yes','no'].includes(p.attendance) || !['23','25','both'].includes(p.date) || !Number.isInteger(p.guests) || p.guests<1 || p.guests>20 || typeof p.message!=='string' || p.message.length>1500) { res.writeHead(400).end(); return; }
      await mkdir(dataRoot,{recursive:true});
      await appendFile(path.join(dataRoot,'rsvp.jsonl'), JSON.stringify({id:crypto.randomUUID(),createdAt:new Date().toISOString(),name:p.name.trim(),side:p.side,attendance:p.attendance,date:p.date,guests:p.attendance==='yes'?p.guests:0,message:p.message.trim()})+'\n');
      res.writeHead(201,{'Content-Type':'application/json'}).end('{"ok":true}');
    } catch { res.writeHead(400).end('{"ok":false}'); } return;
  }
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405).end();return;}
  try {
    const relative=decodeURIComponent(url.pathname)==='/'?'index.html':decodeURIComponent(url.pathname).replace(/^\/+/, '');
    const filename=path.resolve(root,'public',relative);
    if (!filename.startsWith(path.join(root,'public')+path.sep)) {res.writeHead(403).end();return;}
    const data=await readFile(filename);
    res.writeHead(200,{'Content-Type':types[path.extname(filename)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data);
  } catch {res.writeHead(404).end('Not found');}
});
server.listen(Number(process.env.PORT)||3000,process.env.HOST||'127.0.0.1',()=>console.log('Wedding preview: http://localhost:'+(process.env.PORT||3000)));
export default server;
