const express = require('express')
const axios = require('axios')
const app = express()
app.use(express.json())

let lembretes = 'Desconhecido'
let observacoes = 'Desconhecido'
let consulta = 'Desconhecido'
let classificacao = 'Desconhecido'
let moderacao = 'Desconhecido'

const funcoes = {
  StatusResposta: (dados) => {
    if (dados.servico === 'lembretes') lembretes = 'Operando Corretamente'
    if (dados.servico === 'observacoes') observacoes = 'Operando Corretamente'
    if (dados.servico === 'consulta') consulta = 'Operando Corretamente'
    if (dados.servico === 'classificacao') classificacao = 'Operando Corretamente'
    if (dados.servico === 'moderacao') moderacao = 'Operando Corretamente'
    console.log(`Status recebido: ${dados.servico}`)
  },
  VerificarStatus: (dados) => {
    axios.post('http://localhost:10000/eventos', {
      tipo: 'StatusResposta',
      dados: { servico: 'monitoramento' }
    }).catch((e) => {})
  }
}

app.get('/status', (req, res) => {
  lembretes = 'Fora do Ar ou Inativo.'
  observacoes = 'Fora do Ar ou Inativo.'
  consulta = 'Fora do Ar ou Inativo.'
  classificacao = 'Fora do Ar ou Inativo.'
  moderacao = 'Fora do Ar ou Inativo.'
  axios.post('http://localhost:10000/eventos', {
    tipo: 'VerificarStatus',
    dados: {}
  })
  setTimeout(() => {
    res.json({ lembretes, observacoes, consulta, classificacao, moderacao, monitoramento: 'Operando Corretamente' })
  }, 2000)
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

const porta = 8000
app.listen(porta, () => {
  console.log(`Microsserviço de Monitoramento rodando na porta ${porta}`)
})