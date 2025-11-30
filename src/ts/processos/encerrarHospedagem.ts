import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"

export default class EncerrarHospedagem extends Processo {
    processar(): void {
        console.clear()
        console.log('Encerramento de hospedagem (check-out)')
        const nome = this.entrada.receberTexto('Nome do hóspede:')
        const ar = Armazem.InstanciaUnica
        const hospedagensAtivas = ar.Hospedagens.filter(h => h.Cliente.Nome === nome && h.Ativa)
        if (hospedagensAtivas.length === 0) { console.log('Nenhuma hospedagem ativa para este hóspede.'); return }
        hospedagensAtivas.forEach((h,i) => console.log(`${i} - ${h.Acomodacao.NomeAcomadacao.toString()} (entrada: ${h.DataEntrada.toLocaleString()})`))
        const idx = this.entrada.receberNumero('Qual hospedagem deseja encerrar (índice)?')
        const selecionada = hospedagensAtivas[idx]
        if (!selecionada) { console.log('Índice inválido.'); return }
        selecionada.encerrar()
        console.log('Hospedagem encerrada.')
    }
}
