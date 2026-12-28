# Fila encadeada em C++

**C++ · Estruturas de dados**

O menu permite inserir, listar e retirar elementos de uma fila. A classe Fila administra os nós e mantém os dois extremos.

## Juntar filas e consultar extremos

A opção 6 informa a quantidade e os valores do primeiro e do último nó sem retirar elementos. No código, `fila.anexar(outra)` move todos os nós para o fim de `fila` em O(1). A fila de origem pode ser reutilizada. Anexar uma fila a si mesma não altera os nós.

Use `g++ -std=c++14 teste.cpp Fila.cpp -o teste && ./teste` para verificar as operações.

## Por onde começar

- [main.cpp](./main.cpp)
- [Fila.h](./Fila.h)
- [Fila.cpp](./Fila.cpp)

## Execução local

```bash
g++ -std=c++14 -Wall main.cpp Fila.cpp -o fila
./fila
```

## Como conferir

Inclua dois registros distintos pela opção 1, liste com 3, remova o primeiro com 2 e liste outra vez. Em uma fila FIFO, o segundo registro deve permanecer. A opção 5 encerra o programa.

## Fila de atendimento

Distribua chegadas entre guichês, avalie o tempo de espera e dimensione a fila.

Baixe o repositório e abra [o painel local](atendimento/index.html) no navegador. O exemplo já vem preenchido. Cada linha traz nome, chegada em minutos e duração. Exemplo Ana;3;8. O instante zero marca a abertura. Use **Fixar referência**, altere os parâmetros e clique em **Analisar** para comparar os indicadores.

O limite conta somente quem aguarda. A ordem das linhas desempata chegadas simultâneas. A utilização considera da abertura ao último término. Até 500 chegadas. A análise roda localmente e não altera a aplicação. Use dados fictícios. O CSV respeita a busca e a ordenação. O JSON inclui toda a entrada e os parâmetros.

Para testar o cálculo com Node.js 18 ou superior, execute `node --test atendimento/atendimento.test.cjs`.
