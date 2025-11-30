"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Hospedagem {
    constructor(cliente, acomodacao, dataEntrada = new Date(), dataSaida, ativa = true) {
        this.cliente = cliente;
        this.acomodacao = acomodacao;
        this.dataEntrada = dataEntrada;
        this.dataSaida = dataSaida;
        this.ativa = ativa;
    }
    get Cliente() { return this.cliente; }
    get Acomodacao() { return this.acomodacao; }
    get DataEntrada() { return this.dataEntrada; }
    get DataSaida() { return this.dataSaida; }
    get Ativa() { return this.ativa; }
    encerrar() {
        this.dataSaida = new Date();
        this.ativa = false;
    }
}
exports.default = Hospedagem;
