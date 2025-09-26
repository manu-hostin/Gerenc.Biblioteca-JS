const prompt = require('prompt-sync')();

catalogo = [];

function menu (){
    console.log("=== MENU ===");
    console.log("Adicionar livro; \n2. Listar livros; \n3. Buscar livro; \n4. Editar Livro; \n5. Alterar Disponibilidade; \n6. Remover Livro.");
 
};

function adicionarLivro (titulo, autor, anoPublicacao, genero) {

    let livro = {
        titulo,
        autor,
        anoPublicacao, 
        genero,
        disponibilidade: "Disponível"
    };
    catalogo.push(livro);
}

function listarLivros() {
    console.log("📚 Catálogo de Livros:");
    console.log(catalogo);
}

function buscarLivro () {
    console.log("📚 Buscar Livros: ");

    let resposta = prompt("Digite sua busca: ");


    const resultados = catalogo.filter(livro =>
        livro.titulo.toLowerCase().includes(resposta.toLowerCase())
    );

    if(resultados.length === 0){
            console.log("Nenhum resultado encontrado!"); 
    } else {
        console.log("\n📚 Resultado da busca:");
        resultados.forEach(livro => {
            console.log(`${livro.titulo} - ${livro.autor}\n${livro.anoPublicacao} - ${livro.genero}\n${livro.disponibilidade}`);
    });
    }

}

function editarLivro(titulo, autor, anoPublicacao, genero){
    console.log("Livros disponíveis: \n");

    catalogo.forEach((livro) =>{
        console.log(`\n${livro.titulo} - ${livro.autor}\n${livro.anoPublicacao} - ${livro.genero}\n${livro.disponibilidade}`);
    })
    
    const tituloEditar = prompt("\nDigite o título do livro que deseja editar: ");
    const livro = catalogo.find(livroEditar => livroEditar.titulo.toLowerCase() === tituloEditar.toLocaleLowerCase());

    if(!livro){
        console.log("\nLivro não encontrado.");
    } else {
        livro.titulo = prompt ("Digite o novo título: ");
        livro.autor = prompt ("Digite o novo autor: ");
        livro.anoPublicacao = prompt ("Digite o novo ano de publicação: ");
        livro.genero = prompt ("Digite o novo gênero: ");

        console.log("\nLivro editado com sucesso!");
    }

}

function alterarDisponibilidade(){
    console.log("Livros disponíveis:");

    catalogo.forEach(livro => {
         console.log(`\n${livro.titulo} - ${livro.autor}\n${livro.anoPublicacao} - ${livro.genero}\n${livro.disponibilidade}`);
    });

    const tituloEditarDisponibilidade = prompt("\nDigite o título do livro que deseja editar a disponibilidade: ");
    const livro = catalogo.find(tituloEd => tituloEd.titulo.toLowerCase() === tituloEditarDisponibilidade.toLowerCase() )
    
    if(!livro){
        console.log("\nLivro não encontrado.");
    } else {
        livro.disponibilidade = prompt("Digite a nova disponibilidade do livro (emprestado ou disponível): ");

        console.log("Disponibilidade alterada com sucesso!");
    }
}

function removerLivro(){
    
}

module.exports = {
    menu,
    adicionarLivro,
    listarLivros,
    buscarLivro,
    editarLivro,
    alterarDisponibilidade,
    removerLivro
};