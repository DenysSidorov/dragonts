---
id: 2693
title: EndsWith
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `EndsWith<T, U>`, que recibe dos tipos de cadena exactos y devuelve si `T` termina en `U`

Por ejemplo:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

## Solución

Este reto está en la categoría media, pero no creo que deba estar ahí. Es más bien de nivel fácil. Pero ¿quién soy yo para juzgar?

Tenemos que comprobar si la cadena termina en la cadena indicada. Está claro que los tipos literales de plantilla nos serán útiles.

Empecemos con el tipo literal de plantilla que representa cualquier cadena. De momento no nos importa el contenido, así que podemos dejar aquí el tipo `any`:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}`
  ? never
  : never;
```

Con esto decimos: «oye, compilador, comprueba si el tipo literal de cadena `T` extiende el tipo `any`». Y es verdad, lo extiende.

Ahora añadamos la subcadena que queremos comprobar. La pasamos mediante el parámetro de tipo `U` y debemos comprobar si está al final de la cadena. Que así sea:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? never
  : never;
```

Con esta construcción comprobamos si la cadena extiende cualquier cosa pero termina en `U`; así de simple. Solo queda devolver tipos literales booleanos según el resultado:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? true
  : false;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
