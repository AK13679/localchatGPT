import express from "express";
import * as dotenv from 'dotenv';
import cors from 'cors';

process.env.NODE_TLS_REJECT_UNAUTHORIZED = 0;
dotenv.config();


import OpenAI from "openai";
const openai = new OpenAI({ apiKey: "my api key"});

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', async (req, res) => {
    res.status(200).send({
        message: "hello there"
    })
});

app.post('/', async (req, res) => {
    try {
        const prompt = req.body.prompt;
    
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "user", content: prompt }
            ],
            temperature: 1,
            max_tokens: 256
        });

        res.status(200).send({
            bot: response.choices[0].message.content
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({ error });
    }
})

app.listen(5000, () => console.log('Server is up'));