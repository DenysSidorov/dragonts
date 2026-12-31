`RemoveIndexSignature<T>` بنائیں جو آبجیکٹ ٹائپ سے انڈیکس سگنیچر نکال دے۔

مثال کے طور پر:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```
