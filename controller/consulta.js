import ServiceConsul from '../service/consulta.js'

class ControllerConsul {
    //recebimento e saida de info
    Buscar(req, res) {
        try {
            const consulta = ServiceConsul.Buscar()
            res.send({ message: consulta })
        } catch (error) {
            res.status(500).send({
                message: error.message
            })
        }
    }

    Detalhe(req, res) {
        try {
            const id = req.params.id

            const consulta = ServiceConsul.Detalhe(id)

            res.status(200).send({ message: consulta })
        } catch (error) {
            res.status(500).send({
                message: error.message
            })
        }
    }

    Criar(req, res) {
        try {
            const { id, medico, dia, hora, valor } = req.body

           ServiceConsul.Criar(id, medico, dia, hora, valor)
            
            res.status(201).send({ message: "cadastrado com sucesso" })
        } catch (error) {
            res.status(500).send({
                message: error.message
            })
        }
    }


    Alterar(req, res) {
        try {
             const { medico, dia, hora, valor } = req.body
            const id = req.params.id

            ServiceConsul.Alterar(id, medico, dia, hora, valor)
            
            res.status(201).send({ mensagem: "Cadastrado com sucesso" })
        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }
    }

    Deletar(req, res) {
        try {
           const identificador = req.params.id

            ServiceConsul.Deletar(identificador)

            res.status(204).send({ mensagem: "Deletado" })
        } catch (error) {
              res.status(500).send({
                mensagem: error.message
            })
        }
    }


}

export default new ControllerConsul()