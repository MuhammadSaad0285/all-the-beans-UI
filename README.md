All The Beans — Frontend (Angular)

Frontend UI for All The Beans: browse coffee beans, view details, filter/search, and place orders (cart + checkout flow).

TECH STACK
- Angular (standalone components)
- TypeScript + RxJS
- Angular HttpClient
- SCSS

PREREQUISITES
- Node.js (LTS recommended)
- Angular CLI (optional — you can also run via npx)

SETUP
1) Install dependencies:
   npm install

2) Run the app:
   ng serve

3) Open in browser:
   http://localhost:4200/

BACKEND API CONFIGURATION
Set your API base URL in:
- src/environments/environment.ts

Example:
export const environment = {
  apiBaseUrl: "https://localhost:5001"
};

Swagger (for verification):
https://localhost:5001/swagger

MAIN FEATURES
- Beans list (grid UI)
- Client-side filters: Name, Colour, Country
- Pagination
- Bean of the Day
- Bean details page
- Cart + order flow 

USEFUL COMMANDS
Build:
ng build

Unit tests:
ng test

PROJECT STRUCTURE (HIGH-LEVEL)
- src/app/core/     -> API services, interceptors, utilities
- src/app/features/ -> feature pages (beans, orders)
- src/app/shared/   -> shared models/components

