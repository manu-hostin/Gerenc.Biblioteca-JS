const prompt = require('prompt-sync')();

const biblioteca = require('./biblioteca');


while (true) {
    console.log("");
    biblioteca.menu();
    let opcao = Number(prompt("Digite a opção: "));

    switch (opcao) {
        case 0: {
            break;
        }
        case 1: {
            biblioteca.adicionarLivro("Todas suas (im)perfeições", "Colleen Hoover", 2019, "Romance");
            biblioteca.adicionarLivro("A Bela Adormecida", "Charles Perrault", 2013, "Conto de Fadas");
            console.log("\nLivros cadastrados com sucesso!");
            break;
        }
        case 2: {
            console.log("");
            biblioteca.listarLivros();

            break;
        }
        case 3: {
            console.log("");
            biblioteca.buscarLivro();

            break;
        }
        case 4: {
            console.log("");
            biblioteca.editarLivro();

            break;
        }
        case 5:{
            console.log("");
            biblioteca.alterarDisponibilidade();
        }
    }
}


/*
let catalogo = [
        {
            titulo: "Harry Potter",
            autor: "J.K. Rowling",
            anoPublicação: 1997,
            genero: "Fantasia",
            disponibilidade: "Disponível"
        },
        {
            titulo: "A Garota do Lago",
            autor: "Charlie Donlea",
            anoPublicação: 2016,
            genero: "Suspense",
            disponibilidade: "Disponível"
        },
        {
            titulo: "A Garota no trem",
            autor: "Paula Hawkins",
            anoPublicação: 2015,
            genero: "Suspense",
            disponibilidade: "Disponível"
        },
        {
            titulo: 'É Assim que Acaba',
            autor: 'Colleen Hoover',
            anoPublicacao: 2016,
            genero: 'Romance',
            disponibilidade: 'Disponível'
        },
        {
            titulo: 'A Coroa da Meia-Noite',
            autor: 'Sarah J. Maas',
            anoPublicacao: 2013,
            genero: 'Fantasia',
            disponibilidade: 'Disponível'
        },
        {
            titulo: 'Em Águas Sombrias',
            autor: 'Paula Hawkins',
            anoPublicacao: 2017,
            genero: 'Suspense',
            disponibilidade: 'Disponível'
        },
        {
            titulo: 'Cinder',
            autor: 'Marissa Meyer',
            anoPublicacao: 2012,
            genero: 'Conto de Fadas',
            disponibilidade: 'Disponível'
        },
        {
            titulo: 'Verity',
            autor: 'Colleen Hoover',
            anoPublicacao: 2018,
            genero: 'Suspense',
            disponibilidade: 'Disponível'
        },
    ];
return catalogo;

*/