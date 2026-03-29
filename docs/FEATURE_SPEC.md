# EDUGUARD Feature Spec

## Product Goal

Reduce regret-heavy educational loan decisions by combining objective affordability checks with emotional pacing.

## User Journey

1. User enters loan details.
2. User completes emotional check-in.
3. System computes:
- Financial Risk Score
- Emotional Risk Score
- Combined Guardrail
4. If combined risk is high, Emotion Pause Button is triggered.
5. User enters Financial Therapist Mode before final action.

## Inputs

### Financial Inputs
- Loan amount
- Annual interest rate
- Tenure (years)
- Moratorium (months)
- Expected monthly salary
- Essential monthly expenses

### Emotional Inputs
- Stress level (0-100)
- Pressure level (0-100)
- Confidence level (0-100)

## Core Calculations

### EMI Formula

Given principal `P`, monthly rate `r`, number of months `n`:

`EMI = P * r * (1+r)^n / ((1+r)^n - 1)`

### Financial Risk Heuristic

- EMI ratio = EMI / expected salary
- Buffer = expected salary - essential expenses - EMI

Risk contributions:
- EMI ratio > 0.45: high risk
- EMI ratio between 0.30 and 0.45: medium risk
- Buffer < 0: high risk
- Moratorium > 6 months: adds uncertainty risk

### Emotional Risk Heuristic

- Weighted score:
  - stress 45%
  - pressure 35%
  - low confidence 20% (`100 - confidence`)

### Combined Guardrail

- Low: proceed with caution
- Medium: suggest alternatives
- High: lock action and enforce cooldown + therapist flow

## Regret Simulator Scenarios

- Best case:
  - Salary +15%
  - Job starts on time
- Expected case:
  - Salary as entered
  - Job delayed by 3 months
- Stress case:
  - Salary -20%
  - Job delayed by 9 months
  - Expenses +10%

## Non-Functional Requirements

- Mobile-first responsive design
- Clear language and emotional safety
- Lightweight, no mandatory backend for MVP
- Accessibility: visible focus states and high-contrast text
