#pragma once

#include <iosfwd>

// A fila é dona dos nós. Os dois extremos são nulos quando está vazia.
class Fila {
    struct No {
        int numero;
        No* proximo;
    };
    No* primeiro = nullptr;
    No* ultimo = nullptr;

public:
    Fila() = default;
    Fila(const Fila&) = delete;
    Fila& operator=(const Fila&) = delete;
    ~Fila() { limpar(); }

    void enfileirar(int numero);
    bool desenfileirar(int& numero);
    void exibir(std::ostream& saida) const;
    void limpar();
};
