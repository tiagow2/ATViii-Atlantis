"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
const hospedagem_1 = __importDefault(require("../modelos/hospedagem"));
class CadastroHospedagem extends processo_1.default {
    processar() {
        console.clear();
        console.log('Cadastro de hospedagem (check-in)');
        const nome = this.entrada.receberTexto('Nome do hóspede (cliente já cadastrado)?');
        const armazem = armazem_1.default.InstanciaUnica;
        const cliente = armazem.Clientes.find(c => c.Nome === nome);
        if (!cliente) {
            console.log('Cliente não encontrado.');
            return;
        }
        const acomodacoes = armazem.Acomodacoes;
        acomodacoes.forEach((a, i) => console.log(`${i} - ${a.NomeAcomadacao.toString()}`));
        const idx = this.entrada.receberNumero('Escolha a acomodação pelo índice:');
        const acomodacao = acomodacoes[idx];
        if (!acomodacao) {
            console.log('Índice inválido.');
            return;
        }
        const hospedagem = new hospedagem_1.default(cliente, acomodacao);
        armazem.Hospedagens.push(hospedagem);
        console.log('Hospedagem registrada (ativa).');
    }
}
exports.default = CadastroHospedagem;
