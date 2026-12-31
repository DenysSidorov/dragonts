---
id: 527
title: Append to Object
lang: es
level: medium
tags: object-keys
origin: ghaiklor
---

## Reto

Implementa un tipo que añada un campo nuevo a la interfaz. El tipo recibe tres argumentos. El resultado debe ser un objeto con el campo nuevo.

Por ejemplo

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

## Solución

Cuando queremos modificar objetos o interfaces en TypeScript, suelen ser útiles los tipos intersección. Este reto no es una excepción. Probé a escribir un tipo que toma todo `T` más un objeto con la propiedad nueva:

```typescript
type AppendToObject<T, U, V> = T & { [P in U]: V };
```

Por desgracia, esta solución no satisface las pruebas. Esperan un tipo plano, no una intersección. Así que debemos devolver un tipo objeto con todas las propiedades más la nuestra. Empezaré mapeando las propiedades de `T`:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T]: T[P] };
```

Ahora hay que añadir a esas propiedades de `T` nuestra propiedad nueva `U`. Es fácil, este es el truco: nada te impide pasar una unión al operador `in`:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T | U]: T[P] };
```

Así obtenemos todas las propiedades de `T` más las de `U`, justo lo que necesitamos. Corrijamos ahora unos pequeños errores añadiendo una restricción a `U`:

```typescript
type AppendToObject<T, U extends string, V> = { [P in keyof T | U]: T[P] };
```

Lo único que TypeScript no puede resolver ahora es que `P` puede no estar en `T`, porque `P` es una unión de `T` y `U`. Debemos tratar ese caso: si `P` pertenece a `T`, tomamos `T[P]`; si no, pasamos `V`:

```typescript
type AppendToObject<T, U extends string, V> = {
  [P in keyof T | U]: P extends keyof T ? T[P] : V;
};
```

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
