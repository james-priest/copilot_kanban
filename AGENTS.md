# Kanban Project

## Business Requirements

- An MVP of a Kanban style Project Management application as a web app
- The web app should only have 1 board
- The board has fixed 5 columns that can be renamed
- Each card has a title and details only
- Drag and drop interface to move cards between columns
- Add a new card to a column; delete an existing card
- No more functionality: no archive, no search/filter. Keep it simple.
- The priority is a slick, professional, gorgeous UI/UX with very simple features
- The app should open with dummy data populated for the single board

## Technical Details

- Implemented as a modern NextJS app, client rendered
- The NextJS app should be created in a subdirectory `frontend`
- No persistence
- No user management for the MVP
- Use popular libraries
- As simple as possible but with an elegant UI

## Color Scheme

- Accent Yellow: `#ecad0a` - accent lines, highlights
- Blue Primary: `#209dd7` - links, key sections
- Purple Secondary: `#753991` - submit buttons, important actions
- Dark Navy: `#032147` - main headings
- Gray Text: `#888888` - supporting text, labels

## Strategy

1. Write plan with success criteria for each phase to be checked off. Include project scaffolding, including .gitignore, and rigorous unit testing.
2. Execute the plan ensuring all critiera are met
3. Carry out extensive integration testing with Playwright or similar, fixing defects
4. Only complete when the MVP is finished and tested, with the server running and ready for the user

## Coding standards

1. Use latest versions of libraries and idiomatic approaches as of today
2. Keep it simple - NEVER over-engineer, ALWAYS simplify, NO unnecessary defensive programming. No extra features - focus on simplicity.
3. Be concise. Keep README minimal. IMPORTANT: no emojis ever

## Implementation Plan

### Phase 1: Project Scaffolding

- Initialize Next.js project in `frontend/` with TypeScript, App Router, and Tailwind CSS
- Add dependencies: `dnd-kit` (drag-drop), `zustand` (state), `@testing-library/react`, `vitest`, `@playwright/test`
- Create folder structure: `src/components/`, `src/hooks/`, `src/types/`, `src/data/`, `tests/`
- Create `.gitignore` and minimal `README.md`
- Success criteria:
  - ✓ Next.js project created and runs (`npm run dev`)
  - ✓ All dependencies installed
  - ✓ TypeScript compiles without errors

### Phase 2: State Management & Types

- Define TypeScript types: `Card { id, title, details }`, `Column { id, title, cardIds[] }`, `Board { id, columns[] }`
- Create Zustand store with actions: `addCard()`, `deleteCard()`, `renameColumn()`, `moveCard()`
- Create dummy board data with 5 columns (To Do, In Progress, Review, Testing, Done) and 2-3 cards per column
- Success criteria:
  - ✓ Store exports all required actions
  - ✓ Dummy data loads correctly
  - ✓ Store mutations are immutable and testable

### Phase 3: Core Components (Non-Interactive)

- Create `Card` component: display title (navy), details (gray), delete button
- Create `Column` component: title, cards list, rename button, add card button
- Create `Board` component: 5-column grid layout using Tailwind
- Create `ColumnHeader` component: title with rename toggle and accent line
- Apply color scheme consistently
- Success criteria:
  - ✓ All components render without errors
  - ✓ Color scheme applied (yellow accents, blue primary, purple buttons, navy headings, gray text)
  - ✓ Visual hierarchy clear and professional

### Phase 4: Drag-and-Drop Integration

- Set up `dnd-kit` with `DndContext` and `SortableContext` in Board component
- Add `useDroppable` to Column for drop targets with hover feedback
- Add `useDraggable` to Card with visual grab feedback
- Implement `moveCard` action triggering on drop completion
- Success criteria:
  - ✓ Cards are draggable with visual feedback
  - ✓ Columns are drop targets with visual feedback
  - ✓ Cards move between columns and reorder within columns
  - ✓ State persists correctly after drop

