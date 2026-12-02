# Combination Sum II

**Difficulty:** Medium  
**Topics:** Array, Backtracking

---

## Problem Statement

Given a collection of candidate numbers (`candidates`) and a target number (`target`), find all unique combinations in `candidates` where the candidate numbers sum to `target`.

Each number in `candidates` may be used only once in a combination. The solution set must not contain duplicate combinations.

---

## Examples

### Example 1

* **Input:** `candidates = [10,1,2,7,6,1,5], target = 8`
* **Output:** `[[1,1,6],[1,2,5],[1,7],[2,6]]`

### Example 2

* **Input:** `candidates = [2,5,2,1,2], target = 5`
* **Output:** `[[1,2,2],[5]]`

---

## Constraints

* `1 <= candidates.length <= 100`
* `1 <= candidates[i] <= 50`
* `1 <= target <= 30`

---

## Optimal Solution (Backtracking with Duplicate Skipping)

### Intuition

Sort the candidates so that equal values are adjacent and values that exceed the remaining target can be skipped. Use backtracking to either include a candidate or move past it; after choosing a candidate, continue from the next index so that each input element is used at most once.

At each recursion depth, skip a candidate if it equals the previous candidate at that same depth. This avoids generating the same combination through duplicate input values while still allowing equal values at different indices to appear together.

### C# Implementation

```csharp
using System;
using System.Collections.Generic;

public class Solution
{
    public IList<IList<int>> CombinationSum2(int[] candidates, int target)
    {
        int[] sortedCandidates = (int[])candidates.Clone();
        Array.Sort(sortedCandidates);

        var combinations = new List<IList<int>>();
        var current = new List<int>();

        Backtrack(sortedCandidates, 0, target, current, combinations);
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
            if (i > startIndex && candidates[i] == candidates[i - 1])
                continue;

            if (candidates[i] > remaining)
                break;

            current.Add(candidates[i]);
            Backtrack(candidates, i + 1, remaining - candidates[i], current, combinations);
            current.RemoveAt(current.Count - 1);
        }
    }
}
```

### Step-by-Step Walkthrough (Example 1)

Sort the input to get `[1,1,2,5,6,7,10]`. Starting with `target = 8`:

1. Choose the first `1`. At this depth, skip the next `1` as a starting choice, since it would repeat the same branch.
2. From the first `1`, choose the second `1`, then `6`, producing `[1,1,6]`.
3. Backtrack and choose `2` and `5` after the first `1`, producing `[1,2,5]`.
4. Backtrack and choose `7` after the first `1`, producing `[1,7]`.
5. From the start, choose `2` and then `6`, producing `[2,6]`.

The sorted order, same-depth duplicate check, and advancing index ensure every unique combination is found once without reusing an element.

### Complexity Analysis

Let $n$ be the number of candidates and $C$ be the number of returned combinations.

* **Time Complexity:** $O(n \log n + n2^n + Cn)$ in the worst case. Sorting takes $O(n \log n)$, the search may explore subsets of the candidates, and copying the results takes up to $O(Cn)$.
* **Auxiliary Space Complexity:** $O(n)$ for the sorted copy, current combination, and recursion stack, excluding the returned combinations.
* **Output Space:** $O(Cn)$ in the worst case.
