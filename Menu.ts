import { colors } from './src/Util/Colors';//importando o arquivo colors.ts
import { Produtos } from "./src/Model/Produto";
import { Input } from "./src/Input/Input";
import { ProdutoController } from "./src/Controller/ProdutoController";
import { Medicamento } from "./src/Model/Medicamento";
import { Cosmetico } from "./src/Model/Cosmetico";


//Criar um objeto global da classe ContaController
const produtos = new ProdutoController();

//Criar um array contendoos tipos de conta;
const tipoProdutos = ['Medicamento', 'Cosmetico'];

export function main() {

    let opcao: number;

    criarProdutosTeste();//Chama a função para criar contas de teste;

    while (true) {
        //Aqui entra os console log do menu com as configurações de cor
        console.log(colors.bg.black, colors.fg.magentastrong);// Cor de fundo preta e cor da fonte magenta
        console.log("============================================================");
        console.log(`          Farmácia Santos, confiança que faz bem!           `);
        console.log("============================================================");

        console.log(colors.fg.magentastrong);
        console.log("┌────────────────────── MENU ────────────────────────┐");
        console.log("│                                                    │");
        console.log("│  1 ─ Cadastrar produto                             │");
        console.log("│  2 ─ Listar todas os produtos                      │");
        console.log("│  3 ─ Consultar produto por ID                      │");
        console.log("│  4 ─ Atualizar produto                             │");
        console.log("│  5 ─ Deletar produto                               │");
        console.log("│                                                    │");
        console.log("│                                                    │");
        console.log("│  6 ─ Sair                                          │");
        console.log("│                                                    │");
        console.log("└────────────────────────────────────────────────────┘");

        console.log(colors.reset);// Reseta as cores
        console.log(colors.bg.black,colors.fg.yellow);// Cor da fonte amarela
        console.log("\n➜ Escolha uma opção desejada: ");// Escolha uma opção
        opcao = Input.questionInt("");// Leitura da opção do teclado

        if (opcao == 6) {
            console.log("\nFarmácias Santos, confiança que faz bem!");
            sobre();
            process.exit(0);
        }
        switch (opcao) { //Opções do menu
            case 1:
                //Pronto
                console.log("\nCadastrar produto");
                cadastrarProduto();
                keyPress();
                break;
            case 2:
                //Pronto
                console.log("\nListar todas os produtos");
                produtos.listarTodosProdutos();
                keyPress();
                break;
            case 3:
                //Pronto
                console.log("\nBuscar produto por ID");
                buscarProdutoID();
                keyPress();
                break;
            case 4:
                console.log("\nAtualizar produto");
                atualizarProduto();
                keyPress();
                break;
            case 5:
                console.log("\nDeletar produto");
                deletarProduto();
                keyPress();
                break;
            default:
                console.log("Opção inválida!");
                keyPress();
                break;
        }
    }
}

//Opção 1: Função para cadastrar os dados do produto;

function cadastrarProduto() {

    console.log("Digite o nome do produto");

    const nome = Input.question("");

    console.log("Selecione o tipo do produto: ");

    console.log("1 - Medicamento");
    console.log("2 - Cosmético");

    const tipo = Input.keyInSelect(tipoProdutos, "", { cancel: false }) + 1;

    console.log("Digite o preço do produto");

    const preco = Input.questionFloat("");

    switch (tipo) {
        case 1:
            //Medicamento
            console.log("Digite nome genérico deste medicamento: ");
            const generico = Input.question("");
            //ID: number, nome: string, tipo: number, preco: number, generico: string
            produtos.cadastrarProduto(new Medicamento(produtos.gerarID(), nome, tipo, preco, generico));
            break;
        case 2:
            //Cosmético
            console.log("Digite a fragância deste cosmético:");
            //ID: number, nome: string, tipo: number, preco: number, fragrancia: string
            const fragrancia = Input.question("");
                produtos.cadastrarProduto(new Cosmetico(produtos.gerarID(), nome, tipo, preco, fragrancia));
            break;
        default:
            console.log("Tipo de conta inválido!");
            break;
    }
}

//opção 2 - Listar todas as contas;
//já está criado na classe contaController;


//opção 3 - Procurar uma conta pelo número;
function buscarProdutoID(): void {
    console.log("Digite o ID do produto: ");
    const id = Input.questionInt("");

    produtos.procurarProdutoID(id);
}

