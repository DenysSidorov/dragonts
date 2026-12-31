जेनेरिक टपल टाइप `T extends unknown[]` दिया गया है। ऐसा टाइप लिखें जो `T` के सभी क्रमचय यूनियन के रूप में दे।

उदाहरण के लिए:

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
