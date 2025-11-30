"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const construtorAcomodacao_1 = __importDefault(require("../construtores/construtorAcomodacao"));
const NomeAcomadacao_1 = require("../enumeracoes/NomeAcomadacao");
const diretor_1 = __importDefault(require("../abstracoes/diretor"));
class DiretorFamiliaSuper extends diretor_1.default {
    constructor() {
        super();
        this.construtor = new construtorAcomodacao_1.default();
    }
    construir() {
        const c = this.construtor;
        c.NomeAcomodacao = NomeAcomadacao_1.NomeAcomadacao.FamiliaSuper;
        c.CamaSolteiro = 2;
        c.CamaCasal = 6;
        c.Suite = 2;
        c.Climatizacao = true;
        c.Garagem = 3;
        return c.construir();
    }
}
exports.default = DiretorFamiliaSuper;
