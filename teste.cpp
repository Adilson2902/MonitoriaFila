// g++ -std=c++14 -Wall -Wextra -pedantic teste.cpp Fila.cpp -o teste && ./teste
#include "Fila.h"
#include <cassert>
#include <sstream>

int main() {
    Fila fila;
    int numero = -1;
    assert(!fila.desenfileirar(numero));
    fila.enfileirar(10);
    fila.enfileirar(20);
    assert(fila.desenfileirar(numero) && numero == 10);
    fila.enfileirar(30);
    std::ostringstream saida;
    fila.exibir(saida);
    assert(saida.str() == "Fila: 20 30\n");
    assert(fila.desenfileirar(numero) && numero == 20);
    assert(fila.desenfileirar(numero) && numero == 30);
    assert(!fila.desenfileirar(numero));
    fila.enfileirar(-1);
    fila.limpar();
    fila.limpar();
    fila.enfileirar(42);
    assert(fila.desenfileirar(numero) && numero == 42);
    for (int i = 0; i < 50000; ++i) fila.enfileirar(i);
}
