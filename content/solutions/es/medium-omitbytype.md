---
id: 2852
title: OmitByType
lang: es
level: medium
tags: object
origin: ghaiklor
---

## Reto

De ```T```, elige el conjunto de propiedades cuyo tipo no es asignable a ```U```.

Por ejemplo

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## Solución

El ejemplo del reto ya nos da una pista: hay que trabajar con tipos mapeados. A partir de un tipo objeto, debemos crear otro que sea un subconjunto del primero.

Empezaremos con el tipo vacío que hay que implementar:

```typescript
type OmitByType<T, U> = any;
```

El objetivo es obtener un subconjunto, así que empecemos copiando el objeto completo. Es una implementación clásica con tipos mapeados:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

Lo que ocurre aquí es que se enumeran todas las propiedades del parámetro de tipo `T`, que pasan al tipo objeto nuevo que hemos creado. Así tenemos una copia.

Ahora hay que filtrar algunas propiedades. Para ello podemos usar el cambio de claves. Debemos comprobar si el tipo del valor coincide con el que se ha proporcionado:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

Si el tipo del valor coincide con el del parámetro de tipo `U`, debemos devolver el tipo `never`. Así la propiedad no se incluirá en el objeto nuevo. En cambio, si los tipos no coinciden, devolvemos la propiedad tal cual:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
