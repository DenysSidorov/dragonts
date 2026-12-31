A veces queremos usar el clásico bucle `for` con un índice para recorrer un array, pero en ese caso TypeScript no comprueba de ningún modo que accedamos a los elementos por un índice real (que no supere la longitud del array), ni que no estemos usando como índice un número arbitrario o el índice de otro array (en bucles anidados, al recorrer matrices o grafos):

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

Puedes activar la opción [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) (en `tsconfig.json`), pero entonces, cada vez que accedas a un elemento del array, tendrás que comprobar que existe, lo que resulta algo verboso e incómodo, sobre todo porque en un recorrido `for` como este estamos seguros de que el índice no supera la longitud del array:

```ts
const numbers = [5, 7];

for (let i = 0; i < numbers.length; i += 1) {
    const current = numbers[i];

    if (current !== undefined) {
        console.log(current.toFixed());
    }
}
```

Escribe una función de aserción `assertArrayIndex(array, key)` que se pueda aplicar a cualquier `array` (con una cadena única arbitraria `key`, necesaria para distinguir los arrays a nivel de tipos) y que permita acceder a los elementos de ese array solo mediante el índice obtenido de él con el tipo genérico especial `Index<typeof array>` (esta funcionalidad requiere activar la opción [noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig#noUncheckedIndexedAccess) en `tsconfig.json`):

```ts
const numbers = [5, 7];

assertArrayIndex(numbers, 'numbers');

for (let i = 0 as Index<typeof numbers>; i < numbers.length; i += 1) {
    console.log(numbers[i].toFixed());
}
```

Al acceder con ese índice se debe garantizar que el elemento existe en el array; al acceder con cualquier otro índice no hay tal garantía (el elemento puede no existir):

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

La función `assertArrayIndex` no se puede llamar con tuplas (porque en ellas el acceso a los elementos ya está bien tipado):

```ts
const tuple = [5, 7] as const;

// @ts-expect-error
assertArrayIndex(tuple, 'tuple');
```

(Más consideraciones de diseño sobre la API propuesta: [#925](https://github.com/type-challenges/type-challenges/issues/925#issuecomment-780889329).)
