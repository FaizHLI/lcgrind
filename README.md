# lcgrind

NeetCode 150 tracker with spaced repetition. 149 problems across 18 categories.

## Deploy to Vercel

```bash
# 1. Unzip and cd in
cd lcgrind

# 2. Init git repo
git init && git add . && git commit -m "init"

# 3. Push to GitHub
gh repo create lcgrind --public --push --source .

# 4. Deploy
npx vercel
```

Or just connect the GitHub repo in the Vercel dashboard — it auto-detects Vite.

## Run locally

```bash
npm install
npm run dev
```

## How it works

- **Spaced repetition**: Interval doubles on success, halves on failure (1→2→4→8→...→512 days)
- **20-min timer**: If stuck after 20 min, study the solution and reimplement from memory
- **Pattern labels**: Each problem tagged with its core pattern so you learn templates, not just solutions
- **Flashcard review**: Due problems surface as flashcards — recall the pattern, then re-solve
- **Notes**: Write explanations in your own words per problem
- **Progress heatmap**: Visual grid showing mastery across all categories

Data persists in localStorage.
