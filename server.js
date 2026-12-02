import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const allowed = new Map([['/','index.html'],['/index.html','index.html'],['/app.js','app.js'],['/invoices.js','invoices.js'],['/filters.js','filters.js'],['/totals.js','totals.js'],['/style.css','style.css']]);
const types = { html:'text/html', js:'text/javascript', css:'text/css' };
const port = Number(process.argv[2] || process.env.PORT || 4173);
createServer(async (req,res)=>{ const file=allowed.get(new URL(req.url,'http://localhost').pathname); if(!file){res.writeHead(404);res.end('Not found');return;}try{const body=await readFile(new URL(file,import.meta.url));res.writeHead(200,{'Content-Type':types[file.split('.').pop()]});res.end(body);}catch{res.writeHead(500);res.end('Read failed');} }).listen(port,'127.0.0.1',()=>console.log(`Invoice Desk: http://127.0.0.1:${port}`));
