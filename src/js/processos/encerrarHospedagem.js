"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
class EncerrarHospedagem extends processo_1.default {
    processar() {
        console.clear();
        console.log('Encerramento de hospedagem (check-out)');
        const nome = this.entrada.receberTexto('Nome do hóspede:');
        const ar = armazem_1.default.InstanciaUnica;
        const hospedagensAtivas = ar.Hospedagens.filter(h => h.Cliente.Nome === nome && h.Ativa);
        if (hospedagensAtivas.length === 0) {
            console.log('Nenhuma hospedagem ativa para este hóspede.');
            return;
        }
        hospedagensAtivas.forEach((h, i) => console.log(`${i} - ${h.Acomodacao.NomeAcomadacao.toString()} (entrada: ${h.DataEntrada.toLocaleString()})`));
        const idx = this.entrada.receberNumero('Qual hospedagem deseja encerrar (índice)?');
        const selecionada = hospedagensAtivas[idx];
        if (!selecionada) {
            console.log('Índice inválido.');
            return;
        }
        selecionada.encerrar();
        console.log('Hospedagem encerrada.');
    }
}
exports.default = EncerrarHospedagem;
