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
    Fila outra;
    int inicio = -1, fim = -1;
    assert(!outra.extremos(inicio, fim) && inicio == -1 && fim == -1);
    fila.anexar(outra);
    assert(fila.tamanho() == 0);
    outra.enfileirar(7);
    fila.anexar(outra);
    assert(outra.tamanho() == 0 && fila.tamanho() == 1);
    outra.enfileirar(8);
    outra.enfileirar(9);
    fila.anexar(outra);
    fila.anexar(fila);
    assert(fila.tamanho() == 3 && !outra.extremos(inicio, fim));
    assert(fila.extremos(inicio, fim) && inicio == 7 && fim == 9);
    for (int i=7; i<=9; ++i) assert(fila.desenfileirar(numero) && numero == i);
    assert(fila.tamanho() == 0);
    for (int i = 0; i < 50000; ++i) fila.enfileirar(i);
}
