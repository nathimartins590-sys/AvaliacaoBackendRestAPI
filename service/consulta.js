import RepositoryConsul from '../repository/consulta.js'

class ServiceConsul {

    //core- regra de negocio
    Buscar() {
        return RepositoryCarro
    }

    Detalhe(id) {
        if(!id) {
            throw new Error("favor informar o id")
        }

        const consulta = RepositoryConsul.find(it => it.id === id)

        if(!consulta) {
            throw new Error(`id ${id} da consulta não encontrado`)
        }
        
        return consulta
    }
    //função(parametro, parametro, parametro)
    Criar(id, medico, dia, hora, valor) {
        if (!id || !medico || !dia || !hora || !valor) {
                throw new Error({ message: "colocar todas as informações" })
            }

           RepositoryConsul.push({ id, medico, dia, hora, valor })
           return {id, medico, dia, hora, valor}
    }

    Alterar(id, dia, hora, valor) {
         if (!id || !dia || !hora || !valor) {
            throw new Error("Favor informar os dados");
        }

        const index = RepositoryConsul.findIndex(carro => carro.id === Number(id));

        if (index) {
            throw new Error("Consulta não encontrada");
        }

        RepositoryConsul[index] = {
            id: Number(id),
            dia,
            hora,
            valor
        };

        return RepositoryConsul[index]
    }

    Deletar(id) {
         if (!id) {
            throw new Error("Favor informar o ID")
        }
        
        const consulta = RepositoryConsul.findIndex(it => it.id == id)

        RepositoryConsul.splice(consulta, 1)

        return id
    
    }

}

export default new ServiceConsul()