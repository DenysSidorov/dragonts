Às vezes queremos usar o bom e velho laço `for` com um índice para percorrer o array, mas nesse caso o TypeScript não verifica de forma alguma que acessamos os elementos por um índice real (que não passe do tamanho do array), nem que não estamos usando como índice um número arbitrário ou o índice de outro array (em laços aninhados, para percorrer matrizes ou grafos):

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

Você pode ativar a opção [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) (no `tsconfig.json`), mas aí, a cada acesso a um elemento do array, será preciso verificar se ele existe, o que é um tanto verboso e inconveniente, ainda mais porque em um percurso `for` como esse temos certeza de que o índice não passa do tamanho do array:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

Escreva uma função de asserção `assertArrayIndex(array, key)` que possa ser aplicada a qualquer `array` (com uma string única arbitrária `key`, necessária para distinguir os arrays no nível dos tipos) e que permita acessar os elementos desse array somente pelo índice obtido dele com o tipo genérico especial `Index<typeof array>` (essa funcionalidade exige ativar a opção [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) no `tsconfig.json`):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

Ao acessar por esse índice, deve haver a garantia de que o elemento existe no array; ao acessar por qualquer outro índice, não há essa garantia (o elemento pode não existir):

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

A função `assertArrayIndex` não pode ser chamada com tuplas (pois nelas o acesso aos elementos já é bem tipado):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(Mais considerações de design sobre a API proposta: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329).)
