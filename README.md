# Fila encadeada em C++

**C++ · Estruturas de dados**

O menu permite inserir, listar e retirar elementos de uma fila. As operações recebem referências aos ponteiros, então uma alteração no primeiro nó precisa ficar visível para o chamador.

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
