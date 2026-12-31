---
id: 1130
title: ReplaceKeys
lang: es
level: medium
tags: object-keys
origin: ghaiklor
---

## Reto

Implementa un tipo ReplaceKeys que sustituya claves en los tipos de una unión; si algún tipo no tiene esa clave, omite la sustitución. El tipo recibe tres argumentos.

Por ejemplo:

```ts
type NodeA = {
  type: "A"
  name: string
  flag: number
}

type NodeB = {
  type: "B"
  id: number
  flag: number
}

type NodeC = {
  type: "C"
  name: string
  flag: number
}

type Nodes = NodeA | NodeB | NodeC

type ReplacedNodes = ReplaceKeys<
  Nodes,
  "name" | "flag",
  { name: number; flag: string }
> // {type: 'A', name: number, flag: string} | {type: 'B', id: number, flag: string} | {type: 'C', name: number, flag: string} // would replace name from string to number, replace flag from number to string.

type ReplacedNotExistKeys = ReplaceKeys<Nodes, "name", { aa: number }> // {type: 'A', name: never, flag: number} | NodeB | {type: 'C', name: never, flag: number} // would replace name to never
```

## Solución

Tenemos una unión de interfaces; hay que recorrerlas y sustituir claves en ellas. Aquí ayudarán tanto la distributividad como los tipos mapeados.

Empezaré diciendo que los tipos mapeados de TypeScript también son distributivos. Significa que podemos escribir un tipo mapeado que recorra las claves de la interfaz y, a la vez, se distribuya sobre la unión. Pero no vayamos tan rápido; lo explico un poco.

Ya sabes que podemos escribir un tipo condicional que acepte una unión y que recorrerá sus elementos. Nos ha ayudado mucho en otros retos. Cada vez que escribes algo como `U extends any ? U[] : never`, lo que ocurre en realidad es que, en cada iteración, `U` pasa a ser un elemento de la unión `U` en la rama verdadera.

Lo mismo se aplica a los tipos mapeados. Podemos escribir un tipo mapeado que recorra las claves del parámetro de tipo, y en realidad se recorre cada elemento de la unión por separado, no la unión completa.

Así que empezamos por lo más sencillo. Tomamos todos los elementos de la unión `U` (gracias a la distributividad), recorremos las claves de cada uno y devolvemos una copia.

```typescript
type ReplaceKeys<U, T, Y> = { [P in keyof U]: U[P] };
```

De este modo obtenemos una simple copia de lo que ha entrado por el parámetro de tipo `U`. Ahora hay que filtrar las claves que están en `T` y en `Y`.

Primero comprobamos si la propiedad actual está en la lista de claves que actualizar (en el parámetro de tipo `T`).

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? never : never;
};
```

Si está, significa que se ha pedido actualizar la clave y que se ha indicado un tipo para sustituirla. Pero no podemos estar seguros de que esa clave exista ahí. Así que debemos comprobar si la misma propiedad existe en las claves de `Y`.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? never : never) : never;
};
```

Si ambas condiciones se cumplen, conocemos la clave y el tipo por el que hay que sustituirla. Así que devolvemos el tipo indicado en `Y`.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : never;
};
```

En cambio, si la clave que actualizar está en el parámetro de tipo `T` pero no en `Y`, debemos devolver `never` (según el enunciado). El último caso es cuando la clave no está ni en `T` ni en `Y`. Entonces omitimos la sustitución y tomamos el tipo que tenga en la interfaz original.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : U[P];
};
```

Los tipos mapeados distributivos nos han permitido una solución más legible. Sin ellos, tendríamos que aplicar tipos condicionales para recorrer `U` y poner los tipos mapeados dentro de la rama verdadera.

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
