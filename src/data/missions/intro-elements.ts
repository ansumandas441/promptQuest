import type { Mission } from "@/types/game";

export const introElements: Mission = {
  id: "intro-elements",
  realmId: "foundations",
  title: "Anatomy of a Prompt",
  narrativeIntro:
    "Every great prompt, no matter how simple or complex, is built from the same fundamental elements. Like the bones of a skeleton, these four components give structure and purpose to your words. In this mission, you will learn to identify and wield each one.",
  narrativeOutro:
    "You can now see the skeleton inside every prompt. Instruction, Context, Input Data, and Output Indicator - these are your four pillars. With this anatomy mastered, you are ready to learn the finer art of crafting prompts that truly shine.",
  sourceUrl: "/introduction/elements",
  order: 3,
  xpReward: 100,
  prerequisites: ["intro-basics"],
  lessonContent: [
    {
      type: "heading",
      content: "The Four Elements of a Prompt",
      level: 2,
    },
    {
      type: "text",
      content:
        "Not every prompt needs all four elements, but understanding them gives you a powerful framework for designing effective prompts. The four elements are: Instruction, Context, Input Data, and Output Indicator.",
    },
    {
      type: "key-concept",
      title: "Instruction",
      content:
        "The instruction tells the model what task to perform. It is the verb-driven core of your prompt: 'Classify', 'Summarize', 'Translate', 'Explain'. A clear instruction is the single most important element - without it, the model is guessing what you want.",
    },
    {
      type: "key-concept",
      title: "Context",
      content:
        "Context provides background information or constraints that shape the response. This might include the role the model should play, the audience for the output, domain-specific knowledge, or the categories to choose from. Context narrows the model's vast knowledge to what is relevant.",
    },
    {
      type: "key-concept",
      title: "Input Data",
      content:
        "Input data is the specific content you want the model to process. It is the 'raw material' - a paragraph to summarize, a sentence to translate, code to review. Clearly separating input data from your instruction prevents the model from confusing the two.",
    },
    {
      type: "key-concept",
      title: "Output Indicator",
      content:
        "The output indicator signals where and how the model should begin its response. It can be as simple as 'Sentiment:' or 'Summary:' or as detailed as 'Respond in JSON format with keys: sentiment, confidence'. It steers the format and structure of the output.",
    },
    {
      type: "prompt-example",
      prompt: "Classify the text below into one of these categories: positive, negative, neutral.\n\nText: I really enjoyed the movie!\nSentiment:",
      output: "Positive",
      annotation:
        "'Classify the text below' = Instruction. 'into one of these categories: positive, negative, neutral' = Context. 'I really enjoyed the movie!' = Input Data. 'Sentiment:' = Output Indicator.",
    },
    {
      type: "comparison",
      before: "The sky was cloudy. Sentiment:",
      after: "Classify the sentiment of the following text as positive, negative, or neutral.\n\nText: The sky was cloudy.\nSentiment:",
      explanation:
        "The 'before' prompt is missing a clear instruction - it just presents text and an output indicator. The 'after' version adds the instruction and context, making the task unambiguous.",
    },
    {
      type: "tip",
      content:
        "You do not always need all four elements. A simple completion prompt might only need input data. But for complex tasks, including all four dramatically improves results.",
    },
  ],
  exercises: [
    {
      id: "intro-elements-ex1",
      missionId: "intro-elements",
      type: "drag-and-drop",
      order: 1,
      title: "Build a Prompt",
      description:
        "Arrange the four elements of a well-structured prompt in their standard order.",
      difficulty: "beginner",
      xpReward: 25,
      instruction:
        "Drag the prompt elements into the standard order: from the element that comes first to the one that comes last.",
      items: [
        { id: "input", text: "Text: I really enjoyed the movie!" },
        { id: "instruction", text: "Classify the text below" },
        { id: "output", text: "Sentiment:" },
        {
          id: "context",
          text: "into one of these categories: positive, negative, neutral",
        },
      ],
      correctOrder: ["instruction", "context", "input", "output"],
      hints: [
        "The instruction always comes first - it tells the model what to do.",
        "Context refines the instruction, so it comes right after.",
        "The input data is what the model processes, and the output indicator comes last.",
      ],
      explanation:
        "The standard order is: Instruction (what to do) -> Context (constraints and background) -> Input Data (the content to process) -> Output Indicator (where to put the answer). This order mirrors how humans naturally give instructions.",
    },
    {
      id: "intro-elements-ex2",
      missionId: "intro-elements",
      type: "multiple-choice",
      order: 2,
      title: "The Missing Piece",
      description: "Identify which element is absent from a given prompt.",
      difficulty: "beginner",
      xpReward: 20,
      question:
        "A prompt reads: \"The sky was cloudy. Sentiment:\"\n\nWhich element is MISSING from this prompt?",
      options: [
        { id: "a", text: "Input Data" },
        { id: "b", text: "Output Indicator" },
        { id: "c", text: "Instruction" },
        { id: "d", text: "Context" },
      ],
      correctOptionId: "c",
      feedbackPerOption: {
        a: "'The sky was cloudy' serves as the input data - this element is present.",
        b: "'Sentiment:' is the output indicator - this element is present.",
        c: "Correct! There is no instruction telling the model what task to perform. Adding 'Classify the sentiment of the following text' would complete the prompt.",
        d: "While context (like sentiment categories) could help, the most critically missing element is the instruction itself.",
      },
      hints: [
        "The prompt has text (input) and a label (output indicator). What is it missing?",
        "What element tells the model what task to perform?",
      ],
      explanation:
        "The prompt contains input data ('The sky was cloudy') and an output indicator ('Sentiment:'), but it never tells the model what to do. An instruction like 'Classify the sentiment' is the missing element.",
    },
    {
      id: "intro-elements-ex3",
      missionId: "intro-elements",
      type: "pattern-match",
      order: 3,
      title: "Craft a Complete Prompt",
      description:
        "Write a summarization prompt that includes all four elements.",
      difficulty: "intermediate",
      xpReward: 35,
      scenario:
        "Write a prompt that asks a model to summarize a piece of text. Your prompt should include all four elements: an instruction, context, input data (use any short text you like), and an output indicator.",
      inputLabel: "Your prompt",
      requiredPatterns: [
        {
          pattern: "(?i)(summarize|summary|sum up|condense|brief)",
          description: "Include a summarization instruction",
          points: 25,
        },
        {
          pattern: "(?i)(sentence|word|short|brief|concise|paragraph|bullet|line)",
          description: "Include context about the desired output format or length",
          points: 25,
        },
        {
          pattern: ".{20,}",
          description: "Include some input text to be summarized (at least 20 characters of content)",
          points: 25,
        },
      ],
      bonusPatterns: [
        {
          pattern: "(?i)(summary|output|result|answer)\\s*:",
          description: "Include a clear output indicator like 'Summary:'",
          points: 25,
        },
      ],
      maxScore: 100,
      sampleAnswer:
        "Summarize the following text in one concise sentence.\n\nText: Artificial intelligence has transformed many industries, from healthcare where it aids in diagnosis, to finance where it detects fraud, to transportation where it powers self-driving vehicles.\n\nSummary:",
      hints: [
        "Start with a verb like 'Summarize'.",
        "Add context: how long should the summary be? What format?",
        "Include a piece of text to summarize, and end with an output indicator.",
      ],
      explanation:
        "A complete summarization prompt includes: (1) Instruction - 'Summarize', (2) Context - length or format constraints like 'in one sentence', (3) Input Data - the text to summarize, and (4) Output Indicator - 'Summary:' to signal where the response should begin.",
    },
    {
      id: "intro-elements-ex4",
      missionId: "intro-elements",
      type: "fill-in-the-blank",
      order: 4,
      title: "Name the Elements",
      description: "Recall the four key elements of a well-crafted prompt.",
      difficulty: "beginner",
      xpReward: 25,
      template:
        "The four key elements of a prompt are: {{blank1}}, {{blank2}}, {{blank3}}, and {{blank4}}.",
      blanks: [
        {
          id: "blank1",
          acceptedAnswers: ["Instruction", "instruction"],
          placeholder: "Element 1",
        },
        {
          id: "blank2",
          acceptedAnswers: ["Context", "context"],
          placeholder: "Element 2",
        },
        {
          id: "blank3",
          acceptedAnswers: ["Input Data", "input data", "Input", "input"],
          placeholder: "Element 3",
        },
        {
          id: "blank4",
          acceptedAnswers: [
            "Output Indicator",
            "output indicator",
            "Output",
            "output",
          ],
          placeholder: "Element 4",
        },
      ],
      hints: [
        "The first element is the verb-driven command that tells the model what to do.",
        "The second element provides background information or constraints.",
        "The third element is the raw content the model should process.",
        "The fourth element signals how and where the model should respond.",
      ],
      explanation:
        "The four elements are Instruction (what to do), Context (background and constraints), Input Data (content to process), and Output Indicator (how to format the response). Together they form the anatomy of a well-structured prompt.",
    },
  ],
};
