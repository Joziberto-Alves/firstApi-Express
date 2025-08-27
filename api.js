import express from "express";

const app = express();
const PORT = 3000
const arrObjetos = [
    {name: "Joziberto", lastName: "Alves"},
    {name: "Ivoneide", lastName: "Bezerra"},
]

app.get('/',(req, res)=>{
    // res.send("Olá mundo!");
    res.json(arrObjetos)
});

app.listen(PORT, () => console.log(`o servidor está rodando na porta ${PORT}`));