---
id: 18
title: Length of Tuple
lang: es
level: easy
tags: tuple
origin: ghaiklor
---

## Reto

Dada una tupla, crea un genérico `Length` que obtenga su longitud

Por ejemplo:

```ts
type tesla = ['tesla', 'model 3', 'model X', 'model Y']
type spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

type teslaLength = Length<tesla>  // expected 4
type spaceXLength = Length<spaceX> // expected 5
```

## Solución

Sabemos que en JavaScript podemos usar la propiedad `length` para conocer la longitud de un array. En los tipos podemos hacer lo mismo:

```ts
type Length<T extends any> = T["length"];
```

Pero así obtenemos el error de compilación `Type 'length' cannot be used to index type 'T'.`. Podríamos darle una pista a TypeScript y decirle que nuestro parámetro de tipo tiene la propiedad `length`:

```ts
type Length<T extends { length: number }> = T["length"];
```

Sin embargo, en ese caso T abarca tanto arrays como cadenas. En su lugar, comprueba que T es un array con:

```ts
type Length<T extends readonly any[]> = T["length"];
```

## Referencias

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
