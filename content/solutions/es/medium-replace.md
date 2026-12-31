---
id: 116
title: Replace
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `Replace<S, From, To>`, que sustituye una vez la cadena `From` por `To` en la cadena dada `S`

Por ejemplo

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```

## Solución

Tenemos una cadena de entrada `S` en la que debemos encontrar una coincidencia con `From` y sustituirla por `To`. Es decir, hay que dividir la cadena en tres partes e inferir cada una.

Empecemos por ahí. Inferimos la parte izquierda de la cadena hasta encontrar `From`, el propio `From` y todo lo que viene después como parte derecha:

```ts
type Replace<
  S,
  From extends string,
  To,
> = S extends `${infer L}${From}${infer R}` ? S : S;
```

Si la inferencia tiene éxito, hemos encontrado `From` y tenemos las partes de la cadena que lo rodean. Así que podemos devolver un nuevo tipo literal de plantilla construido con esas partes y con la coincidencia sustituida:

```ts
type Replace<
  S,
  From extends string,
  To extends string,
> = S extends `${infer L}${From}${infer R}` ? `${L}${To}${R}` : S;
```

La solución funciona sin problemas, salvo cuando `From` es una cadena vacía. En ese caso TypeScript no infiere las partes. Lo corregimos añadiendo el caso límite de la cadena vacía:

```ts
type Replace<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
