---
id: 12
title: Chainable Options
lang: es
level: medium
tags: application
origin: ghaiklor
---

## Reto

Las opciones encadenables son habituales en JavaScript. Pero, al pasar a TypeScript, ¿sabes tiparlas correctamente?

En este reto debes tipar un objeto o una clase, lo que prefieras, que ofrezca dos funciones: `option(key, value)` y `get()`. Con `option` puedes ampliar el tipo de la configuración actual con la clave y el valor recibidos. Al resultado final se accede mediante `get`.

Por ejemplo

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

No hace falta escribir ninguna lógica en js/ts para resolver el problema, solo tipos.

Puedes suponer que `key` solo acepta `string` y que `value` puede ser cualquier cosa; déjalo tal cual. No se pasará dos veces la misma `key`.

## Solución

Es un reto muy interesante y con un uso práctico en el mundo real. Personalmente, lo he usado mucho al implementar distintos patrones Builder.

¿Qué nos pide el autor? Debemos implementar dos métodos, `option(key, value)` y `get()`. Cada nueva llamada a `option(key, value)` debe acumular en algún sitio la información de tipos sobre `key` y `value`. La acumulación continúa hasta que se llama al método `get()`, que devuelve la información acumulada como un tipo objeto.

Empecemos con la interfaz que nos da el autor:

```ts
type Chainable = {
  option(key: string, value: any): any;
  get(): any;
};
```

Antes de empezar a acumular la información de tipos, habría que obtenerla. Así que sustituimos `string` en el parámetro `key` y `any` en `value` por parámetros de tipo, para que TypeScript pueda inferir sus tipos y asignarlos:

```ts
type Chainable = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

¡Bien! Ya tenemos información de tipos sobre `key` y `value`. TypeScript inferirá `key` como un tipo literal de cadena y `value` como el tipo general. Por ejemplo, la llamada `option(‘foo’, 123)` dará los tipos `key = ‘foo’` y `value = number`.

Tenemos la información, pero ¿dónde la guardamos? Debe ser un lugar que conserve su estado entre distintas llamadas a métodos. ¡El único lugar posible es el propio tipo `Chainable`!

Añadamos un nuevo parámetro de tipo `O` al tipo `Chainable`, sin olvidar que por defecto es un objeto vacío:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

Ahora viene lo más interesante, ¡atención! Queremos que `option(key, value)` devuelva el propio tipo `Chainable` (queremos poder encadenar las llamadas, ¿no?), pero con la información de tipos acumulada en su parámetro de tipo. Usemos [tipos intersección](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) para añadir los tipos nuevos al acumulador:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

Quedan pequeños detalles. Obtenemos el error de compilación «Type ‘K’ is not assignable to type ‘string | number | symbol’.». Se debe a que no tenemos una restricción sobre el parámetro de tipo `K` que diga que debe ser un `string`:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

¡Todo listo! Ahora, cuando se llame al método `get()`, debe devolver el parámetro de tipo `O` de `Chainable`, que contiene la información de tipos acumulada por las llamadas anteriores a `option(key, value)`:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): O;
};
```

## Referencias

- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
