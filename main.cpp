#include "Fila.h"
#include <iostream>

int main() {
    Fila fila;
    int opcao, numero;
    while (std::cout << "1 Adicionar | 2 Remover | 3 Exibir | 4 Limpar | 5 Sair\n> ",
           std::cin >> opcao) {
        switch (opcao) {
        case 1:
            std::cout << "Número: ";
            if (!(std::cin >> numero)) {
                std::cerr << "Informe um número inteiro.\n";
                return 1;
            }
            fila.enfileirar(numero);
            break;
        case 2:
            if (fila.desenfileirar(numero)) std::cout << "Removido: " << numero << '\n';
            else std::cout << "Fila vazia\n";
            break;
        case 3: fila.exibir(std::cout); break;
        case 4: fila.limpar(); std::cout << "Fila esvaziada\n"; break;
        case 5: return 0;
        default: std::cerr << "Escolha uma opção entre 1 e 5.\n";
        }
    }
    if (std::cin.eof()) return 0;
    std::cerr << "Opção inválida.\n";
    return 1;
}
