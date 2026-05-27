const express = require('express')
const axios = require('axios')
const app = express()
app.use(express.json())

const eventos = []

const servicos = [
  'http://localhost:4000/eventos',
  'http://localhost:5000/eventos',
  'http://localhost:6000/eventos',
  'http://localhost:7000/eventos',
  'http://localhost:8000/eventos',
  'http://localhost:9000/eventos'
]

app.post('/eventos', async (req, res) => {
  const evento = req.body
  eventos.push(evento)
  console.log(evento)
  servicos.forEach((servico) => {
    axios.post(servico, evento).catch((e) => {})
  })
  res.status(200).end()
})

app.get('/eventos', (req, res) => {
  res.json(eventos)
})

const port = 10000
app.listen(port, () => {
  console.log(`Barramento. Porta ${port}.`)
})