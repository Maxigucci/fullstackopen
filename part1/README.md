# Full Stack Open: Part 1

Exercises for Part 1 (Introduction to React) of the [Full Stack Open](https://fullstackopen.com/en/part1) course by the University of Helsinki.

## Exercises

| Exercises | App | Folder |
|-----------|-----|--------|
| 1.1 - 1.5 | Course information | `courseinfo` |
| 1.6 - 1.11 | Unicafe | `unicafe` |
| 1.12 - 1.14 | Anecdotes | `anecdotes` |
| 2.1 - 2.5 | Course information (continued) | `courseinfo` |

## Note on part 2

Exercises 2.1 - 2.5 continue the part 1 course information app, so they were
completed in `courseinfo` instead of a separate `part2` folder. The phonebook
(2.6 onward) is a new app and lives in `part2`.

## Running an app

```bash
cd <folder>
npm install
npm run dev
```

## What I learned

- Components should be defined outside other components. Defining them
  inside `App` creates a new component on every render, which makes React
  treat them as different components each time and discard their state.