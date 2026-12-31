A veces quieres determinar si un literal de cadena es un tipo definido. Por ejemplo, cuando quieres comprobar si el tipo indicado como identificador de una clase es un literal de cadena fijo.

```typescript
type Action<ID extends string> = { readonly id: ID };
```

Como debe ser fijo, los tipos siguientes deben dar false.

* El tipo never
* Una unión de literales de cadena
* Literales de plantilla con string, number, bigint o boolean incrustados

Determina si el tipo dado S es un literal de cadena definido.
