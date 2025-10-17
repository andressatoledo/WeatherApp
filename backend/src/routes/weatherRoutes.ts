import express from 'express';
import { getWeather,getIcon } from '../controller/weatherController';

const router = express.Router();
router.get("/weather",getWeather);
router.get("/icon",getIcon);

export default router;
