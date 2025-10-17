import  { Request, Response } from 'express';
import {getWeatherByCity} from '../services/weatherService';
import {getIconById} from '../services/weatherService';

export async function getWeather(req:Request,res:Response) {
    try{
        const city = req.query.city as string;
        if (!city) {
            return res.status(400).json({ error:'Informe uma cidade.'});
        }
        const weatherData = await getWeatherByCity(city);
        console.log('weatherData',weatherData)
        return res.json(weatherData);

    }catch (error) {
        console.error('Erro ao obter dados climáticos:', error);
        res.status(500).json({ error: 'Erro ao obter dados climáticos.'});
    }
}


export async function getIcon(req:Request,res:Response) {
    try{
        console.log(req.query.icon);
        const icon = req.query.icon as string;
        if (!icon) {
            return res.status(400).json({ error:'Informe um id.'});
        }
        const Icon = await getIconById(icon);
        // console.log(Icon)
        res.setHeader('Content-Type', 'image/png');

    // Envia os bytes da imagem
        return res.send(Icon);

    }catch (error) {
        console.error('Erro ao obter icon:', error);
        res.status(500).json({ error: 'Erro ao obter icon.'});
    }
}