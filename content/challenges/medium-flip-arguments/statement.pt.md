Implemente a versão de tipos de ```_.flip``` do lodash.

O tipo ```FlipArguments<T>``` exige um tipo de função ```T``` e retorna um novo tipo de função com o mesmo tipo de retorno de T, mas com os parâmetros invertidos.

Por exemplo:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
