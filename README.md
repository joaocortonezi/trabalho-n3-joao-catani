# Landing Page - João Gabriel Catani Cortonezi

Landing Page de apresentação pessoal desenvolvida como atividade avaliativa (N3) da disciplina de Frontend Design Engineering, do curso de Análise e Desenvolvimento de Sistemas (UNIFASIPE).

## Sobre o projeto

A página funciona como um cartão de visita digital, com apresentação pessoal, portfólio de projetos, link de rede social e um formulário de orçamento que consome dados em tempo real da [BrasilAPI](https://brasilapi.com.br/) para facilitar a captação de clientes.

## Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript (sem frameworks)

## Funcionalidades

A página está dividida em seções (Início, Sobre, Serviços, Projetos, Orçamento e Contato) e conta com:

* Layout escuro e responsivo, com menu adaptado para mobile (menu hambúrguer).
* Seção de projetos com prévia (screenshot) de cada trabalho.
* Formulário de orçamento integrado a 3 serviços da BrasilAPI:
  * **CEP**: preenche automaticamente a cidade e o endereço do cliente.
  * **DDD**: identifica a região (estado) a partir do telefone informado.
  * **CNPJ**: preenche automaticamente o nome da empresa do cliente.

## Estrutura de pastas

```
trabalho-n3-joao-catani/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── favicon.svg
    ├── perfil.png
    └── previews/
        └── (screenshots dos projetos)
```

## Como rodar localmente

Basta abrir o arquivo `index.html` no navegador, ou usar uma extensão como o Live Server.

## Hospedagem

O projeto está versionado no GitHub e hospedado na Vercel.

## Autor

João Gabriel Catani Cortonezi, Front-end Developer.
[Instagram](https://www.instagram.com/joao.cortonezi/)
