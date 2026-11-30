# 🧠 BCA 303: Prompt Engineering Documentation
## InterviewAce AI — Mock Interview Evaluation System

---

## 📌 Executive Summary

This document details the iterative prompt engineering methodology developed for **InterviewAce AI** as part of the **BCA 303: Prompt Engineering** curriculum.

The goal of this evaluation pipeline is to assess student answers in a technical mock interview environment, providing objective scoring, granular critique, and benchmark sample answers.

---

## 🎯 Target Evaluation Criteria

Every prompt version evaluates the student's answer across four standardized criteria:
1. **Technical Correctness:** Factual accuracy, proper naming, valid syntax, correct API semantics, and accurate architectural descriptions.
2. **Conceptual Understanding:** Evidence that the student understands *why* and *how* the technology works rather than reciting surface buzzwords.
3. **Clarity & Communication:** Logical structuring, conciseness, coherence, and professional presentation.
4. **Completeness:** Coverage of all aspects raised by the question, including necessary trade-offs or constraints.

### 📋 Standard Output JSON Schema
Every evaluation version is prompted to return this uniform JSON structure:

```json
{
  "score": 0,
  "technicalCorrectness": "",
  "conceptualUnderstanding": "",
  "clarity": "",
  "completeness": "",
  "strengths": [],
  "improvements": [],
  "sampleAnswer": ""
}
```

---

## 🔬 Prompt Iteration Lifecycle

```text
┌───────────────────────┐      ┌─────────────────────────┐      ┌──────────────────────────┐
│  VERSION 1: BASIC     │ ───> │  VERSION 2: DETAILED    │ ───> │  VERSION 3: OPTIMIZED    │
│  - Simple instruction │      │  - Adds role & difficulty│     │  - Strict persona        │
│  - No anchors         │      │  - Explains criteria    │      │  - Anti-hallucination    │
│  - Unbounded scoring  │      │  - Sets 0-10 range      │      │  - Rubric calibration    │
└───────────────────────┘      └─────────────────────────┘      └──────────────────────────┘
```

---

### 1️⃣ VERSION 1 – Basic Prompt

#### Prompt Template
```text
Evaluate this student's interview answer to the question.

Question:
"${question}"

Student's Answer:
"${userAnswer}"

Criteria:
- Technical correctness
- Conceptual understanding
- Clarity
- Completeness

Return your evaluation in valid JSON with this exact schema:
{
  "score": 0,
  "technicalCorrectness": "",
  "conceptualUnderstanding": "",
  "clarity": "",
  "completeness": "",
  "strengths": [],
  "improvements": [],
  "sampleAnswer": ""
}
```

#### Prompt Engineering Analysis:
- **Design Strategy:** Zero-shot direct command.
- **Strengths:** Short, minimal token overhead, simple to parse.
- **Deficiencies:**
  - **No Role Context:** Does not know whether the candidate is being evaluated as an intern, a Frontend Developer, or a Systems Architect.
  - **Unbounded Scoring:** Fails to define the score scale (0 to 10 vs 0 to 100), leading the LLM to guess.
  - **Hallucination Tendency:** Lacks anti-hallucination constraints; the LLM frequently assumes knowledge the candidate didn't write.
  - **Superficial Critique:** Produces vague feedback such as *"Good answer but could be better"*.

---

### 2️⃣ VERSION 2 – Detailed Prompt

#### Prompt Template
```text
You are an interviewer evaluating an interview answer for a "${role}" position at "${difficulty}" difficulty level.

Interview Question:
"${question}"

Student's Answer:
"${userAnswer}"

Please evaluate the answer based on the following four criteria:
1. Technical correctness: How technically accurate and factually correct the answer is for a ${role}.
2. Conceptual understanding: Whether the student demonstrates understanding of core underlying concepts and mechanics.
3. Clarity: How clearly, logically, and concisely the student articulates their response.
4. Completeness: Whether the student addressed all aspects of the question and mentioned critical trade-offs.

Provide constructive feedback including strengths, areas of improvement, and a better sample answer.

Return your evaluation strictly in valid JSON conforming to this schema:
{
  "score": 0,
  "technicalCorrectness": "Detailed feedback on technical accuracy",
  "conceptualUnderstanding": "Detailed feedback on conceptual depth",
  "clarity": "Detailed feedback on structure and clarity",
  "completeness": "Detailed feedback on question coverage",
  "strengths": ["Specific strength 1", "Specific strength 2"],
  "improvements": ["Specific area to improve 1", "Specific area to improve 2"],
  "sampleAnswer": "An improved model answer suitable for a ${role} interview"
}
```

