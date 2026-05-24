const axios = require('axios')
const express = require('express')
const { v4: uuidv4 } = require('uuid')
const app = express()
app.use(express.json())

const observacoesPorLembreteId = {}

app.get('/lembretes/:id/observacoes', (req, res) => {
  res.json(observacoesPorLembreteId[req.params.id] || [])
})

app.post('/lembretes/:id/observacoes', async (req, res) => {
  const idObs = uuidv4()
  const { texto } = req.body
  const observacoesDoLembrete = observacoesPorLembreteId[req.params.id] || []
  
  const observacao = { id: idObs, texto }
  observacoesDoLembrete.push(observacao)
  observacoesPorLembreteId[req.params.id] = observacoesDoLembrete

  try {
    await axios.post('http://localhost:10000/eventos', {
      tipo: 'ObservacaoCriada',
      dados: {
        id: idObs,
        texto,
        lembreteId: req.params.id
      }
    })
  } catch (e) {}

  res.status(201).json(observacao)
})

app.post('/eventos', async (req, res) => {
  try {
    const evento = req.body
    console.log(evento)
  } catch (e) {}
  res.end()
})

const port = 5000
app.listen(port, () => console.log(`Observações. Porta ${port}.`))