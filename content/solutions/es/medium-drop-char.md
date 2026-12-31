---
id: 2070
title: Drop Char
lang: es
level: medium
tags: template-literal infer
origin: ghaiklor
---

## Reto

Elimina de una cadena el carácter indicado.

Por ejemplo:

```ts
type Butterfly = DropChar<' b u t t e r f l y ! ', ' '> // 'butterfly!'
```

## Solución

Para resolver el reto hay que conocer los tipos literales de plantilla. Puedes [leer más sobre ellos](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html) en el manual de TypeScript.

Con los tipos literales de plantilla podemos inferir las partes necesarias de la cadena y comprobar si son lo que esperamos. Empecemos por el caso más sencillo: inferir la parte izquierda y la parte derecha de la cadena. El delimitador entre ellas es el propio carácter buscado.

```typescript
type DropChar<S, C> = S extends `${infer L}${C}${infer R}` ? never : never;
```

Con esta notación obtenemos el error de compilación «Type ‘C’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.». Se corrige añadiendo una restricción genérica.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? never
  : never;
```

Ahora se ve claramente que tenemos todas las partes y el carácter de `C` entre ellas. Como hay que quitar `C`, devolvemos las partes izquierda y derecha sin él.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? `${L}${R}`
  : never;
```

Así hemos eliminado un carácter de la cadena. Para eliminar los demás, hay que seguir llamando al tipo de forma recursiva.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : never;
```

Hemos cubierto todos los casos, salvo aquel en que no aparece el patrón buscado. Entonces simplemente devolvemos la cadena de entrada.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : S;
```

## Referencias

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
