---
id: 531
title: String to Union
lang: es
level: medium
tags: union string
origin: ghaiklor
---

## Reto

Implementa el tipo String to Union. Recibe un argumento de cadena. El resultado debe ser una unión de las letras recibidas

Por ejemplo

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

## Solución

En este reto hay que recorrer cada carácter y añadirlo a la unión. Recorrer los caracteres es fácil, así que empecemos por ahí. Basta con inferir dos partes de la cadena: el primer carácter y la cola:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

Aquí obtenemos dos parámetros de tipo, `C` y `T` (el carácter y la cola, respectivamente). Para seguir recorriendo los caracteres, hay que llamar a nuestro tipo de forma recursiva y pasarle la cola:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

Solo falta la propia unión. Hay que añadirle el primer carácter y, como en el caso base `StringToUnion` devuelve `C | never`, basta con añadir la unión con `C`:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
