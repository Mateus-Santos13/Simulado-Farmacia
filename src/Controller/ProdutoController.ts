import { ProdutoRepository } from "../Repository/ProdutoRepository";
import { colors } from "../Util/Colors";
import { Produtos } from "../Model/Produto";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos = new Array<Produtos>();

    public ID: number = 0;

    //Métodos do CRUD
    cadastrarProduto(produto: Produtos): void {
        this.listaProdutos.push(produto);//adiciona a conta ao array
        console.log(colors.fg.green, `\nO produto de ID ${produto.ID} foi cadastrado com sucesso.`, colors.reset);
    }

    listarTodosProdutos(): void {
        for (let produto of this.listaProdutos) {//vai percorrer o array e imprimir as contas
            produto.visualizar();
        }
    }

    procurarProdutoID(ID: number): void {
        const buscaProduto = this.buscarNoArray(ID);//busca a conta no array

        if (buscaProduto !== null) {
            buscaProduto.visualizar();
        } else {
            console.log(colors.fg.red, `\nO produto de ID ${ID} nao foi encontrado.`, colors.reset);
        }
    }

    atualizarProduto(produto: Produtos): void {
        const buscaProduto = this.buscarNoArray(produto.ID);//busca a conta no array
        if (buscaProduto !== null) {
            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = produto;//busca a conta no array e atualiza com os dados que foram passados;
            console.log(colors.fg.green, `\nO produto de ID ${produto.ID} foi atualizado com sucesso.`, colors.reset);
        } else {
            console.log(colors.fg.red, `\nO produto de ID ${produto.ID} nao foi encontrado.`, colors.reset);
        }
    }

    deletarProduto(ID: number): void {
        const buscaProduto = this.buscarNoArray(ID);//busca a conta no array

        if (buscaProduto !== null) {
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaProduto), 1);//remove a conta do array
            console.log(colors.fg.green, `\nO produto de ID ${ID} foi deletado com sucesso.`, colors.reset);
        } else {
            console.log(colors.fg.red, `\nO produto de ID ${ID} nao foi encontrado.`, colors.reset);
        }
    }

    //Métodos Auxiliares
    //Atualizar conforme andamento - Feito
    
    public gerarID(): number {
        return ++this.ID;
    }

    public buscarNoArray(ID: number): Produtos | null {
        for (let produto of this.listaProdutos) {
            if (produto.ID === ID) {
                return produto;
            }
        }
        return null;
    }
}