#### Prompt Engineering Analysis:
- **Design Strategy:** Role-oriented prompting with contextual parameters (`${role}`, `${difficulty}`).
- **Key Enhancements over V1:**
  - Informs the model of the candidate's target job role and expected difficulty level.
  - Formulates clear textual descriptions for each of the four evaluation criteria.
  - Explicitly bounds the score to a 0–10 numeric range.
- **Remaining Deficiencies:**
  - **Score Drift:** Lacks explicit rubric boundaries (e.g., what distinguishes a 7.0 from an 8.5).
  - **Generous Bias:** Tends to reward brief buzzword answers rather than penalizing superficial responses.
  - **No Negative Constraints:** Does not instruct the model *not* to assume unstated facts.

---

### 3️⃣ VERSION 3 – Optimized Prompt (Production Standard)

#### Prompt Template
```text
ROLE & PERSONA:
You are InterviewAce AI, an expert technical interviewer and rigorous prompt engineering evaluator assessing candidates for a "${role}" role.

EVALUATION CONTEXT:
- Target Role: ${role}
- Difficulty Level: ${difficulty}
- Category: ${category}
${benchmarkPoints}
QUESTION:
"${question}"

CANDIDATE'S SUBMITTED ANSWER:
"${userAnswer}"

EVALUATION RULES & GUARDRAILS:
1. Grounded Evaluation (Anti-Hallucination):
   - Evaluate ONLY the explicit statements provided in the candidate's answer.
   - Do NOT assume knowledge they failed to articulate.
   - Do NOT invent or fabricate facts on the candidate's behalf.
   - If the answer is vague, brief, or incorrect, reflect that accurately in the score.

2. Calibrated Scoring Rubric (0.0 to 10.0 scale, one decimal place):
   - 9.0 - 10.0: Outstanding. Highly accurate, comprehensive, mentions real-world trade-offs or edge cases.
   - 7.5 - 8.9: Strong. Covers all key mechanisms with correct technical terminology.
   - 6.0 - 7.4: Competent. Understands the basic premise, but lacks depth, precision, or omits key parts.
   - 4.0 - 5.9: Partial. Contains notable misconceptions, superficial buzzwords, or is incomplete.
   - Below 4.0: Significantly incorrect, off-topic, or trivial (e.g. 1-2 generic words).

3. Criteria Assessment Guidelines:
   - "technicalCorrectness": Assess factual correctness of statements, APIs, architectures, and algorithms.
   - "conceptualUnderstanding": Assess depth of "why" and "how" the system behaves, beyond rote memorization.
   - "clarity": Assess flow, conciseness, coherence, and professional communication.
   - "completeness": Assess whether all parts of the question prompt were addressed.

4. Actionable Feedback:
   - "strengths": Array of 2 to 4 distinct, concrete strengths observed in their answer.
   - "improvements": Array of 2 to 3 actionable, specific technical gaps or concepts to practice.
   - "sampleAnswer": A high-yield, prompt-engineered benchmark model answer (1 to 2 paragraphs) demonstrating how an industry expert answers this question.

OUTPUT FORMAT:
Return strictly parseable JSON conforming to this schema without markdown fences:
{
  "score": 0.0,
  "technicalCorrectness": "String assessing technical correctness",
  "conceptualUnderstanding": "String assessing conceptual understanding",
  "clarity": "String assessing communication clarity",
  "completeness": "String assessing question completeness",
  "strengths": ["Observed strength 1", "Observed strength 2"],
  "improvements": ["Actionable improvement 1", "Actionable improvement 2"],
  "sampleAnswer": "Comprehensive benchmark sample answer text"
}
```

