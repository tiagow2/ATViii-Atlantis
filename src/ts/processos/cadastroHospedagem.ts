import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"
import Hospedagem from "../modelos/hospedagem"

export default class CadastroHospedagem extends Processo {
    processar(): void {
        console.clear()
        console.log('Cadastro de hospedagem (check-in)')
        const nome = this.entrada.receberTexto('Nome do hóspede (cliente já cadastrado)?')
        const armazem = Armazem.InstanciaUnica
        const cliente = armazem.Clientes.find(c => c.Nome === nome)
        if (!cliente){ console.log('Cliente não encontrado.'); return }

        const acomodacoes = armazem.Acomodacoes
        acomodacoes.forEach((a, i) => console.log(`${i} - ${a.NomeAcomadacao.toString()}`))
        const idx = this.entrada.receberNumero('Escolha a acomodação pelo índice:')
        const acomodacao = acomodacoes[idx]
        if (!acomodacao){ console.log('Índice inválido.'); return }

        const hospedagem = new Hospedagem(cliente, acomodacao)
        armazem.Hospedagens.push(hospedagem)
        console.log('Hospedagem registrada (ativa).')
    }
}
