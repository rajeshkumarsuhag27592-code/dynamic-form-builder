# Dynamic Form Builder

## Overview
This project is a dynamic form builder that fetches field configurations from a remote JSON schema API. It allows users to fill out forms with various input types, validates the input, and provides a preview of the submitted data.

## Setup Instructions
1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd dynamic-form-builder
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the development server:**
   ```
   npm run dev
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Architecture Approach
- **Next.js (13+)** is used for server-side rendering and routing.
- **TypeScript** is employed for type safety and better development experience.
- **TailwindCSS** is utilized for styling, allowing for a responsive and modern UI.
- The **Context API** is used for state management, particularly for managing form state and validation logic.
- Components are organized into reusable units, promoting a clean and maintainable codebase.

## Validation Logic Explanation
The custom validation engine handles:
- Required fields: Checks if mandatory fields are filled.
- Min/Max constraints: Validates input length for text fields and numerical ranges for number fields.
- Allowed options: Ensures selected values in dropdowns are valid.
- Inline error messages are displayed for user feedback.

On form submission, if there are invalid fields, the view scrolls to the first invalid field to guide the user.

## Future Improvements
- Implement conditional fields based on user input (e.g., showing additional fields when a specific option is selected).
- Add local storage draft auto-save functionality to preserve user input.
- Write unit tests for validation logic to ensure robustness.
- Enhance UI with smooth animations using Framer Motion.
- Improve accessibility features to support keyboard navigation and screen readers.
- Introduce dark/light theme support for better user experience.