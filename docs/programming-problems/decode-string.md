# Decode String

**Difficulty:** Medium  
**Topics:** String, Stack, Recursion

---

## Problem Statement

Given an encoded string, return its decoded string.

The encoding rule is `k[encoded_string]`, where the `encoded_string` inside the square brackets is repeated exactly `k` times. The integer `k` is guaranteed to be positive.

You may assume that the input string is always valid: there are no extra white spaces, and square brackets are well-formed. The original data does not contain any digits; digits are used only for repeat counts. For example, inputs such as `3a` or `2[4]` will not occur.

The test cases are generated so that the decoded output length never exceeds $10^5$.

---

## Examples

### Example 1

* **Input:** `s = "3[a]2[bc]"`
* **Output:** `"aaabcbc"`

### Example 2

* **Input:** `s = "3[a2[c]]"`
* **Output:** `"accaccacc"`

### Example 3

* **Input:** `s = "2[abc]3[cd]ef"`
* **Output:** `"abcabccdcdcdef"`

---

## Constraints

* `1 <= s.length <= 30`
* `s` consists of lowercase English letters, digits, and square brackets `'[]'`.
* `s` is guaranteed to be a valid input.
* All the integers in `s` are in the range `[1, 300]`.

---

## Stack-Based Solution

### Intuition

When the parser encounters a repeat count followed by `[`, it saves the count and the text decoded so far, then starts building the bracketed portion. At `]`, it repeats that portion the requested number of times and appends it to the saved prefix.

The stacks keep the repeat counts and prefixes for nested expressions, so the innermost expression is decoded first.

### C# Implementation

```csharp
using System.Collections.Generic;
using System.Text;

public class Solution
{
    public string DecodeString(string s)
    {
        var repeatCounts = new Stack<int>();
        var previousStrings = new Stack<StringBuilder>();
        var current = new StringBuilder();
        int repeatCount = 0;

        foreach (char character in s)
        {
            if (character >= '0' && character <= '9')
            {
                repeatCount = repeatCount * 10 + (character - '0');
            }
            else if (character == '[')
            {
                repeatCounts.Push(repeatCount);
                previousStrings.Push(current);
                current = new StringBuilder();
                repeatCount = 0;
            }
            else if (character == ']')
            {
                int count = repeatCounts.Pop();
                StringBuilder expanded = previousStrings.Pop();
                string decodedPart = current.ToString();

                for (int i = 0; i < count; i++)
                    expanded.Append(decodedPart);

                current = expanded;
            }
            else
            {
                current.Append(character);
            }
        }

        return current.ToString();
    }
}
```

### Step-by-Step Walkthrough (Example 2)

For `s = "3[a2[c]]"`:

1. Read `3[` and save the repeat count `3` and the empty prefix.
2. Read `a`, then read `2[` and save the repeat count `2` and prefix `"a"`.
3. Read `c`. At the inner `]`, repeat `"c"` twice and append it to `"a"`, producing `"acc"`.
4. At the outer `]`, repeat `"acc"` three times, producing `"accaccacc"`.

### Complexity Analysis

Let $n$ be the encoded string length and $L$ be the decoded output length.

* **Time Complexity:** $O(n(L + 1))$ in the worst case, because a decoded section may be copied when it is repeated and again when enclosing sections are expanded.
* **Auxiliary Space Complexity:** $O(n(L + 1))$ in the worst case for the saved prefixes and decoded sections, plus $O(n)$ for the repeat stacks.
* **Output Space:** $O(L)$ for the returned string.
