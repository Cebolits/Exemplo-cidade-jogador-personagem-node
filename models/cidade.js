const{ Sequelize }= require('sequelize');
const database = require("../config/db.js")



const Cidade = database.define("cidade_tb",
    {

 cidade_id : {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
  
    
   
})



module.exports = Cidade;