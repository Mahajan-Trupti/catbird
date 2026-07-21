# Catbird

Catbird is a decision-support web application for quick commerce (10–30 minute delivery apps).

It helps users compare prices across platforms (Blinkit, Zepto, Swiggy Instamart) and decide whether to **BUY NOW** or **WAIT** based on short-term price behavior.

## Core Feature: BUY NOW vs WAIT

Catbird analyzes short-term historical price data and time-of-day patterns to give a recommendation:

- **BUY NOW**: Prices are stable or lower than average.
- **WAIT**: Prices are currently elevated or likely to drop (e.g., during evening surge hours).

## What Catbird is NOT

- **Not a marketplace**: We do not sell products.
- **No checkout**: We do not process payments.
- **No preferences**: We show raw data neutrally.

## Tech Stack

- **Backend**: Python (FastAPI), calculating decision logic.
- **Frontend**: React (TypeScript) + Vite, with minimal Vanilla CSS.
- **Data**: Mocked for MVP to demonstrate the decision engine.

## Usage

1. **Search**: Enter a product (e.g., "milk", "bread", "coke").
2. **Select**: Choose from the matching results.
3. **Decide**: View the "Recommendation" badge and confidence score.
4. **Compare**: Check prices across platforms and click "Open" to purchase on the respective app.

## Running Locally

1. **Backend**:
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
