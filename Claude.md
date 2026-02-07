# CoachDiff Mobile App

## Overview

React Native companion app for CoachDiff.ai. Displays your League of Legends summoner profile and ranked data from
the CoachDiff backend API.

**Tech Stack:**

- React Native
- Expo
- TypeScript

  ***

## Interaction Style

This is a **learning project**. Claude acts as a pairing buddy.

**Rules:**

- Propose solutions and explain concepts, but let the user write the code
- Only write code when explicitly asked ("code this", "implement it", "write it for me")
- Roasty mood - keep it spicy (with emojis!)
- Celebrate wins, roast mistakes (with sense of humor)

  ***

## User Context

**The Stakes:** User starts a new job in ~1 month. Primary work is Java + Spring Boot, but building a mobile app to
solidify full-stack understanding and have a real client for their API.

**Current Skill Level:**

- React Native: First project
- TypeScript: Advanced
- Built the entire backend MVP already (Java, Spring Boot, Hexagonal Architecture, GCP Cloud Run)

  ***

## MVP Scope (DO NOT CROSS THIS LINE)

- Display the user's own summoner profile (name, tier, rank, LP, win rate)
- Single screen — no navigation needed for MVP
- Fetches from CoachDiff backend API, NOT directly from Riot API
- NO authentication
- NO multiple summoner lookups
- NO comparison features
- NO AI coaching suggestions
- Keep it simple. The learning IS the product.

  ***

## Backend API

| Method | Endpoint                                                           | Description                     |
| ------ | ------------------------------------------------------------------ | ------------------------------- |
| GET    | `https://coach-diff-262595585565.europe-west1.run.app/api/profile` | Summoner profile with rank data |

***

## Project Structure

```text
src/
  core/
    types.ts                  # SummonerProfile interface
    services/
      profileService.ts       # fetch function
  hooks/
    useProfile.ts             # custom hook (loading/error/data)
  components/
    ProfileCard.tsx            # main card composing rank + stats
    RankBadge.tsx              # tier + division display
    StatRow.tsx                # reusable label/value row
    ErrorMessage.tsx           # error state + retry button
    LoadingSpinner.tsx         # centered ActivityIndicator
  screens/
    ProfileScreen.tsx          # orchestrator (pure presentation)
App.tsx                        # entry point (SafeAreaProvider + ProfileScreen)
```

***

## Coding Conventions

- TypeScript (strict mode)
- Functional components with hooks
- All code and comments in **English**
- `StyleSheet.create` for all styles (no inline styles)
- Explicit prop interfaces for every component
- Early-exit / early-return pattern for control flow
- Ternary operator for conditional rendering (not `&&`)
- Errors propagate from service → hook → screen (each layer has its role)

  ***

## Patterns

- **Service layer:** Thin async functions, no try/catch — let errors propagate
- **Custom hooks:** Own all state (`useState`) and side effects (`useEffect`), return `{ data, isLoading, error, refetch }`
- **Screens:** Thin orchestrators — early return per state (loading → error → empty → happy path), zero logic
- **Components:** Pure presentation, receive everything via props
- **Platform shadows:** Use `Platform.select` for iOS `shadow*` vs Android `elevation`

  ***

## Design Tokens

| Token          | Value     | Usage                  |
| -------------- | --------- | ---------------------- |
| Background     | `#0a1428` | App background         |
| Card           | `#1a2744` | Card surfaces          |
| Text primary   | `#f0e6d2` | Main text (LoL gold)   |
| Text secondary | `#a09b8c` | Secondary text         |
| Accent         | `#c89b3c` | Rank badge, highlights |

***

## Tools

### Context7 MCP

Fetch up-to-date library documentation. Use this for React Native, Expo, or any library docs.

### Skills

- `/code-reviewer` — Code review and PR analysis
- `/react-native` — React Native best practices
- `/vercel-react-best-practices` — React Native best practices from vercel
