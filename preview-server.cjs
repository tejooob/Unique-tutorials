const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname, PORT=5500;
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.webp':'image/webp','.md':'text/plain'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
  let fp=path.join(root,p);
  fs.readFile(fp,(e,d)=>{
    if(e){res.writeHead(404,{'Content-Type':'text/html'});res.end('<h1>404</h1>');return;}
    res.writeHead(200,{'Content-Type':types[path.extname(fp).toLowerCase()]||'application/octet-stream','Cache-Control':'no-cache'});
    res.end(d);
  });
}).listen(PORT,()=>console.log('Unique Tutorials demo running at http://localhost:'+PORT));
