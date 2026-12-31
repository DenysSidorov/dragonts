---
id: 5821
title: MapTypes
lang: es
level: medium
tags: map object utils
origin: ghaiklor
---

## Reto

Implementa `MapTypes<T, R>`, que transforma los tipos del objeto T en otros tipos definidos por el tipo R, que tiene la estructura siguiente

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### Ejemplos:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

Ten en cuenta que se puede proporcionar una unión de tipos:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

Si el tipo no existe en nuestro mapa, déjalo como estaba:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## Solución

En el reto hay tipos objeto, ¡así que los tipos mapeados vienen al rescate! Hay que enumerar el objeto y convertir los tipos de sus valores de uno a otro.

Empecemos con el tipo vacío que hay que implementar:

```typescript
type MapTypes<T, R> = any;
```

El parámetro de tipo `T` tiene el tipo objeto que hay que mapear, y `R`, la correspondencia. Definamos la interfaz de esa correspondencia como una restricción genérica sobre el parámetro de tipo `R`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

Antes de hacer ninguna conversión, empecemos con un tipo mapeado sencillo que copie el tipo de entrada `T`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

Ahora que tenemos un tipo que «copia» el tipo objeto, podemos empezar a añadir conversiones. Primero comprobemos si el tipo del valor coincide con el tipo de `mapFrom`, según el enunciado del reto:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

Si coincide, hay que sustituir el tipo del valor por el de `mapTo`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

En caso contrario, si no hay coincidencia, el enunciado pide devolver el tipo del valor sin convertir:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

En este punto pasamos todas las pruebas salvo la relacionada con la unión. El enunciado dice que la correspondencia se puede indicar como una unión de objetos.

Por eso también hay que recorrer las propias correspondencias. Para ello podemos sustituir `R['mapTo']` por un tipo condicional. Los tipos condicionales de TypeScript son distributivos, es decir, recorren cada elemento de la unión. Pero eso solo se aplica al tipo que está al principio del tipo condicional. Así que empezamos por el parámetro de tipo `R` y comprobamos si coincide con el tipo del valor:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

Los tipos condicionales distributivos recorrerán `R` y, si en algún momento hay coincidencia con el tipo del valor `T[P]`, devolvemos la conversión:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
