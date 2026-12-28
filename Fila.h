#pragma once

#include <iosfwd>
#include <cstddef>

// A fila é dona dos nós. Os dois extremos são nulos quando está vazia.
class Fila {
    struct No {
        int numero;
        No* proximo;
    };
    No* primeiro = nullptr;
    No* ultimo = nullptr;
    std::size_t quantidade = 0;

public:
    Fila() = default;
    Fila(const Fila&) = delete;
    Fila& operator=(const Fila&) = delete;
    ~Fila() { limpar(); }

    std::size_t tamanho() const noexcept { return quantidade; }

    bool extremos(int& inicio, int& fim) const noexcept {
        if (!primeiro) return false;
        inicio = primeiro->numero;
        fim = ultimo->numero;
        return true;
    }

    // Concatena os nós em tempo constante e deixa a fila de origem vazia.
    void anexar(Fila& origem) noexcept;
    void enfileirar(int numero);
    bool desenfileirar(int& numero);
    void exibir(std::ostream& saida) const;
    void limpar();
};
