# Combination Sum

**Difficulty:** Medium  
**Topics:** Array, Backtracking

---

## Problem Statement

Given an array of **distinct** integers `candidates` and an integer `target`, return a list of all **unique combinations** of `candidates` where the chosen numbers sum to `target`. You may return the combinations in any order.

The same number may be chosen from `candidates` an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different.

The test cases are generated such that the number of unique combinations that sum up to `target` is less than `150` for the given input.

---

## Examples

### Example 1

* **Input:** `candidates = [2,3,6,7], target = 7`
* **Output:** `[[2,2,3],[7]]`
* **Explanation:** `2 + 2 + 3 = 7`, and `7 = 7`. These are the only two combinations.

### Example 2

* **Input:** `candidates = [2,3,5], target = 8`
* **Output:** `[[2,2,2,2],[2,3,3],[3,5]]`

### Example 3

* **Input:** `candidates = [2], target = 1`
* **Output:** `[]`

---

## Constraints

* `1 <= candidates.length <= 30`
* `2 <= candidates[i] <= 40`
* All elements of `candidates` are distinct.
* `1 <= target <= 40`

---

## Optimal Solution (Backtracking)

### Intuition

Build each combination one candidate at a time. At each step, try candidates starting from the current index. After choosing a candidate, recurse with that same index so it can be reused without limit.

When the remaining target reaches zero, the current path is a valid combination. Advancing the starting index only forward ensures each combination is generated once: the search never creates a second ordering of the same choices.

### C# Implementation

```csharp
using System.Collections.Generic;

public class Solution
{
    public IList<IList<int>> CombinationSum(int[] candidates, int target)
    {
        var combinations = new List<IList<int>>();
        var current = new List<int>();

        Backtrack(candidates, 0, target, current, combinations);
        return combinations;
    }

    private void Backtrack(
        int[] candidates,
        int startIndex,
        int remaining,
        List<int> current,
        IList<IList<int>> combinations)
    {
        if (remaining == 0)
        {
            combinations.Add(new List<int>(current));
            return;
        }

        for (int i = startIndex; i < candidates.Length; i++)
        {
            int candidate = candidates[i];
            if (candidate > remaining)
                continue;

            current.Add(candidate);
            Backtrack(candidates, i, remaining - candidate, current, combinations);
            current.RemoveAt(current.Count - 1);
        }
    }
}
```

### Step-by-Step Walkthrough (Example 1)

For `candidates = [2,3,6,7]` and `target = 7`:

1. Choose `2` twice, leaving `3`. Choose `3` to reach the target, so `[2,2,3]` is recorded.
2. Backtrack and try `3` after the first `2`; the remaining target is `2`, so no candidate from that point can complete this path.
3. Backtrack to the start and choose `3` or `6`; neither leads to another combination.
4. Choose `7` directly, leaving `0`, so `[7]` is recorded.

The search returns `[[2,2,3],[7]]`.

### Complexity Analysis

Let $n$ be the number of candidates, $D = \lfloor target / \min(candidates) \rfloor$ be the maximum combination length, and $C$ be the number of returned combinations.

* **Time Complexity:** $O(n \sum_{d=0}^{D} n^d + CD)$ in the worst case. The search explores a tree of depth at most $D$, checks up to $n$ candidates at each node, and copies each returned combination.
* **Auxiliary Space Complexity:** $O(D)$ for the recursion stack and the current combination, excluding the returned combinations.
* **Output Space:** $O(CD)$ for storing the combinations.
