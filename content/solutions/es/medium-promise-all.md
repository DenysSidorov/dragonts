---
id: 20
title: Promise.all
lang: es
level: medium
tags: array built-in
origin: ghaiklor
---

## Reto

Tipa la función `PromiseAll`, que acepta un array de objetos PromiseLike. El valor devuelto debe ser `Promise<T>`, donde `T` es el array de resultados resueltos.

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## Solución

Un reto interesante, en mi humilde opinión. Lo explico paso a paso.

Empezamos con la solución más sencilla: una función que devuelve `Promise<T>`. Al fin y al cabo, debemos devolver `Promise<T>`, donde `T` es un array con los tipos de las promesas resueltas:

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

Ahora pensemos cómo calcular los tipos de las promesas resueltas. Partimos de que `values` es un array. Indiquémoslo en los tipos. Con los [tipos tupla variádicos](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) podemos desplegar sus tipos para trabajar más fácilmente con los elementos:

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

Vaya, obtenemos el error de compilación «Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’.». Se debe a que no esperábamos un modificador `readonly` en el parámetro `values`. Corrijámoslo añadiendo el modificador al parámetro:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

Tenemos una solución que incluso funciona en una de las pruebas, porque en ella no hay promesas. Devolvemos `Promise<T>`, donde `T` es un array con los mismos tipos que el parámetro `values`. Pero en cuanto aparece un `Promise` dentro de `values`, todo se descontrola.

El motivo es que no desenvolvemos el tipo de `Promise` y lo devolvemos tal cual. Así que sustituyamos `T` por un tipo condicional que compruebe si el elemento es un `Promise`. Si lo es, devolvemos su tipo interior; si no, el tipo sin cambios:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

La solución sigue sin funcionar, porque `T` no es una unión sino una tupla. Así que hay que recorrer cada elemento de la tupla y comprobar si el valor es un `Promise` o no:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## Referencias

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
