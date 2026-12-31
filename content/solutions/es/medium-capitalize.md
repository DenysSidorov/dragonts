---
id: 110
title: Capitalize
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `Capitalize<T>`, que convierte en mayúscula la primera letra de una cadena y deja el resto tal cual.

Por ejemplo

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```

## Solución

Al principio no entendí el reto. No podemos implementar una solución genérica para poner en mayúscula los caracteres de un tipo literal de cadena. Con el tipo integrado `Capitalize`, es bastante directo:

```ts
type MyCapitalize<S extends string> = Capitalize<S>;
```

Creo que esa no era la intención. No podemos usar el tipo integrado `Capitalize` ni implementar una solución genérica. ¿Cómo ponemos entonces los caracteres en mayúscula? ¡Con un diccionario, claro!

Para simplificar la solución, hice un diccionario solo con los caracteres necesarios, es decir, `f`:

```ts
interface CapitalizedChars {
  f: "F";
}
```

Ya tenemos el diccionario; ahora infiramos el primer carácter del tipo. Usamos la construcción clásica con un tipo condicional e inferencia:

```ts
type Capitalize<S> = S extends `${infer C}${infer T}` ? C : S;
```

El parámetro de tipo `C` tiene ahora el primer carácter. Debemos comprobar si está en nuestro diccionario. Si está, devolvemos el carácter en mayúscula del diccionario; si no, devolvemos el primer carácter sin cambios:

```ts
interface CapitalizedChars {
  f: "F";
}
type Capitalize<S> = S extends `${infer C}${infer T}`
  ? `${C extends keyof CapitalizedChars ? CapitalizedChars[C] : C}${T}`
  : S;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
