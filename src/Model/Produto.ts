//"Conta.ts do projeto conta bancária"

import { colors } from '../Util/Colors';//importando o arquivo colors.ts

//Geralmente, a super classe é abstrata, pois ela não pode ser instanciada;

export abstract class Produtos{


    //Atributos da classe;
    //Por boas práticas, o atributo privado deve ser iniciado com underline;
    private _ID: number;
    private _nome: string;
    private _tipo: number;
    private _preco: number;

    //Método Constructor
	

	constructor(ID: number, nome: string, tipo: number, preco: number) {
		this._ID = ID;
		this._nome = nome;
		this._tipo = tipo;
		this._preco = preco;
	}
	public get ID(): number {
		return this._ID;
	}

	public get nome(): string {
		return this._nome;
	}

	public get tipo(): number {
		return this._tipo;
	}

	public get preco(): number {
		return this._preco;
	}

	public set ID(value: number) {
		this._ID = value;
	}

	public set nome(value: string) {
		this._nome = value;
	}

	public set tipo(value: number) {
		this._tipo = value;
	}

	public set preco(value: number) {
		this._preco = value;
	}



    //Métodos Auxiliades


    public visualizar(): void{

        let tipo: string;

        switch(this._tipo){
            case 1:
                tipo = "Medicamentos";
                break;
            case 2:
                tipo = "Cosméticos";
                break;
            default:
                tipo = "Tipo inválido";
                break;
        }

        console.log("\n*********************************");
        console.log("         Dados do produto         ");
        console.log("*********************************");
        console.log(`ID do produto: ${this._ID}`);
        console.log(`Nome: ${this._nome}`);
        console.log(`Tipo: ${tipo}`);
        console.log(`Preço: R$ ${this._preco.toFixed(2)}`);
    }
}