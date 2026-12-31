Реализуйте типовую версию ```_.flip``` из lodash.

Тип ```FlipArguments<T>``` требует тип функции ```T``` и возвращает новый тип функции с тем же типом результата, что у T, но с параметрами в обратном порядке.

Например:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
