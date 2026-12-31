---
id: 645
title: Diff
lang: es
level: medium
tags: object
origin: ghaiklor
---

## Reto

Obtén un `Object` que sea la diferencia entre `O` y `O1`

## Solución

Vemos que este reto nos pide manipular objetos. Así que es muy probable que los tipos mapeados vengan al rescate.

Empecemos con un tipo mapeado que recorra la unión de las propiedades de ambos objetos. Al fin y al cabo, antes de calcular la diferencia hay que reunir todas las propiedades de los dos.

```typescript
type Diff<O, O1> = { [P in keyof O | keyof O1]: never };
```

Al recorrer las propiedades, debemos comprobar si la propiedad existe en `O` o en `O1`. Por eso añadimos un tipo condicional que averigüe de dónde tomar el tipo del valor.

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

¡Genial! Tenemos un objeto que es la unión de todas las propiedades de ambos objetos. Lo último que falta es filtrar las propiedades que existen en los dos.

¿Cómo obtenemos todas las propiedades que existen en ambos objetos? ¡Con los tipos intersección! Obtenemos el tipo intersección y lo excluimos de nuestro tipo mapeado `P`.

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1 as Exclude<P, keyof O & keyof O1>]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping in Mapped Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
