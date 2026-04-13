import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import routes from './controllers/SiteController.js';

const app = express();

// necessário no ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// rotas
app.use('/', routes);

// servidor
const port = 8080;
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});