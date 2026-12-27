The problem
Imagine needing a plumber, electrician, cleaner, or daily-wage worker — while skilled workers nearby are looking for work.

The need exists. The workers exist. But finding and connecting with each other is not always easy.
Our idea
Sehkar Seva aims to bridge this communication gap through a digital platform that brings customers and local service workers together.

Our goal is to make local services more accessible while helping workers discover opportunities.
Features
- Customer and worker experiences — dedicated interfaces for both sides of the platform.
- Worker registration — a guided, multi-step registration experience.
- Service categories — browse different types of local services.
- Multilingual interface — designed with accessibility in mind.
- Emergency assistance — an emergency assistance feature in the interface.
Note: Features shown in the interface may have different levels of implementation. Backend, database, and end-to-end functionality should be verified before treating the platform as production-ready.

Application preview
Add your project screenshots to a folder named screenshots in the repository, then replace the filenames below with the exact image names.
Landing page	Customer home
![Sehkar Seva landing page](screenshots/landing-page.png)	![Sehkar Seva customer home](screenshots/customer-home.png)
Worker registration	Application overview
![Worker registration](screenshots/worker-registration.png)	![Application preview](screenshots/application-preview.png)
Technology
Layer	Technology
Frontend tooling	Vite
Frontend language	TypeScript
Backend runtime	Node.js
Backend implementation	See the backend/ directory
The repository also includes public/, src/, and a backend/ directory.
Run locally
Prerequisites
- Node.js and npm
- Git
1. Clone the repository
git clone https://github.com/BhavyaSimaiya/SEHKAR_SEVA_-SiH-2026-.git
cd SEHKAR_SEVA_-SiH-2026-
2. Install frontend dependencies
npm install
3. Start the frontend
npm run dev
Open the local address printed in your terminal (Vite commonly uses http://localhost:5173).
4. Backend setup
The backend code is in the backend/ directory. Install its dependencies separately:
cd backend
npm install
Check backend/package.json, backend/server.js, and backend/db.js for the required start command, port, database configuration, and environment variables. Configure any required values locally before starting the backend. Do not commit credentials, API keys, or passwords.
The frontend and backend may need additional configuration to communicate with each other. Follow the API base URL and database settings used in the project code.

Project structure
SEHKAR_SEVA_-SiH-2026-/
├── backend/          # Backend server and database code
├── public/           # Static assets
├── src/              # Frontend source code
├── index.html        # Frontend entry HTML
├── package.json      # Frontend scripts and dependencies
├── package-lock.json
└── tsconfig.json     # TypeScript configuration
Our vision
We believe access to work and access to essential services should be simpler. Sehkar Seva is built around the idea of creating a more connected local service ecosystem — one that supports workers and the communities they serve.
Team
Built collaboratively by:
- ZAID ALI
- DEVSHREE PAREEK
- DIVYA CHANGANI
- YASHVI SHAH
- VARTIKA BHADHANI
Replace the placeholders with the correct teammate names and GitHub profile links, if available.
Contributing and feedback
This project was developed as a collaborative build. Suggestions, feedback, and ideas for improvement are welcome. If you find an issue or have an idea, open a GitHub issue in the repository.
Repository
Explore the source code:

SEHKAR SEVA on GitHub
