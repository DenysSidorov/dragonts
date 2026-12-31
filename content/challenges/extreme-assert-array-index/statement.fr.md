Nous voulons parfois utiliser la bonne vieille boucle `for` avec un index pour parcourir un tableau, mais TypeScript ne vérifie alors en aucune façon que nous accédons aux éléments par un index réel (qui ne dépasse pas la longueur du tableau), ni que nous n’utilisons pas comme index un nombre arbitraire ou l’index d’un autre tableau (dans des boucles imbriquées, pour parcourir des matrices ou des graphes) :

```ts
const matrix = [
    [3, 4],
    [5, 6],
    [7, 8],
];

// This example contains no type errors when the noUncheckedIndexedAccess option is off.
for (let i = 0; i < matrix.length; i += 1) {
    const columns: number[] = matrix[i];

    for (let j = 0; j < columns.length; j += 1) {
        const current: number = columns[i]; // oops! i instead of j

        console.log(
            current.toFixed(), // TypeError: Cannot read property 'toFixed' of undefined
        );
    }
}
```

Vous pouvez activer l’option [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) (dans `tsconfig.json`), mais il faudra alors vérifier l’existence de l’élément à chaque accès, ce qui est assez verbeux et peu pratique, d’autant que dans un tel parcours `for` nous sommes sûrs que l’index ne dépasse pas la longueur du tableau :

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

Écrivez une fonction d’assertion `assertArrayIndex(array, key)` applicable à n’importe quel `array` (avec une chaîne unique arbitraire `key`, nécessaire pour distinguer les tableaux au niveau des types), qui ne permet d’accéder aux éléments de ce tableau que par l’index obtenu à partir de lui grâce au type générique spécial `Index<typeof array>` (cette fonctionnalité exige l’option [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) dans `tsconfig.json`) :

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

Lors d’un accès par un tel index, l’existence de l’élément dans le tableau doit être garantie ; avec tout autre index, cette garantie n’existe pas (l’élément peut être absent) :

```ts
const matrix = [
    [3, 4],
    [5, 6],
    [7, 8],
];

assertArrayIndex(matrix, 'rows');

let sum = 0;

for (let i = 0 as Index<typeof matrix>; i < matrix.length; i += 1) {
    const columns: number[] = matrix[i];

    // @ts-expect-error: number | undefined in not assignable to number
    const x: number[] = matrix[0];

    assertArrayIndex(columns, 'columns');

    for (let j = 0 as Index<typeof columns>; j < columns.length; j += 1) {
        sum += columns[j];

        // @ts-expect-error: number | undefined in not assignable to number
        const y: number = columns[i];

        // @ts-expect-error: number | undefined in not assignable to number
        const z: number = columns[0];

        // @ts-expect-error: number[] | undefined in not assignable to number[]
        const u: number[] = matrix[j];
    }
}
```

La fonction `assertArrayIndex` ne peut pas être appelée sur des tuples (car l’accès à leurs éléments est déjà bien typé) :

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(Autres réflexions de conception sur l’API proposée : [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329).)
