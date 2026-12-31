¿Cómo podemos crear un tipo que «desempaquete» arrays, funciones, promesas y tuplas?

Ejemplo:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

Extra: ¿podemos hacerlo recursivo?

```typescript
Unbox<() => () => () => () => number> // number
```

Extra doble: ¿podemos controlar la recursión?

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
