import type { Mission } from "@/types/game";

export const techSelfConsistency: Mission = {
  id: "tech-self-consistency",
  realmId: "core-techniques",
  title: "Strength in Numbers",
  narrativeIntro:
    "Chain-of-Thought gave the model the ability to reason step by step. But a single chain of reasoning can stumble, take a wrong turn, or arrive at an incorrect answer by chance. What if, instead of trusting a single path, you could explore many paths and trust the wisdom of the majority? This is the principle of self-consistency.",
  narrativeOutro:
    "You have discovered a profound truth: one path can deceive, but many paths reveal the truth. Self-consistency transforms the model from a single reasoner into a panel of thinkers, each approaching the problem differently and voting on the answer. With this technique in your arsenal, you have completed the Core Techniques realm.",
  sourceUrl: "/techniques/consistency",
  order: 8,
  xpReward: 150,
  prerequisites: ["tech-cot"],
  lessonContent: [
    {
      type: "heading",
      content: "Self-Consistency: Many Paths to the Answer",
      level: 2,
    },
    {
      type: "text",
      content:
        "Self-consistency, introduced by Wang et al. (2022), is a decoding strategy that improves upon Chain-of-Thought prompting. The core idea is simple but powerful: instead of generating a single reasoning chain and trusting its answer, generate multiple reasoning chains and take the majority vote.",
    },
    {
      type: "key-concept",
      title: "The Problem with Single Chains",
      content:
        "In standard CoT prompting, you get one reasoning path. But reasoning is not deterministic - the model might make a calculation error, take an unusual reasoning shortcut, or arrive at the wrong answer despite mostly correct steps. A single sample is inherently noisy.",
    },
    {
      type: "key-concept",
      title: "The Self-Consistency Process",
      content:
        "Self-consistency works in four steps: (1) Create a CoT prompt for the problem, (2) Sample multiple responses from the model (using temperature > 0 to get diverse reasoning paths), (3) Extract the final answer from each response, and (4) Take the majority vote - the most common answer wins. This reduces the impact of any single erroneous reasoning chain.",
    },
    {
      type: "prompt-example",
      prompt: "Q: If there are 3 cars in the parking lot and 2 more cars arrive, then 1 car leaves, how many cars are in the parking lot?\nA: Let's think step by step.",
      output: "Path 1: Start with 3. Add 2: 3+2=5. Subtract 1: 5-1=4. Answer: 4\nPath 2: 3 cars plus 2 is 5, minus 1 that left is 4. Answer: 4\nPath 3: 2 more arrive so 3+2=5, then 1 leaves so 5-1=4. Answer: 4\n\nMajority vote: 4 (3/3 agreement)",
      annotation:
        "In this simple example, all three paths agree. In harder problems, paths may diverge - one might get 5 while two get 4 - and the majority vote corrects the error.",
    },
    {
      type: "heading",
      content: "Why Self-Consistency Works",
      level: 3,
    },
    {
      type: "text",
      content:
        "Complex reasoning problems often have multiple valid reasoning paths that lead to the same correct answer. By sampling diverse paths, self-consistency exploits this: the correct answer is more likely to appear across multiple independent reasoning chains than an incorrect one. Errors tend to be random and cancel out, while the correct answer accumulates votes.",
    },
    {
      type: "comparison",
      before: "Single CoT: One reasoning chain → One answer (might be wrong)\nAccuracy on GSM8K: ~56%",
      after: "Self-Consistency: Multiple reasoning chains → Majority vote → Answer\nAccuracy on GSM8K: ~74%",
      explanation:
        "On the GSM8K math benchmark, self-consistency dramatically improved accuracy over standard CoT by sampling 40 reasoning paths and taking the majority vote.",
    },
    {
      type: "tip",
      content:
        "Self-consistency requires generating multiple responses, which uses more tokens and is more expensive. Use it when accuracy matters more than cost, such as in critical reasoning tasks. 5-10 samples often provide a good balance between accuracy and cost.",
    },
  ],
  exercises: [
    {
      id: "tech-self-consistency-ex1",
      missionId: "tech-self-consistency",
      type: "multiple-choice",
      order: 1,
      title: "What Self-Consistency Adds",
      description:
        "Identify what self-consistency contributes beyond standard CoT.",
      difficulty: "intermediate",
      xpReward: 30,
      question:
        "What does self-consistency add to Chain-of-Thought prompting?",
      options: [
        {
          id: "a",
          text: "It removes the need for reasoning steps entirely",
        },
        {
          id: "b",
          text: "It samples multiple reasoning paths and takes a majority vote",
        },
        {
          id: "c",
          text: "It fine-tunes the model on the specific problem",
        },
        {
          id: "d",
          text: "It uses a smaller, faster model to verify the answer",
        },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "Self-consistency still uses reasoning steps - it generates multiple chains of reasoning, not fewer.",
        b: "Correct! Self-consistency samples multiple diverse reasoning paths from the model and selects the answer that appears most frequently (majority vote).",
        c: "Self-consistency is a prompting/decoding strategy, not a training technique. No model weights are updated.",
        d: "Self-consistency uses the same model for all samples, not a separate verification model.",
      },
      hints: [
        "Think about what 'consistency' means across multiple attempts.",
        "The technique involves generating more than one response to the same prompt.",
      ],
      explanation:
        "Self-consistency improves upon CoT by generating multiple reasoning chains (using temperature > 0 for diversity) and taking the majority vote on the final answer. This reduces the impact of any single erroneous reasoning path.",
    },
    {
      id: "tech-self-consistency-ex2",
      missionId: "tech-self-consistency",
      type: "drag-and-drop",
      order: 2,
      title: "The Self-Consistency Pipeline",
      description:
        "Order the four steps of the self-consistency process.",
      difficulty: "intermediate",
      xpReward: 35,
      instruction:
        "Drag the steps of the self-consistency process into the correct order.",
      items: [
        {
          id: "step-vote",
          text: "Take the majority vote to select the final answer",
        },
        {
          id: "step-sample",
          text: "Sample multiple responses with diverse reasoning paths",
        },
        {
          id: "step-prompt",
          text: "Generate a Chain-of-Thought prompt for the problem",
        },
        {
          id: "step-extract",
          text: "Extract the final answer from each reasoning path",
        },
      ],
      correctOrder: ["step-prompt", "step-sample", "step-extract", "step-vote"],
      hints: [
        "You need a prompt before you can generate any responses.",
        "You cannot vote on answers until you have extracted them from each path.",
        "Sampling comes before extraction - you need the responses first.",
      ],
      explanation:
        "The self-consistency process follows four steps in order: (1) Create a CoT prompt, (2) Sample multiple reasoning paths by running the prompt multiple times with temperature > 0, (3) Extract the final answer from each response, (4) Take the majority vote to determine the final answer.",
    },
    {
      id: "tech-self-consistency-ex3",
      missionId: "tech-self-consistency",
      type: "fill-in-the-blank",
      order: 3,
      title: "Core Principle",
      description:
        "Complete the statement describing the core principle of self-consistency.",
      difficulty: "intermediate",
      xpReward: 30,
      template:
        "Self-consistency improves upon Chain-of-Thought by sampling {{blank1}} reasoning paths and selecting the most {{blank2}} answer.",
      blanks: [
        {
          id: "blank1",
          acceptedAnswers: ["multiple", "many", "several", "diverse"],
          placeholder: "___",
        },
        {
          id: "blank2",
          acceptedAnswers: ["consistent", "common", "frequent", "popular"],
          placeholder: "___",
        },
      ],
      hints: [
        "The first blank refers to generating more than one reasoning chain.",
        "The second blank relates to the voting mechanism - which answer appears most often.",
      ],
      explanation:
        "Self-consistency works by sampling multiple (diverse) reasoning paths and selecting the most consistent (frequently occurring) answer via majority vote. This exploits the insight that correct answers tend to be reached by more reasoning paths than incorrect ones.",
    },
    {
      id: "tech-self-consistency-ex4",
      missionId: "tech-self-consistency",
      type: "multiple-choice",
      order: 4,
      title: "Why It Outperforms",
      description:
        "Understand why self-consistency outperforms standard Chain-of-Thought.",
      difficulty: "advanced",
      xpReward: 40,
      question:
        "Why might self-consistency outperform basic Chain-of-Thought prompting?",
      options: [
        {
          id: "a",
          text: "It uses a more powerful model for each reasoning step",
        },
        {
          id: "b",
          text: "A single reasoning chain can be correct in reasoning but arrive at a wrong answer by chance",
        },
        {
          id: "c",
          text: "It automatically corrects grammar in the reasoning steps",
        },
        {
          id: "d",
          text: "It uses fewer tokens than standard CoT, improving efficiency",
        },
      ],
      correctOptionId: "b",
      feedbackPerOption: {
        a: "Self-consistency uses the same model - it does not switch to a more powerful one.",
        b: "Correct! A single reasoning chain is inherently noisy. It might make a small calculation error or take an unusual shortcut. By sampling multiple chains, these random errors cancel out and the correct answer emerges through majority vote.",
        c: "Grammar correction is not the purpose of self-consistency. It focuses on answer accuracy through diverse reasoning paths.",
        d: "Self-consistency actually uses MORE tokens because it generates multiple responses. The trade-off is higher cost for better accuracy.",
      },
      hints: [
        "Think about the reliability of a single sample vs. multiple samples.",
        "Consider what happens when one reasoning chain makes a small error.",
      ],
      explanation:
        "A single CoT chain can contain reasoning errors, make arithmetic mistakes, or follow an unusual path that happens to reach a wrong answer. Self-consistency addresses this by sampling many chains: random errors are unlikely to be consistent across paths, so the majority vote filters them out and converges on the correct answer.",
    },
  ],
};
