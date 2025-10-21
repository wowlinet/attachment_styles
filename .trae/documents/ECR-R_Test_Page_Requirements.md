# ECR-R Test Page - Product Requirements Document

## 1. Product Overview

The ECR-R (Experiences in Close Relationships-Revised) test page is a professional psychological assessment tool that measures attachment-related anxiety and avoidance in romantic relationships. <mcreference link="https://www.unpackpsychology.com.au/assessments/experiences-in-close-relationships-revised-ecr-r" index="1">1</mcreference> This standardized instrument, developed by Brennan, Clark, and Shaver (1998) and revised by Fraley, Waller, and Brennan (2000), provides validated measurements of adult attachment dimensions through 36 carefully crafted items. <mcreference link="https://labs.psychology.illinois.edu/~rcfraley/measures/ecrritems.htm" index="2">2</mcreference>

The page will integrate seamlessly with the existing attachment styles quiz platform, maintaining consistent design patterns while offering a more comprehensive and scientifically rigorous assessment tool for users seeking deeper insights into their relationship patterns.

## 2. Core Features

### 2.1 User Roles
No role distinction is necessary for this assessment tool - all users will have the same access and experience.

### 2.2 Feature Module

Our ECR-R test requirements consist of the following main pages:
1. **ECR-R Test Page**: Introduction section, gender selection, 36-item questionnaire with 7-point Likert scale, progress tracking
2. **ECR-R Results Page**: Anxiety and avoidance scores, dimensional analysis, interpretation guide, comparison with normative data
3. **ECR-R Information Page**: Test background, scientific validity, instructions, and frequently asked questions

### 2.3 Page Details

| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| ECR-R Test Page | Introduction Section | Display test overview, instructions, and scientific background with author attribution |
| ECR-R Test Page | Gender Selection | Collect demographic information (male/female) as required by the original assessment |
| ECR-R Test Page | Question Interface | Present 36 items with 7-point Likert scale (1=strongly disagree to 7=strongly agree) |
| ECR-R Test Page | Progress Tracking | Show completion percentage and current question number with visual progress bar |
| ECR-R Test Page | Navigation Controls | Previous/next buttons, pause/resume functionality, and exit options |
| ECR-R Results Page | Score Calculation | Calculate anxiety score (items 1-18) and avoidance score (items 19-36) with reverse scoring |
| ECR-R Results Page | Dimensional Display | Visual representation of anxiety and avoidance scores on two-dimensional grid |
| ECR-R Results Page | Score Interpretation | Provide detailed explanation of scores with normative comparisons |
| ECR-R Results Page | Attachment Style Mapping | Map scores to four-category attachment styles (secure, anxious, avoidant, fearful-avoidant) |
| ECR-R Results Page | Results Export | Allow users to save or print their results for personal records |
| ECR-R Information Page | Scientific Background | Explain test development, validation studies, and reliability data |
| ECR-R Information Page | Instructions Guide | Detailed instructions for taking the test and interpreting results |
| ECR-R Information Page | FAQ Section | Address common questions about the assessment and its applications |

## 3. Core Process

**Main User Flow:**
Users begin by accessing the ECR-R test page where they read the introduction and scientific background. They select their gender as required by the assessment protocol, then proceed through 36 carefully worded statements about their experiences in close relationships. Each item is rated on a 7-point scale from "strongly disagree" to "strongly agree." The system tracks progress and allows navigation between questions. Upon completion, scores are calculated for both anxiety and avoidance dimensions, with appropriate reverse scoring applied to specific items. Results are presented with detailed interpretations, visual representations, and comparisons to normative data.

```mermaid
graph TD
  A[ECR-R Landing Page] --> B[Gender Selection]
  B --> C[Test Instructions]
  C --> D[Question 1-36]
  D --> E[Score Calculation]
  E --> F[Results Display]
  F --> G[Interpretation Guide]
  G --> H[Export/Save Results]
  F --> I[Retake Test]
  I --> B
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary Colors**: Blue (#3B82F6) and Indigo (#4F46E5) maintaining consistency with existing quiz
- **Secondary Colors**: Gray scale (#F8FAFC to #1F2937) for backgrounds and text
- **Button Style**: Rounded corners (8px radius) with subtle shadows and hover effects
- **Typography**: Inter font family, 16px base size for readability, 24px+ for headings
- **Layout Style**: Clean card-based design with ample white space and professional appearance
- **Icons**: Heroicons outline style for consistency with existing interface
- **Scale Interface**: Custom 7-point Likert scale with clear visual indicators and hover states

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| ECR-R Test Page | Introduction Section | Professional header with ECR-R branding, author attribution, clean typography with blue accent colors |
| ECR-R Test Page | Gender Selection | Radio button interface with clear labels, consistent with form design patterns |
| ECR-R Test Page | Question Interface | Large, readable question text, 7-point horizontal scale with numbered options and descriptive labels |
| ECR-R Test Page | Progress Tracking | Animated progress bar in blue gradient, question counter, estimated time remaining |
| ECR-R Results Page | Score Display | Two-dimensional scatter plot visualization, color-coded quadrants, animated score reveals |
| ECR-R Results Page | Interpretation | Tabbed interface for different aspects of results, expandable sections for detailed explanations |

### 4.3 Responsiveness
The application is designed mobile-first with responsive breakpoints at 640px, 768px, and 1024px. Touch interactions are optimized for mobile devices with larger tap targets for the 7-point scale. The layout adapts gracefully across devices while maintaining the professional assessment interface.