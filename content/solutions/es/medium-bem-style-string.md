---
id: 3326
title: BEM Style String
lang: es
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## Reto

La metodología Bloque, Elemento, Modificador (BEM) es una convención popular para nombrar clases en CSS.

Por ejemplo, el componente bloque se representa como `btn`, un elemento que depende del bloque como `btn__price` y un modificador que cambia el estilo del bloque como `btn--big` o `btn__price--warning`.

Implementa `BEM<B, E, M>`, que genera una unión de cadenas a partir de estos tres parámetros, donde `B` es un literal de cadena y `E` y `M` son arrays de cadenas (pueden estar vacíos).

## Solución

En este reto se nos pide construir una cadena concreta siguiendo unas reglas. Hay 3 reglas que cumplir: bloque, elemento y modificador. Para simplificar el aspecto general de la solución, propongo dividirlas en tres tipos separados.

Empezamos por el primero, Block:

```typescript
type Block<B extends string> = any;
```

Este es bastante sencillo, porque solo hay que devolver un tipo literal de plantilla formado por un parámetro de tipo de entrada:

```typescript
type Block<B extends string> = `${B}`;
```

El siguiente es Element. No es un simple tipo literal de plantilla como Block, porque existe el caso en que el array de elementos está vacío. Por eso debemos comprobar si el array no está vacío y, si es así, construir la cadena. Sabiendo que un array vacío devuelve el tipo `never` al acceder a él con `T[number]`, podemos comprobarlo con un tipo condicional:

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

Si el array de elementos está vacío, devolvemos un tipo literal vacío (no hace falta una cadena con el prefijo `__`):

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

Cuando sabemos que el array no está vacío, hay que añadir el prefijo `__` y combinar esos elementos en un tipo literal de plantilla:

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

Aplicamos la misma lógica al último, Modifier. Si el array de modificadores está vacío, devolvemos un tipo literal vacío. En caso contrario, devolvemos el prefijo con la unión de modificadores:

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

Solo queda combinar esos 3 tipos en nuestro tipo inicial:

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

La solución completa, con los 4 tipos, queda así:

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
