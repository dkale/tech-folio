# React Interview Preparation

## Table of Contents

- [1. React Core - Must Know](#react-core-must-know)
- [2. React Rendering & Mental Model - Extremely Important](#react-rendering-mental-model)
- [3. Hooks - Deep Knowledge](#hooks-deep-knowledge)
- [4. State Management](#state-management)
- [5. Data Fetching & Server State](#data-fetching-server-state)
- [6. Routing & Application Architecture](#routing-application-architecture)
- [7. Performance](#performance)
- [8. Modern React](#modern-react)
    - [React 18/19 concepts](#react-18-19-concepts)
- [Popular React Workflows](#popular-react-workflows)
- [TypeScript + React](#typescript-react)
- [Forms](#forms)
    - [React Hook Form](#react-hook-form)
    - [Zod](#zod)
- [Testing](#testing)
    - [React Testing Library](#react-testing-library)
- [Next.js](#nextjs)
- [Angular to React: Your Biggest Conceptual Shift](#angular-to-react-conceptual-shift)
    - [One warning](#one-warning)
- [What I'd Expect You to Be Able to Build](#expect-you-to-build)
    - [Enterprise Asset Portfolio Application](#enterprise-asset-portfolio-application)
- [Your Interview Preparation Checklist](#interview-preparation-checklist)
    - [Level 1 - React fundamentals](#level-1-react-fundamentals)
    - [Level 2 - React internals](#level-2-react-internals)
    - [Level 3 - Production React](#level-3-production-react)
    - [Level 4 - Modern React ecosystem](#level-4-modern-react-ecosystem)
- [The most important part for you](#most-important-part)

Given your **10+ years of frontend experience and strong Angular background**, I would not prepare for React as a beginner. For this requirement—

> **“Outstanding knowledge of ReactJS, its core principles, and popular workflows”**

—you should aim to demonstrate that you understand **why React works the way it does**, not just that you can write JSX.

I’d prepare across these **8 areas**, with the first 5 being the most important.

<a id="react-core-must-know"></a>
## 1. React Core — Must Know

You should be able to explain and code these without hesitation:

- JSX
- Components — functional components
- Props
- State
- `useState`
- `useEffect`
- `useRef`
- `useMemo`
- `useCallback`
- `useContext`
- `useReducer`
- Custom hooks
- Controlled vs uncontrolled components
- Conditional rendering
- Lists and keys
- Component composition
- Children / `props.children`
- Event handling
- Forms

**Especially understand:**

```text
Props → State → Render → User interaction → State update → Re-render
```

You should be able to explain exactly **what causes a component to render and what doesn't**.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="react-rendering-mental-model"></a>
## 2. React Rendering & Mental Model — Extremely Important

This is where you can differentiate yourself from someone who merely knows React syntax.

Understand:

- Render phase vs commit phase
- Reconciliation
- Virtual DOM
- Fiber
- Component re-rendering
- Referential equality
- Immutability
- State batching
- State update queue
- Why React needs `key`
- Why mutating state is problematic
- Parent/child rendering
- Component lifecycle in modern React
- Strict Mode
- Closure behavior in hooks
- Stale closures
- Dependency arrays

For example, you should be able to explain why this is problematic:

```javascript
user.name = "John";
setUser(user);
```

and why this works:

```javascript
setUser({
  ...user,
  name: "John"
});
```

Also understand **why this can be dangerous**:

```javascript
useEffect(() => {
    fetchData();
}, []);
```

and when an empty dependency array is actually appropriate.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="hooks-deep-knowledge"></a>
## 3. Hooks — Deep Knowledge

Don't just memorize the APIs.

Know **when and why** to use each.

| Hook | What you should understand |
|---|---|
| `useState` | State and functional updates |
| `useEffect` | Synchronizing with external systems |
| `useRef` | Mutable values / DOM references |
| `useMemo` | Memoizing expensive calculations |
| `useCallback` | Stable function references |
| `useContext` | Sharing contextual data |
| `useReducer` | Complex state transitions |
| Custom hooks | Reusable stateful logic |

A particularly important interview topic:

> **When should you NOT use `useEffect`?**

Modern React development puts significant emphasis on avoiding unnecessary effects.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="state-management"></a>
## 4. State Management

Understand React's built-in state management first:

```text
Local state
    ↓
Lifting state up
    ↓
Context
    ↓
useReducer
    ↓
External state management
```

Then learn at least one modern state-management ecosystem well.

I'd recommend:

- **Redux Toolkit**
- React-Redux
- Selectors
- Async actions
- Middleware
- Normalized state
- RTK Query

Also be aware of:

- Zustand
- Jotai
- MobX

You don't necessarily need deep knowledge of all of them.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="data-fetching-server-state"></a>
## 5. Data Fetching & Server State

This is increasingly important in modern React applications.

Learn:

- `fetch`
- Axios
- Loading/error/success states
- Abort/cancellation
- Request caching
- Pagination
- Infinite scrolling
- Optimistic updates
- Mutations
- Cache invalidation
- Server state vs client state

Then learn **TanStack Query (React Query)**.

Understand concepts such as:

```text
Query
Mutation
Query key
Cache
Stale time
Garbage collection
Invalidation
Prefetching
Optimistic update
```

This is a very useful distinction to understand:

> **Redux is primarily about client/application state. TanStack Query is primarily about server state.**

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="routing-application-architecture"></a>
## 6. Routing & Application Architecture

Learn **React Router** thoroughly.

Topics:

- Routes
- Nested routes
- Route parameters
- Query parameters
- Navigation
- Protected routes
- Layout routes
- Lazy routes
- Error routes
- 404 handling

Then learn how you would structure a large application.

For example:

```text
src/
├── components/
├── features/
│   ├── customers/
│   ├── orders/
│   └── products/
├── hooks/
├── services/
├── routes/
├── store/
├── pages/
├── utils/
└── types/
```

You should be able to discuss **feature-based architecture vs component-based architecture**.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="performance"></a>
## 7. Performance

For an **"outstanding knowledge"** requirement, this is important.

Know:

- React.memo
- `useMemo`
- `useCallback`
- Code splitting
- `lazy`
- `Suspense`
- Dynamic imports
- Virtualization
- Bundle size
- Tree shaking
- Avoiding unnecessary renders
- Stable references
- Profiling

And, critically:

> **Don't blindly use `useMemo` and `useCallback`.**

Be able to explain **when memoization actually helps and when it adds unnecessary complexity.**

Learn to use the **React DevTools Profiler**.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="modern-react"></a>
## 8. Modern React

Since you're preparing for a current React role, don't stop at React 16/17-era knowledge.

Learn the modern React ecosystem, particularly:

<a id="react-18-19-concepts"></a>
### React 18/19 concepts

- Concurrent rendering
- Automatic batching
- Transitions
- `startTransition`
- `useTransition`
- `useDeferredValue`
- Suspense
- Error boundaries
- Streaming
- Server Components
- Server Actions / Actions
- `useOptimistic`
- `useActionState`
- `use`
- Form actions

You don't need to memorize every API, but you should understand **the problems these features solve**.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="popular-react-workflows"></a>
## Popular React Workflows

The phrase **"popular workflows"** in the job description is worth paying attention to.

They may expect familiarity with how modern React teams actually build applications.

I'd cover this workflow:

```text
React
 ↓
TypeScript
 ↓
React Router
 ↓
TanStack Query
 ↓
Redux Toolkit / Zustand
 ↓
React Hook Form
 ↓
Zod
 ↓
Vitest / Jest
 ↓
React Testing Library
 ↓
ESLint
 ↓
Prettier
 ↓
Vite / Next.js
 ↓
CI/CD
```

You don't need to master every tool, but you should understand where each fits.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="typescript-react"></a>
## TypeScript + React

Given your enterprise development background, **TypeScript is essential**.

Learn:

```typescript
interface User {
    id: number;
    name: string;
}
```

Props:

```typescript
interface UserCardProps {
    user: User;
    onSelect: (id: number) => void;
}

function UserCard({ user, onSelect }: UserCardProps) {
    ...
}
```

Also cover:

- Generics
- Union types
- Discriminated unions
- Utility types
- `React.ComponentProps`
- `ReactNode`
- `React.FC` and why many teams don't use it
- Typing hooks
- Typing event handlers
- API response types
- Generic reusable components

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="forms"></a>
## Forms

For enterprise React applications, learn:

<a id="react-hook-form"></a>
### React Hook Form

Plus:

<a id="zod"></a>
### Zod

Understand:

```text
Form
 ↓
React Hook Form
 ↓
Zod schema
 ↓
Validation
 ↓
API
```

Know:

- Controlled forms
- Validation
- Nested forms
- Dynamic fields
- Error handling
- Async validation
- Form submission
- Reset/default values

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="testing"></a>
## Testing

You should be comfortable with:

<a id="react-testing-library"></a>
### React Testing Library

Understand:

- Component tests
- User interaction
- Queries
- `screen`
- `userEvent`
- Mocking
- Async testing
- API mocking

Also know the distinction:

```text
Unit tests
Integration tests
E2E tests
```

And have basic familiarity with:

- Vitest
- Jest
- Playwright / Cypress

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="nextjs"></a>
## Next.js

If this is a modern React job, I would **definitely learn Next.js basics**.

Especially:

- App Router
- Server Components
- Client Components
- `"use client"`
- Server-side rendering
- Static rendering
- Dynamic rendering
- Route handlers
- Data fetching
- Server Actions
- Middleware
- Caching
- Revalidation

You don't necessarily need to become a Next.js expert unless the job specifically asks for it.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="angular-to-react-conceptual-shift"></a>
## Angular → React: Your Biggest Conceptual Shift

Because you already know Angular, I'd spend particular time on these differences.

| Angular | React |
|---|---|
| Component | Component |
| Template | JSX |
| `@Input()` | Props |
| `@Output()` | Callback props |
| Services | Hooks / modules / services |
| Dependency Injection | No equivalent built-in DI system |
| RxJS | Hooks / async patterns / libraries |
| Signals | React state / external state |
| NgRx | Redux Toolkit |
| Router | React Router |
| `ngOnInit` | Often `useEffect`, but **not equivalent** |
| `ngOnDestroy` | Effect cleanup |
| Pipes | Functions / memoization |
| Directives | Composition / components |
| Angular forms | React Hook Form |
| Interceptors | Axios/fetch wrappers/middleware |
| HTTP Client | fetch/Axios |
| Modules | ES modules |
| Change detection | React rendering/reconciliation |

<a id="one-warning"></a>
### One warning

Don't learn React by mentally translating everything into Angular.

For example:

> `useEffect = ngOnInit`

is **not** a good mental model.

A better mental model is:

> **`useEffect` is primarily for synchronizing React with something outside React.**

That distinction comes up frequently in senior-level interviews.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="expect-you-to-build"></a>
## What I'd Expect You to Be Able to Build

To genuinely demonstrate "outstanding knowledge", build one reasonably complex application.

For example:

<a id="enterprise-asset-portfolio-application"></a>
### Enterprise Asset Portfolio Application

```text
React + TypeScript
        │
        ├── React Router
        │
        ├── TanStack Query
        │
        ├── Redux Toolkit
        │
        ├── React Hook Form
        │
        ├── Zod
        │
        ├── REST API
        │
        ├── Authentication
        │
        ├── Role-based authorization
        │
        ├── Data grid
        │
        ├── Filtering/sorting/pagination
        │
        ├── Optimistic updates
        │
        ├── Error handling
        │
        ├── Lazy loading
        │
        ├── Unit/integration tests
        │
        └── Docker + CI/CD
```

That would give you practical exposure to almost everything relevant to a senior React position.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="interview-preparation-checklist"></a>
## Your Interview Preparation Checklist

I'd divide your preparation into four levels:

<a id="level-1-react-fundamentals"></a>
### Level 1 — React fundamentals

- [ ] JSX
- [ ] Components
- [ ] Props
- [ ] State
- [ ] Events
- [ ] Lists
- [ ] Keys
- [ ] Forms
- [ ] Conditional rendering
- [ ] Composition

<a id="level-2-react-internals"></a>
### Level 2 — React internals

- [ ] Rendering
- [ ] Reconciliation
- [ ] Fiber
- [ ] Hooks
- [ ] Closures
- [ ] Effects
- [ ] Dependencies
- [ ] State batching
- [ ] Immutability
- [ ] Referential equality
- [ ] Memoization
- [ ] Strict Mode

<a id="level-3-production-react"></a>
### Level 3 — Production React

- [ ] TypeScript
- [ ] React Router
- [ ] Redux Toolkit
- [ ] TanStack Query
- [ ] React Hook Form
- [ ] Zod
- [ ] Error handling
- [ ] Authentication
- [ ] Authorization
- [ ] Testing
- [ ] Performance
- [ ] Code splitting
- [ ] Accessibility
- [ ] Security

<a id="level-4-modern-react-ecosystem"></a>
### Level 4 — Modern React ecosystem

- [ ] Suspense
- [ ] Transitions
- [ ] Concurrent rendering
- [ ] Server Components
- [ ] Actions
- [ ] `use`
- [ ] Optimistic UI
- [ ] Next.js
- [ ] Vite
- [ ] Modern build/deployment workflow

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="most-important-part"></a>
## The most important part for you

Since you're already an experienced Angular developer, **don't spend 80% of your preparation learning JSX and `useState`**.

I'd roughly allocate your time like this:

```text
React fundamentals          15%
React mental model           20%
Hooks                        20%
State + server state         15%
Architecture                 10%
Performance                  10%
Testing + tooling             5%
Next.js / modern React        5%
```

And I would specifically prepare for **senior-level questions** such as:

- Why does React re-render?
- What exactly happens after `setState()`?
- Why are keys important?
- Why shouldn't state be mutated?
- When should you use `useEffect`?
- Why does an effect run twice in Strict Mode?
- What is a stale closure?
- `useMemo` vs `useCallback`?
- Context vs Redux?
- Redux vs TanStack Query?
- How would you architect a large React application?
- How would you optimize a slow React application?
- How would you handle authentication?
- How would you prevent unnecessary API calls?
- How do you handle race conditions in data fetching?
- How does Suspense work?
- Server Components vs Client Components?
- How would you migrate a large Angular application/team to React?

**Given your background, this is exactly the level I would target rather than a generic "learn React" curriculum.**

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>