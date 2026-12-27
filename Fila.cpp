#include "Fila.h"

#include <ostream>

void Fila::enfileirar(int numero) {
    No* novo = new No{numero, nullptr};
    if (ultimo) ultimo->proximo = novo;
    else primeiro = novo;
    ultimo = novo;
}

bool Fila::desenfileirar(int& numero) {
    if (!primeiro) return false;
    No* removido = primeiro;
    numero = removido->numero;
    primeiro = removido->proximo;
    if (!primeiro) ultimo = nullptr;
    delete removido;
    return true;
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
