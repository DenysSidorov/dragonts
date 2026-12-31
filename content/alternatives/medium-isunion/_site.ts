type IsUnion<T, Copy = T> = [T] extends [never]
  ? false
  : T extends unknown ? [Copy] extends [T] ? false : true : never
