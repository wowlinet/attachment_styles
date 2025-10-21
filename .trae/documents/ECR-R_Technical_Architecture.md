# ECR-R Test Page - Technical Architecture Document

## 1. Architecture Design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[ECR-R Test Components]
  B --> D[Existing Quiz Components]
  C --> E[Local Storage]
  C --> F[ECR-R Scoring Engine]

  subgraph "Frontend Layer"
    B
    C
    D
  end

  subgraph "Client-Side Storage"
    E
  end

  subgraph "Calculation Engine"
    F
  end
```

## 2. Technology Description

- Frontend: React@18 + TypeScript + Tailwind CSS@3 + Next.js@14
- Styling: Tailwind CSS with custom components matching existing design system
- State Management: React hooks (useState, useEffect) for local state management
- Storage: Browser localStorage for result persistence
- Animations: CSS transitions and Tailwind animations for smooth user experience

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| /ecr-r-test | Main ECR-R assessment page with 36-item questionnaire |
| /ecr-r-test/results | Results display page showing anxiety and avoidance scores |
| /ecr-r-test/info | Information page about the ECR-R assessment |

## 4. API Definitions

Since this is a client-side only implementation, no backend APIs are required. All functionality is handled through:

### 4.1 Core Types

```typescript
interface ECRRQuestion {
  id: number;
  text: string;
  scale: 'anxiety' | 'avoidance';
  reverse?: boolean; // For reverse-scored items (items 9 and 11 in anxiety scale)
}

interface ECRRResponse {
  questionId: number;
  value: number; // 1-7 scale
}

interface ECRRResult {
  anxietyScore: number; // Average of items 1-18 (with reverse scoring)
  avoidanceScore: number; // Average of items 19-36
  gender: 'male' | 'female';
  completedAt: Date;
  responses: ECRRResponse[];
}

interface AttachmentDimensions {
  anxiety: 'low' | 'moderate' | 'high';
  avoidance: 'low' | 'moderate' | 'high';
  style: 'secure' | 'anxious' | 'avoidant' | 'fearful-avoidant';
}
```

### 4.2 Core Functions

```typescript
// Calculate ECR-R scores with proper reverse scoring
function calculateECRRScores(responses: ECRRResponse[]): ECRRResult

// Determine attachment style based on anxiety and avoidance scores
function determineAttachmentStyle(anxietyScore: number, avoidanceScore: number): AttachmentDimensions

// Save results to localStorage
function saveECRRResult(result: ECRRResult): void

// Retrieve saved results from localStorage
function getStoredECRRResult(): ECRRResult | null
```

## 5. Data Model

### 5.1 ECR-R Question Set

The 36-item ECR-R questionnaire structure:
- Items 1-18: Attachment-related anxiety scale
- Items 19-36: Attachment-related avoidance scale
- Items 9 and 11: Reverse-scored anxiety items
- 7-point Likert scale: 1 (strongly disagree) to 7 (strongly agree)

### 5.2 Scoring Algorithm

**Anxiety Score Calculation:**
1. Reverse score items 9 and 11 (7-point becomes 1-point, 6-point becomes 2-point, etc.)
2. Average responses to items 1-18
3. Higher scores indicate higher attachment anxiety

**Avoidance Score Calculation:**
1. Average responses to items 19-36 (no reverse scoring needed)
2. Higher scores indicate higher attachment avoidance

**Attachment Style Mapping:**
- Secure: Low anxiety + Low avoidance
- Anxious: High anxiety + Low avoidance  
- Avoidant: Low anxiety + High avoidance
- Fearful-Avoidant: High anxiety + High avoidance

### 5.3 Data Storage Schema

```typescript
// localStorage key: 'ecrr_result'
interface StoredECRRData {
  result: ECRRResult;
  version: string; // For future compatibility
  timestamp: number;
}

// localStorage key: 'ecrr_progress'
interface ECRRProgress {
  currentQuestion: number;
  responses: ECRRResponse[];
  gender?: 'male' | 'female';
  startedAt: Date;
}
```

## 6. Component Architecture

### 6.1 Component Hierarchy

```mermaid
graph TD
  A[ECRRTestPage] --> B[ECRRIntroduction]
  A --> C[GenderSelection]
  A --> D[ECRRQuestionnaire]
  A --> E[ECRRResults]
  
  D --> F[QuestionCard]
  D --> G[LikertScale]
  D --> H[ProgressBar]
  
  E --> I[ScoreDisplay]
  E --> J[DimensionalChart]
  E --> K[AttachmentInterpretation]
  E --> L[ResultsActions]
```

### 6.2 Reusable Components

- **LikertScale**: 7-point scale component with hover states and accessibility
- **ProgressBar**: Animated progress indicator matching existing quiz design
- **QuestionCard**: Consistent question presentation with the main quiz
- **ScoreDisplay**: Visual representation of anxiety and avoidance scores
- **DimensionalChart**: Two-dimensional plot showing attachment dimensions