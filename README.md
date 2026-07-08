# 🛠️ Resume Forge (RSM Maker)

An interactive, premium, animated resume builder designed to forge elegant and polished professional resumes in minutes.

Developed with passion by **Matti ul Hasnain**.

---

## 🌟 Key Features

- **Dynamic Theme Toggling**: Change the main editor interface seamlessly between three high-fidelity themes:
  - 🌌 **Sleek Dark**: A rich modern workspace.
  - 🏜️ **Premium Desert**: A warm, sophisticated earth-toned canvas.
  - ☀️ **Crisp Light**: A clean, balanced daylight aesthetic.
- **Independent Resume Canvas**: The resume document's styling remains strictly faithful to its selected professional template (e.g., Harvard, Executive, Premium Desert, Modern Clean, Creative, and ATS Friendly layouts) regardless of the editor workspace theme!
- **Interactive Step-by-Step Wizard**: A gorgeous, guided setup flow featuring responsive input fields, direct avatar photography capture, and custom animation curves.
- **Fidelity Export Options**:
  - 🖨️ **Print & Save PDF**: Optimized layout media styling that strips away editor controls automatically when printing or exporting via browser print layout.
  - 📝 **Microsoft Word Export**: Advanced style resolution that translates layout columns into highly compatible Word structures.
  - 💾 **Data Backup & Restore**: Download full resume configuration files as JSON objects and re-import them anytime to pick up right where you left off.
- **Continuous Deployment**: Comes with a fully automated pre-configured GitHub Actions workflow that deploys updates directly to GitHub Pages on every push.

---

## 🚀 Built With

- **Frontend**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Build System**: [Vite 6](https://vite.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/) (Framer Motion)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## ⚙️ Running Locally

### Prerequisites
Make sure you have Node.js (version 18 or above) installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 🤖 Automated GitHub Pages Deployment

Your repository is pre-configured with a GitHub Actions workflow (`.github/workflows/deploy.yml`). 

To activate automatic deployments:
1. Push the codebase to your GitHub repository on `main` or `master` branch.
2. Ensure GitHub Actions are enabled in your repository settings (**Settings** > **Actions** > **General** > **Workflow permissions** set to *Read and write permissions*).
3. The workspace will automatically build and publish your portfolio builder directly to `https://<your-username>.github.io/<your-repo-name>/`.
