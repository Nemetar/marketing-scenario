# Marketing Scenario Simulator

## 🎯 Goal

This project implements a **visual marketing scenario simulator** where a user can create, edit and simulate workflows with conditional branches.
The exercise was limited to **≈3h**, I spent about **3h30** split into short sessions (7x30min) for better focus.

---

## ⚙️ Tech stack & dependencies

* **Vue 3 + Vite + TypeScript** → fast setup, type safety.
* **Pinia** → simple state management with clear separation of `tasks.store` and `logs.store`.
* **Tailwind CSS + DaisyUI** → rapid prototyping with ready-to-use styled components.
* **Vitest** → unit tests, added after the timed exercise (see below).

---

## 🗂 Task Model

The scenario is based on a **typed `Task` model** (`start`, `sms`, `email`, `custom`, `end`, `onSuccess`, `onFailure`).
Each task has an `id`, a `name`, a `type`, and an optional list of `subTasks`.

**Design decisions:**

* **`onSuccess` / `onFailure` as tasks**: instead of fields inside a task, I modeled them as tasks. This keeps a **single uniform structure** (`subTasks`) where even transitions can have children.
* **`subTasks`**: tasks form a **tree structure**. A task can have multiple children, which can run in parallel. This mirrors the way the flow is displayed.
* **Extensibility**: new task types can be added easily by updating `Task` model, `createTask`, `getTaskIcon`, `getTaskAuthorizedSubtasks`, and `getTaskFormComponent`.
* **`customTasks`**: renamed from `tasks` inside `custom` to make the field strongly tied to its purpose and avoid confusion with the global `subTasks`.

---

## ✅ Features implemented

* Add / edit / delete steps.
* Step types: `start`, `sms`, `email`, `custom`, `end`, `onSuccess`, `onFailure`.
* Simulation rules:

  * `sms` → always success.
  * `email` → 50% success/failure.
  * `custom` → executes all `customTasks` in parallel.
* Conditional navigation: only valid branch (`onSuccess` or `onFailure`) is executed.
* Execution log with status for each task (drawer UI).
* JSON export of the scenario.

---

## ❌ Not implemented (time constraint)

* JSON import.
* Unit tests. Added afterwards, outside the time limit: task creation and branching rules, and the success/failure branches of the simulation.
* Advanced visualization (e.g. Vue Flow, Mermaid).

---

📅 Work timeline

Sep 22, 2025 (≈30min) – Initial repository setup.
👉 [Commit](https://github.com/Nemetar/marketing-scenario/commit/4d28e42b63d01e15945448b88f2cb163c41b4396)

Sep 23, 2025 (≈30min) – Create first TaskNode component.
👉 [Commit](https://github.com/Nemetar/marketing-scenario/commit/07fbe0dfc0cf8e710c085356a8329634ec511bd1)

Sep 24, 2025 (≈30min) – Prepare forms and improve TaskNode component.
👉 [Commit](https://github.com/Nemetar/marketing-scenario/commit/60b1fa9c67641563abb04b20d5d70f14c4f720e0)

Sep 25, 2025 (≈30min) – Improve task form components.
👉 [Commit](https://github.com/Nemetar/marketing-scenario/commit/157d1249e6c6d7abf173545e0f8042e837066322)

Sep 26, 2025 (≈30min) – Prepare logs & simulation, create TaskCard, improve forms.
👉 [Commit](https://github.com/Nemetar/marketing-scenario/commit/a5f1fd4d7d648f99b3ccab51024b31b7fb70fee9)

Sep 27, 2025 (≈1h) 

(≈30min) – Improve simulation, add connecting lines, prepare logs component.
👉 [Commit](https://github.com/Nemetar/marketing-scenario/commit/588b98f6e74c50c3bab4dfc04ecc855ff1501c58)

 (≈30min) – Improve simulation, add logs drawer and FAB (export, run, logs).
👉 [Commit](https://github.com/Nemetar/marketing-scenario/commit/44f69600b954c4d56e29beb3c98aa2e5ec84b483)

Sep 28, 2025 – README.

---

## 🚀 How to run

```bash
pnpm install
pnpm dev
```

Build:

```bash
pnpm build
```

Tests:

```bash
pnpm test:unit
```

---

## 📝 Conclusion

I prioritized **core functionality and clarity**: editing steps, conditional simulation, logs, JSON export.
The code is **clean and extensible** — new step types or features can be added without refactoring the core.

With more time, I would add:

* JSON import,
* a richer visualization with a graph library.
