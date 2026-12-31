Реалізуйте `BinaryToDecimal<S>`, який приймає точний рядковий тип `S` з 0 і 1 та повертає точний числовий тип, що відповідає `S`, прочитаному як двійкове число. Можна вважати, що довжина `S` не більша за 8 і що `S` не порожній.

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```
