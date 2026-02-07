import { colors } from "../Util/Colors";
import { Produtos } from "./Produto";


export class Medicamento extends Produtos{

    //Atributos específicos de Medicamentos
    private _Generico: string;

    constructor(ID: number, nome: string, tipo: number, preco: number, generico: string) {
        super(ID, nome, tipo, preco); //Chama o construtor da classe mae;
        this._Generico = generico; //Atributo da classe filha
    }

	public get Generico(): string {
		return this._Generico;
	}

	public set Generico(value: string) {
		this._Generico = value;
	}
    
    public visualizar(): void {
        
        super.visualizar();//Chama o método da classe mae;
        console.log(`Nome do medicamento genérico: ${this._Generico}`);//Imprime o atributo da classe filha;
    }

}