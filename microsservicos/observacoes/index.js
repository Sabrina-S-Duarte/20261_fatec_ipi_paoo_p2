const express = require('express')
const axios = require('axios')
const { v4: uuidv4 } = require('uuid')
const app = express()
app.use(express.json())

const observacoesPorLembreteId = {}

const funcoes = {
  ObservacaoCriada: (dados) => {
    const observacoesDoLembrete = observacoesPorLembreteId[dados.lembreteId] || []
    observacoesDoLembrete.push({ id: dados.id, texto: dados.texto })
    observacoesPorLembreteId[dados.lembreteId] = observacoesDoLembrete
    console.log('Observação salva:', dados.id)
  },
  VerificarStatus: (dados) => {
    axios.post('http://localhost:10000/eventos', {
      tipo: 'StatusResposta',
      dados: { servico: 'observacoes' }
    }).catch((e) => {})
  }
}

app.get('/lembretes/:id/observacoes', (req, res) => {
  res.json(observacoesPorLembreteId[req.params.id] || [])
})

app.post('/eventos', async (req, res) => {
  try {
    const evento = req.body
    console.log(evento)
    funcoes[evento.tipo](evento.dados)
  }
  catch (e) {}
  res.end()
})

const port = 5000
app.listen(port, () => console.log(`Observações. Porta ${port}.`))