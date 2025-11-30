"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ImpressorHospedagem {
    constructor(hospedagem) {
        this.hospedagem = hospedagem;
    }
    imprimir() {
        const h = this.hospedagem;
        const cliente = h.Cliente;
        const acom = h.Acomodacao;
        const entrada = h.DataEntrada.toLocaleString();
        const saida = h.DataSaida ? h.DataSaida.toLocaleString() : '—';
        const status = h.Ativa ? 'ATIVA' : 'ENCERRADA';
        return `Hospede: ${cliente.Nome}\n` +
            `Acomodação: ${acom.NomeAcomadacao.toString()}\n` +
            `Entrada: ${entrada}\n` +
            `Saída: ${saida}\n` +
            `Status: ${status}`;
    }
}
exports.default = ImpressorHospedagem;
