"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
const impressorHospedagem_1 = __importDefault(require("../impressores/impressorHospedagem"));
class ListagemHospedagens extends processo_1.default {
    processar() {
        console.clear();
        console.log('Listagem de hospedagens');
        const ar = armazem_1.default.InstanciaUnica;
        if (ar.Hospedagens.length === 0) {
            console.log('Nenhuma hospedagem registrada.');
            return;
        }
        ar.Hospedagens.forEach(h => {
            const impressor = new impressorHospedagem_1.default(h);
            console.log(impressor.imprimir());
            console.log('-----------------------------');
        });
    }
}
exports.default = ListagemHospedagens;
