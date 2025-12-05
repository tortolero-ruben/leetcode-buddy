// Neetcode 150 Problem List
// Source: https://github.com/envico801/Neetcode-150-and-Blind-75

export const NEETCODE_PROBLEMS = [
    // ==================== Arrays & Hashing ====================
    { id: 217, title: "Contains Duplicate", difficulty: "Easy", patterns: ["Arrays & Hashing"], neetcode: true, blind75: true },
    { id: 242, title: "Valid Anagram", difficulty: "Easy", patterns: ["Arrays & Hashing"], neetcode: true, blind75: true },
    { id: 1, title: "Two Sum", difficulty: "Easy", patterns: ["Arrays & Hashing"], neetcode: true, blind75: true },
    { id: 49, title: "Group Anagrams", difficulty: "Medium", patterns: ["Arrays & Hashing"], neetcode: true, blind75: true },
    { id: 347, title: "Top K Frequent Elements", difficulty: "Medium", patterns: ["Arrays & Hashing"], neetcode: true, blind75: true },
    { id: 271, title: "Encode and Decode Strings", difficulty: "Medium", patterns: ["Arrays & Hashing"], neetcode: true, blind75: true },
    { id: 238, title: "Product of Array Except Self", difficulty: "Medium", patterns: ["Arrays & Hashing"], neetcode: true, blind75: true },
    { id: 36, title: "Valid Sudoku", difficulty: "Medium", patterns: ["Arrays & Hashing"], neetcode: true, blind75: false },
    { id: 128, title: "Longest Consecutive Sequence", difficulty: "Medium", patterns: ["Arrays & Hashing"], neetcode: true, blind75: true },

    // ==================== Two Pointers ====================
    { id: 125, title: "Valid Palindrome", difficulty: "Easy", patterns: ["Two Pointers"], neetcode: true, blind75: true },
    { id: 167, title: "Two Sum II", difficulty: "Medium", patterns: ["Two Pointers"], neetcode: true, blind75: false },
    { id: 15, title: "3Sum", difficulty: "Medium", patterns: ["Two Pointers"], neetcode: true, blind75: true },
    { id: 11, title: "Container With Most Water", difficulty: "Medium", patterns: ["Two Pointers"], neetcode: true, blind75: true },
    { id: 42, title: "Trapping Rain Water", difficulty: "Hard", patterns: ["Two Pointers"], neetcode: true, blind75: false },

    // ==================== Stack ====================
    { id: 20, title: "Valid Parentheses", difficulty: "Easy", patterns: ["Stack"], neetcode: true, blind75: true },
    { id: 155, title: "Min Stack", difficulty: "Medium", patterns: ["Stack"], neetcode: true, blind75: false },
    { id: 150, title: "Evaluate Reverse Polish Notation", difficulty: "Medium", patterns: ["Stack"], neetcode: true, blind75: false },
    { id: 22, title: "Generate Parentheses", difficulty: "Medium", patterns: ["Stack"], neetcode: true, blind75: false },
    { id: 739, title: "Daily Temperatures", difficulty: "Medium", patterns: ["Stack"], neetcode: true, blind75: false },
    { id: 853, title: "Car Fleet", difficulty: "Medium", patterns: ["Stack"], neetcode: true, blind75: false },
    { id: 84, title: "Largest Rectangle in Histogram", difficulty: "Hard", patterns: ["Stack"], neetcode: true, blind75: false },

    // ==================== Binary Search ====================
    { id: 704, title: "Binary Search", difficulty: "Easy", patterns: ["Binary Search"], neetcode: true, blind75: false },
    { id: 74, title: "Search a 2D Matrix", difficulty: "Medium", patterns: ["Binary Search"], neetcode: true, blind75: false },
    { id: 875, title: "Koko Eating Bananas", difficulty: "Medium", patterns: ["Binary Search"], neetcode: true, blind75: false },
    { id: 153, title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", patterns: ["Binary Search"], neetcode: true, blind75: true },
    { id: 33, title: "Search in Rotated Sorted Array", difficulty: "Medium", patterns: ["Binary Search"], neetcode: true, blind75: true },
    { id: 981, title: "Time Based Key-Value Store", difficulty: "Medium", patterns: ["Binary Search"], neetcode: true, blind75: false },
    { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", patterns: ["Binary Search"], neetcode: true, blind75: false },

    // ==================== Sliding Window ====================
    { id: 121, title: "Best Time to Buy and Sell Stock", difficulty: "Easy", patterns: ["Sliding Window"], neetcode: true, blind75: true },
    { id: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", patterns: ["Sliding Window"], neetcode: true, blind75: true },
    { id: 424, title: "Longest Repeating Character Replacement", difficulty: "Medium", patterns: ["Sliding Window"], neetcode: true, blind75: true },
    { id: 567, title: "Permutation in String", difficulty: "Medium", patterns: ["Sliding Window"], neetcode: true, blind75: false },
    { id: 76, title: "Minimum Window Substring", difficulty: "Hard", patterns: ["Sliding Window"], neetcode: true, blind75: true },
    { id: 239, title: "Sliding Window Maximum", difficulty: "Hard", patterns: ["Sliding Window"], neetcode: true, blind75: false },

    // ==================== Linked List ====================
    { id: 206, title: "Reverse Linked List", difficulty: "Easy", patterns: ["Linked List"], neetcode: true, blind75: true },
    { id: 21, title: "Merge Two Sorted Lists", difficulty: "Easy", patterns: ["Linked List"], neetcode: true, blind75: true },
    { id: 143, title: "Reorder List", difficulty: "Medium", patterns: ["Linked List"], neetcode: true, blind75: true },
    { id: 19, title: "Remove Nth Node From End of List", difficulty: "Medium", patterns: ["Linked List"], neetcode: true, blind75: true },
    { id: 138, title: "Copy List with Random Pointer", difficulty: "Medium", patterns: ["Linked List"], neetcode: true, blind75: false },
    { id: 2, title: "Add Two Numbers", difficulty: "Medium", patterns: ["Linked List"], neetcode: true, blind75: false },
    { id: 141, title: "Linked List Cycle", difficulty: "Easy", patterns: ["Linked List"], neetcode: true, blind75: true },
    { id: 287, title: "Find the Duplicate Number", difficulty: "Medium", patterns: ["Linked List"], neetcode: true, blind75: false },
    { id: 146, title: "LRU Cache", difficulty: "Medium", patterns: ["Linked List"], neetcode: true, blind75: false },
    { id: 23, title: "Merge K Sorted Lists", difficulty: "Hard", patterns: ["Linked List"], neetcode: true, blind75: true },
    { id: 25, title: "Reverse Nodes in k-Group", difficulty: "Hard", patterns: ["Linked List"], neetcode: true, blind75: false },

    // ==================== Trees ====================
    { id: 226, title: "Invert Binary Tree", difficulty: "Easy", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 104, title: "Maximum Depth of Binary Tree", difficulty: "Easy", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 543, title: "Diameter of Binary Tree", difficulty: "Easy", patterns: ["Trees"], neetcode: true, blind75: false },
    { id: 110, title: "Balanced Binary Tree", difficulty: "Easy", patterns: ["Trees"], neetcode: true, blind75: false },
    { id: 100, title: "Same Tree", difficulty: "Easy", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 572, title: "Subtree of Another Tree", difficulty: "Easy", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 235, title: "Lowest Common Ancestor of a BST", difficulty: "Medium", patterns: ["Trees"], neetcode: true, blind75: false },
    { id: 102, title: "Binary Tree Level Order Traversal", difficulty: "Medium", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 199, title: "Binary Tree Right Side View", difficulty: "Medium", patterns: ["Trees"], neetcode: true, blind75: false },
    { id: 1448, title: "Count Good Nodes in Binary Tree", difficulty: "Medium", patterns: ["Trees"], neetcode: true, blind75: false },
    { id: 98, title: "Validate Binary Search Tree", difficulty: "Medium", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 230, title: "Kth Smallest Element in a BST", difficulty: "Medium", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 105, title: "Construct Binary Tree from Preorder and Inorder", difficulty: "Medium", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 124, title: "Binary Tree Maximum Path Sum", difficulty: "Hard", patterns: ["Trees"], neetcode: true, blind75: true },
    { id: 297, title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", patterns: ["Trees"], neetcode: true, blind75: true },

    // ==================== Tries ====================
    { id: 208, title: "Implement Trie (Prefix Tree)", difficulty: "Medium", patterns: ["Tries"], neetcode: true, blind75: true },
    { id: 211, title: "Design Add and Search Words Data Structure", difficulty: "Medium", patterns: ["Tries"], neetcode: true, blind75: false },
    { id: 212, title: "Word Search II", difficulty: "Hard", patterns: ["Tries"], neetcode: true, blind75: true },

    // ==================== Backtracking ====================
    { id: 78, title: "Subsets", difficulty: "Medium", patterns: ["Backtracking"], neetcode: true, blind75: false },
    { id: 39, title: "Combination Sum", difficulty: "Medium", patterns: ["Backtracking"], neetcode: true, blind75: true },
    { id: 46, title: "Permutations", difficulty: "Medium", patterns: ["Backtracking"], neetcode: true, blind75: false },
    { id: 90, title: "Subsets II", difficulty: "Medium", patterns: ["Backtracking"], neetcode: true, blind75: false },
    { id: 40, title: "Combination Sum II", difficulty: "Medium", patterns: ["Backtracking"], neetcode: true, blind75: false },
    { id: 79, title: "Word Search", difficulty: "Medium", patterns: ["Backtracking"], neetcode: true, blind75: true },
    { id: 131, title: "Palindrome Partitioning", difficulty: "Medium", patterns: ["Backtracking"], neetcode: true, blind75: false },
    { id: 17, title: "Letter Combinations of a Phone Number", difficulty: "Medium", patterns: ["Backtracking"], neetcode: true, blind75: false },
    { id: 51, title: "N-Queens", difficulty: "Hard", patterns: ["Backtracking"], neetcode: true, blind75: false },

    // ==================== Heap / Priority Queue ====================
    { id: 703, title: "Kth Largest Element in a Stream", difficulty: "Easy", patterns: ["Heap"], neetcode: true, blind75: false },
    { id: 1046, title: "Last Stone Weight", difficulty: "Easy", patterns: ["Heap"], neetcode: true, blind75: false },
    { id: 215, title: "Kth Largest Element in an Array", difficulty: "Medium", patterns: ["Heap"], neetcode: true, blind75: false },
    { id: 973, title: "K Closest Points to Origin", difficulty: "Medium", patterns: ["Heap"], neetcode: true, blind75: false },
    { id: 621, title: "Task Scheduler", difficulty: "Medium", patterns: ["Heap"], neetcode: true, blind75: false },
    { id: 355, title: "Design Twitter", difficulty: "Medium", patterns: ["Heap"], neetcode: true, blind75: false },
    { id: 295, title: "Find Median from Data Stream", difficulty: "Hard", patterns: ["Heap"], neetcode: true, blind75: true },

    // ==================== Graphs ====================
    { id: 200, title: "Number of Islands", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: true },
    { id: 133, title: "Clone Graph", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: true },
    { id: 695, title: "Max Area of Island", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: false },
    { id: 417, title: "Pacific Atlantic Water Flow", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: true },
    { id: 130, title: "Surrounded Regions", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: false },
    { id: 994, title: "Rotting Oranges", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: false },
    { id: 286, title: "Walls and Gates", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: false },
    { id: 207, title: "Course Schedule", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: true },
    { id: 210, title: "Course Schedule II", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: false },
    { id: 684, title: "Redundant Connection", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: false },
    { id: 323, title: "Number of Connected Components in an Undirected Graph", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: true },
    { id: 261, title: "Graph Valid Tree", difficulty: "Medium", patterns: ["Graphs"], neetcode: true, blind75: true },

    // ==================== 1-D Dynamic Programming ====================
    { id: 70, title: "Climbing Stairs", difficulty: "Easy", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 746, title: "Min Cost Climbing Stairs", difficulty: "Easy", patterns: ["1-D DP"], neetcode: true, blind75: false },
    { id: 198, title: "House Robber", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 213, title: "House Robber II", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 5, title: "Longest Palindromic Substring", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 647, title: "Palindromic Substrings", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 91, title: "Decode Ways", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 322, title: "Coin Change", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 152, title: "Maximum Product Subarray", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 139, title: "Word Break", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 300, title: "Longest Increasing Subsequence", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: true },
    { id: 416, title: "Partition Equal Subset Sum", difficulty: "Medium", patterns: ["1-D DP"], neetcode: true, blind75: false },

    // ==================== Intervals ====================
    { id: 57, title: "Insert Interval", difficulty: "Medium", patterns: ["Intervals"], neetcode: true, blind75: true },
    { id: 56, title: "Merge Intervals", difficulty: "Medium", patterns: ["Intervals"], neetcode: true, blind75: true },
    { id: 435, title: "Non-overlapping Intervals", difficulty: "Medium", patterns: ["Intervals"], neetcode: true, blind75: true },
    { id: 252, title: "Meeting Rooms", difficulty: "Easy", patterns: ["Intervals"], neetcode: true, blind75: true },
    { id: 253, title: "Meeting Rooms II", difficulty: "Medium", patterns: ["Intervals"], neetcode: true, blind75: true },
    { id: 1851, title: "Minimum Interval to Include Each Query", difficulty: "Hard", patterns: ["Intervals"], neetcode: true, blind75: false },

    // ==================== Greedy ====================
    { id: 53, title: "Maximum Subarray", difficulty: "Medium", patterns: ["Greedy"], neetcode: true, blind75: true },
    { id: 55, title: "Jump Game", difficulty: "Medium", patterns: ["Greedy"], neetcode: true, blind75: true },
    { id: 45, title: "Jump Game II", difficulty: "Medium", patterns: ["Greedy"], neetcode: true, blind75: false },
    { id: 134, title: "Gas Station", difficulty: "Medium", patterns: ["Greedy"], neetcode: true, blind75: false },
    { id: 846, title: "Hand of Straights", difficulty: "Medium", patterns: ["Greedy"], neetcode: true, blind75: false },
    { id: 1899, title: "Merge Triplets to Form Target Triplet", difficulty: "Medium", patterns: ["Greedy"], neetcode: true, blind75: false },
    { id: 763, title: "Partition Labels", difficulty: "Medium", patterns: ["Greedy"], neetcode: true, blind75: false },
    { id: 678, title: "Valid Parenthesis String", difficulty: "Medium", patterns: ["Greedy"], neetcode: true, blind75: false },

    // ==================== Advanced Graphs ====================
    { id: 332, title: "Reconstruct Itinerary", difficulty: "Hard", patterns: ["Advanced Graphs"], neetcode: true, blind75: false },
    { id: 1584, title: "Min Cost to Connect All Points", difficulty: "Medium", patterns: ["Advanced Graphs"], neetcode: true, blind75: false },
    { id: 743, title: "Network Delay Time", difficulty: "Medium", patterns: ["Advanced Graphs"], neetcode: true, blind75: false },
    { id: 778, title: "Swim in Rising Water", difficulty: "Hard", patterns: ["Advanced Graphs"], neetcode: true, blind75: false },
    { id: 269, title: "Alien Dictionary", difficulty: "Hard", patterns: ["Advanced Graphs"], neetcode: true, blind75: true },
    { id: 787, title: "Cheapest Flights Within K Stops", difficulty: "Medium", patterns: ["Advanced Graphs"], neetcode: true, blind75: false },

    // ==================== 2-D Dynamic Programming ====================
    { id: 62, title: "Unique Paths", difficulty: "Medium", patterns: ["2-D DP"], neetcode: true, blind75: true },
    { id: 1143, title: "Longest Common Subsequence", difficulty: "Medium", patterns: ["2-D DP"], neetcode: true, blind75: true },
    { id: 309, title: "Best Time to Buy and Sell Stock with Cooldown", difficulty: "Medium", patterns: ["2-D DP"], neetcode: true, blind75: false },
    { id: 518, title: "Coin Change II", difficulty: "Medium", patterns: ["2-D DP"], neetcode: true, blind75: false },
    { id: 494, title: "Target Sum", difficulty: "Medium", patterns: ["2-D DP"], neetcode: true, blind75: false },
    { id: 97, title: "Interleaving String", difficulty: "Medium", patterns: ["2-D DP"], neetcode: true, blind75: false },
    { id: 329, title: "Longest Increasing Path in a Matrix", difficulty: "Hard", patterns: ["2-D DP"], neetcode: true, blind75: false },
    { id: 115, title: "Distinct Subsequences", difficulty: "Hard", patterns: ["2-D DP"], neetcode: true, blind75: false },
    { id: 72, title: "Edit Distance", difficulty: "Medium", patterns: ["2-D DP"], neetcode: true, blind75: false },
    { id: 312, title: "Burst Balloons", difficulty: "Hard", patterns: ["2-D DP"], neetcode: true, blind75: false },
    { id: 10, title: "Regular Expression Matching", difficulty: "Hard", patterns: ["2-D DP"], neetcode: true, blind75: false },

    // ==================== Bit Manipulation ====================
    { id: 136, title: "Single Number", difficulty: "Easy", patterns: ["Bit Manipulation"], neetcode: true, blind75: true },
    { id: 191, title: "Number of 1 Bits", difficulty: "Easy", patterns: ["Bit Manipulation"], neetcode: true, blind75: true },
    { id: 338, title: "Counting Bits", difficulty: "Easy", patterns: ["Bit Manipulation"], neetcode: true, blind75: true },
    { id: 190, title: "Reverse Bits", difficulty: "Easy", patterns: ["Bit Manipulation"], neetcode: true, blind75: true },
    { id: 268, title: "Missing Number", difficulty: "Easy", patterns: ["Bit Manipulation"], neetcode: true, blind75: true },
    { id: 371, title: "Sum of Two Integers", difficulty: "Medium", patterns: ["Bit Manipulation"], neetcode: true, blind75: true },
    { id: 7, title: "Reverse Integer", difficulty: "Medium", patterns: ["Bit Manipulation"], neetcode: true, blind75: false },

    // ==================== Math & Geometry ====================
    { id: 48, title: "Rotate Image", difficulty: "Medium", patterns: ["Math & Geometry"], neetcode: true, blind75: true },
    { id: 54, title: "Spiral Matrix", difficulty: "Medium", patterns: ["Math & Geometry"], neetcode: true, blind75: true },
    { id: 73, title: "Set Matrix Zeroes", difficulty: "Medium", patterns: ["Math & Geometry"], neetcode: true, blind75: true },
    { id: 202, title: "Happy Number", difficulty: "Easy", patterns: ["Math & Geometry"], neetcode: true, blind75: false },
    { id: 66, title: "Plus One", difficulty: "Easy", patterns: ["Math & Geometry"], neetcode: true, blind75: false },
    { id: 50, title: "Pow(x, n)", difficulty: "Medium", patterns: ["Math & Geometry"], neetcode: true, blind75: false },
    { id: 43, title: "Multiply Strings", difficulty: "Medium", patterns: ["Math & Geometry"], neetcode: true, blind75: false },
    { id: 2013, title: "Detect Squares", difficulty: "Medium", patterns: ["Math & Geometry"], neetcode: true, blind75: false },
];

export const MOCK_PROBLEMS = NEETCODE_PROBLEMS;

// Generate realistic mock logs over the past 30 days
// Seeded random for deterministic mock data
const seededRandom = (seed) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

const generateMockLogs = () => {
    const logs = [];
    const statuses = [
        "First Try (Optimal)",
        "First Try (Suboptimal)",
        "Needed Hints",
        "Viewed Solution",
        "Failed (Review Later)"
    ];

    // Simulate 50 logged problems over the past 45 days (realistic grind)
    const problemsToLog = [1, 217, 242, 20, 21, 121, 206, 70, 125, 141, 226, 104, 100, 53, 49, 15, 3, 11, 238, 128,
        33, 153, 200, 133, 207, 102, 98, 105, 78, 39, 46, 198, 213, 5, 322, 139, 56, 57, 55, 62, 48, 54, 136, 191, 338];

    problemsToLog.forEach((problemId, index) => {
        const problem = NEETCODE_PROBLEMS.find(p => p.id === problemId);
        if (!problem) return;

        const daysAgo = Math.floor((problemsToLog.length - index) * (45 / problemsToLog.length));
        const timestamp = new Date();
        timestamp.setDate(timestamp.getDate() - daysAgo);
        timestamp.setHours(8 + (index % 12)); // Deterministic hour based on index

        let status;
        const progressRatio = index / problemsToLog.length;
        const rand = seededRandom(problemId + index * 1000); // Deterministic based on problem and index


        if (problem.difficulty === "Easy") {
            if (rand < 0.5 + progressRatio * 0.3) status = "First Try (Optimal)";
            else if (rand < 0.75) status = "First Try (Suboptimal)";
            else if (rand < 0.9) status = "Needed Hints";
            else status = "Viewed Solution";
        } else if (problem.difficulty === "Medium") {
            if (rand < 0.25 + progressRatio * 0.2) status = "First Try (Optimal)";
            else if (rand < 0.5) status = "First Try (Suboptimal)";
            else if (rand < 0.75) status = "Needed Hints";
            else if (rand < 0.9) status = "Viewed Solution";
            else status = "Failed (Review Later)";
        } else {
            if (rand < 0.1 + progressRatio * 0.1) status = "First Try (Optimal)";
            else if (rand < 0.25) status = "First Try (Suboptimal)";
            else if (rand < 0.5) status = "Needed Hints";
            else if (rand < 0.8) status = "Viewed Solution";
            else status = "Failed (Review Later)";
        }

        const reviewDate = new Date(timestamp);
        switch (status) {
            case "First Try (Optimal)": reviewDate.setDate(reviewDate.getDate() + 30); break;
            case "First Try (Suboptimal)": reviewDate.setDate(reviewDate.getDate() + 14); break;
            case "Needed Hints": reviewDate.setDate(reviewDate.getDate() + 7); break;
            case "Viewed Solution": reviewDate.setDate(reviewDate.getDate() + 3); break;
            case "Failed (Review Later)": reviewDate.setDate(reviewDate.getDate() + 1); break;
        }

        const notes = generateNotes(problem, status);

        logs.push({
            id: `log_${index + 1}`,
            problemId: problem.id,
            problemTitle: problem.title,
            patterns: problem.patterns,
            difficulty: problem.difficulty,
            status,
            notes,
            timestamp: timestamp.toISOString(),
            reviewDate: reviewDate.toISOString(),
            timeComplexity: getTimeComplexity(problem),
            spaceComplexity: getSpaceComplexity(problem)
        });
    });

    return logs;
};

const generateNotes = (problem, status) => {
    const notesMap = {
        "Two Sum": "Hash map - store complement as key, index as value. O(n) time.",
        "Valid Parentheses": "Stack - push open brackets, pop and match for close.",
        "Merge Two Sorted Lists": "Iterative with dummy head. Simple pointer manipulation.",
        "Climbing Stairs": "Classic DP - fib pattern. dp[i] = dp[i-1] + dp[i-2].",
        "Best Time to Buy and Sell Stock": "Track min so far, calculate max profit at each step.",
        "Reverse Linked List": "Three pointers: prev, curr, next. Return prev at end.",
        "Contains Duplicate": "HashSet for O(n). Return early on duplicate.",
        "Valid Anagram": "Character frequency count with array[26] or hash map.",
        "Maximum Subarray": "Kadane's algorithm - reset if sum goes negative.",
        "Number of Islands": "DFS/BFS from each '1', mark visited as '0'.",
        "3Sum": "Sort first, then two pointers. Skip duplicates!",
        "Longest Substring Without Repeating Characters": "Sliding window with hashmap for positions.",
        "Group Anagrams": "Sort each word as key, group in hashmap.",
        "Merge Intervals": "Sort by start, merge overlapping intervals.",
        "Coin Change": "Bottom-up DP. dp[i] = min(dp[i], dp[i-coin] + 1).",
        "House Robber": "DP: dp[i] = max(dp[i-1], dp[i-2] + nums[i]).",
        "LRU Cache": "HashMap + Doubly Linked List for O(1) operations.",
        "Word Break": "DP with wordDict hashset. Check all possible splits.",
        "Course Schedule": "Topological sort with cycle detection via DFS.",
        "Invert Binary Tree": "Recursively swap left and right children.",
        "Maximum Depth of Binary Tree": "DFS returning 1 + max(left, right).",
        "Same Tree": "Recursively compare nodes - both null, same val, children same.",
        "Validate Binary Search Tree": "Track valid range (min, max) during traversal.",
        "Binary Tree Level Order Traversal": "BFS with queue, track level size.",
        "Subsets": "Backtracking - include/exclude each element.",
        "Combination Sum": "Backtracking with remaining target. Allow reuse.",
        "Permutations": "Backtracking - swap elements to generate permutations.",
        "Unique Paths": "2D DP - dp[i][j] = dp[i-1][j] + dp[i][j-1].",
        "Rotate Image": "Transpose matrix then reverse each row.",
        "Spiral Matrix": "Track boundaries: top, bottom, left, right.",
    };

    if (notesMap[problem.title]) return notesMap[problem.title];

    if (status === "First Try (Optimal)") return "Got it first try! Key insight was recognizing the pattern.";
    if (status === "First Try (Suboptimal)") return "Solved but not optimal. Need to revisit for better solution.";
    if (status === "Needed Hints") return "Needed hint about the approach. Understood after that.";
    if (status === "Viewed Solution") return "Had to look at solution. Need more practice with this pattern.";
    return "Couldn't solve. Need to review the fundamentals.";
};

const getTimeComplexity = (problem) => {
    const pattern = problem.patterns[0];
    if (pattern.includes("Binary Search")) return "O(log n)";
    if (pattern.includes("Heap")) return "O(n log n)";
    if (pattern === "1-D DP" || pattern === "2-D DP") return "O(n)";
    if (pattern === "Arrays & Hashing") return "O(n)";
    if (pattern === "Two Pointers") return "O(n)";
    if (pattern === "Sliding Window") return "O(n)";
    if (pattern === "Graphs") return "O(V+E)";
    if (pattern === "Trees") return "O(n)";
    return "O(n)";
};

const getSpaceComplexity = (problem) => {
    const pattern = problem.patterns[0];
    if (pattern === "Arrays & Hashing") return "O(n)";
    if (pattern === "1-D DP") return "O(n)";
    if (pattern === "2-D DP") return "O(n²)";
    if (pattern === "Trees") return "O(h)";
    if (pattern === "Graphs") return "O(V)";
    if (pattern === "Two Pointers") return "O(1)";
    if (pattern === "Stack") return "O(n)";
    return "O(1)";
};

export const MOCK_LOGS = generateMockLogs();
