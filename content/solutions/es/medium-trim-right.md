---
id: 4803
title: Trim Right
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `TrimRight<T>`, que recibe un tipo de cadena exacto y devuelve una cadena nueva sin los espacios en blanco del final.

Por ejemplo:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## Solución

Este reto es realmente igual que otros dos, [Trim](./medium-trim.md) y [Trim Left](./medium-trimleft.md). Pero esta vez hay que eliminar los espacios en blanco de la derecha.

Empezamos, como siempre, con el tipo vacío que hay que implementar:

```typescript
type TrimRight<S extends string> = any;
```

¿Cómo comprobamos si la cadena termina en un espacio en blanco? Podemos usar un tipo condicional: tomamos el tipo literal de cadena de entrada y añadimos un espacio al final:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

Fíjate en la parte `infer T`. Si la cadena termina realmente en un espacio, debemos tomar la parte sin él. Por eso inferimos esa parte de la cadena en el parámetro de tipo `T`.

Con la parte de la cadena sin el espacio de la derecha, podemos devolverla:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

Pero así solo resolvemos el problema para un único espacio. ¿Y si hay más? Para cubrir esos casos, hay que seguir eliminándolos hasta que no quede ninguno. Se consigue fácilmente llamando al mismo tipo de forma recursiva:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

Ahora nuestro tipo irá eliminando los espacios uno a uno, de forma recursiva, hasta que no quede ninguno. Entonces el tipo condicional no se cumple y pasamos a la rama falsa. Como ahí ya no hay ningún espacio, podemos devolver la cadena de entrada sin modificar:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

Pensé que esta era la solución, pero vemos que algunas pruebas fallan. El motivo es que no tratamos los caracteres de tabulación y de salto de línea. Así que pasémoslos a un tipo separado, `Whitespace`, con la lista de caracteres que hay que tratar:

```typescript
type Whitespace = " " | "\n" | "\t";
```

Y ahora basta con sustituir el carácter escrito directamente por ese tipo:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

La solución completa, con ambos tipos, es:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## Referencias

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
