---
id: 108
title: Trim
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `Trim<T>`, que recibe un tipo de cadena exacto y devuelve una cadena nueva sin los espacios en blanco de ambos extremos.

Por ejemplo

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```

## Solución

La misma tarea que en [`TrimLeft<T>`](./medium-trimleft.md) (casi). Allí usamos [tipos literales de plantilla](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) para modelar la cadena en el sistema de tipos.

Ahora hay tres casos: un espacio en blanco a la izquierda, un espacio en blanco a la derecha y una cadena sin espacios en ninguno de los lados.

Empecemos modelando el caso del espacio a la izquierda. Combinando un tipo literal de plantilla con un tipo condicional, podemos inferir el resto de la cadena sin el espacio. En ese caso seguimos recortando los espacios de la izquierda de forma recursiva hasta que no quede ninguno, y entonces devolvemos la cadena sin cambios:

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

Cuando ya no quedan espacios a la izquierda, hay que comprobar si los hay a la derecha y hacer lo mismo:

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

Así recortamos los espacios de la izquierda y después los de la derecha, hasta que no queda ninguno, y simplemente devolvemos la propia cadena.

Pero ahora algunas pruebas fallan. Se debe a que no tratamos los saltos de línea ni las tabulaciones.

No quiero repetir la unión, así que creé un tipo separado y sustituí el espacio en blanco por él:

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## Referencias

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