#### Prompt Engineering Techniques Applied:
1. **Persona & Role Priming:** Sets a strict, expert evaluator persona (*"InterviewAce AI"*).
2. **Anti-Hallucination Guardrails:** Explicit negative constraints forbidding the LLM from inventing claims or assuming unstated knowledge.
3. **Calibrated Numerical Anchor Rubrics:** 5 distinct scoring tiers (9–10, 7.5–8.9, 6.0–7.4, 4.0–5.9, <4.0) ensuring deterministic scoring stability.
4. **Context Injection:** Supplies target role, difficulty level, domain category, and benchmark key evaluation points.
5. **Zero-Shot Chain-of-Constraint:** Directs the model to evaluate dimensions separately before synthesizing the sample answer.

---

## 📊 Comparative Analysis Matrix

| Feature / Dimension | Version 1 (Basic) | Version 2 (Detailed) | Version 3 (Optimized) |
|---|---|---|---|
| **Role Awareness** | ❌ None | ⚠️ Basic Role | ✅ Role + Category Anchors |
| **Difficulty Calibration** | ❌ None | ⚠️ Mentioned | ✅ Mapped to Technical Depth |
| **Scoring Scale** | ❌ Undefined | ⚠️ 0–10 Generic | ✅ Calibrated Rubric Tiers |
| **Anti-Hallucination Guardrails** | ❌ None | ❌ None | ✅ Explicit Negative Constraints |
| **Output Consistency** | ⚠️ Highly Variable | 🟡 Moderate | ✅ Strict JSON Enforcement |
| **Critique Actionability** | ❌ Generic | 🟡 Acceptable | ✅ Specific & Actionable |
| **Benchmark Sample Answer** | ⚠️ Brief | 🟡 Decent | ✅ Production Benchmark |

---

## 🧪 Testing and Comparing Outputs

To compare how the **same question and answer** evaluate across V1, V2, and V3 using the real Gemini model:

### Method 1: Via Backend CLI Test Suite
Make sure your `GEMINI_API_KEY` is set in `backend/.env`, then run:

```bash
cd backend
npm run compare-prompts
```

**What this does:**
1. Loads the benchmark test case:
   - **Role:** `Frontend Developer`
   - **Difficulty:** `Medium`
   - **Question:** *"Explain what the Virtual DOM is in React and how the reconciliation process optimizes rendering performance."*
   - **Answer:** *"The Virtual DOM is a lightweight copy of the real DOM in memory. When state changes, React creates a new virtual DOM, compares it with the old one using a diffing algorithm, and updates only the parts that changed in the real DOM instead of reloading the entire page."*
2. Executes V1, V2, and V3 sequentially against Gemini.
3. Displays a side-by-side comparison table showing scores, strengths counts, improvement counts, latency, and full structured JSON outputs.

---

### Method 2: Via REST API Endpoint
Send a `POST` request to `http://localhost:5000/api/interview/compare-prompts`:

```bash
curl -X POST http://localhost:5000/api/interview/compare-prompts \
  -H "Content-Type: application/json" \
  -d '{
    "role": "Frontend Developer",
    "difficulty": "Medium",
    "question": "Explain what the Virtual DOM is in React and how the reconciliation process optimizes rendering performance.",
    "userAnswer": "The Virtual DOM is a lightweight copy of the real DOM in memory. When state changes, React compares it using diffing algorithm and updates only changed elements."
  }'
```

**Response Format:**
```json
{
  "success": true,
  "testCase": { ... },
  "comparison": {
    "v1_basic": { "prompt": "...", "output": { ... }, "latencyMs": 1240 },
    "v2_detailed": { "prompt": "...", "output": { ... }, "latencyMs": 1420 },
    "v3_optimized": { "prompt": "...", "output": { ... }, "latencyMs": 1610 }
  }
}
```
