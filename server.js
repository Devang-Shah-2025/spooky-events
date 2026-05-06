import http from 'node:http';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { serveStatic } from './utils/serveStatic.js';
import {getData} from './utils/getData.js';
import { handleGet, handlePost, handleNews } from './handlers/routeHandlers.js';
const PORT=8000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(await getData());

const server= http.createServer(async (req, res) => {
        
    
    if (!req.url.startsWith('/api')) {
        return await serveStatic(req, res, __dirname);
    }
    else if(req.url === '/api'){ 
        if(req.method === 'GET'){
               return await handleGet(res);
        }
        else if(req.method === 'POST'){
              handlePost(req, res);
        }
    }else if(req.url === '/api/news'){
        return await handleNews(req, res);
    }

    

});

server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));