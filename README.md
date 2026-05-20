# 📸 Snapshots — Remote Application (Database)

The **Snapshots** microfrontend is part of the **Database** application group.  
It is built with [React](https://react.dev/) and [Rsbuild](https://modernjs.dev/rsbuild) using [Module Federation](https://module-federation.io/).

This module integrates into the **Chrome Host application** and provides UI and functionality for managing database snapshots and restoring instance data.

---

## 🚀 Overview

The **Snapshots App** provides user-facing functionality for managing database snapshots, viewing snapshot details, and restoring instance data from snapshots.  
It consumes shared components, hooks, and utilities exposed by the **Chrome Host Application**.

### 🔧 Features
- 📸 **Snapshot Management** — view and manage database snapshots for your instances
- 📊 **Snapshot Details** — view comprehensive snapshot information including name, associated instance, type, and creation time
- 🔄 **Snapshot Restoration** — restore database instance data from available snapshots
- 🔍 **Search & Filter** — search snapshots by keyword to quickly find specific snapshots
- 📈 **Sorting** — sort snapshots by name and other columns for better organization
- 🔗 **Shared UI and logic** imported from the Host app
- 🧩 **Microfrontend integration** using Module Federation

---

## 🧱 Tech Stack

| Category | Technology |
|-----------|-------------|
| Framework | [React 18+](https://react.dev/) |
| Bundler | [Rsbuild](https://modernjs.dev/rsbuild) |
| Microfrontends | [Module Federation](https://module-federation.io/) |
| UI Library | [shadcn/ui](https://ui.shadcn.com/) *(imported from Host)* |
| Forms | [react-hook-form](https://react-hook-form.com/) *(via Host hooks)* |
| Validation | [Zod](https://zod.dev/) *(via Host hooks)* |
| Data Fetching | Custom API utilities *(via Host)* |
| Global State | [Redux](https://redux.js.org/) *(via Host store)* |
| Internationalization | [react-i18next](https://react.i18next.com/) |

---

## ⚠️ Important Note

> **This remote application cannot run independently.**  
> It must always be loaded and executed within the **Chrome Host application** context.  
> The Host provides authentication, global routing, shared UI components, and state management — all of which are required for Snapshots to function properly.

---

## ⚙️ Installation & Local Development

### 1. Clone the repository

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

Before starting the app, you need to create a local environment file.
Copy the example file:

```bash
cp .env.example .env.local
```
Open .env.local and provide valid values for all keys (API endpoints, etc.).

### 4. Start the development server
```bash
npm run dev
```

The app will be available at:
http://localhost:8039