### Phase 5: Add/Delete/Rename Interactions

- Implement "Add Card" inline form in column footer (title required, details optional)
- Implement Delete button with confirmation dialog
- Implement "Rename Column" with inline edit mode (edit on click, save on blur or Enter)
- All mutations call corresponding store actions
- Success criteria:
  - ✓ Add card form functional
  - ✓ Delete card with confirmation works
  - ✓ Rename column inline edit works
  - ✓ All mutations reflect in state immediately

### Phase 6: Styling & Polish

- Configure Tailwind with custom color tokens for the brand palette
- Add hover states and transitions for buttons, cards, and titles
- Add smooth drag animations (dnd-kit provides most)
- Ensure responsive design (grid wraps on tablet, readable on mobile)
- Success criteria:
  - ✓ Professional appearance with no rough edges
  - ✓ Smooth interactions and micro-interactions
  - ✓ Readable on desktop/tablet/mobile

### Phase 7: Unit Testing

- Write tests for each component: `Card.test.tsx`, `Column.test.tsx`, `ColumnHeader.test.tsx`
- Write tests for store: `useBoard.test.ts` (all actions)
- Cover renders, user interactions, state changes, edge cases
- Target 80%+ coverage
- Success criteria:
  - ✓ All tests pass (`npm run test`)
  - ✓ Coverage ≥80%
  - ✓ Critical paths covered (add, delete, move, rename)

### Phase 8: Integration Testing with Playwright

- Create `tests/e2e/board.spec.ts` with full user flow scenarios
- Test: app loads with data, drag cards, add/delete cards, rename columns, multiple interactions
- Success criteria:
  - ✓ All e2e tests pass
  - ✓ No console errors during tests
  - ✓ App runs cleanly

### Phase 9: Final Polish & Documentation

- Update `README.md`: setup, features, tech stack, test commands (concise, no emojis)
- Verify TypeScript strict mode passes, ESLint clean, no warnings
- Manual testing of all features
- Verify color scheme matches spec
- Success criteria:
  - ✓ README complete and clear
  - ✓ No TypeScript/ESLint errors
  - ✓ App runs cleanly, all features work
  - ✓ Commit-ready with .gitignore

### Key Files to Create

- `frontend/package.json`, `tsconfig.json`, `tailwind.config.ts`, `.gitignore`
- `frontend/src/types/index.ts`, `src/hooks/useBoard.ts`, `src/data/dummyBoard.ts`
- `frontend/src/components/Board.tsx`, `Column.tsx`, `Card.tsx`, `ColumnHeader.tsx`
- `frontend/src/app/page.tsx`
- `frontend/tests/unit/useBoard.test.ts`, `Card.test.tsx`
- `frontend/tests/e2e/board.spec.ts`
- `frontend/README.md`

### Key Decisions

- **dnd-kit** for drag-drop: Modern, headless, better TypeScript support than alternatives
- **Zustand** for state: Minimal boilerplate, testable, ideal for this scope
- **Inline form** for add card: Simpler UX than modal
- **Confirmation dialog** for delete: Prevents accidents without being heavy-handed
- **Unit + E2E tests**: Unit tests first for fast feedback, E2E for critical flows

### Scope Boundaries

**Included:** Single board, 5 fixed renamable columns, card CRUD, drag-drop, dummy data, responsive Tailwind styling with provided color scheme, unit and integration tests, documentation

**Excluded (Deliberately):** Persistence, user authentication, column add/delete, search/filter/archive, dark mode, backend API, multi-board support

### Final Verification Checklist

1. Setup: `npm install`, `npm run build`, `npm run dev` all work
2. Features: Dummy board loads, drag-drop works, add/delete/rename functional, color scheme matches
3. Testing: `npm run test` (≥80% coverage) and `npx playwright test` pass
4. Quality: `npm run lint` passes, no console errors, TypeScript strict mode clean
