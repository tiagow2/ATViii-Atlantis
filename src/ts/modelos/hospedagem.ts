import Acomodacao from "./acomodacao"
import Cliente from "./cliente"

export default class Hospedagem {
    constructor(
        private cliente: Cliente,
        private acomodacao: Acomodacao,
        private dataEntrada: Date = new Date(),
        private dataSaida?: Date,
        private ativa: boolean = true,
    ) {}

    public get Cliente(){ return this.cliente }
    public get Acomodacao(){ return this.acomodacao }
    public get DataEntrada(){ return this.dataEntrada }
    public get DataSaida(){ return this.dataSaida }
    public get Ativa(){ return this.ativa }

    public encerrar(){
        this.dataSaida = new Date()
        this.ativa = false
    }
}
