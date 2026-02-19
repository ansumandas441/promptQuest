import type { Mission } from "@/types/game";

export const techFewShot: Mission = {
  id: "tech-few-shot",
  realmId: "core-techniques",
  title: "Learning by Example",
  narrativeIntro:
    "When the blank slate is not enough, you reach for a more powerful tool: demonstration. By showing the model what you want through carefully chosen examples, you can guide it to perform tasks it could not handle from instruction alone. This is few-shot prompting - the art of teaching by example.",
  narrativeOutro:
    "You have mastered the art of in-context learning. You know how to select, format, and arrange examples that teach the model your intent. But be warned: some tasks require not just examples, but reasoning. That is the challenge of the next mission.",
  sourceUrl: "/techniques/fewshot",
  order: 6,
  xpReward: 125,
  prerequisites: ["tech-zero-shot"],
  lessonContent: [
    {
      type: "heading",
      content: "Teaching by Demonstration",
      level: 2,
    },
    {
      type: "text",
      content:
        "Few-shot prompting provides the model with one or more examples (demonstrations) of the task before asking it to perform on a new input. The model learns the pattern 'in context' - without any weight updates or fine-tuning. This is sometimes called in-context learning.",
    },
    {
      type: "prompt-example",
      prompt: "Word: happy\nOpposite: sad\n\nWord: tall\nOpposite: short\n\nWord: fast\nOpposite:",
      output: "slow",
      annotation:
        "Two examples teach the model the pattern: given a word, produce its opposite. The model generalizes from these demonstrations to handle the new input 'fast'.",
    },
    {
      type: "key-concept",
      title: "What Makes Good Demonstrations",
      content:
        "The quality of your examples matters more than the quantity. Good few-shot demonstrations should: (1) Be representative of the actual task, (2) Use a consistent format throughout, (3) Cover the label space (if classifying into 3 categories, show at least one example per category), and (4) Reflect the true distribution of inputs you expect.",
    },
    {
      type: "heading",
      content: "Label Space and Distribution",
      level: 3,
    },
    {
      type: "text",
      content:
        "Research has shown that the label space (the set of possible outputs) and the distribution of the input text in your demonstrations significantly influence model performance. Even with random labels, the format and label space from demonstrations help the model understand the task structure.",
    },
    {
      type: "key-concept",
      title: "Format Consistency",
      content:
        "Keep your format identical across all examples. If your first example uses 'Input: ... Output: ...', every subsequent example and the final query should use the exact same format. Inconsistent formatting confuses the model and degrades performance.",
    },
    {
      type: "comparison",
      before: "happy -> sad\ntall: short\nfast =",
      after: "Word: happy\nOpposite: sad\n\nWord: tall\nOpposite: short\n\nWord: fast\nOpposite:",
      explanation:
        "The 'before' version uses three different formats (arrow, colon, equals). The 'after' version is perfectly consistent, making the pattern crystal clear to the model.",
    },
    {
      type: "heading",
      content: "Limitations of Few-Shot",
      level: 3,
    },
    {
      type: "text",
      content:
        "Few-shot prompting excels at classification, formatting, translation, and pattern following. However, it struggles with tasks requiring complex multi-step reasoning, such as arithmetic word problems or logical puzzles. For these, you need Chain-of-Thought prompting.",
    },
    {
      type: "tip",
      content:
        "Use 2-5 examples for most tasks. More examples consume tokens but show diminishing returns. Quality and diversity of examples matter more than quantity.",
    },
  ],
  exercises: [
    {
      id: "tech-few-shot-ex1",
      missionId: "tech-few-shot",
      type: "drag-and-drop",
      order: 1,
      title: "Assemble a Few-Shot Prompt",
      description:
        "Arrange the parts of a few-shot prompt in the correct order.",
      difficulty: "beginner",
      xpReward: 30,
      instruction:
        "Drag these elements into the correct order to form a valid few-shot prompt for word-to-opposite mapping.",
      items: [
        { id: "ex1-out", text: "Opposite: sad" },
        { id: "target-in", text: "Word: fast" },
        { id: "ex2-in", text: "Word: tall" },
        { id: "ex1-in", text: "Word: happy" },
        { id: "target-out", text: "Opposite:" },
        { id: "ex2-out", text: "Opposite: short" },
      ],
      correctOrder: [
        "ex1-in",
        "ex1-out",
        "ex2-in",
        "ex2-out",
        "target-in",
        "target-out",
      ],
      hints: [
        "Examples come first, then the target input.",
        "Each example has an input followed by its output.",
        "The target input comes last, with an empty output indicator for the model to fill.",
      ],
      explanation:
        "A few-shot prompt lists complete examples first (input then output for each), followed by the target input and an empty output indicator. This structure teaches the model the pattern through demonstration before asking it to perform.",
    },
    {
      id: "tech-few-shot-ex2",
      missionId: "tech-few-shot",
      type: "multiple-choice",
      order: 2,
      title: "What Matters Most",
      description:
        "Identify the most important factor in few-shot demonstrations.",
      difficulty: "intermediate",
      xpReward: 30,
      question:
        "According to research on few-shot prompting, what matters most in the demonstrations you provide?",
      options: [
        {
          id: "a",
          text: "Using as many examples as possible (10+)",
        },
        {
          id: "b",
          text: "The label space and input distribution of the examples",
        },
        {
          id: "c",
          text: "Making sure every example is from a different domain",
        },
        {
          id: "d",
          text: "Including the model's confidence score in each example",
        },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "More examples help, but research shows diminishing returns beyond a few. Quality matters more than quantity.",
        b: "Correct! Research shows that the label space (set of possible outputs) and the distribution of input text in demonstrations are the most influential factors.",
        c: "Examples should be representative of the target task, not necessarily from different domains.",
        d: "Confidence scores are not part of standard few-shot demonstrations.",
      },
      hints: [
        "Think about what structural properties of the examples matter most.",
        "Consider what research says about even random labels with the right format.",
      ],
      explanation:
        "Research (Min et al., 2022) has shown that the label space (the set of possible categories) and the distribution of input text matter more than the correctness of individual labels. This means the format and coverage of your examples are critical.",
    },
    {
      id: "tech-few-shot-ex3",
      missionId: "tech-few-shot",
      type: "pattern-match",
      order: 3,
      title: "Craft a Few-Shot Prompt",
      description:
        "Write a few-shot prompt with at least 2 examples for word-to-opposite mapping.",
      difficulty: "intermediate",
      xpReward: 40,
      scenario:
        "Write a few-shot prompt that teaches the model to produce the opposite of a given word. Include at least 2 example pairs, use a consistent format, and end with a target word for the model to answer.",
      inputLabel: "Your few-shot prompt",
      requiredPatterns: [
        {
          pattern: "(?i)(\\w+).{1,20}(\\w+).*\\n.*\\1.{0,5}|(?i)word.*opposite.*word.*opposite",
          description: "Include at least 2 example pairs with a consistent format",
          points: 30,
        },
        {
          pattern: "(?i)(happy|sad|tall|short|fast|slow|hot|cold|big|small|light|dark|good|bad|up|down|left|right|old|new|young)",
          description: "Use real word-opposite pairs",
          points: 20,
        },
        {
          pattern: "(?i)(opposite|antonym|result|answer|output)\\s*:",
          description: "End with an output indicator for the model to complete",
          points: 25,
        },
      ],
      bonusPatterns: [
        {
          pattern: "(?i)(word|input)\\s*:.*\\n.*(opposite|antonym|output)\\s*:.*\\n\\n.*(word|input)\\s*:",
          description: "Use a clearly labeled and consistent format across examples",
          points: 25,
        },
      ],
      maxScore: 100,
      sampleAnswer:
        "Word: happy\nOpposite: sad\n\nWord: tall\nOpposite: short\n\nWord: bright\nOpposite:",
      hints: [
        "Use a consistent format like 'Word: X / Opposite: Y' for each example.",
        "Include at least 2 complete example pairs before the target.",
        "End with a target word and an empty output indicator.",
      ],
      explanation:
        "A good few-shot prompt for word opposites includes: (1) at least 2 example pairs in a consistent format, (2) real word-opposite pairs, (3) a target word, and (4) an empty output indicator. Format consistency is critical for the model to learn the pattern.",
    },
    {
      id: "tech-few-shot-ex4",
      missionId: "tech-few-shot",
      type: "multiple-choice",
      order: 4,
      title: "Few-Shot Limitations",
      description:
        "Identify which task few-shot prompting would struggle with most.",
      difficulty: "intermediate",
      xpReward: 30,
      question:
        "Which task would standard few-shot prompting STRUGGLE with the most?",
      options: [
        {
          id: "a",
          text: "Classifying emails as spam or not spam",
        },
        {
          id: "b",
          text: "Translating short phrases from English to French",
        },
        {
          id: "c",
          text: "Multi-step arithmetic reasoning (e.g., word problems involving several operations)",
        },
        {
          id: "d",
          text: "Converting dates from one format to another",
        },
      ],
      correctOptionId: "c",
      feedbackPerOption: {
        a: "Classification is one of few-shot's strengths - examples clearly demonstrate the categories.",
        b: "Translation works well with few-shot because the model can learn the pattern from pairs.",
        c: "Correct! Multi-step arithmetic reasoning requires intermediate steps that are not captured by simple input-output examples. This is where Chain-of-Thought prompting becomes necessary.",
        d: "Format conversion is pattern-based and works well with few-shot examples.",
      },
      hints: [
        "Few-shot provides input-output pairs. Which task requires more than just input and output?",
        "Think about tasks that need intermediate reasoning steps.",
      ],
      explanation:
        "Few-shot prompting shows input-output pairs but does not demonstrate the reasoning process. Multi-step arithmetic requires intermediate calculations that are invisible in simple demonstrations. This limitation led to the development of Chain-of-Thought prompting.",
    },
  ],
};
