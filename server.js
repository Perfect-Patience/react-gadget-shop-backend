import express from 'express';
import cart from './routes/cartRoute.js'
import gadgets from './routes/gadgetsRoutes.js';
import path from 'path';

const server = express();
const PORT = process.env.PORT || 8001



server.use(express.json());

server.use('/cart',cart)
server.use('/gadgets',gadgets)

server.listen(PORT, () => {
    console.log(`server listening on port ${PORT}`)
})