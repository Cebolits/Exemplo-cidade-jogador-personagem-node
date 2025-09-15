const Personagem = require('../models/personagem.js')

module.exports = {

    async create(req,res)
    {
        const data = req.body;
        
        await Personagem.create({

        name: data.name,
        descricao: data.descricao

        })
        res.status(200).json({ message: "Success!" });
    }
}
