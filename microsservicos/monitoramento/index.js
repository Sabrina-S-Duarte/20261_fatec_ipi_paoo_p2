const express = require('express')
const axios = require('axios')
const app = express()
app.use(express.json())

const servicos = {
  lembretes: 'http://localhost:4000/lembretes',
  observacoes: 'http://localhost:5000/eventos',
  consulta: 'http://localhost:6000/lembretes',
  classificacao: 'http://localhost:7000/eventos',
  monitoramento: 'http://localhost:8000/status'
}


app.post('/eventos', (req, res) => {
  const evento = req.body
  console.log("Monitoramento recebeu evento:", evento.tipo)
  res.send({ msg: "ok" })
})

app.get('/status', async (req, res) => {
  const respostaGeral = {}

  try {
    await axios.get(servicos.lembretes)
    respostaGeral.lembretes = "Operando Corretamente"
  } catch (e) {
    respostaGeral.lembretes = "Fora do Ar ou Inativo"
  }
  
  try {
    await axios.post(servicos.observacoes, {})
    respostaGeral.observacoes = "Operando Corretamente"
  } catch (e) {
    if (e.response) {
      respostaGeral.observacoes = "Operando Corretamente"
    } else {
      respostaGeral.observacoes = "Fora do Ar ou Inativo"
    }
  }

  try {
    await axios.get(servicos.consulta)
    respostaGeral.consulta = "Operando Corretamente"
  } catch (e) {
    respostaGeral.consulta = "Fora do Ar ou Inativo"
  }

  try {
    await axios.post(servicos.classificacao, {})
    respostaGeral.classificacao = "Operando Corretamente"
  } catch (e) {
    if (e.response) {
      respostaGeral.classificacao = "Operando Corretamente"
    } else {
      respostaGeral.classificacao = "Fora do Ar ou Inativo"
    }
  }

  respostaGeral.monitoramento = "Operando Corretamente"

  res.json(respostaGeral)
})

const porta = 8000
app.listen(porta, () => {
  console.log(`Microsserviço de Monitoramento rodando na porta ${porta}`)
})