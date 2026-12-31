---
id: 529
title: Absolute
lang: es
level: medium
tags: math template-literal
origin: ghaiklor
---

## Reto

Implementa el tipo `Absolute`, que recibe un string, number o bigint. El resultado debe ser una cadena con el número positivo

Por ejemplo

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```

## Solución

La forma más fácil de obtener el valor absoluto de un número es convertirlo en cadena y quitar el signo «-». No es broma, literalmente: quitar el signo «-».

Podemos abordarlo comprobando si el tipo tiene un signo «-» en su tipo literal de plantilla. Si lo tiene, inferimos la parte sin el signo «-»; si no, devolvemos el propio tipo:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : T;
```

Por ejemplo, si pasamos el tipo `T = “-50”`, coincidirá con `“-<N>”`, donde `N` será simplemente «50». Así es como funciona.

Vemos que algunas pruebas siguen fallando. Eso es porque no siempre devolvemos cadenas. Si pasamos un número positivo, no coincide con el tipo literal y se devuelve el número, pero debemos devolver una cadena.

Corrijámoslo envolviendo `T` en un tipo literal de plantilla:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : `${T}`;
```

Aun así, algunas pruebas fallan. No tratamos el caso en que `T` es un número negativo. Un número no coincide con el tipo literal de plantilla de la condición, así que se devuelve el número negativo como cadena. Para resolverlo, podemos convertir el número en cadena:

```typescript
type Absolute<T extends number | string | bigint> = `${T}` extends `-${infer N}`
  ? N
  : `${T}`;
```

Como resultado, tenemos un tipo que recibe cualquier `number`, `string` o `bigint` y lo convierte en cadena. Después infiere el número sin el signo «-» y lo devuelve, o simplemente devuelve la cadena sin cambios.

## Referencias

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
