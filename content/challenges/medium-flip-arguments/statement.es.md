Implementa la versión de tipos de ```_.flip``` de lodash.

El tipo ```FlipArguments<T>``` requiere un tipo de función ```T``` y devuelve un tipo de función nuevo con el mismo tipo de retorno que T, pero con los parámetros invertidos.

Por ejemplo:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
