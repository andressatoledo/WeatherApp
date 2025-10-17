import express from 'express';
import path from 'path';
import dotenv from 'dotenv';    
import weatherRoutes from './routes/weatherRoutes';
import cors from 'cors';    

dotenv.config();
const app = express();
const PORT = process.env.PORT;
console.log(PORT);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('', weatherRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});