---
id: 119
title: ReplaceAll
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `ReplaceAll<S, From, To>`, que sustituye todas las subcadenas `From` por `To` en la cadena dada `S`

Por ejemplo

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''> // expected to be 'types'
```

## Solución

Basaremos esta solución en la del tipo [`Replace`](./medium-replace.md).

La cadena de entrada `S` debe dividirse en tres partes: la que está a la izquierda de `From`, el propio `From` y la que está a su derecha. Podemos hacerlo con tipos condicionales e inferencia.

Una vez inferida la cadena y conocidas sus partes, podemos devolver un nuevo tipo literal de plantilla construido con ellas y con nuestra parte `To`:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

Esta solución sustituye una sola coincidencia, pero debemos sustituirlas todas. Se consigue fácilmente pasando la cadena nueva como parámetro al propio tipo (de forma recursiva):

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? ReplaceAll<`${L}${To}${R}`, From, To>
  : S;
```

Sin embargo, en la siguiente llamada recursiva se pueden sustituir caracteres de forma inesperada. Por ejemplo, la llamada `ReplaceAll<"fooo", "fo", "f">` llevará a `foo -> fo -> f`. Por eso hay que llevar la cuenta de la cadena ya procesada:

```typescript
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
  Before extends string = "",
> = From extends ""
  ? S
  : S extends `${Before}${infer L}${From}${infer R}`
  ? ReplaceAll<`${Before}${L}${To}${R}`, From, To, `${Before}${L}${To}`>
  : S;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
