const Jogador = require('../models/jogador.js')

module.exports = {

    async create(req,res)
    {
        const data = req.body;

        const count = await Jogador.count({
            where:{
                name : data.name
    }
})
        if(count > 0){
            res.status(400).json({message:"ja existe um usuario com este nome"})
            return
        }
        await Jogador.create({

        name: data.name,

        vivo:data.vivo,
        linkimg:data.linkimg,
        personagemTbPersonagemId:data.personagemTbPersonagemId,
        cidadeTbCidadeId:data.cidadeTbCidadeId


        })
        res.status(200).json({ message: "Success!" });
    }
}
