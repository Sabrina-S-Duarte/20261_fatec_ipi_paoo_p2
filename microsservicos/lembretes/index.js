const express = require('express')
const axios = require('axios')
const app = express()
app.use(express.json())
const lembretes = {}
 
const funcoes = {
  LembreteCriado: (dados) => {
    lembretes[dados.id] = { id: dados.id, texto: dados.texto }
    console.log('Lembrete salvo:', dados.id)
  },
  VerificarStatus: (dados) => {
    axios.post('http://localhost:10000/eventos', {
      tipo: 'StatusResposta',
      dados: { servico: 'lembretes' }
    }).catch((e) => {})
  }
}
 
app.get('/lembretes', (req, res) => {
  res.json(lembretes)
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
 
const port = 4000
app.listen(port, () => {
  console.log(`Lembretes. Porta ${port}.`)
})
 