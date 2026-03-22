# 🏢 Employee Onboarding Portal (HR Micro-frontend)

This is a modern, standalone-based **Angular 20** application designed for high-performance employee registration. [cite_start]It is built as a **federated micro-frontend**, allowing it to be integrated into a larger HR ecosystem via Module Federation[cite: 4, 5].

## 🚀 Key Features
* [cite_start]**Standalone Components**: Built using the modern `bootstrapApplication` approach for a modular, lightweight footprint[cite: 6, 9].
* [cite_start]**Zoneless Change Detection**: Leverages Angular's latest performance optimizations for faster rendering and reduced overhead[cite: 6, 9].
* [cite_start]**Reactive Forms**: Implements complex, nested forms with custom validation to ensure data integrity during employee registration[cite: 7, 9].
* [cite_start]**Micro-frontend Ready**: Configured with Webpack Module Federation to expose components for external consumption as a remote module[cite: 4, 8].
* [cite_start]**Strict Type Safety**: Utilizes full TypeScript strict mode and Angular strictness to catch errors during development[cite: 8, 9].

## 🛠️ Architecture & Data Flow
The application follows a structured, production-ready layered architecture:
1.  [cite_start]**Entry Point**: `main.ts` bootstraps the `AppComponent` using a centralized `appConfig`[cite: 6].
2.  [cite_start]**Services**: A singleton `EmployeeService` manages all API communication using RxJS Observables[cite: 7, 8].
3.  [cite_start]**Routing**: Features lazy-loaded routing to optimize initial load times and bundle sizes[cite: 6, 9].
4.  [cite_start]**Models**: Strongly-typed interfaces for `Employee`, `EmploymentDetails`, and generic `ApiResponse<T>`[cite: 7, 8].

## 📦 Tech Stack
* [cite_start]**Framework**: Angular 20 (Standalone Architecture)[cite: 4, 9].
* [cite_start]**Build Tool**: Webpack with `ngx-build-plus` for Module Federation support[cite: 8].
* [cite_start]**Styling**: Sass (SCSS) for scalable and maintainable styles[cite: 8].
* [cite_start]**State Management**: RxJS Observables for asynchronous data handling[cite: 9].

## 🔧 Development
* [cite_start]**Environment**: API endpoints are managed via environment-specific configuration files[cite: 7].
* [cite_start]**Port**: Designed to run on a specific port (e.g., 4201) to avoid conflicts in a micro-frontend setup[cite: 8].
