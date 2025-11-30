import ConstrutorAcomodacao from "../construtores/construtorAcomodacao";
import { NomeAcomadacao } from "../enumeracoes/NomeAcomadacao";
import Acomodacao from "../modelos/acomodacao";
import Diretor from "../abstracoes/diretor";

export default class DiretorFamiliaSuper extends Diretor<Acomodacao> {
    constructor(){
        super()
        this.construtor = new ConstrutorAcomodacao()
    }
    public construir(): Acomodacao {
        const c = this.construtor as ConstrutorAcomodacao
        c.NomeAcomodacao = NomeAcomadacao.FamiliaSuper
        c.CamaSolteiro = 2
        c.CamaCasal = 6
        c.Suite = 2
        c.Climatizacao = true
        c.Garagem = 3
        return c.construir()
    }
}
