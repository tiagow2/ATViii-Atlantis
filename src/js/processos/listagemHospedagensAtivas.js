"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
class ListagemHospedagensAtivas extends processo_1.default {
    processar() {
        console.clear();
        console.log('Hospedagens ativas:');
        const hs = armazem_1.default.InstanciaUnica.Hospedagens.filter(h => h.Ativa);
        if (hs.length === 0) {
            console.log('Nenhuma hospedagem ativa.');
            return;
        }
        hs.forEach(h => {
            console.log(`- Hóspede: ${h.Cliente.Nome} | Acomodação: ${h.Acomodacao.NomeAcomadacao.toString()} | Entrada: ${h.DataEntrada.toLocaleString()}`);
        });
    }
}
exports.default = ListagemHospedagensAtivas;
