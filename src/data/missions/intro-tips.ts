import type { Mission } from "@/types/game";

export const introTips: Mission = {
  id: "intro-tips",
  realmId: "foundations",
  title: "The Apprentice's Codex",
  narrativeIntro:
    "You now know the anatomy of a prompt. But knowing the parts is not enough - you must learn the art of assembling them well. The Apprentice's Codex contains hard-won wisdom: principles that separate a passable prompt from an excellent one. Study them carefully.",
  narrativeOutro:
    "The Codex's teachings are now yours. Be specific, stay positive, start simple, and keep your structure clean. These principles will serve you in every prompt you write, no matter how advanced the technique. The Foundations are complete - greater challenges await.",
  sourceUrl: "/introduction/tips",
  order: 4,
  xpReward: 100,
  prerequisites: ["intro-elements"],
  lessonContent: [
    {
      type: "heading",
      content: "Principles of Effective Prompting",
      level: 2,
    },
    {
      type: "text",
      content:
        "With the fundamentals in place, these practical tips will elevate your prompts from functional to excellent. These principles come from extensive experimentation and real-world usage.",
    },
    {
      type: "key-concept",
      title: "Be Specific",
      content:
        "Vague prompts produce vague answers. Instead of 'Tell me about dogs', specify what you want: the topic (breeds, health, training), the format (list, paragraph, table), and the scope (3 sentences, 200 words). The more specific your instruction, the more useful the output.",
    },
    {
      type: "comparison",
      before: "Tell me about dogs",
      after: "List the 5 most popular dog breeds in the United States, with a one-sentence description of each breed's temperament.",
      explanation:
        "The vague prompt could produce anything from a Wikipedia article to a poem. The specific prompt tells the model exactly what information to provide and how to format it.",
    },
    {
      type: "key-concept",
      title: "Say What TO Do, Not What NOT To Do",
      content:
        "Models respond better to positive instructions than negative ones. Instead of saying 'Don't use technical jargon', say 'Use simple, everyday language'. Positive instructions give the model a clear direction rather than leaving it to guess what you want instead of what you don't want.",
    },
    {
      type: "comparison",
      before: "Don't write in an informal style",
      after: "Write in a formal, professional tone",
      explanation:
        "'Don't be informal' leaves many possibilities open - should the model be formal? Academic? Legal? The positive instruction removes ambiguity entirely.",
    },
    {
      type: "key-concept",
      title: "Start Simple, Then Iterate",
      content:
        "Do not try to write the perfect prompt on your first attempt. Start with a simple version, test it, and refine. Add specificity, examples, or constraints one at a time. This iterative approach helps you understand what the model needs and avoids over-engineering.",
    },
    {
      type: "key-concept",
      title: "Separate Instruction from Context",
      content:
        "Use clear delimiters (like blank lines, '---', or labels like 'Text:') to separate your instruction from the context or input data. When instruction and content run together, the model may confuse what to do with what to process.",
    },
    {
      type: "prompt-example",
      prompt: "Summarize the following article in 3 bullet points.\n\n---\n\nArtificial intelligence is rapidly transforming the healthcare industry. Recent advances in machine learning have enabled earlier disease detection, more accurate diagnoses, and personalized treatment plans. However, challenges remain around data privacy, algorithmic bias, and the need for regulatory frameworks.\n\n---\n\nSummary:",
      output: "- AI is driving major changes in healthcare through machine learning advances\n- Key benefits include earlier disease detection, better diagnoses, and personalized treatments\n- Challenges include data privacy concerns, algorithmic bias, and regulatory gaps",
      annotation:
        "Notice how '---' delimiters clearly separate the instruction from the article text. The model knows exactly what is instruction and what is content.",
    },
    {
      type: "tip",
      content:
        "When your prompt is not working, try these fixes in order: (1) Be more specific, (2) Add an example, (3) Restructure with clear delimiters, (4) Rephrase negative instructions as positive ones.",
    },
  ],
  exercises: [
    {
      id: "intro-tips-ex1",
      missionId: "intro-tips",
      type: "multiple-choice",
      order: 1,
      title: "Positive over Negative",
      description:
        "Choose the better-phrased instruction between a negative and positive version.",
      difficulty: "beginner",
      xpReward: 20,
      question: "Which instruction is better for getting the desired result?",
      options: [
        { id: "a", text: "Don't write in an informal style" },
        { id: "b", text: "Write in a formal, professional tone" },
        { id: "c", text: "Avoid being too casual or too formal" },
        { id: "d", text: "Don't use slang or colloquialisms" },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "This is a negative instruction - it says what NOT to do but does not clearly state what to do instead.",
        b: "Correct! This is a clear, positive instruction that tells the model exactly what tone to use.",
        c: "This is contradictory and vague - the model cannot satisfy 'not too casual' and 'not too formal' without clearer guidance.",
        d: "While more specific than option A, this is still a negative instruction. It is better to state the desired behavior.",
      },
      hints: [
        "Positive instructions tell the model what TO do, not what NOT to do.",
        "Look for the option that gives a clear, affirmative direction.",
      ],
      explanation:
        "Positive instructions ('Write in a formal, professional tone') give the model a clear target. Negative instructions ('Don't be informal') leave too much ambiguity about what the model should do instead.",
    },
    {
      id: "intro-tips-ex2",
      missionId: "intro-tips",
      type: "drag-and-drop",
      order: 2,
      title: "Structure a Messy Prompt",
      description:
        "Reorder these jumbled prompt components into a well-structured prompt.",
      difficulty: "intermediate",
      xpReward: 30,
      instruction:
        "This prompt's parts are out of order. Drag them into the correct sequence to create a well-structured prompt.",
      items: [
        {
          id: "input",
          text: "Article: The global economy showed signs of recovery in Q3, with GDP growth exceeding expectations in major markets.",
        },
        {
          id: "output",
          text: "Summary:",
        },
        {
          id: "instruction",
          text: "Summarize the following article in one sentence.",
        },
        {
          id: "context",
          text: "Use formal language suitable for a financial report.",
        },
      ],
      correctOrder: ["instruction", "context", "input", "output"],
      hints: [
        "Start with what you want the model to do.",
        "Context and constraints come before the input data.",
        "The output indicator always comes last - it is where the model begins its response.",
      ],
      explanation:
        "A well-structured prompt follows the order: Instruction (summarize), Context (formal language), Input Data (the article), Output Indicator (Summary:). This clear separation ensures the model understands each part's role.",
    },
    {
      id: "intro-tips-ex3",
      missionId: "intro-tips",
      type: "pattern-match",
      order: 3,
      title: "Improve a Vague Prompt",
      description:
        "Transform the vague prompt 'Tell me about dogs' into a specific, well-structured prompt.",
      difficulty: "intermediate",
      xpReward: 35,
      scenario:
        "The prompt 'Tell me about dogs' is too vague. Rewrite it to be specific and effective. Your improved prompt should specify a particular topic, desired output format, and length or scope constraint.",
      inputLabel: "Your improved prompt",
      requiredPatterns: [
        {
          pattern: "(?i)(breed|health|training|behavior|history|nutrition|care|grooming|temperament)",
          description: "Specify a particular topic about dogs",
          points: 30,
        },
        {
          pattern: "(?i)(list|bullet|paragraph|table|sentence|describe|explain|compare)",
          description: "Indicate a desired output format",
          points: 30,
        },
        {
          pattern: "(?i)(\\d+\\s*(sentence|point|bullet|word|item|breed|paragraph|line)|short|brief|concise)",
          description: "Include a length or scope constraint",
          points: 30,
        },
      ],
      bonusPatterns: [
        {
          pattern: "(?i)(audience|beginner|expert|child|professional|reader)",
          description: "Specify the target audience",
          points: 10,
        },
      ],
      maxScore: 100,
      sampleAnswer:
        "List the 5 most popular dog breeds in the United States, with a one-sentence description of each breed's temperament.",
      hints: [
        "Pick one specific aspect of dogs to focus on.",
        "Tell the model what format the answer should take.",
        "Include a constraint like a number of items or a word count.",
      ],
      explanation:
        "A specific prompt narrows the topic (e.g., 'most popular breeds'), specifies format (e.g., 'list with descriptions'), and sets scope (e.g., '5 breeds, one sentence each'). This turns an open-ended question into a focused, actionable task.",
    },
    {
      id: "intro-tips-ex4",
      missionId: "intro-tips",
      type: "fill-in-the-blank",
      order: 4,
      title: "Flip the Negative",
      description: "Rewrite a negative instruction as a positive one.",
      difficulty: "beginner",
      xpReward: 25,
      template:
        "Instead of saying 'Don't use technical jargon', say '{{blank1}}'.",
      blanks: [
        {
          id: "blank1",
          acceptedAnswers: [
            "Use simple, everyday language",
            "Use simple everyday language",
            "Use simple language",
            "Use plain language",
            "Use plain, simple language",
            "Write in simple, everyday language",
            "Write in plain language",
            "Write using simple language",
          ],
          acceptedPatterns: [
            "(?i)(use|write).*simple.*language",
            "(?i)(use|write).*plain.*language",
            "(?i)(use|write).*everyday.*language",
          ],
          placeholder: "positive instruction",
        },
      ],
      hints: [
        "What is the opposite of 'technical jargon'?",
        "Use a positive verb like 'Use' or 'Write in' followed by the desired style.",
      ],
      explanation:
        "Instead of telling the model what to avoid ('Don't use technical jargon'), tell it what to use ('Use simple, everyday language'). Positive instructions are clearer and more actionable for the model.",
    },
  ],
};
