---
id: 612
title: KebabCase
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Convierte una cadena en `camelCase` o `PascalCase` a `kebab-case`.

`FooBarBaz` -> `foo-bar-baz`

Por ejemplo

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```

## Solución

Este reto tiene mucho en común con el reto [«CamelCase»](./hard-camelcase.md). Empezamos con la inferencia: necesitamos conocer el primer carácter y la cola.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : never;
```

Cuando ya no hay patrón de carácter y cola, hemos terminado con la cadena y no queda nada. Así que devolvemos la cadena de entrada sin cambios.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : S;
```

Pero si hay patrón, debemos tratar dos casos. El primero es cuando la cola no empieza por mayúscula y el segundo, cuando sí. Para comprobarlo podemos usar el tipo `Uncapitalize`.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? never
    : never
  : S;
```

¿Qué hacemos si la cola no empieza por mayúscula? Puede que tengamos, por ejemplo, «Foo» o «foo». Así que pasamos a minúscula el primer carácter y dejamos la cola sin modificar. No olvides que hay que seguir aplicando el tipo para procesar los demás caracteres.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : never
  : S;
```

El último caso es cuando la cola empieza por mayúscula, por ejemplo «fooBar». Hay que pasar a minúscula el primer carácter, añadir el guion y seguir procesando la cola de forma recursiva. No hace falta pasar la cola a minúscula aquí, porque ya se hará en `Uncapitalize<C>`.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : `${Uncapitalize<C>}-${KebabCase<T>}`
  : S;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
