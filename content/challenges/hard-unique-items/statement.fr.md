Certains concepts de TypeScript ne peuvent pas être décrits par des types, mais peuvent s’exprimer par des contraintes. Par exemple, on ne peut pas définir un type pour les nombres positifs, mais on peut vérifier si un type littéral numérique est positif. L’un des modèles pour appliquer ces contraintes est la fonction identité contrainte (constrained identity function, CIF). Une CIF prend un paramètre, infère son type, effectue des vérifications supplémentaires et renvoie le paramètre inchangé.

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

Écrivez une CIF `uniqueItems` qui prend un tuple de littéraux et garantit qu’ils sont tous uniques. Vous pouvez utiliser des tuples modifiables ou readonly.

Tâche bonus : des messages d’erreur utiles au lieu de `not assignable to never`. Tâche bonus : seuls les éléments répétés du tuple doivent être signalés comme erreurs, pas l’argument entier.
