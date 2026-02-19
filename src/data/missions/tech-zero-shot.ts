import type { Mission } from "@/types/game";

export const techZeroShot: Mission = {
  id: "tech-zero-shot",
  realmId: "core-techniques",
  title: "The Blank Slate",
  narrativeIntro:
    "You enter a new realm where the real techniques of prompt craft are forged. Your first lesson: the power of the blank slate. Modern language models carry vast knowledge from their training. Sometimes, all you need to do is ask - no examples required. This is zero-shot prompting, elevated to a deliberate technique.",
  narrativeOutro:
    "You have learned that the blank slate is not empty - it is full of latent knowledge waiting to be unlocked by the right instruction. Zero-shot prompting is your fastest tool, and knowing when to use it (and when to move beyond it) is a mark of a skilled prompt engineer.",
  sourceUrl: "/techniques/zeroshot",
  order: 5,
  xpReward: 125,
  prerequisites: [],
  lessonContent: [
    {
      type: "heading",
      content: "Zero-Shot Prompting as a Technique",
      level: 2,
    },
    {
      type: "text",
      content:
        "You encountered zero-shot prompting in the Foundations. Now we study it as a deliberate technique. Zero-shot prompting means giving the model a task without any demonstrations or examples. The model must rely entirely on its pre-trained knowledge and instruction-following capabilities to perform the task.",
    },
    {
      type: "key-concept",
      title: "Why Zero-Shot Works",
      content:
        "Modern LLMs are trained on enormous datasets and then fine-tuned with instruction tuning and RLHF (Reinforcement Learning from Human Feedback). This training teaches them to follow instructions, understand task formats, and generalize to new tasks they have never explicitly seen. Zero-shot prompting leverages all of this built-in capability.",
    },
    {
      type: "prompt-example",
      prompt: "Classify the following text into one of these categories: positive, negative, neutral.\n\nText: The restaurant was noisy but the food was amazing.\nSentiment:",
      output: "Positive",
      annotation:
        "No examples were needed. The model understands sentiment classification from its training alone. This is the power of zero-shot prompting.",
    },
    {
      type: "heading",
      content: "When to Use Zero-Shot",
      level: 3,
    },
    {
      type: "text",
      content:
        "Zero-shot is your go-to starting point for any task. It is fast, requires no example curation, and works surprisingly well for many common tasks: classification, summarization, translation, simple Q&A, and formatting. Try zero-shot first, and only add examples if the results are not accurate enough.",
    },
    {
      type: "heading",
      content: "When to Move Beyond Zero-Shot",
      level: 3,
    },
    {
      type: "text",
      content:
        "Zero-shot has limits. If the model consistently misclassifies, uses the wrong format, or misunderstands a nuanced task, it is time to provide examples (few-shot). Tasks that require a very specific output format, domain-specific reasoning, or unusual categorizations often benefit from demonstrations.",
    },
    {
      type: "tip",
      content:
        "Even in zero-shot prompting, the way you phrase your instruction matters enormously. 'Classify the sentiment' works better than 'What do you think about this text?' because it is specific about the task and the expected output type.",
    },
  ],
  exercises: [
    {
      id: "tech-zero-shot-ex1",
      missionId: "tech-zero-shot",
      type: "multiple-choice",
      order: 1,
      title: "Define Zero-Shot",
      description: "Select the best description of zero-shot prompting.",
      difficulty: "beginner",
      xpReward: 25,
      question: "Which best describes zero-shot prompting?",
      options: [
        {
          id: "a",
          text: "Providing many examples before asking the model to perform a task",
        },
        {
          id: "b",
          text: "Performing a task without providing any examples to the model",
        },
        {
          id: "c",
          text: "Training a model from scratch on a new dataset",
        },
        {
          id: "d",
          text: "Asking the model to explain its reasoning step by step",
        },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "That describes few-shot prompting, not zero-shot.",
        b: "Correct! Zero-shot means the model receives only the instruction and input, with no examples or demonstrations.",
        c: "That describes model training, not a prompting technique.",
        d: "That describes chain-of-thought prompting, a different technique.",
      },
      hints: [
        "'Zero' refers to the number of examples provided.",
        "Think about what 'shot' means in the context of machine learning demonstrations.",
      ],
      explanation:
        "Zero-shot prompting means giving the model a task to perform without any examples or demonstrations. The 'zero' refers to zero examples ('shots'). The model relies entirely on its pre-trained and instruction-tuned knowledge.",
    },
    {
      id: "tech-zero-shot-ex2",
      missionId: "tech-zero-shot",
      type: "pattern-match",
      order: 2,
      title: "Write a Zero-Shot Classifier",
      description:
        "Write a zero-shot prompt to classify a mixed-sentiment restaurant review.",
      difficulty: "intermediate",
      xpReward: 40,
      scenario:
        "Write a zero-shot prompt that classifies the text 'The restaurant was noisy but the food was amazing' into a sentiment category. Your prompt should include a clear instruction, the text, and an output format indicator. Do NOT include any examples.",
      inputLabel: "Your prompt",
      requiredPatterns: [
        {
          pattern: "(?i)(classify|categorize|determine|identify|analyze|label)",
          description: "Include a classification instruction verb",
          points: 25,
        },
        {
          pattern: "(?i)restaurant.*(noisy|food|amazing)|noisy.*food.*amazing",
          description: "Include the text to be classified",
          points: 25,
        },
        {
          pattern: "(?i)(sentiment|category|tone)\\s*:",
          description: "Include an output indicator like 'Sentiment:'",
          points: 25,
        },
      ],
      bonusPatterns: [
        {
          pattern: "(?i)(positive|negative|neutral|mixed)",
          description: "Specify the possible categories",
          points: 25,
        },
      ],
      maxScore: 100,
      sampleAnswer:
        "Classify the sentiment of the following text as positive, negative, neutral, or mixed.\n\nText: The restaurant was noisy but the food was amazing.\nSentiment:",
      hints: [
        "Start with a clear instruction verb like 'Classify'.",
        "Include the review text clearly separated from the instruction.",
        "End with an output indicator so the model knows how to format its response.",
      ],
      explanation:
        "A good zero-shot classification prompt has a clear instruction verb, the text to classify, and an output format indicator. Specifying the possible categories (positive, negative, neutral, mixed) as context further improves accuracy.",
    },
    {
      id: "tech-zero-shot-ex3",
      missionId: "tech-zero-shot",
      type: "fill-in-the-blank",
      order: 3,
      title: "The Power Behind Zero-Shot",
      description:
        "Explain why zero-shot prompting works with modern language models.",
      difficulty: "intermediate",
      xpReward: 30,
      template:
        "Zero-shot prompting works because modern LLMs have been {{blank1}} on large datasets.",
      blanks: [
        {
          id: "blank1",
          acceptedAnswers: [
            "instruction-tuned",
            "instruction tuned",
            "fine-tuned",
            "fine tuned",
            "trained",
          ],
          acceptedPatterns: ["(?i)instruction.?tuned", "(?i)fine.?tuned"],
          placeholder: "___",
        },
      ],
      hints: [
        "Think about the process that teaches models to follow instructions.",
        "It is a two-word term that describes post-training alignment.",
      ],
      explanation:
        "Zero-shot prompting works because modern LLMs have been instruction-tuned (and further aligned with RLHF) on large datasets. This training teaches them to understand and follow instructions for tasks they may never have explicitly seen during training.",
    },
    {
      id: "tech-zero-shot-ex4",
      missionId: "tech-zero-shot",
      type: "multiple-choice",
      order: 4,
      title: "Time to Level Up",
      description:
        "Know when zero-shot is insufficient and few-shot is needed.",
      difficulty: "intermediate",
      xpReward: 30,
      question:
        "When should you switch from zero-shot prompting to few-shot prompting?",
      options: [
        { id: "a", text: "Always - few-shot is always better than zero-shot" },
        {
          id: "b",
          text: "When zero-shot does not produce accurate enough results",
        },
        {
          id: "c",
          text: "Only when the model explicitly asks for examples",
        },
        { id: "d", text: "Never - zero-shot is always sufficient" },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "Not always. Zero-shot is faster, cheaper, and often sufficient. Adding examples unnecessarily wastes tokens.",
        b: "Correct! Start with zero-shot, and switch to few-shot when the results need improvement in accuracy, format, or task understanding.",
        c: "Models do not explicitly ask for examples. It is up to you to judge when examples would help.",
        d: "Zero-shot has limitations, especially for nuanced tasks, unusual formats, or domain-specific reasoning.",
      },
      hints: [
        "Think about the iterative approach: start simple and add complexity only when needed.",
        "What would indicate that zero-shot is not enough?",
      ],
      explanation:
        "The best practice is to start with zero-shot prompting and only switch to few-shot when the zero-shot results are not accurate, consistent, or properly formatted enough. This follows the principle of starting simple and iterating.",
    },
  ],
};
