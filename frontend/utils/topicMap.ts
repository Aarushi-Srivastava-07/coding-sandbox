// Define the keyword-to-category mapping
const keywordMap: Record<string, string[]> = {
  "Tree": ["Trees"],
  "Graph": ["Graphs"],
  "Linked List": ["Linked List"],
  "Array": ["Array"],
  "Sort": ["Sorting"],
  "Search": ["Searching"],
  "Queue": ["Queue"],
  "Stack": ["Stack"],
  "Dynamic": ["Dynamic Programming"],
  "Greedy": ["Greedy"],
  "Hash": ["Hashing"],
  "Math": ["Math"],
  "String": ["String"],
  "SQL": ["SQL", "Database"],
  "Matrix": ["Matrix"],
  "Palindrome": ["String", "Math"]
};

// This function automatically categorizes any title based on keywords
export const getCategoriesForTitle = (title: string): string[] => {
  const categories: string[] = [];
  
  for (const [keyword, tags] of Object.entries(keywordMap)) {
    // Case-insensitive check
    if (title.toLowerCase().includes(keyword.toLowerCase())) {
      categories.push(...tags);
    }
  }
  
  return categories.length > 0 ? Array.from(new Set(categories)) : ["General"];
};

// Optional manual overrides
export const manualTopicMap: Record<string, string[]> = {
  "Longest Semi-Repeating Subarray": ["Array"],
  "Trionic Array II": ["Array", "Graphs"],
};