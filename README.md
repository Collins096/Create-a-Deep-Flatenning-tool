# Deep Flattening Tool

## Overview

This project implements a **Deep Flattening Tool** in JavaScript. The tool takes a nested array of any depth and returns a new one-dimensional array containing all elements in their original order.

The solution uses **recursion** to handle arrays nested at multiple levels and does not rely on the built-in `Array.prototype.flat()` or `Array.prototype.flatMap()` methods.

---

## Objective

Flatten a nested array into a single-level array while preserving the order of elements.

### Example

| Original Array             | Flattened Array          |
| -------------------------- | ------------------------ |
| `[[1], [], [2, [3]]]`      | `[1, 2, 3]`              |
| `[1, {"foo": "bar"}, [2]]` | `[1, {"foo": "bar"}, 2]` |
| `["baz", [1, 2], {}]`      | `["baz", 1, 2, {}]`      |

---

## Requirements

The solution satisfies the following requirements:

* Has a function named `steamrollArray`.
* Accepts one argument: a nested array.
* Flattens arrays regardless of nesting depth.
* Does not use `Array.prototype.flat()`.
* Does not use `Array.prototype.flatMap()`.
* Does not use global variables.

---

## Solution

```javascript
function steamrollArray(arr) {
  const flattened = [];

  function flatten(item) {
    if (Array.isArray(item)) {
      item.forEach(flatten);
    } else {
      flattened.push(item);
    }
  }

  flatten(arr);
  return flattened;
}
```

---

## How It Works

### 1. Create an Empty Result Array

```javascript
const flattened = [];
```

This array stores all values extracted from the nested array.

---

### 2. Define a Recursive Helper Function

```javascript
function flatten(item) {
```

The helper function processes each item individually.

---

### 3. Check Whether the Item Is an Array

```javascript
if (Array.isArray(item))
```

If the item is an array, it must be unpacked further.

---

### 4. Process Nested Arrays

```javascript
item.forEach(flatten);
```

Each element inside the array is passed back into the `flatten` function.

This is recursion—the function keeps calling itself until no nested arrays remain.

---

### 5. Store Non-Array Values

```javascript
flattened.push(item);
```

If the item is not an array, it is added directly to the result array.

---

### 6. Start the Flattening Process

```javascript
flatten(arr);
```

The recursive function begins processing the input array.

---

### 7. Return the Result

```javascript
return flattened;
```

Once all nested arrays have been explored, the fully flattened array is returned.

---

## Example Usage

### Example 1

```javascript
steamrollArray([[1], [2], [3, [[4]]]]);
```

**Output**

```javascript
[1, 2, 3, 4]
```

---

### Example 2

```javascript
steamrollArray([1, {}, [3, [[4]]]]);
```

**Output**

```javascript
[1, {}, 3, 4]
```

---

### Example 3

```javascript
steamrollArray([[["a"]], [["b"]]]);
```

**Output**

```javascript
["a", "b"]
```

---

### Example 4

```javascript
steamrollArray([1, [2], [3, [[4]]]]);
```

**Output**

```javascript
[1, 2, 3, 4]
```

---

## Dry Run

Input:

```javascript
[[1], [2], [3, [[4]]]]
```

Processing Steps:

1. Open `[1]` → add `1`
2. Open `[2]` → add `2`
3. Open `[3, [[4]]]`
4. Add `3`
5. Open `[[4]]`
6. Open `[4]`
7. Add `4`

Final Result:

```javascript
[1, 2, 3, 4]
```

---

## Time Complexity

### O(n)

Where **n** is the total number of elements across all nested arrays.

Each element is visited exactly once during the recursive traversal.

---

## Space Complexity

### O(n)

A new array is created to store the flattened elements, and recursive calls may use additional stack space depending on the depth of nesting.

---

## Key Concepts Learned

* Recursion
* Array Traversal
* `Array.isArray()`
* `forEach()`
* Nested Data Structures
* Problem Solving with Recursive Algorithms

---

## Conclusion

The Deep Flattening Tool efficiently converts nested arrays of any depth into a single-dimensional array. By using recursion, the solution can handle complex nesting structures while keeping the implementation clean, readable, and compliant with the project requirements.
