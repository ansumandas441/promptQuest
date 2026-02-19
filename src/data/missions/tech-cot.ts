import type { Mission } from "@/types/game";

export const techCot: Mission = {
  id: "tech-cot",
  realmId: "core-techniques",
  title: "Thinking Out Loud",
  narrativeIntro:
    "You have learned to instruct and to demonstrate. But some problems demand more than pattern matching - they require genuine reasoning. In this mission, you will discover a breakthrough technique: making the model show its work. By thinking out loud, the machine can solve problems that would otherwise stump it.",
  narrativeOutro:
    "Remarkable. You have unlocked the power of Chain-of-Thought reasoning. By coaxing the model to show its intermediate steps, you can now tackle complex problems that defeated zero-shot and few-shot approaches. But even this technique has a weakness: a single chain of reasoning can still go wrong. The next mission addresses that flaw.",
  sourceUrl: "/techniques/cot",
  order: 7,
  xpReward: 150,
  prerequisites: ["tech-few-shot"],
  lessonContent: [
    {
      type: "heading",
      content: "Chain-of-Thought Prompting",
      level: 2,
    },
    {
      type: "text",
      content:
        "Chain-of-Thought (CoT) prompting, introduced by Wei et al. (2022), is a technique that encourages the model to generate intermediate reasoning steps before arriving at a final answer. Instead of jumping directly from question to answer, the model 'thinks out loud', breaking the problem into manageable steps.",
    },
    {
      type: "key-concept",
      title: "Why It Works",
      content:
        "Complex tasks like arithmetic, commonsense reasoning, and logic puzzles require multiple steps. Standard prompting asks the model to leap from question to answer in a single bound. CoT gives the model 'scratch space' to work through the problem, dramatically improving accuracy on reasoning-heavy tasks.",
    },
    {
      type: "heading",
      content: "Few-Shot CoT",
      level: 3,
    },
    {
      type: "text",
      content:
        "In few-shot CoT, you provide examples that include the reasoning steps, not just the final answer. The model learns to replicate this step-by-step pattern.",
    },
    {
      type: "prompt-example",
      prompt: "Q: Roger has 5 tennis balls. He buys 2 more cans of 3 tennis balls each. How many tennis balls does he have now?\nA: Roger started with 5 balls. 2 cans of 3 balls each is 2 * 3 = 6 balls. 5 + 6 = 11. The answer is 11.\n\nQ: The cafeteria had 23 apples. If they used 20 to make lunch and bought 6 more, how many apples do they have?\nA:",
      output: "The cafeteria started with 23 apples. They used 20, so 23 - 20 = 3. Then they bought 6 more, so 3 + 6 = 9. The answer is 9.",
      annotation:
        "The first example demonstrates the reasoning pattern: state knowns, show calculations, give the final answer. The model follows this same pattern for the new question.",
    },
    {
      type: "heading",
      content: "Zero-Shot CoT",
      level: 3,
    },
    {
      type: "text",
      content:
        "A remarkable discovery by Kojima et al. (2022): simply appending 'Let's think step by step' to a prompt triggers chain-of-thought reasoning without any examples. This zero-shot CoT is surprisingly effective and requires no example crafting.",
    },
    {
      type: "prompt-example",
      prompt: "Q: A juggler can juggle 16 balls. Half of the balls are golf balls, and half of the golf balls are blue. How many blue golf balls are there?\nA: Let's think step by step.",
      output: "The juggler has 16 balls total. Half are golf balls: 16 / 2 = 8 golf balls. Half of the golf balls are blue: 8 / 2 = 4 blue golf balls. The answer is 4.",
      annotation:
        "Just adding 'Let's think step by step' caused the model to break the problem down into clear reasoning steps, arriving at the correct answer.",
    },
    {
      type: "comparison",
      before: "Q: The odd numbers in {15, 32, 5, 13, 82, 7, 1} sum to an even number. True or False?\nA: True",
      after: "Q: The odd numbers in {15, 32, 5, 13, 82, 7, 1} sum to an even number. True or False?\nA: Let's identify the odd numbers: 15, 5, 13, 7, 1. Now add: 15 + 5 = 20, 20 + 13 = 33, 33 + 7 = 40, 40 + 1 = 41. 41 is odd. The answer is False.",
      explanation:
        "Without CoT, the model guessed 'True' (wrong). With step-by-step reasoning, it correctly identified the odd numbers, summed them to 41, recognized 41 as odd, and answered 'False'.",
    },
    {
      type: "tip",
      content:
        "CoT is most beneficial for tasks requiring reasoning: math, logic, multi-step analysis, and commonsense reasoning. For simple classification or retrieval tasks, CoT adds unnecessary tokens without improving accuracy.",
    },
  ],
  exercises: [
    {
      id: "tech-cot-ex1",
      missionId: "tech-cot",
      type: "multiple-choice",
      order: 1,
      title: "CoT's Sweet Spot",
      description:
        "Identify which problem benefits most from Chain-of-Thought prompting.",
      difficulty: "intermediate",
      xpReward: 30,
      question:
        "Which problem benefits MOST from Chain-of-Thought prompting?",
      options: [
        {
          id: "a",
          text: "Translating 'Hello' from English to Spanish",
        },
        {
          id: "b",
          text: "Classifying an email as spam or not spam",
        },
        {
          id: "c",
          text: "Roger has 5 tennis balls. He buys 2 cans of 3. How many does he have now?",
        },
        {
          id: "d",
          text: "Converting a date from MM/DD/YYYY to YYYY-MM-DD format",
        },
      ],
      correctOptionId: "c",
      feedbackPerOption: {
        a: "Translation is a direct mapping task that does not require multi-step reasoning.",
        b: "Classification typically does not require intermediate reasoning steps.",
        c: "Correct! This arithmetic word problem requires multiple steps (multiply, then add), making it ideal for CoT. The model needs to extract numbers, perform operations in sequence, and combine results.",
        d: "Format conversion is pattern-based and does not require reasoning steps.",
      },
      hints: [
        "CoT helps with problems that require multiple intermediate steps.",
        "Which option requires the model to do multiple calculations?",
      ],
      explanation:
        "Chain-of-Thought prompting shines on tasks requiring multi-step reasoning. The tennis ball problem requires: (1) understanding Roger starts with 5, (2) calculating 2 * 3 = 6 new balls, and (3) adding 5 + 6 = 11. Without CoT, models often jump to incorrect answers.",
    },
    {
      id: "tech-cot-ex2",
      missionId: "tech-cot",
      type: "fill-in-the-blank",
      order: 2,
      title: "The Magic Phrase",
      description:
        "Complete the phrase that triggers zero-shot Chain-of-Thought reasoning.",
      difficulty: "beginner",
      xpReward: 25,
      template:
        "To trigger zero-shot Chain-of-Thought reasoning, append \"{{blank1}}\" to your prompt.",
      blanks: [
        {
          id: "blank1",
          acceptedAnswers: [
            "Let's think step by step",
            "Let's think step by step.",
          ],
          acceptedPatterns: [
            "(?i)let'?s think step by step\\.?",
          ],
          placeholder: "magic phrase",
        },
      ],
      hints: [
        "It is a simple, encouraging phrase that asks the model to break down its thinking.",
        "It starts with 'Let's' and involves doing something 'step by step'.",
      ],
      explanation:
        "The phrase 'Let's think step by step' (Kojima et al., 2022) is the key to zero-shot CoT. Appending it to a prompt causes the model to generate intermediate reasoning steps before the final answer, dramatically improving performance on reasoning tasks.",
    },
    {
      id: "tech-cot-ex3",
      missionId: "tech-cot",
      type: "drag-and-drop",
      order: 3,
      title: "Order the Reasoning",
      description:
        "Put the CoT reasoning steps in the correct order for an odd-number sum problem.",
      difficulty: "intermediate",
      xpReward: 35,
      instruction:
        "The question is: 'Do the odd numbers in {15, 32, 5, 13, 82, 7, 1} sum to an even number?' Order the reasoning steps correctly.",
      items: [
        {
          id: "step3",
          text: "41 is an odd number",
        },
        {
          id: "step1",
          text: "Identify the odd numbers: 15, 5, 13, 7, 1",
        },
        {
          id: "step4",
          text: "The answer is: False",
        },
        {
          id: "step2",
          text: "Add them up: 15 + 5 + 13 + 7 + 1 = 41",
        },
      ],
      correctOrder: ["step1", "step2", "step3", "step4"],
      hints: [
        "First, you need to know which numbers are odd.",
        "Then you need to add them before you can determine if the sum is even or odd.",
        "The conclusion about even/odd comes before the final True/False answer.",
      ],
      explanation:
        "The correct reasoning chain is: (1) Identify the odd numbers from the set, (2) Sum them up (15 + 5 + 13 + 7 + 1 = 41), (3) Determine if the sum is even or odd (41 is odd), (4) Answer the question (False). Each step builds on the previous one.",
    },
    {
      id: "tech-cot-ex4",
      missionId: "tech-cot",
      type: "pattern-match",
      order: 4,
      title: "Write a CoT Prompt",
      description:
        "Write a few-shot Chain-of-Thought prompt for a simple math problem.",
      difficulty: "advanced",
      xpReward: 50,
      scenario:
        "Write a prompt that uses Chain-of-Thought reasoning to solve a math word problem. Include at least one example that shows step-by-step reasoning, then pose a new question for the model to solve using the same approach.",
      inputLabel: "Your CoT prompt",
      requiredPatterns: [
        {
          pattern: "(?i)(\\d+\\s*[+\\-*/]\\s*\\d+\\s*=\\s*\\d+)",
          description: "Show at least one explicit calculation step (e.g., '2 * 3 = 6')",
          points: 30,
        },
        {
          pattern: "(?i)(step|first|then|next|so|started with|began|now)",
          description: "Use reasoning transition words that show step-by-step thinking",
          points: 20,
        },
        {
          pattern: "(?i)(answer|result|total|therefore|thus) (is|=|:)",
          description: "Include a clear final answer in the example",
          points: 20,
        },
      ],
      bonusPatterns: [
        {
          pattern: "(?i)Q:.*\\?\\s*\\n\\s*A:",
          description: "Use Q:/A: format for both the example and the target question",
          points: 15,
        },
        {
          pattern: "(?i)(how many|what is|how much).*\\?",
          description: "End with a new question for the model to solve",
          points: 15,
        },
      ],
      maxScore: 100,
      sampleAnswer:
        "Q: Roger has 5 tennis balls. He buys 2 more cans of 3 tennis balls each. How many tennis balls does he have now?\nA: Roger started with 5 balls. 2 cans of 3 balls each is 2 * 3 = 6 balls. 5 + 6 = 11. The answer is 11.\n\nQ: The cafeteria had 23 apples. If they used 20 to make lunch and bought 6 more, how many apples do they have?\nA:",
      hints: [
        "Start with a worked example: a question followed by step-by-step reasoning.",
        "Show explicit calculations in the reasoning (e.g., '2 * 3 = 6').",
        "After the example, pose a new question for the model to solve.",
      ],
      explanation:
        "A good few-shot CoT prompt includes: (1) an example question, (2) a demonstrated answer with explicit intermediate reasoning steps and calculations, (3) a clear final answer, and then (4) a new question for the model to answer following the same pattern.",
    },
  ],
};
