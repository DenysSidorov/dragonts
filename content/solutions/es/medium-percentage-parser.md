---
id: 1978
title: Percentage Parser
lang: es
level: medium
tags: parser
origin: ghaiklor
---

## Reto

Implementa PercentageParser<T extends string>. Compara T con la expresión regular `/^(\+|\-)?(\d*)?(\%)?$/` y obtén tres coincidencias.

La estructura debe ser: [`más o menos`, `número`, `unidad`]. Lo que no se capture será, por defecto, una cadena vacía.

Por ejemplo:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## Solución

Analizar cosas (hacer un parser) es una tarea muy interesante, al menos para mí. Aunque aquí no podemos hacer mucho, porque solo tenemos un sistema de tipos. No será una solución brillante para la posteridad, pero sí bastante digna.

Tenemos que extraer tres componentes de la cadena: el signo, el número y el símbolo de porcentaje. Para simplificar la solución, dividamos la tarea en tres tipos separados. El primero extraerá el signo de la cadena, el segundo devolverá el número y el tercero, el símbolo de porcentaje.

Empecemos por el signo. Hay que comprobar si el primer carácter de la cadena es un más o un menos. Para ello debemos inferir el primer carácter:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

Con el primer carácter en el parámetro de tipo `S`, podemos comprobar si es un más o un menos. Si lo es, devolvemos `S`, el signo que acabamos de inferir. En todos los demás casos devolvemos una cadena vacía, es decir, no hay ni más ni menos:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

Así tenemos un tipo que devuelve el signo si está presente en la cadena. Ahora podemos hacer lo mismo con el símbolo de porcentaje.

Comprobemos si la cadena recibida tiene un símbolo de porcentaje al final:

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

Si hay un símbolo de porcentaje, pues... lo devolvemos; si no, una cadena vacía. Así de simple.

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

Con dos parsers encargados de los símbolos, podemos empezar a pensar en el número. Hay que inferir la parte de la cadena que está entre ellos. El problema es que esos símbolos son opcionales.

Para admitir el carácter opcional, hay que repetir la misma lógica de comprobación que ya teníamos. ¿Por qué? Porque, si no nos deshacemos de los símbolos, aparecerán en nuestro número, y no los queremos ahí. Debemos quitarlos solo si están presentes.

Pero tenemos suerte: ya lo hicimos en los parsers anteriores. Solo hay que combinarlos e inferir el número:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

¿Ves lo que ocurre? Primero analizamos el signo y, si está presente, obtenemos un carácter que forma parte del tipo literal de plantilla. Así, la parte inferida queda sin el signo. Lo mismo ocurre con el símbolo de porcentaje: si está presente, formará parte del tipo literal de plantilla y no de la parte inferida.

Eso nos deja solo con el número, que inferimos con la palabra clave `infer`. Devolvámoslo:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

Seguro que ya sabes cómo combinar todo esto. Como dice el enunciado, debemos devolver una tupla con tres elementos. Hagámoslo y rellenémosla con nuestros tipos:

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

¡Enhorabuena! Tenemos un parser sencillo implementado en el sistema de tipos.

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
