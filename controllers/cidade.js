const Cidade = require('../models/cidade.js')

module.exports = {

    async create(req,res)
    {
        const data = req.body;
        novacidade=await Cidade.create({

        })
        res.status(200).json({ message:"id da cidade:"+ novacidade.cidade_id });
    }
}
