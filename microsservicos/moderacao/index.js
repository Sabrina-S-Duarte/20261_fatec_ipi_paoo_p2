const axios = require('axios')
const express = require('express')
const app = express()
app.use(express.json())
const palavrasProibidas = ['avenida', 'gato', 'pastel', 'uva', 'fruta']
let contador = {}
let totalObservacoes = 0
let totalLembretes = 0
let totalPalavrasObservacoes = 0
let totalPalavrasLembretes = 0

app.post('/lembretes', async (req, res) => {
  const { id, texto } = req.body
  const palavrasEncontradas = palavrasProibidas.filter(palavra => texto.includes(palavra))
  if (palavrasEncontradas.length > 0) {
    palavrasEncontradas.forEach(palavra => {
      if (!contador[palavra]) {
        contador[palavra] = 0
      }
      contador[palavra]++
    })
    totalLembretes++
    totalPalavrasLembretes += palavrasEncontradas.length
    console.log('O lembrete será bloqueado')
    console.log('Palavras detectadas:', palavrasEncontradas)
    return res.status(400).json({
      erro: "ERRO 400: conteúdo bloqueado pela moderação."
    })
  }
  totalLembretes++
  console.log('O lembrete foi aceito')
  await axios.post('http://localhost:10000/eventos', {
    tipo: 'LembreteCriado',
    dados: { id, texto }
  })
  res.status(201).json({ id, texto })
})

app.post('/lembretes/:id/observacoes', async (req, res) => {
  const { id, texto } = req.body
  const lembreteId = req.params.id
  const palavrasEncontradas = palavrasProibidas.filter(palavra => texto.includes(palavra))
  if (palavrasEncontradas.length > 0) {
    palavrasEncontradas.forEach(palavra => {
      if (!contador[palavra]) {
        contador[palavra] = 0
      }
      contador[palavra]++
    })
    totalObservacoes++
    totalPalavrasObservacoes += palavrasEncontradas.length
    console.log('A observação será bloqueada')
    console.log('Palavras detectadas:', palavrasEncontradas)
    return res.status(400).json({
      erro: "ERRO 400: conteúdo bloqueado pela moderação."
    })
  }
  totalObservacoes++
  console.log('A observação foi aceita')
  await axios.post('http://localhost:10000/eventos', {
    tipo: 'ObservacaoCriada',
    dados: { id, texto, lembreteId }
  })
  res.status(201).json({ id, texto, lembreteId })
})

app.get('/palavras/:texto', (req, res) => {
  const palavra = req.params.texto
  let mediaLembretes = 0
  let mediaObservacoes = 0
  if (totalLembretes > 0) {
    mediaLembretes = totalPalavrasLembretes / totalLembretes
  }
  if (totalObservacoes > 0) {
    mediaObservacoes = totalPalavrasObservacoes / totalObservacoes
  }
  const json = {
    aparicoes_da_palavra: contador[palavra] || 0,
    mediaObservacoes,
    mediaLembretes
  }
  return res.status(200).json(json)
})

app.post('/eventos', async (req, res) => {
  try {
    const evento = req.body
    console.log(evento)
    if (evento.tipo === 'VerificarStatus') {
      axios.post('http://localhost:10000/eventos', {
        tipo: 'StatusResposta',
        dados: { servico: 'moderacao' }
      }).catch((e) => {})
    }
  }
  catch (e) {}
  res.end()
})

const port = 9000
app.listen(port, () => {
  console.log(`Moderação. Porta ${port}.`)
})