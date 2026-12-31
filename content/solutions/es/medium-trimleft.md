---
id: 106
title: Trim Left
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `TrimLeft<T>`, que recibe un tipo de cadena exacto y devuelve una cadena nueva sin los espacios en blanco del principio.

Por ejemplo

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```

## Solución

Cuando hay que trabajar con cadenas de plantilla en los tipos, se usan los [tipos literales de plantilla](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types). Permiten modelar las cadenas en el sistema de tipos.

Aquí tenemos dos casos: la cadena con un espacio a la izquierda y la cadena sin él. Si hay un espacio, debemos inferir la otra parte de la cadena y volver a comprobar si empieza por un espacio. Si no lo hay, devolvemos la parte inferida sin cambios.

Escribamos un tipo condicional para poder usar la inferencia de tipos y combinarla con un tipo literal de plantilla:

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

Resulta que esto no es la solución. Algunas pruebas no pasan, porque no tratamos los saltos de línea ni las tabulaciones. Corrijámoslo sustituyendo el espacio en blanco por una unión de los tres:

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
