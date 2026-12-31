---
id: 114
title: CamelCase
lang: es
level: hard
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `CamelCase<T>`, que convierte una cadena en `snake_case` a `camelCase`.

Por ejemplo

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```

## Solución

Hay un patrón común que podemos usar para inferir las partes de la cadena: el guion. Todo lo que está antes del guion es la cabeza, y todo lo que está después, la cola. Infiramos esas partes.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : never;
```

¿Y si no aparece ese patrón? Devolvemos la cadena de entrada sin cambios.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : S;
```

Pero si aparece, hay que quitar el guion y poner en mayúscula la primera letra de la cola. Tampoco olvidamos que puede haber otras subcadenas por procesar, así que lo hacemos de forma recursiva.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

El problema ahora es que no tratamos los casos en los que la cola ya empieza por mayúscula. Podemos corregirlo comprobando si la cola se puede asignar a la cola con mayúscula inicial.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? never
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

¿Qué hacemos si la cola ya empieza por mayúscula? Debemos conservar el guion y simplemente saltarnos esa parte. Por supuesto, también de forma recursiva.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? `${H}-${CamelCase<T>}`
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

Ya tenemos un tipo que puede pasar a «camelCase» los tipos literales de plantilla. ¡Genial!

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
