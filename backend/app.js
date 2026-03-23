
import cors from 'cors';
import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

import AuthRout from './routs/AuthRout.js';

dotenv.config();
const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors({
    origin:[
      "http://localhost:5173",
      "http://localhost:5174"
    ],
    credentials:true,
    methods:['GET', 'POST', 'DELETE', 'PUT']
}))
app.use('/api/v1', AuthRout);

export default app;