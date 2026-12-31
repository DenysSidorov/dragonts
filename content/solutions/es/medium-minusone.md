---
id: 2257
title: MinusOne
lang: es
level: medium
tags: math
origin: ghaiklor
---

## Reto

Dado un número (siempre positivo) como tipo, tu tipo debe devolver ese número disminuido en uno.

Por ejemplo:

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## Solución

Es una tarea realmente difícil. TypeScript no ofrece nada para trabajar con tipos literales numéricos; nada de nada.

Así que hay que buscar un rodeo, y creo que no será agradable. Ten en cuenta que la solución va a ser muy artificiosa y que no sé si existe una mejor (en el momento de escribir esto).

Empecé preguntándome: «¿dónde hemos trabajado con tipos literales numéricos sin indicarlos como tipos literales?». La única respuesta que encontré fueron ¡las tuplas!

En algunos retos trabajamos con tuplas y obtuvimos su longitud mediante tipos de acceso indexado. ¿Recuerdas la sintaxis? Era así de simple: acceder a la propiedad `length` directamente en la tupla.

Entonces pensé que podemos crear una tupla de la longitud necesaria (que es nuestro número de entrada) e inferir de ella la parte sin el último elemento. Después obtenemos la longitud de la tupla inferida, que tiene un elemento menos.

Empecemos con el tipo auxiliar que construirá una tupla de la longitud necesaria. Llamémoslo `Tuple`:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

Acepta la longitud de la tupla y un acumulador temporal que contiene la propia tupla. Ahora hay que comprobar si el acumulador temporal tiene la longitud necesaria. Para ello accedemos a su propiedad `length` y la comparamos con ella:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

Cuando la tupla alcanza la longitud necesaria, la devolvemos:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

Pero mientras no la tengamos, hay que crearla de algún modo. Para ello aplicamos tipos recursivos y añadimos un solo elemento al acumulador temporal. Lo repetimos hasta que tenga la cantidad necesaria de elementos:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

Ahora, si llamamos al tipo con el parámetro `5`, por ejemplo, obtenemos una tupla con 5 elementos `unknown`. Al acceder a la propiedad `length` de la tupla obtenemos el tipo literal numérico `5`. Exactamente lo que necesitábamos.

¿Cómo obtenemos el tipo literal numérico `4` de una tupla así? ¡Podemos inferir la parte de la tupla sin su último elemento!

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

Con esta construcción obtenemos en el parámetro de tipo `L` una tupla sin su último elemento `unknown`. Es decir, la tupla con un elemento menos.

Solo queda devolver el valor de tipo de la propiedad `length`:

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

Así hemos implementado una resta sencilla en el sistema de tipos. Por ejemplo, la llamada `MinusOne<5>` da como resultado el tipo literal `4`.

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

Ten en cuenta, eso sí, que las versiones recientes de TypeScript añaden una comprobación de las llamadas recursivas. Así que, sinceramente, no pasamos las pruebas con números mayores que 50. Es decir, no puedo afirmar que sea una solución completa.

Si tienes una idea mejor, no dudes en dejarla en los comentarios con una explicación. ¡Gracias!

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
