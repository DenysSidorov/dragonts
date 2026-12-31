جینرک ٹپل ٹائپ `T extends unknown[]` دیا گیا ہے، ایسا ٹائپ لکھیں جو `T` کی تمام ترتیبیں یونین کی شکل میں دے۔

مثال کے طور پر:

```ts
PermutationsOfTuple<[1, number, unknown]>
// Should return:
// | [1, number, unknown]
// | [1, unknown, number]
// | [number, 1, unknown]
// | [unknown, 1, number]
// | [number, unknown, 1]
// | [unknown, number ,1]
```