//opção 4 - Atualizar dados do produto;
function atualizarProduto(): void {
    console.log("Digite o ID do produto: ");
    const id = Input.questionInt("");

    const produto = produtos.buscarNoArray(id);//devolve o objeto da conta;
    if (produto !== null) {

        //Dessa forma, não é necessário atualizar TODOS os dados da conta, apenas os que o usuário quiser atualizar;
        //Guardando os valores existentes da conta em variáveis;
        let nome = produto.nome;
        let preco = produto.preco;
        const tipo = produto.tipo;

        //Atualização do dado nome
        console.log(`\nAgência atual: ${nome}`);
        console.log("Digite a nova agência: \n(Pressione ENTER para manter o valor atual)");
        let entrada = Input.question("");

        nome = entrada.trim() === "" ? nome: entrada;//Verifica se o valor digitado foi vazio ou não e atribui a variável.

        //Atualização do dado preço
        console.log(`\nSaldo atual: ${preco}`);
        console.log("Digite o novo saldo: \n(Pressione ENTER para manter o valor atual)");
        entrada = Input.question("");

        preco = entrada.trim() === "" ? preco : parseFloat(entrada.replace(",", "."));
        //Verifica se o valor digitado foi vazio ou não e atribui a variável. Também converte string para float. Também substitui 
        // o ponto pelo virgulinha para evitar problemas com o parseFloat;
        
        //Verificação do tipo da conta
        switch (tipo) {
            case 1:{
                //Atualização dos dados da Conta Corrente
                //Conta Corrente
                let generico = (produto as Medicamento).Generico;//"as" para dizer que o tipo da variável eh ContaCorrente
                console.log(`\nNome genérico: ${generico}`);
                console.log("Digite o novo nome genérico: \n(Pressione ENTER para manter o valor atual)");
                entrada = Input.question("");

                generico = entrada.trim() === "" ? generico : entrada;
                 //ID: number, nome: string, tipo: number, preco: number, generico: string
                produtos.atualizarProduto(new Medicamento(id, nome, tipo, preco, generico));
                break;
            }
            case 2:{
                //Atualização dos dados da Conta Poupanca
                //Conta Poupanca
                let fragrancia = (produto as Cosmetico).fragrancia;//"as" para dizer que o tipo da variável eh ContaPoupanca

                console.log(`\nFragrância atual: ${fragrancia}`);
                console.log("Digite a nova fragância: \n(Pressione ENTER para manter o valor atual)");
                let entrada = Input.question("");

                fragrancia = entrada.trim() === "" ? fragrancia : entrada;//Igual feito na agencia;
                //ID: number, nome: string, tipo: number, preco: number, generico: string
                produtos.atualizarProduto(new Cosmetico(id, nome, tipo, preco, fragrancia));
                break;
            }
        }
    } else {
        console.log(colors.fg.red, `\nProduto de ID ${id} não encontrado!`, colors.reset);
    }

}
//opção 5 - Deletar uma conta pelo número;
function deletarProduto(): void {
    console.log("Digite o ID do produto: ");
    const id = Input.questionInt("");

    console.log("Tem certeza que deseja deletar essa produto?");
    const confirmar = Input.keyInSelect(["Sim", "Nao"], "", { cancel: false }) + 1; //Confirmação de exclusão para segurança dos dados;

    if (confirmar === 2) {
        console.log("Operação cancelada!");
        return;
    }
    produtos.deletarProduto(id);
}

//Função sobre, apenas mostra os dados da pessoa que desenvolveu (Eu);
export function sobre(): void {
    console.log("\n****************************************************");
    console.log("\nProjeto de controle de produtos de farmácia");
    console.log("Desenvolvido por: ");
    console.log("Mateus Santos Vieira");
    console.log("mateus.santos.vieira.eng.elt@gmail.com");
    console.log("https://github.com/Mateus-Santos13");
    console.log("\n****************************************************");
}

//Função de pausa entre as opções do menu;
function keyPress(): void {
    console.log("\nPressione ENTER para continuar...");
    Input.prompt();
}

function criarProdutosTeste(): void {

    // Instâncias da Classe ContaCorrente
    //ID: number, nome: string, tipo: number, preco: number, generico: string
    produtos.cadastrarProduto(new Medicamento(produtos.gerarID(), "Tylenol", 1, 10.00,"Paracetamol"));
    produtos.cadastrarProduto(new Medicamento(produtos.gerarID(), "Novalgina", 1, 20.00,"Dipirona"));

    // Instâncias da Classe ContaPoupança
    //ID: number, nome: string, tipo: number, preco: number, fragrancia: string
    produtos.cadastrarProduto(new Cosmetico(produtos.gerarID(), "Sabonete natural", 2, 10.00,"Limão Siciliano"));
    produtos.cadastrarProduto(new Cosmetico(produtos.gerarID(), "Loção hidratante", 2, 10.00,"Cereja")); 
}
main();