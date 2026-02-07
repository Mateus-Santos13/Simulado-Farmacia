import { colors } from "../Util/Colors";
import { Produtos } from "./Produto";


export class Cosmetico extends Produtos{

    //Atributos específicos de Cosméticos;
    private _fragrancia: string;


	constructor(ID: number, nome: string, tipo: number, preco: number, fragrancia: string) {
		super(ID, nome, tipo, preco); //Chama o construtor da classe mae;
        this._fragrancia = fragrancia; //Atributo da classe filha
	}

	public get fragrancia(): string {
		return this._fragrancia;
	}

	public set fragrancia(value: string) {
		this._fragrancia = value;
	}

    public visualizar(): void {//Método visualizar da classe Cosméticos;

        super.visualizar();//Chama o método da classe mae;
        console.log(`Fragância do produto: ${this._fragrancia}`);//Imprime o atributo da classe filha;
    }
}
