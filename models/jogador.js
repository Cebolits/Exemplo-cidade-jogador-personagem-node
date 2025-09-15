const { Sequelize } = require('sequelize');
const database = require("../config/db.js");
const Personagem = require('./personagem.js');
const Cidade = require('./cidade.js')


const Jogador = database.define("jogador_tb", {

    jogador_id : {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type:Sequelize.STRING(255),
        allowNull: false
    },
    vivo: {
        type:Sequelize.STRING(255),
        allowNull: false
    },
    linkimg: {
        type:Sequelize.STRING(255),
        allowNull: false
    },
})
Jogador.belongsTo(Personagem)
Jogador.belongsTo(Cidade)

module.exports = Jogador;
