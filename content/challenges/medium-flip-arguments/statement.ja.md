lodash の ```_.flip``` の型バージョンを実装してください。

型 ```FlipArguments<T>``` は関数型 ```T``` を必要とし、戻り値の型は T と同じで、パラメータの順序が逆になった新しい関数型を返します。

例:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
