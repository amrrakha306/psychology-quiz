// Quiz Data
// Prepared by: Amr Rakha

export interface Question {
  id: number
  question: string
  questionAr: string
  type: 'multiple-choice' | 'true-false' | 'image' | 'fill-blank' | 'matching' | 'essay'
  options: string[]
  optionsAr: string[]
  correctAnswer: number
  explanation: string
  explanationAr: string
  image?: string
  matchingItems?: {
    left: string[]
    right: string[]
    correctMatches: number[]
  }
}

// ═══════════════════════════════════════════════════════════════
// ⬇️ غيّر الأسئلة من هنا ⬇️
// ═══════════════════════════════════════════════════════════════

// Part 1
export const quizPart1: Question[] = [
  {
    id: 1,
    question: "What term is used to describe the type of psychology that studies the effect of TV and internet on the human behavior?",
    questionAr: "What term is used to describe the type of psychology that studies the effect of TV and internet on the human behavior?",
    type: 'multiple-choice',
    options: ["Forensic psychology", "Biological psychology", "Educational psychology", "Media psychology"],
    optionsAr: ["Forensic psychology", "Biological psychology", "Educational psychology", "Media psychology"],
    correctAnswer: 3,
    explanation: "Model Answer: D - Media psychology.",
    explanationAr: "Model Answer: D - Media psychology."
  },
  {
    id: 2,
    question: "The process of focusing the conscious activity on one stimulus or one group of stimuli and practically neglecting the rest, is which of the following?",
    questionAr: "The process of focusing the conscious activity on one stimulus or one group of stimuli and practically neglecting the rest, is which of the following?",
    type: 'multiple-choice',
    options: ["Memory", "Perception", "Sensation", "Attention"],
    optionsAr: ["Memory", "Perception", "Sensation", "Attention"],
    correctAnswer: 3,
    explanation: "Model Answer: D - Attention.",
    explanationAr: "Model Answer: D - Attention."
  },
  {
    id: 3,
    question: "The most important school of psychology which has contributed a lot toward perception is which of the following?",
    questionAr: "The most important school of psychology which has contributed a lot toward perception is which of the following?",
    type: 'multiple-choice',
    options: ["Psychoanalysis", "Behaviouristic School", "Structuralistic School", "Gestalt Psychology"],
    optionsAr: ["Psychoanalysis", "Behaviouristic School", "Structuralistic School", "Gestalt Psychology"],
    correctAnswer: 3,
    explanation: "Model Answer: D - Gestalt Psychology.",
    explanationAr: "Model Answer: D - Gestalt Psychology."
  },
  {
    id: 4,
    question: "Which one of the following is not a principle of Organization of Perception?",
    questionAr: "Which one of the following is not a principle of Organization of Perception?",
    type: 'multiple-choice',
    options: ["The Law of Proximity", "The Law of Similarity", "The Law of Good Form", "The Law of Contrast"],
    optionsAr: ["The Law of Proximity", "The Law of Similarity", "The Law of Good Form", "The Law of Contrast"],
    correctAnswer: 3,
    explanation: "Model Answer: D - The Law of Contrast.",
    explanationAr: "Model Answer: D - The Law of Contrast."
  },
  {
    id: 5,
    question: "When the sense organs are oriented towards the environment and are actively seeking information, we call it-",
    questionAr: "When the sense organs are oriented towards the environment and are actively seeking information, we call it-",
    type: 'multiple-choice',
    options: ["Perception", "Illusion", "Hallucination", "Distraction"],
    optionsAr: ["Perception", "Illusion", "Hallucination", "Distraction"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Perception.",
    explanationAr: "Model Answer: A - Perception."
  },
  {
    id: 6,
    question: "Outline or boundary of an object is called:",
    questionAr: "Outline or boundary of an object is called:",
    type: 'multiple-choice',
    options: ["Contour", "Figure", "Ground", "Brightness"],
    optionsAr: ["Contour", "Figure", "Ground", "Brightness"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Contour.",
    explanationAr: "Model Answer: A - Contour."
  },
  {
    id: 7,
    question: "The manufacture of adrenalin and noradrenalin is controlled by:",
    questionAr: "The manufacture of adrenalin and noradrenalin is controlled by:",
    type: 'multiple-choice',
    options: ["Nervous system", "Endocrine system", "Circulatory system", "None of the above"],
    optionsAr: ["Nervous system", "Endocrine system", "Circulatory system", "None of the above"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Nervous system.",
    explanationAr: "Model Answer: A - Nervous system."
  },
  {
    id: 8,
    question: "Samia has an important exam in her biology class tomorrow. Her sympathetic nervous system is fully active and she is staying up all night to try to cope with the stress of the situation. What phase of the stress curve is she currently experiencing?",
    questionAr: "Samia has an important exam in her biology class tomorrow. Her sympathetic nervous system is fully active and she is staying up all night to try to cope with the stress of the situation. What phase of the stress curve is she currently experiencing?",
    type: 'multiple-choice',
    options: ["activation", "resistance", "alarm", "exhaustion"],
    optionsAr: ["activation", "resistance", "alarm", "exhaustion"],
    correctAnswer: 1,
    explanation: "Model Answer: B - resistance.",
    explanationAr: "Model Answer: B - resistance."
  },
  {
    id: 9,
    question: "The correct order of stress curve is:",
    questionAr: "The correct order of stress curve is:",
    type: 'multiple-choice',
    options: ["Alarm, resistance, exhaustion", "Resistance, alarm, exhaustion", "Exhaustion, alarm, resistance", "Resistance, exhaustion, alarm"],
    optionsAr: ["Alarm, resistance, exhaustion", "Resistance, alarm, exhaustion", "Exhaustion, alarm, resistance", "Resistance, exhaustion, alarm"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Alarm, resistance, exhaustion.",
    explanationAr: "Model Answer: A - Alarm, resistance, exhaustion."
  },
  {
    id: 10,
    question: "Karima is having difficulty with a class. She decides to cut down on her social life and study more. She is employing _________ coping.",
    questionAr: "Karima is having difficulty with a class. She decides to cut down on her social life and study more. She is employing _________ coping.",
    type: 'multiple-choice',
    options: ["behavior-focused", "emotion-focused", "problem-focused", "cognitive-focused"],
    optionsAr: ["behavior-focused", "emotion-focused", "problem-focused", "cognitive-focused"],
    correctAnswer: 2,
    explanation: "Model Answer: C - problem-focused.",
    explanationAr: "Model Answer: C - problem-focused."
  },
  {
    id: 11,
    question: "The behavior of children can easily be modified and shaped through the use of the:",
    questionAr: "The behavior of children can easily be modified and shaped through the use of the:",
    type: 'multiple-choice',
    options: ["Classical conditioning", "Operant conditioning", "Verbal learning", "Concept learning"],
    optionsAr: ["Classical conditioning", "Operant conditioning", "Verbal learning", "Concept learning"],
    correctAnswer: 1,
    explanation: "Model Answer: B - Operant conditioning.",
    explanationAr: "Model Answer: B - Operant conditioning."
  },
  {
    id: 12,
    question: "Thorndike put a hungry _________ in a puzzle box for his experiment.",
    questionAr: "Thorndike put a hungry _________ in a puzzle box for his experiment.",
    type: 'multiple-choice',
    options: ["Dog", "Rat", "Cat", "None of the above"],
    optionsAr: ["Dog", "Rat", "Cat", "None of the above"],
    correctAnswer: 2,
    explanation: "Model Answer: C - Cat.",
    explanationAr: "Model Answer: C - Cat."
  },
  {
    id: 13,
    question: "_________ in a series of experimental studies investigated operant conditioning in detail.",
    questionAr: "_________ in a series of experimental studies investigated operant conditioning in detail.",
    type: 'multiple-choice',
    options: ["Skinner", "Bandura", "Tolman", "Hull"],
    optionsAr: ["Skinner", "Bandura", "Tolman", "Hull"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Skinner.",
    explanationAr: "Model Answer: A - Skinner."
  },
  {
    id: 14,
    question: "_________ interference works backwards, and _________ interference works forwards.",
    questionAr: "_________ interference works backwards, and _________ interference works forwards.",
    type: 'multiple-choice',
    options: ["primary, recency", "recency, primacy", "proactive, retroactive", "retroactive, proactive"],
    optionsAr: ["primary, recency", "recency, primacy", "proactive, retroactive", "retroactive, proactive"],
    correctAnswer: 3,
    explanation: "Model Answer: D - retroactive, proactive.",
    explanationAr: "Model Answer: D - retroactive, proactive."
  },
  {
    id: 15,
    question: "In stage models of memory, information moves from:",
    questionAr: "In stage models of memory, information moves from:",
    type: 'multiple-choice',
    options: ["sensory to short-term to long-term memory", "sensory to long-term to working memory", "short-term to long-term to explicit memory", "sensory to eidetic to iconic memory"],
    optionsAr: ["sensory to short-term to long-term memory", "sensory to long-term to working memory", "short-term to long-term to explicit memory", "sensory to eidetic to iconic memory"],
    correctAnswer: 0,
    explanation: "Model Answer: A - sensory to short-term to long-term memory.",
    explanationAr: "Model Answer: A - sensory to short-term to long-term memory."
  },
  {
    id: 16,
    question: "_________ memory is to first-hand experience as _________ memory is to knowledge about the world.",
    questionAr: "_________ memory is to first-hand experience as _________ memory is to knowledge about the world.",
    type: 'multiple-choice',
    options: ["semantic, episodic", "episodic, semantic", "implicit, explicit", "explicit, implicit"],
    optionsAr: ["semantic, episodic", "episodic, semantic", "implicit, explicit", "explicit, implicit"],
    correctAnswer: 1,
    explanation: "Model Answer: B - episodic, semantic.",
    explanationAr: "Model Answer: B - episodic, semantic."
  },
  {
    id: 17,
    question: "People are more likely to notice a 50 cent increase in the price of a candy bar than they are to notice a 50 cent increase in the price of an iPad. This illustrates:",
    questionAr: "People are more likely to notice a 50 cent increase in the price of a candy bar than they are to notice a 50 cent increase in the price of an iPad. This illustrates:",
    type: 'multiple-choice',
    options: ["the absolute threshold", "Weber's law", "signal detection", "opponent processes"],
    optionsAr: ["the absolute threshold", "Weber's law", "signal detection", "opponent processes"],
    correctAnswer: 1,
    explanation: "Model Answer: B - Weber's law.",
    explanationAr: "Model Answer: B - Weber's law."
  },
  {
    id: 18,
    question: "A researcher interested in the relationship between physical stimuli and our psychological experience would be studying:",
    questionAr: "A researcher interested in the relationship between physical stimuli and our psychological experience would be studying:",
    type: 'multiple-choice',
    options: ["extra sensory perception", "proprioception", "auditory realism", "psychophysics"],
    optionsAr: ["extra sensory perception", "proprioception", "auditory realism", "psychophysics"],
    correctAnswer: 3,
    explanation: "Model Answer: D - psychophysics.",
    explanationAr: "Model Answer: D - psychophysics."
  },
  {
    id: 19,
    question: "What is another term for difference threshold?",
    questionAr: "What is another term for difference threshold?",
    type: 'multiple-choice',
    options: ["absolute threshold", "difference adaptation", "just noticeable difference", "sensory differentiation"],
    optionsAr: ["absolute threshold", "difference adaptation", "just noticeable difference", "sensory differentiation"],
    correctAnswer: 2,
    explanation: "Model Answer: C - just noticeable difference.",
    explanationAr: "Model Answer: C - just noticeable difference."
  },
  {
    id: 20,
    question: "Intelligence is normally distributed in the population, this means that:",
    questionAr: "Intelligence is normally distributed in the population, this means that:",
    type: 'multiple-choice',
    options: ["most people have extremely low intelligence", "most people have extremely high intelligence", "most people are average in terms of intelligence", "everyone in the population has approximately the same level of intelligence"],
    optionsAr: ["most people have extremely low intelligence", "most people have extremely high intelligence", "most people are average in terms of intelligence", "everyone in the population has approximately the same level of intelligence"],
    correctAnswer: 2,
    explanation: "Model Answer: C - most people are average in terms of intelligence.",
    explanationAr: "Model Answer: C - most people are average in terms of intelligence."
  },
  {
    id: 21,
    question: "A person with an internal locus of control generally feels that:",
    questionAr: "A person with an internal locus of control generally feels that:",
    type: 'multiple-choice',
    options: ["location matters most when it comes to understanding behaviour", "internal feelings are more important than outward appearance", "they are responsible for their own achievements", "emotional control is the best way of coping with stress"],
    optionsAr: ["location matters most when it comes to understanding behaviour", "internal feelings are more important than outward appearance", "they are responsible for their own achievements", "emotional control is the best way of coping with stress"],
    correctAnswer: 2,
    explanation: "Model Answer: C - they are responsible for their own achievements.",
    explanationAr: "Model Answer: C - they are responsible for their own achievements."
  },
  {
    id: 22,
    question: "A person who believes that his/her achievements are determined by fate would be described as having an _________ locus of control.",
    questionAr: "A person who believes that his/her achievements are determined by fate would be described as having an _________ locus of control.",
    type: 'multiple-choice',
    options: ["interrupted", "internal", "exacting", "external"],
    optionsAr: ["interrupted", "internal", "exacting", "external"],
    correctAnswer: 3,
    explanation: "Model Answer: D - external.",
    explanationAr: "Model Answer: D - external."
  },
  {
    id: 23,
    question: "Current positive reinforcement requires the individual to imagine performing a particular task or behavior followed by a:",
    questionAr: "Current positive reinforcement requires the individual to imagine performing a particular task or behavior followed by a:",
    type: 'multiple-choice',
    options: ["Positive Consequence", "Zero consequence", "Negative consequence", "Neutral consequence"],
    optionsAr: ["Positive Consequence", "Zero consequence", "Negative consequence", "Neutral consequence"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Positive Consequence.",
    explanationAr: "Model Answer: A - Positive Consequence."
  },
  {
    id: 24,
    question: "Learning may be defined as a _________ change in behavior that occurs as the result of experience.",
    questionAr: "Learning may be defined as a _________ change in behavior that occurs as the result of experience.",
    type: 'multiple-choice',
    options: ["Relatively permanent", "Continuous", "Fixed", "Sensitization"],
    optionsAr: ["Relatively permanent", "Continuous", "Fixed", "Sensitization"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Relatively permanent.",
    explanationAr: "Model Answer: A - Relatively permanent."
  },
  {
    id: 25,
    question: "In Pavlov's experiment, _________ is considered an unconditioned response.",
    questionAr: "In Pavlov's experiment, _________ is considered an unconditioned response.",
    type: 'multiple-choice',
    options: ["Food", "Sleep", "Salivation", "Meat powder"],
    optionsAr: ["Food", "Sleep", "Salivation", "Meat powder"],
    correctAnswer: 2,
    explanation: "Model Answer: C - Salivation.",
    explanationAr: "Model Answer: C - Salivation."
  },
  {
    id: 26,
    question: "Punishment is the _________ of reinforcement.",
    questionAr: "Punishment is the _________ of reinforcement.",
    type: 'multiple-choice',
    options: ["opposite", "equivalent", "basis", "principle"],
    optionsAr: ["opposite", "equivalent", "basis", "principle"],
    correctAnswer: 0,
    explanation: "Model Answer: A - opposite.",
    explanationAr: "Model Answer: A - opposite."
  },
  {
    id: 27,
    question: "Which is NOT a dimension in Maslow's Hierarchy of Needs?",
    questionAr: "Which is NOT a dimension in Maslow's Hierarchy of Needs?",
    type: 'multiple-choice',
    options: ["ego", "self esteem", "safety", "physiological"],
    optionsAr: ["ego", "self esteem", "safety", "physiological"],
    correctAnswer: 0,
    explanation: "Model Answer: A - ego.",
    explanationAr: "Model Answer: A - ego."
  },
  {
    id: 28,
    question: "_________ is the processes that account for an individual's intensity, direction, and persistence of effort toward attaining a goal.",
    questionAr: "_________ is the processes that account for an individual's intensity, direction, and persistence of effort toward attaining a goal.",
    type: 'multiple-choice',
    options: ["motivation", "perception", "cooperation", "affect"],
    optionsAr: ["motivation", "perception", "cooperation", "affect"],
    correctAnswer: 0,
    explanation: "Model Answer: A - motivation.",
    explanationAr: "Model Answer: A - motivation."
  },
  {
    id: 29,
    question: "What do IQ stands for?",
    questionAr: "What do IQ stands for?",
    type: 'multiple-choice',
    options: ["Intelligence quotient", "Investment in education quotient.", "Intelligence question.", "Intellect quotient"],
    optionsAr: ["Intelligence quotient", "Investment in education quotient.", "Intelligence question.", "Intellect quotient"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Intelligence quotient.",
    explanationAr: "Model Answer: A - Intelligence quotient."
  },
  {
    id: 30,
    question: "Stress mediators include all of the following except?",
    questionAr: "Stress mediators include all of the following except?",
    type: 'multiple-choice',
    options: ["Humor", "Social support", "Exercise", "Smoking"],
    optionsAr: ["Humor", "Social support", "Exercise", "Smoking"],
    correctAnswer: 3,
    explanation: "Model Answer: D - Smoking.",
    explanationAr: "Model Answer: D - Smoking."
  },
  {
    id: 31,
    question: "Arousal management of stress include all of the following except?",
    questionAr: "Arousal management of stress include all of the following except?",
    type: 'multiple-choice',
    options: ["Medication", "Relaxation training", "Exercise", "Cognitive re-definition"],
    optionsAr: ["Medication", "Relaxation training", "Exercise", "Cognitive re-definition"],
    correctAnswer: 3,
    explanation: "Model Answer: D - Cognitive re-definition.",
    explanationAr: "Model Answer: D - Cognitive re-definition."
  },
  {
    id: 32,
    question: "---- is a gradual progressive deterioration of intellectual ability?",
    questionAr: "---- is a gradual progressive deterioration of intellectual ability?",
    type: 'multiple-choice',
    options: ["Dementia", "Mental retardation", "Amnesia", "Intellectual disability"],
    optionsAr: ["Dementia", "Mental retardation", "Amnesia", "Intellectual disability"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Dementia.",
    explanationAr: "Model Answer: A - Dementia."
  },
  {
    id: 33,
    question: "Intelligence tests used for the following except?",
    questionAr: "Intelligence tests used for the following except?",
    type: 'multiple-choice',
    options: ["Educational", "Family guidance", "Measurement of intellectual deterioration", "Sleep problem"],
    optionsAr: ["Educational", "Family guidance", "Measurement of intellectual deterioration", "Sleep problem"],
    correctAnswer: 3,
    explanation: "Model Answer: D - Sleep problem.",
    explanationAr: "Model Answer: D - Sleep problem."
  },
  {
    id: 34,
    question: "Which of the following terms used in conditioned learning:",
    questionAr: "Which of the following terms used in conditioned learning:",
    type: 'multiple-choice',
    options: ["Reinforce", "Punishment", "Reward", "Behavior determine response", "Conditioned / unconditioned stimulus"],
    optionsAr: ["Reinforce", "Punishment", "Reward", "Behavior determine response", "Conditioned / unconditioned stimulus"],
    correctAnswer: 4,
    explanation: "Model Answer: E - Conditioned / unconditioned stimulus.",
    explanationAr: "Model Answer: E - Conditioned / unconditioned stimulus."
  },
  {
    id: 35,
    question: "The main anatomical area involved in memory is:",
    questionAr: "The main anatomical area involved in memory is:",
    type: 'multiple-choice',
    options: ["Hippocampus", "Amygdala", "Temporal lobe", "Mammillary bodies", "All of the above"],
    optionsAr: ["Hippocampus", "Amygdala", "Temporal lobe", "Mammillary bodies", "All of the above"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Hippocampus.",
    explanationAr: "Model Answer: A - Hippocampus."
  },
  {
    id: 36,
    question: "All of the following terms involved in stress except:",
    questionAr: "All of the following terms involved in stress except:",
    type: 'multiple-choice',
    options: ["Stressor", "Coping", "Stress mediator", "Response to stress is only psychological"],
    optionsAr: ["Stressor", "Coping", "Stress mediator", "Response to stress is only psychological"],
    correctAnswer: 3,
    explanation: "Model Answer: E (as listed in the model answer key). Among the listed options A-D, the correct exception is D - Response to stress is only psychological.",
    explanationAr: "Model Answer: E (as listed in the model answer key). Among the listed options A-D, the correct exception is D - Response to stress is only psychological."
  },
  {
    id: 37,
    question: "Which of the following is false about communication skills:",
    questionAr: "Which of the following is false about communication skills:",
    type: 'multiple-choice',
    options: ["One sided process", "Feedback is essential", "Listening is crucial", "Personal factors hinder the process", "Empathy is essential"],
    optionsAr: ["One sided process", "Feedback is essential", "Listening is crucial", "Personal factors hinder the process", "Empathy is essential"],
    correctAnswer: 0,
    explanation: "Model Answer: A - One sided process.",
    explanationAr: "Model Answer: A - One sided process."
  },
  {
    id: 38,
    question: "Which of the following represent Type A Personality:",
    questionAr: "Which of the following represent Type A Personality:",
    type: 'multiple-choice',
    options: ["Competitive.", "Little anger and hostility", "Enjoys the process as much as the goal.", "Patient"],
    optionsAr: ["Competitive.", "Little anger and hostility", "Enjoys the process as much as the goal.", "Patient"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Competitive..",
    explanationAr: "Model Answer: A - Competitive.."
  },
  {
    id: 39,
    question: "In Pavlov classic experiment with dogs, the bell was the:",
    questionAr: "In Pavlov classic experiment with dogs, the bell was the:",
    type: 'multiple-choice',
    options: ["Unconditioned stimulus", "Unconditioned response", "Conditioned stimulus", "Conditioned response"],
    optionsAr: ["Unconditioned stimulus", "Unconditioned response", "Conditioned stimulus", "Conditioned response"],
    correctAnswer: 2,
    explanation: "Model Answer: C - Conditioned stimulus.",
    explanationAr: "Model Answer: C - Conditioned stimulus."
  },
  {
    id: 40,
    question: "Which of the following represent adaptive healthy management:",
    questionAr: "Which of the following represent adaptive healthy management:",
    type: 'multiple-choice',
    options: ["Exercise", "Smoking", "Depression", "Addiction"],
    optionsAr: ["Exercise", "Smoking", "Depression", "Addiction"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Exercise.",
    explanationAr: "Model Answer: A - Exercise."
  },
  {
    id: 41,
    question: "Which of the following statements is correct regarding perception?",
    questionAr: "Which of the following statements is correct regarding perception?",
    type: 'multiple-choice',
    options: ["Thought transmission.", "Precognition.", "Psychokinetic.", "Cognitive function"],
    optionsAr: ["Thought transmission.", "Precognition.", "Psychokinetic.", "Cognitive function"],
    correctAnswer: 3,
    explanation: "Model Answer: D - Cognitive function.",
    explanationAr: "Model Answer: D - Cognitive function."
  },
  {
    id: 42,
    question: "Which of the following statements is correct regarding illusion?",
    questionAr: "Which of the following statements is correct regarding illusion?",
    type: 'multiple-choice',
    options: ["False perception of external stimulus.", "Mental impression of sensory vividness in absence of a stimulus.", "Perceiving one's self (or part of it) as different", "Thought transmission."],
    optionsAr: ["False perception of external stimulus.", "Mental impression of sensory vividness in absence of a stimulus.", "Perceiving one's self (or part of it) as different", "Thought transmission."],
    correctAnswer: 0,
    explanation: "Model Answer: A - False perception of external stimulus..",
    explanationAr: "Model Answer: A - False perception of external stimulus.."
  },
  {
    id: 43,
    question: "Which of the following is the most common method of communication?",
    questionAr: "Which of the following is the most common method of communication?",
    type: 'multiple-choice',
    options: ["listening", "hearing", "smell", "body language"],
    optionsAr: ["listening", "hearing", "smell", "body language"],
    correctAnswer: 0,
    explanation: "Model Answer: A - listening.",
    explanationAr: "Model Answer: A - listening."
  },
  {
    id: 44,
    question: "Who developed the Intelligent quotient (IQ) test?",
    questionAr: "Who developed the Intelligent quotient (IQ) test?",
    type: 'multiple-choice',
    options: ["Alfred Binet", "Jean Piaget", "Lewis Terman", "Charles Spearman"],
    optionsAr: ["Alfred Binet", "Jean Piaget", "Lewis Terman", "Charles Spearman"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Alfred Binet.",
    explanationAr: "Model Answer: A - Alfred Binet."
  },
  {
    id: 45,
    question: "The behavior of children can easily be modified and shaped through the use of the?",
    questionAr: "The behavior of children can easily be modified and shaped through the use of the?",
    type: 'multiple-choice',
    options: ["Classical conditioning", "Operant conditioning", "Verbal learning", "Concept learning"],
    optionsAr: ["Classical conditioning", "Operant conditioning", "Verbal learning", "Concept learning"],
    correctAnswer: 1,
    explanation: "Model Answer: B - Operant conditioning.",
    explanationAr: "Model Answer: B - Operant conditioning."
  },
  {
    id: 46,
    question: "Which of the following represent the Visual Association area?",
    questionAr: "Which of the following represent the Visual Association area?",
    type: 'multiple-choice',
    options: ["Area 22", "Area 21", "Area 19", "Area 7"],
    optionsAr: ["Area 22", "Area 21", "Area 19", "Area 7"],
    correctAnswer: 2,
    explanation: "Model Answer: C - Area 19.",
    explanationAr: "Model Answer: C - Area 19."
  },
  {
    id: 47,
    question: "Perception of sensation without an external stimuli represent what?",
    questionAr: "Perception of sensation without an external stimuli represent what?",
    type: 'multiple-choice',
    options: ["Hallucination", "Illusion", "Telepathy", "Delusion"],
    optionsAr: ["Hallucination", "Illusion", "Telepathy", "Delusion"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Hallucination.",
    explanationAr: "Model Answer: A - Hallucination."
  },
  {
    id: 48,
    question: "Average level of intelligence Quotient (IQ) range?",
    questionAr: "Average level of intelligence Quotient (IQ) range?",
    type: 'multiple-choice',
    options: ["70-90", "90-110", "50-70", "110-130"],
    optionsAr: ["70-90", "90-110", "50-70", "110-130"],
    correctAnswer: 1,
    explanation: "Model Answer: B - 90-110.",
    explanationAr: "Model Answer: B - 90-110."
  },
  {
    id: 49,
    question: "In Classical conditioning the food represents?",
    questionAr: "In Classical conditioning the food represents?",
    type: 'multiple-choice',
    options: ["Unconditioned stimulus", "Conditioned stimulus", "Unconditioned response", "Conditioned response"],
    optionsAr: ["Unconditioned stimulus", "Conditioned stimulus", "Unconditioned response", "Conditioned response"],
    correctAnswer: 0,
    explanation: "Model Answer: A - Unconditioned stimulus.",
    explanationAr: "Model Answer: A - Unconditioned stimulus."
  },
  {
    id: 50,
    question: "Your ability to focus on a TV show while ignoring the noise of your partner nagging about supper illustrates:",
    questionAr: "Your ability to focus on a TV show while ignoring the noise of your partner nagging about supper illustrates:",
    type: 'multiple-choice',
    options: ["synesthesia", "selective attention", "sensory attention", "sensory adaptation"],
    optionsAr: ["synesthesia", "selective attention", "sensory attention", "sensory adaptation"],
    correctAnswer: 1,
    explanation: "Model Answer: B - selective attention.",
    explanationAr: "Model Answer: B - selective attention."
  },
  {
    id: 51,
    question: "Which of the following is a gestalt principle?",
    questionAr: "Which of the following is a gestalt principle?",
    type: 'multiple-choice',
    options: ["intensity", "density", "proximity", "frequency"],
    optionsAr: ["intensity", "density", "proximity", "frequency"],
    correctAnswer: 2,
    explanation: "Model Answer: C - proximity.",
    explanationAr: "Model Answer: C - proximity."
  },
  {
    id: 52,
    question: "A researcher interested in the relationship between physical stimuli and our psychological experience would be studying:",
    questionAr: "A researcher interested in the relationship between physical stimuli and our psychological experience would be studying:",
    type: 'multiple-choice',
    options: ["extra sensory perception", "proprioception", "auditory realism", "psychophysics"],
    optionsAr: ["extra sensory perception", "proprioception", "auditory realism", "psychophysics"],
    correctAnswer: 3,
    explanation: "Model Answer: D - psychophysics.",
    explanationAr: "Model Answer: D - psychophysics."
  },
]

// Part 2
export const quizPart2: Question[] = [
  {
    id: 53,
    question: "In the original classical conditioning experiments, the sound of the bell is considered the conditioned response.",
    questionAr: "In the original classical conditioning experiments, the sound of the bell is considered the conditioned response.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 54,
    question: "Perception is possible without attention.",
    questionAr: "Perception is possible without attention.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 55,
    question: "An adequate amount of sleep, including rapid eye movement (REM) sleep, is essential for memory consolidation.",
    questionAr: "An adequate amount of sleep, including rapid eye movement (REM) sleep, is essential for memory consolidation.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 56,
    question: "Sleep deprivation reduces the effectiveness and efficiency of the immune system in combating illness.",
    questionAr: "Sleep deprivation reduces the effectiveness and efficiency of the immune system in combating illness.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 57,
    question: "Motivation is the willingness to do something.",
    questionAr: "Motivation is the willingness to do something.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 58,
    question: "Hunger is an example of innate motive.",
    questionAr: "Hunger is an example of innate motive.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 59,
    question: "Freud stated that humans have only two basic drives: Life and Death drives.",
    questionAr: "Freud stated that humans have only two basic drives: Life and Death drives.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 60,
    question: "Acetyl choline is the main neurotransmitter involved in memory.",
    questionAr: "Acetyl choline is the main neurotransmitter involved in memory.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 61,
    question: "Hippocampus is the main area of the brain involved in memory.",
    questionAr: "Hippocampus is the main area of the brain involved in memory.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 62,
    question: "Episodic memory is lately involved in senile dementia.",
    questionAr: "Episodic memory is lately involved in senile dementia.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 63,
    question: "Communication process occurs in human being, birds and animals.",
    questionAr: "Communication process occurs in human being, birds and animals.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 64,
    question: "Writing is the main method of communication.",
    questionAr: "Writing is the main method of communication.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 65,
    question: "Listening is a passive process.",
    questionAr: "Listening is a passive process.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 66,
    question: "Evolutionary psychology deals with legal issues.",
    questionAr: "Evolutionary psychology deals with legal issues.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 67,
    question: "Mental Retardation means incomplete development of mind before 18 years.",
    questionAr: "Mental Retardation means incomplete development of mind before 18 years.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 68,
    question: "Distress is the negative aspect of stress.",
    questionAr: "Distress is the negative aspect of stress.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 69,
    question: "Learning doesn't not change our thinking, behavior and emotion.",
    questionAr: "Learning doesn't not change our thinking, behavior and emotion.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 70,
    question: "Episodic memory is early affected in dementia.",
    questionAr: "Episodic memory is early affected in dementia.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 71,
    question: "Semantic memory is affected in advanced dementia.",
    questionAr: "Semantic memory is affected in advanced dementia.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 72,
    question: "Classical conditioning was developed by Pavlov.",
    questionAr: "Classical conditioning was developed by Pavlov.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 73,
    question: "Internet is considered one of basic physiological need.",
    questionAr: "Internet is considered one of basic physiological need.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 74,
    question: "Belonging refers to the love we give to the surrounding.",
    questionAr: "Belonging refers to the love we give to the surrounding.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 75,
    question: "Empathy and sympathy are essentially the same but have little impact on our communication with others.",
    questionAr: "Empathy and sympathy are essentially the same but have little impact on our communication with others.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 76,
    question: "People have a high external locus of control when they feel in control of their own fate.",
    questionAr: "People have a high external locus of control when they feel in control of their own fate.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 77,
    question: "Sleep is reversible suspension of sensorimotor interaction with environment.",
    questionAr: "Sleep is reversible suspension of sensorimotor interaction with environment.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 78,
    question: "Feeling secured is a basic need.",
    questionAr: "Feeling secured is a basic need.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 79,
    question: "Reward is an example of intrinsic motive.",
    questionAr: "Reward is an example of intrinsic motive.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 80,
    question: "Escape motive is an example of extrinsic motives.",
    questionAr: "Escape motive is an example of extrinsic motives.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
  {
    id: 81,
    question: "Amnesia means loss of motivation.",
    questionAr: "Amnesia means loss of motivation.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Model Answer: False (F).",
    explanationAr: "Model Answer: False (F)."
  },
  {
    id: 82,
    question: "Amnesia for recent events occurs in early dementia.",
    questionAr: "Amnesia for recent events occurs in early dementia.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Model Answer: True (T).",
    explanationAr: "Model Answer: True (T)."
  },
]

// ═══════════════════════════════════════════════════════════════
// ⬆️ انتهى جزء الأسئلة ⬆️
// ═══════════════════════════════════════════════════════════════
