import express from 'express';

const app = express();

const PORT = 3000;

app.get('/', (req, res) =>{
    res.send('hola, mundo!');
})

app.listen(PORT, () =>{
    console.log(`Server is runjing at http://localhost:${PORT}`);
})