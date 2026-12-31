اگر فہرست کے تمام عناصر دیے گئے دوسرے پیرامیٹر کے برابر ہوں تو true لوٹاتا ہے، کوئی فرق ہو تو false۔

مثال کے طور پر

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
