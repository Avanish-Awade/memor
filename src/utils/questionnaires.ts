import { Question } from "@/components/AssessmentForm";

// General Health Questionnaire (GHQ-12)
export const GHQ_12: Question[] = [
  {
    id: "ghq_1",
    text: "Have you recently been able to concentrate on what you're doing?",
    options: [
      { label: "Better than usual", score: 0 },
      { label: "Same as usual", score: 1 },
      { label: "Less than usual", score: 2 },
      { label: "Much less than usual", score: 3 },
    ],
  },
  {
    id: "ghq_2",
    text: "Have you recently lost much sleep over worry?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "No more than usual", score: 1 },
      { label: "Rather more than usual", score: 2 },
      { label: "Much more than usual", score: 3 },
    ],
  },
  {
    id: "ghq_3",
    text: "Have you recently felt you were playing a useful part in things?",
    options: [
      { label: "More so than usual", score: 0 },
      { label: "Same as usual", score: 1 },
      { label: "Less useful than usual", score: 2 },
      { label: "Much less useful", score: 3 },
    ],
  },
  {
    id: "ghq_4",
    text: "Have you recently felt capable of making decisions about things?",
    options: [
      { label: "More so than usual", score: 0 },
      { label: "Same as usual", score: 1 },
      { label: "Less so than usual", score: 2 },
      { label: "Much less capable", score: 3 },
    ],
  },
  {
    id: "ghq_5",
    text: "Have you recently felt constantly under strain?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "No more than usual", score: 1 },
      { label: "Rather more than usual", score: 2 },
      { label: "Much more than usual", score: 3 },
    ],
  },
  {
    id: "ghq_6",
    text: "Have you recently felt you couldn't overcome your difficulties?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "No more than usual", score: 1 },
      { label: "Rather more than usual", score: 2 },
      { label: "Much more than usual", score: 3 },
    ],
  },
  {
    id: "ghq_7",
    text: "Have you recently been able to enjoy your normal day-to-day activities?",
    options: [
      { label: "More so than usual", score: 0 },
      { label: "Same as usual", score: 1 },
      { label: "Less so than usual", score: 2 },
      { label: "Much less than usual", score: 3 },
    ],
  },
  {
    id: "ghq_8",
    text: "Have you recently been able to face up to your problems?",
    options: [
      { label: "More so than usual", score: 0 },
      { label: "Same as usual", score: 1 },
      { label: "Less so than usual", score: 2 },
      { label: "Much less able", score: 3 },
    ],
  },
  {
    id: "ghq_9",
    text: "Have you recently been feeling unhappy and depressed?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "No more than usual", score: 1 },
      { label: "Rather more than usual", score: 2 },
      { label: "Much more than usual", score: 3 },
    ],
  },
  {
    id: "ghq_10",
    text: "Have you recently been losing confidence in yourself?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "No more than usual", score: 1 },
      { label: "Rather more than usual", score: 2 },
      { label: "Much more than usual", score: 3 },
    ],
  },
  {
    id: "ghq_11",
    text: "Have you recently been thinking of yourself as a worthless person?",
    options: [
      { label: "Not at all", score: 0 },
      { label: "No more than usual", score: 1 },
      { label: "Rather more than usual", score: 2 },
      { label: "Much more than usual", score: 3 },
    ],
  },
  {
    id: "ghq_12",
    text: "Have you recently been feeling reasonably happy, all things considered?",
    options: [
      { label: "More so than usual", score: 0 },
      { label: "About same as usual", score: 1 },
      { label: "Less so than usual", score: 2 },
      { label: "Much less than usual", score: 3 },
    ],
  },
];

const dassOptions = [
  { label: "Did not apply to me at all (NEVER)", score: 0 },
  { label: "Applied to me to some degree, or some of the time (SOMETIMES)", score: 1 },
  { label: "Applied to me to a considerable degree, or a good part of time (OFTEN)", score: 2 },
  { label: "Applied to me very much, or most of the time (ALMOST ALWAYS)", score: 3 },
];

// Depression, Anxiety and Stress Scale (DASS-21)
// We will embed a metadata tag 'axis' for scoring purposes if needed, 
// though the component doesn't inherently use it, we can compute it on the server.
export const DASS_21: (Question & { axis: "D" | "A" | "S" })[] = [
  { id: "dass_1", text: "I found it hard to wind down", options: dassOptions, axis: "S" },
  { id: "dass_2", text: "I was aware of dryness of my mouth", options: dassOptions, axis: "A" },
  { id: "dass_3", text: "I couldn't seem to experience any positive feeling at all", options: dassOptions, axis: "D" },
  { id: "dass_4", text: "I experienced breathing difficulty (eg, excessively rapid breathing, breathlessness in the absence of physical exertion)", options: dassOptions, axis: "A" },
  { id: "dass_5", text: "I found it difficult to work up the initiative to do things", options: dassOptions, axis: "D" },
  { id: "dass_6", text: "I tended to over-react to situations", options: dassOptions, axis: "S" },
  { id: "dass_7", text: "I experienced trembling (eg, in the hands)", options: dassOptions, axis: "A" },
  { id: "dass_8", text: "I felt that I was using a lot of nervous energy", options: dassOptions, axis: "S" },
  { id: "dass_9", text: "I was worried about situations in which I might panic and make a fool of myself", options: dassOptions, axis: "A" },
  { id: "dass_10", text: "I felt that I had nothing to look forward to", options: dassOptions, axis: "D" },
  { id: "dass_11", text: "I found myself getting agitated", options: dassOptions, axis: "S" },
  { id: "dass_12", text: "I found it difficult to relax", options: dassOptions, axis: "S" },
  { id: "dass_13", text: "I felt down-hearted and blue", options: dassOptions, axis: "D" },
  { id: "dass_14", text: "I was intolerant of anything that kept me from getting on with what I was doing", options: dassOptions, axis: "S" },
  { id: "dass_15", text: "I felt I was close to panic", options: dassOptions, axis: "A" },
  { id: "dass_16", text: "I was unable to become enthusiastic about anything", options: dassOptions, axis: "D" },
  { id: "dass_17", text: "I felt I wasn't worth much as a person", options: dassOptions, axis: "D" },
  { id: "dass_18", text: "I felt that I was rather touchy", options: dassOptions, axis: "S" },
  { id: "dass_19", text: "I was aware of the action of my heart in the absence of physical exertion (eg, sense of heart rate increase, heart missing a beat)", options: dassOptions, axis: "A" },
  { id: "dass_20", text: "I felt scared without any good reason", options: dassOptions, axis: "A" },
  { id: "dass_21", text: "I felt that life was meaningless", options: dassOptions, axis: "D" },
];
