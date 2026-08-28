import express from 'express'

const app = express()

app.use(express.json())

app.use("/api/v1/carro", router)

app.listen(3000,() => {
    console.log("bah ta funcionando 3000")
});