import type { Mission } from "@/types/game";

export const introSettings: Mission = {
  id: "intro-settings",
  realmId: "foundations",
  title: "Tuning the Machine",
  narrativeIntro:
    "Before you can craft a single prompt, you must understand the instrument you wield. Every LLM is governed by a set of dials and knobs that shape its behavior. In this mission, you will learn to tune these settings so the machine responds exactly as you intend.",
  narrativeOutro:
    "Excellent work, apprentice. You now understand the hidden controls behind every language model. With temperature, top-p, and token limits at your command, you are ready to speak your first words to the machine.",
  sourceUrl: "/introduction/settings",
  order: 1,
  xpReward: 100,
  prerequisites: [],
  lessonContent: [
    {
      type: "heading",
      content: "The Controls Behind the Curtain",
      level: 2,
    },
    {
      type: "text",
      content:
        "When you interact with a large language model, your prompt is only half the story. Behind every response lies a set of configuration parameters that profoundly influence what the model produces. Understanding these settings is the first step toward mastering prompt engineering.",
    },
    {
      type: "key-concept",
      title: "Temperature (0.0 - 1.0)",
      content:
        "Temperature controls the randomness of the model's output. At 0.0, the model always picks the most probable next token, making responses deterministic and focused. At 1.0, the model samples more broadly, producing creative and varied but less predictable outputs. Think of it as a dial between 'strict librarian' and 'improvisational jazz musician'.",
    },
    {
      type: "comparison",
      before: "Temperature 0.0: 'The capital of France is Paris.'",
      after: "Temperature 1.0: 'The capital of France is Paris - a city of lights, romance, and endless croissants spiraling into the dawn...'",
      explanation:
        "Low temperature gives factual, consistent answers. High temperature adds creativity and variation, but may drift from the point.",
    },
    {
      type: "key-concept",
      title: "Top-p (Nucleus Sampling)",
      content:
        "Top-p is an alternative to temperature that controls randomness by limiting the pool of candidate tokens. A top-p of 0.1 means the model only considers the smallest set of tokens whose cumulative probability is at least 10%. A top-p of 1.0 considers all tokens. It is generally recommended to adjust either temperature or top-p, but not both at the same time.",
    },
    {
      type: "key-concept",
      title: "Max Tokens",
      content:
        "Max tokens sets the upper limit on how many tokens the model will generate in its response. One token is roughly 3/4 of a word in English. If your task requires a long answer, set this higher. For short, precise answers, keep it low to save cost and avoid rambling.",
    },
    {
      type: "key-concept",
      title: "Frequency & Presence Penalty",
      content:
        "Frequency penalty (0.0 - 2.0) reduces the likelihood of the model repeating the same tokens based on how often they have already appeared. Presence penalty (0.0 - 2.0) reduces the likelihood of repeating any token that has appeared at all, regardless of frequency. Together, these penalties help keep output fresh and non-repetitive.",
    },
    {
      type: "tip",
      content:
        "For factual tasks like Q&A or data extraction, use a low temperature (0.0 - 0.3). For creative tasks like brainstorming or fiction, use a higher temperature (0.7 - 1.0). Start with the defaults and adjust one setting at a time.",
    },
  ],
  exercises: [
    {
      id: "intro-settings-ex1",
      missionId: "intro-settings",
      type: "multiple-choice",
      order: 1,
      title: "Know Your Settings",
      description: "Match each LLM setting to what it controls.",
      difficulty: "beginner",
      xpReward: 20,
      question: "Which LLM setting controls the randomness of the output?",
      options: [
        { id: "a", text: "Max tokens" },
        { id: "b", text: "Temperature" },
        { id: "c", text: "Presence penalty" },
        { id: "d", text: "Frequency penalty" },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "Max tokens controls the length of the response, not its randomness.",
        b: "Correct! Temperature is the primary dial for controlling output randomness.",
        c: "Presence penalty discourages repeating any token that has already appeared, but it is not the primary randomness control.",
        d: "Frequency penalty reduces repetition of frequently used tokens, but randomness is governed by temperature.",
      },
      hints: [
        "Think about which setting is described as a scale from 0.0 (deterministic) to 1.0 (creative).",
      ],
      explanation:
        "Temperature is the primary setting that controls randomness. At 0.0 the model is deterministic; at 1.0 it samples broadly across possible tokens.",
    },
    {
      id: "intro-settings-ex2",
      missionId: "intro-settings",
      type: "drag-and-drop",
      order: 2,
      title: "The Temperature Spectrum",
      description:
        "Order these temperature values from most deterministic (top) to most creative (bottom).",
      difficulty: "beginner",
      xpReward: 25,
      instruction:
        "Drag the temperature values into order from most deterministic to most creative.",
      items: [
        { id: "t07", text: "0.7" },
        { id: "t00", text: "0.0" },
        { id: "t10", text: "1.0" },
        { id: "t03", text: "0.3" },
      ],
      correctOrder: ["t00", "t03", "t07", "t10"],
      hints: [
        "Lower temperature means less randomness and more deterministic output.",
        "0.0 is fully deterministic, 1.0 is maximum creativity.",
      ],
      explanation:
        "Temperature 0.0 is fully deterministic - the model always picks the most likely token. As temperature increases to 0.3, 0.7, and 1.0, the model samples more broadly, producing increasingly varied and creative outputs.",
    },
    {
      id: "intro-settings-ex3",
      missionId: "intro-settings",
      type: "fill-in-the-blank",
      order: 3,
      title: "Temperature Rules of Thumb",
      description:
        "Fill in the blanks to complete the temperature guidelines.",
      difficulty: "beginner",
      xpReward: 25,
      template:
        "For factual question answering, you should use a {{blank1}} temperature. For creative writing, use a {{blank2}} temperature.",
      blanks: [
        {
          id: "blank1",
          acceptedAnswers: ["low", "lower"],
          placeholder: "___",
        },
        {
          id: "blank2",
          acceptedAnswers: ["high", "higher"],
          placeholder: "___",
        },
      ],
      hints: [
        "Factual tasks need consistent, predictable output.",
        "Creative tasks benefit from more variation and surprise.",
      ],
      explanation:
        "Low temperature keeps the model focused and factual, while high temperature encourages creative and diverse outputs. This is one of the most fundamental rules of thumb in prompt engineering.",
    },
    {
      id: "intro-settings-ex4",
      missionId: "intro-settings",
      type: "multiple-choice",
      order: 4,
      title: "Deterministic Answers",
      description:
        "Choose the right setting for guaranteed consistent output.",
      difficulty: "beginner",
      xpReward: 20,
      question:
        "You want an LLM to always give the same factual answer every time it is asked. Which setting should you use?",
      options: [
        { id: "a", text: "Temperature 1.0" },
        { id: "b", text: "Temperature 0" },
        { id: "c", text: "Top-p 1.0" },
        { id: "d", text: "Max tokens 500" },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "Temperature 1.0 maximizes randomness - the opposite of what you want.",
        b: "Correct! Temperature 0 makes the model deterministic, always selecting the most probable token.",
        c: "Top-p 1.0 considers all possible tokens, which does not guarantee consistency.",
        d: "Max tokens controls response length, not consistency.",
      },
      hints: [
        "Deterministic means no randomness at all.",
        "Which end of the temperature scale eliminates randomness?",
      ],
      explanation:
        "Setting temperature to 0 makes the model greedy - it always selects the single most probable next token. This produces the same output for the same input every time, which is ideal for factual tasks where consistency matters.",
    },
  ],
};
