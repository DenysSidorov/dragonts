---
id: 4471
title: Zip
lang: es
level: medium
tags: tuple
origin: ghaiklor
---

## Reto

En este reto debes implementar un tipo `Zip<T, U>`; T y U deben ser una `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## Solución

Empecemos declarando el tipo inicial con el que implementaremos la solución. El parámetro de tipo `T` recibe la primera tupla que hay que combinar y `U`, la segunda:

```typescript
type Zip<T, U> = any;
```

Antes de entrar en la implementación, te doy un ejemplo de lo que significa aquí «zip». Si tienes una tupla `[1, 2]` y otra `[true, false]`, debes combinar los primeros elementos en una tupla nueva: `[1, true]`. Después haces lo mismo con los segundos: `[2, false]`. Al final pones esas tuplas dentro de otra: `[[1, true], [2, false]]`. Eso es lo que hace zip.

Como ves, necesitamos obtener el primer elemento de una tupla. ¡Podemos hacerlo con la inferencia! Tomamos la primera tupla, `T`, e inferimos el elemento (`TI`) y la cola (`TT`):

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

Pero tenemos otra tupla que no hemos tenido en cuenta. Tomamos la tupla `U` y hacemos lo mismo: inferimos el elemento (`UI`) y la cola (`UT`):

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

Si ambas tuplas tienen elemento y cola, podemos combinarlas. Para ello devolvemos una tupla con `TI` y `UI`:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

El problema es que no procesamos los demás elementos. Obtenemos una sola tupla y nada más. Para resolverlo, podemos llamar de nuevo a `Zip` y pasarle las colas. Tampoco olvides que necesitamos una tupla de tuplas, así que la envolvemos una vez más en corchetes:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

Es estupendo tener una forma recursiva de combinar la cola hasta que se acaba. Pero el tipo `Zip` nos da al final una tupla de tuplas, que queda dentro de la nuestra, y no es lo que queremos. Necesitamos desplegarla, así que podemos usar el tipo tupla variádico al llamar a `Zip`:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

La última pregunta es qué hacer cuando ya no queda cola. En lugar de devolver el tipo `never`, podemos devolver una tupla vacía. Así el spread no añade nada a la tupla.

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
