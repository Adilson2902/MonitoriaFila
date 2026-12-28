#include "Fila.h"

#include <ostream>

void Fila::enfileirar(int numero) {
    No* novo = new No{numero, nullptr};
    if (ultimo) ultimo->proximo = novo;
    else primeiro = novo;
    ultimo = novo;
    ++quantidade;
}

bool Fila::desenfileirar(int& numero) {
    if (!primeiro) return false;
    No* removido = primeiro;
    numero = removido->numero;
    primeiro = removido->proximo;
    if (!primeiro) ultimo = nullptr;
    delete removido;
    --quantidade;
    return true;
}

void Fila::anexar(Fila& origem) noexcept {
    if (this == &origem || !origem.primeiro) return;
    if (ultimo) ultimo->proximo = origem.primeiro;
    else primeiro = origem.primeiro;
    ultimo = origem.ultimo;
    quantidade += origem.quantidade;
    origem.primeiro = origem.ultimo = nullptr;
    origem.quantidade = 0;
}

void Fila::limpar() {
    int numero;
    while (desenfileirar(numero)) {}
}

void Fila::exibir(std::ostream& saida) const {
    if (!primeiro) saida << "Fila vazia";
    else {
        saida << "Fila:";
        for (const No* atual = primeiro; atual; atual = atual->proximo)
            saida << ' ' << atual->numero;
    }
    saida << '\n';
}
