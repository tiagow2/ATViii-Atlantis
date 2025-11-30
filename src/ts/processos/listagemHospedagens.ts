import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"
import ImpressorHospedagem from "../impressores/impressorHospedagem"

export default class ListagemHospedagens extends Processo {
    processar(): void {
        console.clear()
        console.log('Listagem de hospedagens')
        const ar = Armazem.InstanciaUnica
        if (ar.Hospedagens.length === 0){ console.log('Nenhuma hospedagem registrada.'); return }
        ar.Hospedagens.forEach(h => {
            const impressor = new ImpressorHospedagem(h)
            console.log(impressor.imprimir())
            console.log('-----------------------------')
        })
    }
}
