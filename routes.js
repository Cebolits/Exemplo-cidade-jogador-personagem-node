const express = require('express')
const routes = express.Router()


const Jogador = require('./controllers/jogador.js')
routes.post('/jogador', Jogador.create)

const Personagem = require('./controllers/personagem.js')
routes.post('/personagem', Personagem.create)

const Cidade = require('./controllers/Cidade.js')
routes.post('/cidade', Cidade.create)


module.exports = routes
