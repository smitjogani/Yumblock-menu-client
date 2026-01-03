# 🍔 YumBlock Client (Frontend)

The **YumBlock Client** is the user interface for the Smart Menu Creator. Built with **Angular** and **Ionic Framework**, it provides a stunning, responsive, and interactive experience for creating and managing menu items.

## 🎨 Key Features

*   **Responsive Grid Layout**: Auto-adjusting card grid (CSS Grid/Flexbox) that looks great on mobile and desktop.
*   **AI Integration Form**: Interface to input dish details and trigger AI generation.
*   **Popover Cart**: A smart "dropdown-style" cart with quantity management (`x2`, `x3`) and price calculation.
*   **Burgundy Theme**: Customized distinct theme (`#900d3d`) used across branding, buttons, and toasts.
*   **Smart Image Handling**: Displays fallback images or mapped Unsplash images automatically.

## 🛠️ Tech Stack

*   **Framework**: Angular 17+
*   **UI Library**: Ionic Framework 8
*   **Styling**: SCSS (Global Variables, Glassmorphism, Responsive Utils)
*   **State Management**: RxJS (BehaviorSubjects for Cart/Menu)

## 🚀 Getting Started

### Prerequisites

*   Node.js (v18+ recommended)
*   NPM
*   Angular CLI (`npm install -g @angular/cli`)

### Installation

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm start
    ```
    *   Opens automatically at `http://localhost:4200`.
    *   Watches for file changes.

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## 📂 Project Structure

*   `src/app/home`: Main landing page with the menu grid and cart logic.
*   `src/app/create-item`: Page for entering dish details and generating AI content.
*   `src/app/services`:
    *   `ai.service.ts`: Handles communication with the backend for text/image generation.
    *   `cart.service.ts`: Manages cart state (adds, removes, totals).
*   `src/theme`: Contains `variables.scss` for the global color palette.
*   `src/global.scss`: Global overrides for Ionic components and custom branded utility classes.

## 🔗 Connection

This client expects the **YumBlock Server** to be running at:
`http://localhost:5000`

If your server is on a different port, update the API URL in `src/app/services/menu.service.ts` and `ai.service.ts`.
