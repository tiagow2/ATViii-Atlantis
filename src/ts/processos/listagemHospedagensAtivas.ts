import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"

export default class ListagemHospedagensAtivas extends Processo {
    processar(): void {
        console.clear()
        console.log('Hospedagens ativas:')
        const hs = Armazem.InstanciaUnica.Hospedagens.filter(h => h.Ativa)
        if (hs.length === 0){ console.log('Nenhuma hospedagem ativa.'); return }
        hs.forEach(h => {
            console.log(`- Hóspede: ${h.Cliente.Nome} | Acomodação: ${h.Acomodacao.NomeAcomadacao.toString()} | Entrada: ${h.DataEntrada.toLocaleString()}`)
        })
    }
}
