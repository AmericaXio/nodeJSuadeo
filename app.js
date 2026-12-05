import express from "express";
import dotenv from 'dotenv';

    import misRutas from "./routes/metodos.js"

    dotenv.config();


    // iniciar el objeto
    const app = express();
    const PUERTO = process.env.PUERTO || 3000;

    app.use('/api/metodos', misRutas);
    app.set('view engine', 'ejs');


    // iniciar el puerto
    app.listen(PUERTO,()=>{
        console.log( " El puerto fue inicializado " + PUERTO )
    })
