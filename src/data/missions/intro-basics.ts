import type { Mission } from "@/types/game";

export const introBasics: Mission = {
  id: "intro-basics",
  realmId: "foundations",
  title: "First Words",
  narrativeIntro:
    "With the machine's dials set, it is time to speak. But not all speech is equal in the eyes of an LLM. In this mission you will discover the difference between asking a model to figure things out on its own and showing it what you mean through examples. These are the two fundamental modes of prompting.",
  narrativeOutro:
    "You have spoken your first words to the machine and it listened. You now understand the power of zero-shot and few-shot prompting - the twin pillars on which all advanced techniques are built. The path ahead grows more interesting.",
  sourceUrl: "/introduction/basics",
  order: 2,
  xpReward: 100,
  prerequisites: ["intro-settings"],
  lessonContent: [
    {
      type: "heading",
      content: "Speaking to the Model",
      level: 2,
    },
    {
      type: "text",
      content:
        "A prompt is simply the text you provide to a language model. But how you structure that text dramatically affects the quality of the response. The two most fundamental prompting strategies are zero-shot and few-shot prompting.",
    },
    {
      type: "key-concept",
      title: "Zero-Shot Prompting",
      content:
        "In zero-shot prompting, you give the model a task without any examples. You rely entirely on the model's pre-trained knowledge and instruction-following ability. For example, simply asking 'Classify the sentiment of this text: I love sunny days!' is zero-shot - there are no demonstrations, just an instruction.",
    },
    {
      type: "prompt-example",
      prompt: "Classify the following text as positive, negative, or neutral.\n\nText: I love sunny days!\nSentiment:",
      output: "Positive",
      annotation:
        "This is zero-shot prompting: we give an instruction and input but no examples. The model uses its training to figure out the task.",
    },
    {
      type: "key-concept",
      title: "Few-Shot Prompting",
      content:
        "In few-shot prompting, you provide one or more examples (demonstrations) of the task before asking the model to perform it. This helps the model understand exactly what format and behavior you expect. The examples act as a pattern for the model to follow.",
    },
    {
      type: "prompt-example",
      prompt: "This is awesome! // Positive\nThis is bad! // Negative\nThis place is okay // Neutral\nWow that movie was rad! //",
      output: "Positive",
      annotation:
        "This is few-shot prompting: we provide three labeled examples so the model learns the pattern, then give it a new input to classify.",
    },
    {
      type: "heading",
      content: "The QA Format",
      level: 3,
    },
    {
      type: "text",
      content:
        "A common and effective prompt structure is the Question-Answer (QA) format. By framing your prompt as 'Q: ... A:', you tap into patterns the model learned during training. Many instruction-tuned models respond especially well to this format.",
    },
    {
      type: "prompt-example",
      prompt: "Q: What is the capital of France?\nA:",
      output: "The capital of France is Paris.",
      annotation:
        "The QA format is clean and signals clearly to the model that it should provide a direct answer.",
    },
    {
      type: "tip",
      content:
        "Start with zero-shot. If the results are not good enough, add a few examples (few-shot). You do not always need examples - modern models are surprisingly capable without them.",
    },
  ],
  exercises: [
    {
      id: "intro-basics-ex1",
      missionId: "intro-basics",
      type: "multiple-choice",
      order: 1,
      title: "Zero-Shot or Not?",
      description: "Identify which prompt uses zero-shot prompting.",
      difficulty: "beginner",
      xpReward: 20,
      question: "Which of the following is a zero-shot prompt?",
      options: [
        {
          id: "a",
          text: "\"Happy → Positive\\nSad → Negative\\nExcited →\"",
        },
        {
          id: "b",
          text: "\"Classify the sentiment of the following text: 'I feel great today'\"",
        },
        {
          id: "c",
          text: "\"Paris is to France as Berlin is to Germany. Tokyo is to →\"",
        },
        {
          id: "d",
          text: "\"Cat → Animal\\nRose → Flower\\nPython →\"",
        },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "This prompt contains examples (Happy/Sad mapped to labels), making it few-shot.",
        b: "Correct! This prompt gives only an instruction and input, with no examples - that is zero-shot prompting.",
        c: "This uses example pairs to establish a pattern, making it few-shot.",
        d: "This provides category examples before the target, making it few-shot.",
      },
      hints: [
        "Zero-shot means no examples or demonstrations are given.",
        "Look for the prompt that only contains an instruction and the input text.",
      ],
      explanation:
        "Zero-shot prompting provides only the instruction and the input, with no examples. Option B simply asks the model to classify sentiment without showing it any demonstrations first.",
    },
    {
      id: "intro-basics-ex2",
      missionId: "intro-basics",
      type: "fill-in-the-blank",
      order: 2,
      title: "The QA Format",
      description: "Complete the standard QA format for prompting.",
      difficulty: "beginner",
      xpReward: 25,
      template:
        "Q: What is the capital of France?\n{{blank1}}",
      blanks: [
        {
          id: "blank1",
          acceptedAnswers: ["A:"],
          acceptedPatterns: ["^A:\\s*$"],
          placeholder: "___",
        },
      ],
      hints: [
        "The QA format uses a specific prefix for the answer line.",
        "Think about what letter represents 'Answer'.",
      ],
      explanation:
        "The QA format uses 'Q:' for the question and 'A:' for the answer. This clean structure signals to the model that it should provide a direct response. The 'A:' acts as an output indicator.",
    },
    {
      id: "intro-basics-ex3",
      missionId: "intro-basics",
      type: "pattern-match",
      order: 3,
      title: "Craft a Classification Prompt",
      description:
        "Write a zero-shot prompt that classifies 'I love sunny days!' as positive, negative, or neutral.",
      difficulty: "intermediate",
      xpReward: 35,
      scenario:
        "You need to classify the sentiment of the text 'I love sunny days!' using a zero-shot prompt. Your prompt should include a clear instruction, the text to classify, and indicate the possible sentiment categories.",
      inputLabel: "Your prompt",
      requiredPatterns: [
        {
          pattern: "(?i)(classify|categorize|determine|identify|analyze).*sentiment",
          description: "Include an instruction word like 'classify' paired with 'sentiment'",
          points: 30,
        },
        {
          pattern: "I love sunny days",
          description: "Include the text to be classified",
          points: 30,
        },
        {
          pattern: "(?i)(positive|negative|neutral)",
          description: "Mention at least one of the sentiment categories",
          points: 20,
        },
      ],
      bonusPatterns: [
        {
          pattern: "(?i)positive.*negative.*neutral|negative.*positive.*neutral|neutral.*positive.*negative",
          description: "List all three sentiment categories",
          points: 10,
        },
        {
          pattern: "(?i)(sentiment|answer|output|result)\\s*:",
          description: "Include an output indicator like 'Sentiment:'",
          points: 10,
        },
      ],
      maxScore: 100,
      sampleAnswer:
        "Classify the sentiment of the following text as positive, negative, or neutral.\n\nText: I love sunny days!\nSentiment:",
      hints: [
        "Start with a clear instruction verb like 'Classify'.",
        "Make sure to include the actual text that needs classification.",
        "List the possible categories so the model knows what to choose from.",
      ],
      explanation:
        "A good zero-shot classification prompt has three parts: a clear instruction (e.g., 'Classify the sentiment'), the input text, and the possible categories. An output indicator like 'Sentiment:' helps the model respond in the right format.",
    },
    {
      id: "intro-basics-ex4",
      missionId: "intro-basics",
      type: "multiple-choice",
      order: 4,
      title: "Spot the Few-Shot",
      description:
        "Identify the prompting technique used in a given prompt.",
      difficulty: "beginner",
      xpReward: 20,
      question:
        "Consider this prompt:\n\n\"This is awesome! // Positive\nThis is bad! // Negative\nWow that movie was rad! //\"\n\nThis is an example of:",
      options: [
        { id: "a", text: "Zero-shot prompting" },
        { id: "b", text: "Few-shot prompting" },
        { id: "c", text: "Chain-of-thought prompting" },
        { id: "d", text: "Instruction tuning" },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "Zero-shot uses no examples, but this prompt clearly provides two labeled examples before the target.",
        b: "Correct! The prompt provides two labeled examples to demonstrate the pattern, then asks the model to classify a new input.",
        c: "Chain-of-thought involves step-by-step reasoning, which is not shown here.",
        d: "Instruction tuning is a model training process, not a prompting technique.",
      },
      hints: [
        "Count how many labeled examples appear before the final input.",
        "What do we call it when we show the model examples of the task?",
      ],
      explanation:
        "This is few-shot prompting because the prompt includes two demonstrations ('This is awesome! // Positive' and 'This is bad! // Negative') before presenting the new input. The model learns the format and task from these examples.",
    },
  ],
};
