अगर सूची के सभी एलिमेंट दिए गए दूसरे पैरामीटर के बराबर हों तो true लौटाता है, और कोई भी अंतर हो तो false।

उदाहरण के लिए

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
