// pilha.ts

// definir o array tipado como pilha de strings
let pilha: string[] = [];

// adicionando os elementos da lista com push
pilha.push("primeiro");
pilha.push("segundo");
pilha.push("terceiro");

// exibir a pilha no console
console.log("Pilha atual:", pilha); // ["primeiro", "segundo", "terceiro"]

// remover o último elemento da pilha e exibi-lo no console
const removido: string | undefined = pilha.pop();
console.log("Removido:", removido); // "terceiro"

// mostrando o topo da pilha (sem remover)
const topo: string | undefined = pilha[pilha.length - 1];
console.log("Topo da pilha:", topo); // segundo