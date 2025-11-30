import ConstrutorAcomodacao from "../construtores/construtorAcomodacao";
import { NomeAcomadacao } from "../enumeracoes/NomeAcomadacao";
import Acomodacao from "../modelos/acomodacao";
import Diretor from "../abstracoes/diretor";

export default class DiretorSolteiroSimples extends Diretor<Acomodacao> {

    constructor() {
        super()
        this.construtor = new ConstrutorAcomodacao()
    }

    public construir(): Acomodacao {
        const c = this.construtor as ConstrutorAcomodacao
        c.NomeAcomodacao = NomeAcomadacao.SolteiroSimples
        c.CamaSolteiro = 2
        c.CamaCasal = 0
        c.Suite = 1
        c.Climatizacao = true
        c.Garagem = 1
        return c.construir()
    }
}