import { Produtos } from "../Model/Produto";

export interface ProdutoRepository{

    // Métodos do CRUD (Create, Read, Update, Delete)
    
    cadastrarProduto(produto: Produtos): void;
    listarTodosProdutos(): void;
    procurarProdutoID(ID: number): void;
    atualizarProduto(produto: Produtos): void;
    deletarProduto(ID: number): void;
}