
const axios = require('axios')
const express = require('express')
const app = express()
app.use(express.json())
const palavraChave = 'importante'
 
const funcoes = {
  ObservacaoCriada: (observacao) => {
    observacao.status = observacao.texto.includes(palavraChave) ? "importante" : "comum"
    axios.post('http://localhost:10000/eventos', {
      tipo: 'ObservacaoClassificada',
      dados: observacao
    })
  },
  VerificarStatus: (dados) => {
    axios.post('http://localhost:10000/eventos', {
      tipo: 'StatusResposta',
      dados: { servico: 'classificacao' }
    }).catch((e) => {})
  }
}
 
app.post('/eventos', async (req, res) => {
  try {
    const evento = req.body
    console.log(evento)
    funcoes[evento.tipo](evento.dados)
  }
  catch (e) {}
  res.end()
})
 
const port = 7000
app.listen(port, () => console.log(`Classificação. Porta ${port}`))