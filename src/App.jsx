import { useState, useEffect, useCallback, useRef } from "react";

const PROBLEMS = [
  // Arrays & Hashing (9)
  { id: 1, name: "Two Sum", url: "https://leetcode.com/problems/two-sum/", difficulty: "Easy", category: "Arrays & Hashing", pattern: "Hash map lookup" },
  { id: 2, name: "Valid Anagram", url: "https://leetcode.com/problems/valid-anagram/", difficulty: "Easy", category: "Arrays & Hashing", pattern: "Frequency counter" },
  { id: 3, name: "Contains Duplicate", url: "https://leetcode.com/problems/contains-duplicate/", difficulty: "Easy", category: "Arrays & Hashing", pattern: "Hash set" },
  { id: 4, name: "Group Anagrams", url: "https://leetcode.com/problems/group-anagrams/", difficulty: "Medium", category: "Arrays & Hashing", pattern: "Hash map grouping" },
  { id: 5, name: "Top K Frequent Elements", url: "https://leetcode.com/problems/top-k-frequent-elements/", difficulty: "Medium", category: "Arrays & Hashing", pattern: "Bucket sort / heap" },
  { id: 6, name: "Product of Array Except Self", url: "https://leetcode.com/problems/product-of-array-except-self/", difficulty: "Medium", category: "Arrays & Hashing", pattern: "Prefix/suffix arrays" },
  { id: 7, name: "Valid Sudoku", url: "https://leetcode.com/problems/valid-sudoku/", difficulty: "Medium", category: "Arrays & Hashing", pattern: "Hash set per row/col/box" },
  { id: 8, name: "Encode and Decode Strings", url: "https://leetcode.com/problems/encode-and-decode-strings/", difficulty: "Medium", category: "Arrays & Hashing", pattern: "Length-prefix encoding" },
  { id: 9, name: "Longest Consecutive Sequence", url: "https://leetcode.com/problems/longest-consecutive-sequence/", difficulty: "Medium", category: "Arrays & Hashing", pattern: "Hash set sequence" },

  // Two Pointers (5)
  { id: 10, name: "Valid Palindrome", url: "https://leetcode.com/problems/valid-palindrome/", difficulty: "Easy", category: "Two Pointers", pattern: "Converging pointers" },
  { id: 11, name: "Two Sum II", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", difficulty: "Medium", category: "Two Pointers", pattern: "Converging pointers on sorted" },
  { id: 12, name: "3Sum", url: "https://leetcode.com/problems/3sum/", difficulty: "Medium", category: "Two Pointers", pattern: "Sort + two pointers" },
  { id: 13, name: "Container With Most Water", url: "https://leetcode.com/problems/container-with-most-water/", difficulty: "Medium", category: "Two Pointers", pattern: "Greedy converging" },
  { id: 14, name: "Trapping Rain Water", url: "https://leetcode.com/problems/trapping-rain-water/", difficulty: "Hard", category: "Two Pointers", pattern: "Left/right max arrays" },

  // Sliding Window (6)
  { id: 15, name: "Best Time to Buy and Sell Stock", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", difficulty: "Easy", category: "Sliding Window", pattern: "Running min/max" },
  { id: 16, name: "Longest Substring Without Repeating", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", difficulty: "Medium", category: "Sliding Window", pattern: "Variable window + set" },
  { id: 17, name: "Longest Repeating Character Replacement", url: "https://leetcode.com/problems/longest-repeating-character-replacement/", difficulty: "Medium", category: "Sliding Window", pattern: "Window + frequency count" },
  { id: 18, name: "Permutation in String", url: "https://leetcode.com/problems/permutation-in-string/", difficulty: "Medium", category: "Sliding Window", pattern: "Fixed window + frequency" },
  { id: 19, name: "Minimum Window Substring", url: "https://leetcode.com/problems/minimum-window-substring/", difficulty: "Hard", category: "Sliding Window", pattern: "Shrinkable window" },
  { id: 20, name: "Sliding Window Maximum", url: "https://leetcode.com/problems/sliding-window-maximum/", difficulty: "Hard", category: "Sliding Window", pattern: "Monotonic deque" },

  // Stack (7)
  { id: 21, name: "Valid Parentheses", url: "https://leetcode.com/problems/valid-parentheses/", difficulty: "Easy", category: "Stack", pattern: "Matching pairs" },
  { id: 22, name: "Min Stack", url: "https://leetcode.com/problems/min-stack/", difficulty: "Medium", category: "Stack", pattern: "Auxiliary stack" },
  { id: 23, name: "Evaluate Reverse Polish Notation", url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", difficulty: "Medium", category: "Stack", pattern: "Operand stack" },
  { id: 24, name: "Generate Parentheses", url: "https://leetcode.com/problems/generate-parentheses/", difficulty: "Medium", category: "Stack", pattern: "Backtrack with open/close count" },
  { id: 25, name: "Daily Temperatures", url: "https://leetcode.com/problems/daily-temperatures/", difficulty: "Medium", category: "Stack", pattern: "Monotonic stack" },
  { id: 26, name: "Car Fleet", url: "https://leetcode.com/problems/car-fleet/", difficulty: "Medium", category: "Stack", pattern: "Sort + monotonic stack" },
  { id: 27, name: "Largest Rectangle in Histogram", url: "https://leetcode.com/problems/largest-rectangle-in-histogram/", difficulty: "Hard", category: "Stack", pattern: "Monotonic stack" },

  // Binary Search (7)
  { id: 28, name: "Binary Search", url: "https://leetcode.com/problems/binary-search/", difficulty: "Easy", category: "Binary Search", pattern: "Classic binary search" },
  { id: 29, name: "Search a 2D Matrix", url: "https://leetcode.com/problems/search-a-2d-matrix/", difficulty: "Medium", category: "Binary Search", pattern: "Flattened matrix search" },
  { id: 30, name: "Koko Eating Bananas", url: "https://leetcode.com/problems/koko-eating-bananas/", difficulty: "Medium", category: "Binary Search", pattern: "Binary search on answer" },
  { id: 31, name: "Find Minimum in Rotated Sorted Array", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", difficulty: "Medium", category: "Binary Search", pattern: "Modified binary search" },
  { id: 32, name: "Search in Rotated Sorted Array", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", difficulty: "Medium", category: "Binary Search", pattern: "Modified binary search" },
  { id: 33, name: "Time Based Key-Value Store", url: "https://leetcode.com/problems/time-based-key-value-store/", difficulty: "Medium", category: "Binary Search", pattern: "Binary search on timestamps" },
  { id: 34, name: "Median of Two Sorted Arrays", url: "https://leetcode.com/problems/median-of-two-sorted-arrays/", difficulty: "Hard", category: "Binary Search", pattern: "Binary search on partition" },

  // Linked List (11)
  { id: 35, name: "Reverse Linked List", url: "https://leetcode.com/problems/reverse-linked-list/", difficulty: "Easy", category: "Linked List", pattern: "Iterative pointer swap" },
  { id: 36, name: "Merge Two Sorted Lists", url: "https://leetcode.com/problems/merge-two-sorted-lists/", difficulty: "Easy", category: "Linked List", pattern: "Dummy head merge" },
  { id: 37, name: "Linked List Cycle", url: "https://leetcode.com/problems/linked-list-cycle/", difficulty: "Easy", category: "Linked List", pattern: "Fast/slow pointers" },
  { id: 38, name: "Reorder List", url: "https://leetcode.com/problems/reorder-list/", difficulty: "Medium", category: "Linked List", pattern: "Find mid + reverse + merge" },
  { id: 39, name: "Remove Nth Node From End", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", difficulty: "Medium", category: "Linked List", pattern: "Two pointer offset" },
  { id: 40, name: "Copy List with Random Pointer", url: "https://leetcode.com/problems/copy-list-with-random-pointer/", difficulty: "Medium", category: "Linked List", pattern: "Hash map old→new" },
  { id: 41, name: "Add Two Numbers", url: "https://leetcode.com/problems/add-two-numbers/", difficulty: "Medium", category: "Linked List", pattern: "Digit-by-digit with carry" },
  { id: 42, name: "Find the Duplicate Number", url: "https://leetcode.com/problems/find-the-duplicate-number/", difficulty: "Medium", category: "Linked List", pattern: "Floyd's cycle detection" },
  { id: 43, name: "LRU Cache", url: "https://leetcode.com/problems/lru-cache/", difficulty: "Medium", category: "Linked List", pattern: "Hash map + doubly linked list" },
  { id: 44, name: "Merge K Sorted Lists", url: "https://leetcode.com/problems/merge-k-sorted-lists/", difficulty: "Hard", category: "Linked List", pattern: "Divide and conquer / heap" },
  { id: 45, name: "Reverse Nodes in K-Group", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/", difficulty: "Hard", category: "Linked List", pattern: "K-group iterative reverse" },

  // Trees (15)
  { id: 46, name: "Invert Binary Tree", url: "https://leetcode.com/problems/invert-binary-tree/", difficulty: "Easy", category: "Trees", pattern: "Recursive swap" },
  { id: 47, name: "Maximum Depth of Binary Tree", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", difficulty: "Easy", category: "Trees", pattern: "DFS depth" },
  { id: 48, name: "Diameter of Binary Tree", url: "https://leetcode.com/problems/diameter-of-binary-tree/", difficulty: "Easy", category: "Trees", pattern: "DFS with global max" },
  { id: 49, name: "Balanced Binary Tree", url: "https://leetcode.com/problems/balanced-binary-tree/", difficulty: "Easy", category: "Trees", pattern: "DFS height check" },
  { id: 50, name: "Same Tree", url: "https://leetcode.com/problems/same-tree/", difficulty: "Easy", category: "Trees", pattern: "Parallel DFS" },
  { id: 51, name: "Subtree of Another Tree", url: "https://leetcode.com/problems/subtree-of-another-tree/", difficulty: "Easy", category: "Trees", pattern: "DFS + subtree match" },
  { id: 52, name: "Lowest Common Ancestor of BST", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", difficulty: "Medium", category: "Trees", pattern: "BST property traversal" },
  { id: 53, name: "Binary Tree Level Order Traversal", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", difficulty: "Medium", category: "Trees", pattern: "BFS with level tracking" },
  { id: 54, name: "Binary Tree Right Side View", url: "https://leetcode.com/problems/binary-tree-right-side-view/", difficulty: "Medium", category: "Trees", pattern: "BFS last-per-level" },
  { id: 55, name: "Count Good Nodes in Binary Tree", url: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/", difficulty: "Medium", category: "Trees", pattern: "DFS with running max" },
  { id: 56, name: "Validate Binary Search Tree", url: "https://leetcode.com/problems/validate-binary-search-tree/", difficulty: "Medium", category: "Trees", pattern: "Inorder / range checking" },
  { id: 57, name: "Kth Smallest Element in BST", url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", difficulty: "Medium", category: "Trees", pattern: "Inorder traversal" },
  { id: 58, name: "Construct Binary Tree from Preorder and Inorder", url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", difficulty: "Medium", category: "Trees", pattern: "Recursive split by root" },
  { id: 59, name: "Binary Tree Max Path Sum", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", difficulty: "Hard", category: "Trees", pattern: "DFS with global max" },
  { id: 60, name: "Serialize and Deserialize Binary Tree", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", difficulty: "Hard", category: "Trees", pattern: "Preorder + queue" },

  // Tries (3)
  { id: 61, name: "Implement Trie (Prefix Tree)", url: "https://leetcode.com/problems/implement-trie-prefix-tree/", difficulty: "Medium", category: "Tries", pattern: "Trie node children map" },
  { id: 62, name: "Design Add and Search Words", url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", difficulty: "Medium", category: "Tries", pattern: "Trie + DFS wildcard" },
  { id: 63, name: "Word Search II", url: "https://leetcode.com/problems/word-search-ii/", difficulty: "Hard", category: "Tries", pattern: "Trie + grid backtracking" },

  // Heap / Priority Queue (7)
  { id: 64, name: "Kth Largest Element in a Stream", url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/", difficulty: "Easy", category: "Heap", pattern: "Min heap of size k" },
  { id: 65, name: "Last Stone Weight", url: "https://leetcode.com/problems/last-stone-weight/", difficulty: "Easy", category: "Heap", pattern: "Max heap simulation" },
  { id: 66, name: "K Closest Points to Origin", url: "https://leetcode.com/problems/k-closest-points-to-origin/", difficulty: "Medium", category: "Heap", pattern: "Max heap of size k" },
  { id: 67, name: "Kth Largest Element in an Array", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", difficulty: "Medium", category: "Heap", pattern: "Quickselect / heap" },
  { id: 68, name: "Task Scheduler", url: "https://leetcode.com/problems/task-scheduler/", difficulty: "Medium", category: "Heap", pattern: "Greedy + heap" },
  { id: 69, name: "Design Twitter", url: "https://leetcode.com/problems/design-twitter/", difficulty: "Medium", category: "Heap", pattern: "Merge k sorted feeds" },
  { id: 70, name: "Find Median from Data Stream", url: "https://leetcode.com/problems/find-median-from-data-stream/", difficulty: "Hard", category: "Heap", pattern: "Two heaps" },

  // Backtracking (9)
  { id: 71, name: "Subsets", url: "https://leetcode.com/problems/subsets/", difficulty: "Medium", category: "Backtracking", pattern: "Include/exclude" },
  { id: 72, name: "Combination Sum", url: "https://leetcode.com/problems/combination-sum/", difficulty: "Medium", category: "Backtracking", pattern: "DFS with running sum" },
  { id: 73, name: "Permutations", url: "https://leetcode.com/problems/permutations/", difficulty: "Medium", category: "Backtracking", pattern: "Swap-based backtrack" },
  { id: 74, name: "Subsets II", url: "https://leetcode.com/problems/subsets-ii/", difficulty: "Medium", category: "Backtracking", pattern: "Skip duplicates in sorted" },
  { id: 75, name: "Combination Sum II", url: "https://leetcode.com/problems/combination-sum-ii/", difficulty: "Medium", category: "Backtracking", pattern: "Skip duplicates + DFS" },
  { id: 76, name: "Word Search", url: "https://leetcode.com/problems/word-search/", difficulty: "Medium", category: "Backtracking", pattern: "Grid DFS + visited" },
  { id: 77, name: "Palindrome Partitioning", url: "https://leetcode.com/problems/palindrome-partitioning/", difficulty: "Medium", category: "Backtracking", pattern: "Partition + palindrome check" },
  { id: 78, name: "Letter Combinations of Phone Number", url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", difficulty: "Medium", category: "Backtracking", pattern: "Mapping + DFS" },
  { id: 79, name: "N-Queens", url: "https://leetcode.com/problems/n-queens/", difficulty: "Hard", category: "Backtracking", pattern: "Column/diagonal tracking" },

  // Graphs (13)
  { id: 80, name: "Number of Islands", url: "https://leetcode.com/problems/number-of-islands/", difficulty: "Medium", category: "Graphs", pattern: "DFS/BFS flood fill" },
  { id: 81, name: "Max Area of Island", url: "https://leetcode.com/problems/max-area-of-island/", difficulty: "Medium", category: "Graphs", pattern: "DFS area counting" },
  { id: 82, name: "Clone Graph", url: "https://leetcode.com/problems/clone-graph/", difficulty: "Medium", category: "Graphs", pattern: "BFS/DFS + hash map" },
  { id: 83, name: "Walls and Gates", url: "https://leetcode.com/problems/walls-and-gates/", difficulty: "Medium", category: "Graphs", pattern: "Multi-source BFS" },
  { id: 84, name: "Rotting Oranges", url: "https://leetcode.com/problems/rotting-oranges/", difficulty: "Medium", category: "Graphs", pattern: "Multi-source BFS" },
  { id: 85, name: "Pacific Atlantic Water Flow", url: "https://leetcode.com/problems/pacific-atlantic-water-flow/", difficulty: "Medium", category: "Graphs", pattern: "Reverse DFS from edges" },
  { id: 86, name: "Surrounded Regions", url: "https://leetcode.com/problems/surrounded-regions/", difficulty: "Medium", category: "Graphs", pattern: "Border DFS + flip" },
  { id: 87, name: "Course Schedule", url: "https://leetcode.com/problems/course-schedule/", difficulty: "Medium", category: "Graphs", pattern: "Topological sort / cycle detection" },
  { id: 88, name: "Course Schedule II", url: "https://leetcode.com/problems/course-schedule-ii/", difficulty: "Medium", category: "Graphs", pattern: "Topological sort ordering" },
  { id: 89, name: "Redundant Connection", url: "https://leetcode.com/problems/redundant-connection/", difficulty: "Medium", category: "Graphs", pattern: "Union-Find cycle detection" },
  { id: 90, name: "Number of Connected Components", url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/", difficulty: "Medium", category: "Graphs", pattern: "Union-Find" },
  { id: 91, name: "Graph Valid Tree", url: "https://leetcode.com/problems/graph-valid-tree/", difficulty: "Medium", category: "Graphs", pattern: "Union-Find / DFS cycle" },
  { id: 92, name: "Word Ladder", url: "https://leetcode.com/problems/word-ladder/", difficulty: "Hard", category: "Graphs", pattern: "BFS shortest path" },

  // Advanced Graphs (6)
  { id: 93, name: "Reconstruct Itinerary", url: "https://leetcode.com/problems/reconstruct-itinerary/", difficulty: "Hard", category: "Advanced Graphs", pattern: "Hierholzer's Eulerian path" },
  { id: 94, name: "Min Cost to Connect All Points", url: "https://leetcode.com/problems/min-cost-to-connect-all-points/", difficulty: "Medium", category: "Advanced Graphs", pattern: "Prim's / Kruskal's MST" },
  { id: 95, name: "Network Delay Time", url: "https://leetcode.com/problems/network-delay-time/", difficulty: "Medium", category: "Advanced Graphs", pattern: "Dijkstra's shortest path" },
  { id: 96, name: "Swim in Rising Water", url: "https://leetcode.com/problems/swim-in-rising-water/", difficulty: "Hard", category: "Advanced Graphs", pattern: "Binary search + BFS / Dijkstra" },
  { id: 97, name: "Alien Dictionary", url: "https://leetcode.com/problems/alien-dictionary/", difficulty: "Hard", category: "Advanced Graphs", pattern: "Topological sort from comparisons" },
  { id: 98, name: "Cheapest Flights Within K Stops", url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/", difficulty: "Medium", category: "Advanced Graphs", pattern: "Bellman-Ford / BFS with depth" },

  // 1-D Dynamic Programming (12)
  { id: 99, name: "Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/", difficulty: "Easy", category: "1-D DP", pattern: "Fibonacci-style DP" },
  { id: 100, name: "Min Cost Climbing Stairs", url: "https://leetcode.com/problems/min-cost-climbing-stairs/", difficulty: "Easy", category: "1-D DP", pattern: "Linear DP min cost" },
  { id: 101, name: "House Robber", url: "https://leetcode.com/problems/house-robber/", difficulty: "Medium", category: "1-D DP", pattern: "Linear DP skip/take" },
  { id: 102, name: "House Robber II", url: "https://leetcode.com/problems/house-robber-ii/", difficulty: "Medium", category: "1-D DP", pattern: "Circular DP" },
  { id: 103, name: "Longest Palindromic Substring", url: "https://leetcode.com/problems/longest-palindromic-substring/", difficulty: "Medium", category: "1-D DP", pattern: "Expand from center" },
  { id: 104, name: "Palindromic Substrings", url: "https://leetcode.com/problems/palindromic-substrings/", difficulty: "Medium", category: "1-D DP", pattern: "Expand from center" },
  { id: 105, name: "Decode Ways", url: "https://leetcode.com/problems/decode-ways/", difficulty: "Medium", category: "1-D DP", pattern: "String DP" },
  { id: 106, name: "Coin Change", url: "https://leetcode.com/problems/coin-change/", difficulty: "Medium", category: "1-D DP", pattern: "Unbounded knapsack" },
  { id: 107, name: "Maximum Product Subarray", url: "https://leetcode.com/problems/maximum-product-subarray/", difficulty: "Medium", category: "1-D DP", pattern: "Track min and max" },
  { id: 108, name: "Word Break", url: "https://leetcode.com/problems/word-break/", difficulty: "Medium", category: "1-D DP", pattern: "DP with dictionary" },
  { id: 109, name: "Longest Increasing Subsequence", url: "https://leetcode.com/problems/longest-increasing-subsequence/", difficulty: "Medium", category: "1-D DP", pattern: "DP / patience sorting" },
  { id: 110, name: "Partition Equal Subset Sum", url: "https://leetcode.com/problems/partition-equal-subset-sum/", difficulty: "Medium", category: "1-D DP", pattern: "0/1 knapsack" },

  // 2-D Dynamic Programming (11)
  { id: 111, name: "Unique Paths", url: "https://leetcode.com/problems/unique-paths/", difficulty: "Medium", category: "2-D DP", pattern: "2D grid DP" },
  { id: 112, name: "Longest Common Subsequence", url: "https://leetcode.com/problems/longest-common-subsequence/", difficulty: "Medium", category: "2-D DP", pattern: "Classic 2D DP" },
  { id: 113, name: "Best Time to Buy/Sell Stock with Cooldown", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", difficulty: "Medium", category: "2-D DP", pattern: "State machine DP" },
  { id: 114, name: "Coin Change II", url: "https://leetcode.com/problems/coin-change-ii/", difficulty: "Medium", category: "2-D DP", pattern: "Unbounded knapsack counting" },
  { id: 115, name: "Target Sum", url: "https://leetcode.com/problems/target-sum/", difficulty: "Medium", category: "2-D DP", pattern: "0/1 knapsack variant" },
  { id: 116, name: "Interleaving String", url: "https://leetcode.com/problems/interleaving-string/", difficulty: "Medium", category: "2-D DP", pattern: "2D DP on two strings" },
  { id: 117, name: "Longest Increasing Path in a Matrix", url: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/", difficulty: "Hard", category: "2-D DP", pattern: "DFS + memoization on grid" },
  { id: 118, name: "Distinct Subsequences", url: "https://leetcode.com/problems/distinct-subsequences/", difficulty: "Hard", category: "2-D DP", pattern: "2D DP matching" },
  { id: 119, name: "Edit Distance", url: "https://leetcode.com/problems/edit-distance/", difficulty: "Medium", category: "2-D DP", pattern: "Classic edit distance DP" },
  { id: 120, name: "Burst Balloons", url: "https://leetcode.com/problems/burst-balloons/", difficulty: "Hard", category: "2-D DP", pattern: "Interval DP" },
  { id: 121, name: "Regular Expression Matching", url: "https://leetcode.com/problems/regular-expression-matching/", difficulty: "Hard", category: "2-D DP", pattern: "2D DP with wildcard" },

  // Greedy (8)
  { id: 122, name: "Maximum Subarray", url: "https://leetcode.com/problems/maximum-subarray/", difficulty: "Medium", category: "Greedy", pattern: "Kadane's algorithm" },
  { id: 123, name: "Jump Game", url: "https://leetcode.com/problems/jump-game/", difficulty: "Medium", category: "Greedy", pattern: "Track max reachable" },
  { id: 124, name: "Jump Game II", url: "https://leetcode.com/problems/jump-game-ii/", difficulty: "Medium", category: "Greedy", pattern: "BFS-style greedy" },
  { id: 125, name: "Gas Station", url: "https://leetcode.com/problems/gas-station/", difficulty: "Medium", category: "Greedy", pattern: "Running surplus + reset" },
  { id: 126, name: "Hand of Straights", url: "https://leetcode.com/problems/hand-of-straights/", difficulty: "Medium", category: "Greedy", pattern: "Sorted frequency greedy" },
  { id: 127, name: "Merge Triplets to Form Target", url: "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/", difficulty: "Medium", category: "Greedy", pattern: "Filter + union" },
  { id: 128, name: "Partition Labels", url: "https://leetcode.com/problems/partition-labels/", difficulty: "Medium", category: "Greedy", pattern: "Last occurrence tracking" },
  { id: 129, name: "Valid Parenthesis String", url: "https://leetcode.com/problems/valid-parenthesis-string/", difficulty: "Medium", category: "Greedy", pattern: "Min/max open count" },

  // Intervals (5)
  { id: 130, name: "Insert Interval", url: "https://leetcode.com/problems/insert-interval/", difficulty: "Medium", category: "Intervals", pattern: "Linear merge" },
  { id: 131, name: "Merge Intervals", url: "https://leetcode.com/problems/merge-intervals/", difficulty: "Medium", category: "Intervals", pattern: "Sort + merge overlapping" },
  { id: 132, name: "Non-overlapping Intervals", url: "https://leetcode.com/problems/non-overlapping-intervals/", difficulty: "Medium", category: "Intervals", pattern: "Greedy earliest end" },
  { id: 133, name: "Meeting Rooms", url: "https://leetcode.com/problems/meeting-rooms/", difficulty: "Easy", category: "Intervals", pattern: "Sort + overlap check" },
  { id: 134, name: "Meeting Rooms II", url: "https://leetcode.com/problems/meeting-rooms-ii/", difficulty: "Medium", category: "Intervals", pattern: "Sort + min heap" },

  // Math & Geometry (8)
  { id: 135, name: "Rotate Image", url: "https://leetcode.com/problems/rotate-image/", difficulty: "Medium", category: "Math & Geometry", pattern: "Transpose + reverse rows" },
  { id: 136, name: "Spiral Matrix", url: "https://leetcode.com/problems/spiral-matrix/", difficulty: "Medium", category: "Math & Geometry", pattern: "Layer-by-layer traversal" },
  { id: 137, name: "Set Matrix Zeroes", url: "https://leetcode.com/problems/set-matrix-zeroes/", difficulty: "Medium", category: "Math & Geometry", pattern: "First row/col as markers" },
  { id: 138, name: "Happy Number", url: "https://leetcode.com/problems/happy-number/", difficulty: "Easy", category: "Math & Geometry", pattern: "Fast/slow pointer cycle" },
  { id: 139, name: "Plus One", url: "https://leetcode.com/problems/plus-one/", difficulty: "Easy", category: "Math & Geometry", pattern: "Right-to-left carry" },
  { id: 140, name: "Pow(x, n)", url: "https://leetcode.com/problems/powx-n/", difficulty: "Medium", category: "Math & Geometry", pattern: "Binary exponentiation" },
  { id: 141, name: "Multiply Strings", url: "https://leetcode.com/problems/multiply-strings/", difficulty: "Medium", category: "Math & Geometry", pattern: "Grade school multiplication" },
  { id: 142, name: "Detect Squares", url: "https://leetcode.com/problems/detect-squares/", difficulty: "Medium", category: "Math & Geometry", pattern: "Point count hash map" },

  // Bit Manipulation (7)
  { id: 143, name: "Single Number", url: "https://leetcode.com/problems/single-number/", difficulty: "Easy", category: "Bit Manipulation", pattern: "XOR cancellation" },
  { id: 144, name: "Number of 1 Bits", url: "https://leetcode.com/problems/number-of-1-bits/", difficulty: "Easy", category: "Bit Manipulation", pattern: "n & (n-1) trick" },
  { id: 145, name: "Counting Bits", url: "https://leetcode.com/problems/counting-bits/", difficulty: "Easy", category: "Bit Manipulation", pattern: "DP on bits" },
  { id: 146, name: "Reverse Bits", url: "https://leetcode.com/problems/reverse-bits/", difficulty: "Easy", category: "Bit Manipulation", pattern: "Bit shifting" },
  { id: 147, name: "Missing Number", url: "https://leetcode.com/problems/missing-number/", difficulty: "Easy", category: "Bit Manipulation", pattern: "XOR all" },
  { id: 148, name: "Sum of Two Integers", url: "https://leetcode.com/problems/sum-of-two-integers/", difficulty: "Medium", category: "Bit Manipulation", pattern: "XOR + carry" },
  { id: 149, name: "Reverse Integer", url: "https://leetcode.com/problems/reverse-integer/", difficulty: "Medium", category: "Bit Manipulation", pattern: "Modulo extraction + overflow check" },
];

const CATEGORIES = [
  "Arrays & Hashing", "Two Pointers", "Sliding Window", "Stack",
  "Binary Search", "Linked List", "Trees", "Tries", "Heap",
  "Backtracking", "Graphs", "Advanced Graphs", "1-D DP", "2-D DP",
  "Greedy", "Intervals", "Math & Geometry", "Bit Manipulation"
];

const CATEGORY_ORDER = {
  "Arrays & Hashing": 1, "Two Pointers": 2, "Sliding Window": 3, "Stack": 4,
  "Binary Search": 5, "Linked List": 6, "Trees": 7, "Tries": 8, "Heap": 9,
  "Backtracking": 10, "Graphs": 11, "Advanced Graphs": 12, "1-D DP": 13, "2-D DP": 14,
  "Greedy": 15, "Intervals": 16, "Math & Geometry": 17, "Bit Manipulation": 18
};

const DIFF_COLORS = {
  "Easy": { bg: "#064e3b", text: "#6ee7b7" },
  "Medium": { bg: "#713f12", text: "#fde047" },
  "Hard": { bg: "#7f1d1d", text: "#fca5a5" }
};

const daysBetween = (d1, d2) => {
  const oneDay = 86400000;
  return Math.floor((d2 - d1) / oneDay);
};

const today = () => {
  const d = new Date();
  d.setHours(0,0,0,0);
  return d.getTime();
};

export default function LeetCodeTracker() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("dashboard");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeProblem, setActiveProblem] = useState(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(1200);
  const [showNotes, setShowNotes] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [reviewMode, setReviewMode] = useState(false);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [reviewQueue, setReviewQueue] = useState([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const timerRef = useRef(null);

  // Load data
  useEffect(() => {
    try {
      const stored = localStorage.getItem("lc-tracker-data");
      if (stored) {
        setData(JSON.parse(stored));
      } else {
        const initial = {};
        PROBLEMS.forEach(p => {
          initial[p.id] = { status: "unseen", interval: 0, nextReview: null, lastSeen: null, notes: "", attempts: 0, solvedCount: 0 };
        });
        setData(initial);
      }
    } catch {
      const initial = {};
      PROBLEMS.forEach(p => {
        initial[p.id] = { status: "unseen", interval: 0, nextReview: null, lastSeen: null, notes: "", attempts: 0, solvedCount: 0 };
      });
      setData(initial);
    }
    setLoading(false);
  }, []);

  // Save data
  const saveData = useCallback((newData) => {
    setData(newData);
    try {
      localStorage.setItem("lc-tracker-data", JSON.stringify(newData));
    } catch (e) {
      console.error("Save failed:", e);
    }
  }, []);

  // Timer
  useEffect(() => {
    if (timerRunning && timerSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(s => {
          if (s <= 1) {
            setTimerRunning(false);
            clearInterval(timerRef.current);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [timerRunning]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  if (loading) return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'IBM Plex Mono', monospace" }}>
      <p style={{ color: "#737373", fontSize: 14 }}>Loading...</p>
    </div>
  );

  // Compute stats
  const getReviewDue = () => {
    if (!data) return [];
    const t = today();
    return PROBLEMS.filter(p => {
      const d = data[p.id];
      return d && d.nextReview && d.nextReview <= t && d.status !== "unseen";
    });
  };

  const getStats = () => {
    if (!data) return { total: 0, solved: 0, reviewing: 0, unseen: 0, dueToday: 0 };
    let solved = 0, reviewing = 0, unseen = 0;
    PROBLEMS.forEach(p => {
      const d = data[p.id];
      if (!d || d.status === "unseen") unseen++;
      else if (d.interval >= 256) solved++;
      else reviewing++;
    });
    return { total: PROBLEMS.length, solved, reviewing, unseen, dueToday: getReviewDue().length };
  };

  const getCategoryStats = (cat) => {
    const probs = PROBLEMS.filter(p => p.category === cat);
    let solved = 0, inProgress = 0;
    probs.forEach(p => {
      const d = data[p.id];
      if (d && d.interval >= 256) solved++;
      else if (d && d.status !== "unseen") inProgress++;
    });
    return { total: probs.length, solved, inProgress };
  };

  const markProblem = (problemId, didSolve) => {
    const d = { ...data };
    const curr = d[problemId];
    const t = today();
    curr.attempts++;
    curr.lastSeen = t;

    if (didSolve) {
      curr.solvedCount++;
      if (curr.interval === 0) curr.interval = 1;
      else curr.interval = Math.min(curr.interval * 2, 512);
      curr.nextReview = t + (curr.interval * 86400000);
      curr.status = "reviewing";
    } else {
      curr.interval = Math.max(1, Math.floor(curr.interval / 2));
      curr.nextReview = t + (curr.interval * 86400000);
      curr.status = "reviewing";
    }

    d[problemId] = curr;
    saveData(d);
  };

  const startPractice = (problem) => {
    setActiveProblem(problem);
    setTimerSeconds(1200);
    setTimerRunning(false);
    setShowNotes(false);
    setNoteText(data[problem.id]?.notes || "");
    setView("practice");
  };

  const startReview = () => {
    const due = getReviewDue();
    if (due.length === 0) return;
    setReviewQueue(due);
    setReviewIndex(0);
    setFlashcardFlipped(false);
    setReviewMode(true);
    setView("review");
  };

  const saveNotes = (problemId, notes) => {
    const d = { ...data };
    d[problemId].notes = notes;
    saveData(d);
  };

  const resetAll = () => {
    const initial = {};
    PROBLEMS.forEach(p => {
      initial[p.id] = { status: "unseen", interval: 0, nextReview: null, lastSeen: null, notes: "", attempts: 0, solvedCount: 0 };
    });
    saveData(initial);
  };

  const stats = getStats();
  const reviewDue = getReviewDue();

  const font = "'IBM Plex Mono', monospace";
  const fontSans = "'IBM Plex Sans', sans-serif";

  // Styles
  const S = {
    page: { background: "#0a0a0a", minHeight: "100vh", fontFamily: font, color: "#e5e5e5", padding: "0 0 40px 0" },
    header: { padding: "20px 24px", borderBottom: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 },
    logo: { fontSize: 16, fontWeight: 700, color: "#f5f5f5", letterSpacing: "-0.5px", fontFamily: fontSans },
    logoAccent: { color: "#22d3ee" },
    nav: { display: "flex", gap: 4 },
    navBtn: (active) => ({
      padding: "6px 14px", fontSize: 12, background: active ? "#1a1a1a" : "transparent",
      color: active ? "#f5f5f5" : "#737373", border: "1px solid " + (active ? "#2a2a2a" : "transparent"),
      borderRadius: 6, cursor: "pointer", fontFamily: font, transition: "all 0.15s"
    }),
    content: { maxWidth: 900, margin: "0 auto", padding: "24px 20px" },
    card: { background: "#111111", border: "1px solid #1f1f1f", borderRadius: 10, padding: 20, marginBottom: 12 },
    cardHover: { background: "#141414", border: "1px solid #2a2a2a", borderRadius: 10, padding: "16px 20px", marginBottom: 8, cursor: "pointer", transition: "all 0.15s" },
    h2: { fontSize: 18, fontWeight: 600, color: "#f5f5f5", margin: "0 0 16px 0", fontFamily: fontSans },
    h3: { fontSize: 14, fontWeight: 600, color: "#d4d4d4", margin: "0 0 8px 0", fontFamily: fontSans },
    muted: { color: "#737373", fontSize: 12 },
    tag: (bg, text) => ({
      display: "inline-block", padding: "2px 8px", borderRadius: 4,
      background: bg, color: text, fontSize: 11, fontWeight: 600, fontFamily: font
    }),
    btn: (bg, color) => ({
      padding: "8px 18px", fontSize: 13, background: bg, color: color,
      border: "none", borderRadius: 6, cursor: "pointer", fontFamily: font, fontWeight: 600, transition: "all 0.15s"
    }),
    btnOutline: { padding: "8px 18px", fontSize: 13, background: "transparent", color: "#a3a3a3", border: "1px solid #2a2a2a", borderRadius: 6, cursor: "pointer", fontFamily: font },
    statNum: { fontSize: 28, fontWeight: 700, color: "#f5f5f5", fontFamily: fontSans, lineHeight: 1 },
    statLabel: { fontSize: 11, color: "#737373", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.5px" },
    progressBar: (pct, color) => ({
      height: 4, borderRadius: 2, background: "#1f1f1f", position: "relative", overflow: "hidden",
      marginTop: 8, width: "100%"
    }),
    progressFill: (pct, color) => ({
      height: "100%", width: `${pct}%`, background: color, borderRadius: 2, transition: "width 0.3s"
    }),
  };

  // ===== DASHBOARD =====
  const Dashboard = () => (
    <div>
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { n: stats.dueToday, l: "Due Today", c: stats.dueToday > 0 ? "#22d3ee" : "#525252" },
          { n: stats.total - stats.unseen, l: "Attempted", c: "#a78bfa" },
          { n: stats.solved, l: "Mastered", c: "#4ade80" },
          { n: stats.total, l: "Total", c: "#737373" }
        ].map((s, i) => (
          <div key={i} style={S.card}>
            <div style={{ ...S.statNum, color: s.c }}>{s.n}</div>
            <div style={S.statLabel}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Review CTA */}
      {reviewDue.length > 0 && (
        <div style={{ ...S.card, borderColor: "#164e63", background: "#0c1a24" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ ...S.h3, color: "#22d3ee", margin: 0 }}>
                {reviewDue.length} problem{reviewDue.length > 1 ? "s" : ""} due for review
              </div>
              <div style={{ ...S.muted, marginTop: 4 }}>Spaced repetition — re-solve to strengthen recall</div>
            </div>
            <button style={S.btn("#22d3ee", "#0a0a0a")} onClick={startReview}>
              Start Review →
            </button>
          </div>
        </div>
      )}

      {/* Category list */}
      <div style={{ ...S.h2, marginTop: 24 }}>Categories</div>
      <div style={{ ...S.muted, marginBottom: 16 }}>Work through one category at a time. Stay until the pattern clicks.</div>
      {CATEGORIES.map(cat => {
        const cs = getCategoryStats(cat);
        const pct = cs.total > 0 ? ((cs.solved + cs.inProgress) / cs.total * 100) : 0;
        return (
          <div key={cat} style={S.cardHover} onClick={() => { setSelectedCategory(cat); setView("category"); }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#333"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#e5e5e5", fontFamily: fontSans }}>{cat}</div>
                <div style={{ ...S.muted, marginTop: 2 }}>
                  {cs.inProgress} in progress · {cs.solved} mastered · {cs.total} total
                </div>
              </div>
              <div style={{ fontSize: 12, color: "#525252", fontFamily: font }}>{CATEGORY_ORDER[cat]}/{CATEGORIES.length}</div>
            </div>
            <div style={S.progressBar(pct, "#22d3ee")}>
              <div style={S.progressFill(pct, cs.solved > 0 ? "#22d3ee" : "#2a4a5a")} />
            </div>
          </div>
        );
      })}

      <div style={{ marginTop: 24, textAlign: "center" }}>
        <button style={{ ...S.btnOutline, fontSize: 11, color: "#525252", borderColor: "#1f1f1f" }} onClick={resetAll}>
          Reset All Progress
        </button>
      </div>
    </div>
  );

  // ===== CATEGORY VIEW =====
  const CategoryView = () => {
    const problems = PROBLEMS.filter(p => p.category === selectedCategory);
    return (
      <div>
        <button style={{ ...S.btnOutline, marginBottom: 16, fontSize: 12 }} onClick={() => setView("dashboard")}>
          ← Back
        </button>
        <div style={S.h2}>{selectedCategory}</div>
        <div style={{ ...S.muted, marginBottom: 20 }}>
          Focus on recognizing the pattern. Do 3–4 problems before moving on.
        </div>
        {problems.map(p => {
          const d = data[p.id];
          const intervalText = d.interval > 0 ? `${d.interval}d interval` : "";
          const statusIcon = d.status === "unseen" ? "○" : d.interval >= 256 ? "✓" : "◐";
          const statusColor = d.status === "unseen" ? "#525252" : d.interval >= 256 ? "#4ade80" : "#22d3ee";
          return (
            <div key={p.id} style={S.cardHover} onClick={() => startPractice(p)}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#333"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: statusColor, fontSize: 14 }}>{statusIcon}</span>
                    <span style={{ fontSize: 14, fontWeight: 500, color: "#e5e5e5", fontFamily: fontSans }}>{p.name}</span>
                    <span style={S.tag(DIFF_COLORS[p.difficulty].bg, DIFF_COLORS[p.difficulty].text)}>{p.difficulty}</span>
                  </div>
                  <div style={{ ...S.muted, marginTop: 6, marginLeft: 24 }}>
                    Pattern: {p.pattern}
                    {intervalText && <span style={{ marginLeft: 12, color: "#22d3ee" }}>· {intervalText}</span>}
                    {d.attempts > 0 && <span style={{ marginLeft: 12 }}>· {d.attempts} attempt{d.attempts > 1 ? "s" : ""}</span>}
                  </div>
                </div>
                <span style={{ color: "#525252", fontSize: 18 }}>→</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // ===== PRACTICE VIEW =====
  const PracticeView = () => {
    if (!activeProblem) return null;
    const d = data[activeProblem.id];
    const timerColor = timerSeconds === 0 ? "#ef4444" : timerSeconds < 300 ? "#f59e0b" : "#22d3ee";
    const timerPct = (timerSeconds / 1200) * 100;

    return (
      <div>
        <button style={{ ...S.btnOutline, marginBottom: 16, fontSize: 12 }} onClick={() => {
          setView(selectedCategory ? "category" : "dashboard");
          setTimerRunning(false);
          clearInterval(timerRef.current);
        }}>
          ← Back
        </button>

        <div style={S.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ ...S.h2, margin: 0 }}>{activeProblem.name}</span>
                <span style={S.tag(DIFF_COLORS[activeProblem.difficulty].bg, DIFF_COLORS[activeProblem.difficulty].text)}>
                  {activeProblem.difficulty}
                </span>
              </div>
              <div style={S.muted}>{activeProblem.category} · Pattern: {activeProblem.pattern}</div>
            </div>
            <a href={activeProblem.url} target="_blank" rel="noopener noreferrer"
              style={{ ...S.btn("#1f1f1f", "#e5e5e5"), textDecoration: "none", fontSize: 12 }}>
              Open in LeetCode ↗
            </a>
          </div>

          {/* Reminder */}
          <div style={{ background: "#0c1a24", border: "1px solid #164e63", borderRadius: 8, padding: "12px 16px", marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: "#22d3ee", fontWeight: 600, marginBottom: 4 }}>Remember</div>
            <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.6 }}>
              Talk out loud while solving. 20 min max — if stuck, study the solution, then reimplement from memory.
            </div>
          </div>

          {/* Timer */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 48, fontWeight: 700, color: timerColor, fontFamily: font, letterSpacing: "2px" }}>
              {formatTime(timerSeconds)}
            </div>
            <div style={{ height: 4, borderRadius: 2, background: "#1f1f1f", margin: "12px auto", maxWidth: 300 }}>
              <div style={{ height: "100%", width: `${timerPct}%`, background: timerColor, borderRadius: 2, transition: "width 1s linear" }} />
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12 }}>
              <button style={S.btn(timerRunning ? "#7f1d1d" : "#164e63", timerRunning ? "#fca5a5" : "#22d3ee")}
                onClick={() => setTimerRunning(!timerRunning)}>
                {timerRunning ? "Pause" : timerSeconds === 1200 ? "Start Timer" : "Resume"}
              </button>
              <button style={S.btnOutline} onClick={() => { setTimerSeconds(1200); setTimerRunning(false); clearInterval(timerRef.current); }}>
                Reset
              </button>
            </div>
            {timerSeconds === 0 && (
              <div style={{ color: "#ef4444", fontSize: 13, marginTop: 12, fontWeight: 600 }}>
                Time's up — study the solution if you haven't solved it
              </div>
            )}
          </div>

          {/* Result buttons */}
          <div style={{ borderTop: "1px solid #1f1f1f", paddingTop: 20 }}>
            <div style={{ ...S.h3, marginBottom: 12 }}>How did it go?</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ ...S.btn("#064e3b", "#6ee7b7"), flex: 1, padding: "12px 18px" }}
                onClick={() => { markProblem(activeProblem.id, true); setView(selectedCategory ? "category" : "dashboard"); setTimerRunning(false); }}>
                ✓ Solved it
              </button>
              <button style={{ ...S.btn("#451a03", "#fbbf24"), flex: 1, padding: "12px 18px" }}
                onClick={() => { markProblem(activeProblem.id, true); setView(selectedCategory ? "category" : "dashboard"); setTimerRunning(false); }}>
                ◐ Solved after hint
              </button>
              <button style={{ ...S.btn("#7f1d1d", "#fca5a5"), flex: 1, padding: "12px 18px" }}
                onClick={() => { markProblem(activeProblem.id, false); setView(selectedCategory ? "category" : "dashboard"); setTimerRunning(false); }}>
                ✗ Didn't solve
              </button>
            </div>
          </div>

          {/* Notes */}
          <div style={{ borderTop: "1px solid #1f1f1f", paddingTop: 16, marginTop: 20 }}>
            <button style={{ ...S.btnOutline, fontSize: 12 }} onClick={() => setShowNotes(!showNotes)}>
              {showNotes ? "Hide Notes" : "Show Notes"} {d.notes ? "📝" : ""}
            </button>
            {showNotes && (
              <div style={{ marginTop: 12 }}>
                <textarea
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder="What pattern did you use? What tripped you up? Write it like you're explaining in an interview..."
                  style={{
                    width: "100%", minHeight: 100, background: "#0a0a0a", border: "1px solid #2a2a2a",
                    borderRadius: 6, padding: 12, color: "#e5e5e5", fontFamily: font, fontSize: 12,
                    resize: "vertical", outline: "none", boxSizing: "border-box", lineHeight: 1.6
                  }}
                />
                <button style={{ ...S.btn("#1f1f1f", "#e5e5e5"), marginTop: 8, fontSize: 12 }}
                  onClick={() => saveNotes(activeProblem.id, noteText)}>
                  Save Notes
                </button>
              </div>
            )}
          </div>

          {/* History */}
          {d.attempts > 0 && (
            <div style={{ ...S.muted, marginTop: 16, borderTop: "1px solid #1f1f1f", paddingTop: 12 }}>
              {d.attempts} attempt{d.attempts > 1 ? "s" : ""} · {d.solvedCount} solve{d.solvedCount > 1 ? "s" : ""} ·
              Next review: {d.nextReview ? new Date(d.nextReview).toLocaleDateString() : "—"} ·
              Interval: {d.interval}d
            </div>
          )}
        </div>
      </div>
    );
  };

  // ===== REVIEW VIEW (Flashcard) =====
  const ReviewView = () => {
    if (reviewQueue.length === 0) return null;
    const problem = reviewQueue[reviewIndex];
    if (!problem) return null;
    const d = data[problem.id];

    return (
      <div>
        <button style={{ ...S.btnOutline, marginBottom: 16, fontSize: 12 }} onClick={() => { setView("dashboard"); setReviewMode(false); }}>
          ← Back to Dashboard
        </button>

        <div style={{ ...S.muted, marginBottom: 12 }}>
          Review {reviewIndex + 1} of {reviewQueue.length}
        </div>

        {/* Flashcard */}
        <div
          style={{
            ...S.card, minHeight: 250, display: "flex", flexDirection: "column",
            justifyContent: "center", alignItems: "center", cursor: "pointer",
            border: flashcardFlipped ? "1px solid #2a4a5a" : "1px solid #1f1f1f",
            background: flashcardFlipped ? "#0c1a24" : "#111111",
            transition: "all 0.2s"
          }}
          onClick={() => setFlashcardFlipped(!flashcardFlipped)}
        >
          {!flashcardFlipped ? (
            <div style={{ textAlign: "center" }}>
              <div style={S.tag(DIFF_COLORS[problem.difficulty].bg, DIFF_COLORS[problem.difficulty].text)}>
                {problem.difficulty}
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#f5f5f5", fontFamily: fontSans, marginTop: 16, marginBottom: 8 }}>
                {problem.name}
              </div>
              <div style={{ fontSize: 13, color: "#737373", marginBottom: 20 }}>{problem.category}</div>
              <div style={{ fontSize: 12, color: "#525252" }}>
                Can you solve this? What pattern does it use?
              </div>
              <div style={{ fontSize: 12, color: "#525252", marginTop: 16 }}>tap to flip</div>
            </div>
          ) : (
            <div style={{ textAlign: "center", maxWidth: 500 }}>
              <div style={{ fontSize: 13, color: "#22d3ee", fontWeight: 600, marginBottom: 8 }}>PATTERN</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#f5f5f5", fontFamily: fontSans, marginBottom: 16 }}>
                {problem.pattern}
              </div>
              {d.notes && (
                <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.6, background: "#0a0a0a", borderRadius: 6, padding: 12, textAlign: "left", marginBottom: 12 }}>
                  {d.notes}
                </div>
              )}
              <a href={problem.url} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: 12, color: "#22d3ee" }}>
                Open in LeetCode ↗
              </a>
            </div>
          )}
        </div>

        {/* Review Actions */}
        {flashcardFlipped && (
          <div style={{ marginTop: 12 }}>
            <div style={{ ...S.h3, marginBottom: 10 }}>Re-solve it, then rate yourself:</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ ...S.btn("#064e3b", "#6ee7b7"), flex: 1, padding: "12px" }}
                onClick={() => {
                  markProblem(problem.id, true);
                  if (reviewIndex < reviewQueue.length - 1) {
                    setReviewIndex(reviewIndex + 1);
                    setFlashcardFlipped(false);
                  } else {
                    setView("dashboard"); setReviewMode(false);
                  }
                }}>
                ✓ Got it
              </button>
              <button style={{ ...S.btn("#7f1d1d", "#fca5a5"), flex: 1, padding: "12px" }}
                onClick={() => {
                  markProblem(problem.id, false);
                  if (reviewIndex < reviewQueue.length - 1) {
                    setReviewIndex(reviewIndex + 1);
                    setFlashcardFlipped(false);
                  } else {
                    setView("dashboard"); setReviewMode(false);
                  }
                }}>
                ✗ Forgot
              </button>
            </div>
            <div style={{ ...S.muted, marginTop: 8, textAlign: "center" }}>
              Current interval: {d.interval}d · Got it → {Math.min(d.interval * 2, 512)}d · Forgot → {Math.max(1, Math.floor(d.interval / 2))}d
            </div>
          </div>
        )}
      </div>
    );
  };

  // ===== PROGRESS VIEW =====
  const ProgressView = () => {
    const mastered = PROBLEMS.filter(p => data[p.id]?.interval >= 256);
    const learning = PROBLEMS.filter(p => data[p.id]?.status !== "unseen" && data[p.id]?.interval < 256);
    const untouched = PROBLEMS.filter(p => data[p.id]?.status === "unseen");
    const totalAttempts = PROBLEMS.reduce((sum, p) => sum + (data[p.id]?.attempts || 0), 0);

    return (
      <div>
        <div style={S.h2}>Progress Overview</div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
          <div style={S.card}>
            <div style={{ ...S.statNum, color: "#4ade80" }}>{mastered.length}</div>
            <div style={S.statLabel}>Mastered (256d+)</div>
          </div>
          <div style={S.card}>
            <div style={{ ...S.statNum, color: "#22d3ee" }}>{learning.length}</div>
            <div style={S.statLabel}>Learning</div>
          </div>
          <div style={S.card}>
            <div style={{ ...S.statNum, color: "#525252" }}>{untouched.length}</div>
            <div style={S.statLabel}>Unseen</div>
          </div>
        </div>

        <div style={{ ...S.muted, marginBottom: 20 }}>Total attempts across all problems: {totalAttempts}</div>

        {CATEGORIES.map(cat => {
          const probs = PROBLEMS.filter(p => p.category === cat);
          const cs = getCategoryStats(cat);
          return (
            <div key={cat} style={{ ...S.card, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#d4d4d4", fontFamily: fontSans }}>{cat}</span>
                <span style={S.muted}>{cs.solved + cs.inProgress}/{cs.total}</span>
              </div>
              <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                {probs.map(p => {
                  const d = data[p.id];
                  let bg = "#1f1f1f";
                  if (d?.interval >= 256) bg = "#4ade80";
                  else if (d?.interval >= 32) bg = "#22d3ee";
                  else if (d?.interval >= 4) bg = "#164e63";
                  else if (d?.status !== "unseen") bg = "#2a4a5a";
                  return (
                    <div key={p.id} title={`${p.name} — ${d?.interval || 0}d interval`}
                      style={{ width: 18, height: 18, borderRadius: 3, background: bg, transition: "all 0.2s" }} />
                  );
                })}
              </div>
            </div>
          );
        })}

        <div style={{ ...S.card, marginTop: 12 }}>
          <div style={{ ...S.h3, marginBottom: 8 }}>Legend</div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[
              { bg: "#1f1f1f", l: "Unseen" }, { bg: "#2a4a5a", l: "Started" },
              { bg: "#164e63", l: "4d+" }, { bg: "#22d3ee", l: "32d+" }, { bg: "#4ade80", l: "Mastered" }
            ].map((x, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 12, height: 12, borderRadius: 2, background: x.bg }} />
                <span style={S.muted}>{x.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={S.page}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <div style={S.header}>
        <div style={S.logo}>
          <span style={S.logoAccent}>lc</span>grind
        </div>
        <div style={S.nav}>
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "progress", label: "Progress" },
          ].map(tab => (
            <button key={tab.id} style={S.navBtn(view === tab.id)}
              onClick={() => setView(tab.id)}>
              {tab.label}
            </button>
          ))}
          {reviewDue.length > 0 && (
            <button style={{ ...S.navBtn(view === "review"), color: view === "review" ? "#22d3ee" : "#22d3ee", position: "relative" }}
              onClick={startReview}>
              Review ({reviewDue.length})
            </button>
          )}
        </div>
      </div>

      <div style={S.content}>
        {view === "dashboard" && <Dashboard />}
        {view === "category" && <CategoryView />}
        {view === "practice" && <PracticeView />}
        {view === "review" && <ReviewView />}
        {view === "progress" && <ProgressView />}
      </div>
    </div>
  );
}
