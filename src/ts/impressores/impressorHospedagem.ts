import Impressor from "../interfaces/impressor"
import Hospedagem from "../modelos/hospedagem"

export default class ImpressorHospedagem implements Impressor {
    constructor(private hospedagem: Hospedagem) {}
    imprimir(): string {
        const h = this.hospedagem
        const cliente = h.Cliente
        const acom = h.Acomodacao
        const entrada = h.DataEntrada.toLocaleString()
        const saida = h.DataSaida ? h.DataSaida.toLocaleString() : '—'
        const status = h.Ativa ? 'ATIVA' : 'ENCERRADA'
        return `Hospede: ${cliente.Nome}\n` +
               `Acomodação: ${acom.NomeAcomadacao.toString()}\n` +
               `Entrada: ${entrada}\n` +
               `Saída: ${saida}\n` +
               `Status: ${status}`
    }
}
