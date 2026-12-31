Às vezes você pode querer determinar se um literal de string é um tipo definido. Por exemplo, para verificar se o tipo indicado como identificador de classe é um tipo literal de string fixo.

```typescript
type Action<ID extends string> = { readonly id: ID };
```

Como ele deve ser fixo, os tipos a seguir devem dar false.

* O tipo never
* União de tipos literais de string
* Tipos de template literal com string, number, bigint ou boolean embutidos

Determine se o tipo dado S é um tipo literal de string definido.
