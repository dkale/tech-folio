# Remove Duplicates from Sorted Array

**Difficulty:** Easy  
**Topics:** Array, Two Pointers

---

## Problem Statement

Given an integer array `nums` sorted in non-decreasing order, remove the duplicates **in-place** such that each unique element appears only once.

Return the number of unique elements, `k`.

The first `k` elements of `nums` should contain the unique elements in their original sorted order. The values beyond index `k - 1` do not matter.

---

## Examples

### Example 1

* **Input:** `nums = [1, 1, 2]`
* **Output:** `2`
* **Explanation:** The first two elements become `[1, 2]`.

### Example 2

* **Input:** `nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]`
* **Output:** `5`
* **Explanation:** The first five elements become `[0, 1, 2, 3, 4]`.

---

## Optimal Solution (Two Pointers)

### Intuition

Because the array is sorted in non-decreasing order, duplicate values appear next to each other. Use one index to scan the array and a second index to track the next position in the unique prefix.

At each position, compare the scanned value with the last value written to the unique prefix. If the values differ, copy the scanned value into the unique prefix and advance the write index.

### C# Implementation

```csharp
public int RemoveDuplicates(int[] nums)
{
    if (nums == null || nums.Length == 0)
        return 0;

    int uniqueIndex = 1;

    for (int readIndex = 1; readIndex < nums.Length; readIndex++)
    {
        if (nums[readIndex] != nums[uniqueIndex - 1])
        {
            nums[uniqueIndex] = nums[readIndex];
            uniqueIndex++;
        }
    }

    return uniqueIndex;
}
```

### Step-by-Step Walkthrough (Example 1)

For `nums = [1, 1, 2]`:

| `readIndex` | Value | Action | Unique prefix |
|---:|---:|---|---|
| 1 | `1` | Equal to `nums[0]`; skip it | `[1]` |
| 2 | `2` | Write it at `nums[1]`; advance | `[1, 2]` |

The method returns `2`. The elements after the first two positions do not need to be considered.

---

### Complexity Analysis

* **Time Complexity:** $O(n)$ — the array is scanned once, where $n$ is the array length.
* **Space Complexity:** $O(1)$ — the unique values are written back into the existing array.
