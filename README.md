# Magma Clone

A replica of the Magma Designer Management System landing page.

## Setup Instructions

### 1. Install Node.js

First, you need Node.js installed. Choose one of these methods:

**Option A - Using Homebrew (recommended for macOS):**
```bash
# Install Homebrew first if you don't have it
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Then install Node.js
brew install node
```

**Option B - Download from website:**
Download and install from https://nodejs.org/

### 2. Install Dependencies

Open Terminal and run:
```bash
cd /Users/moey/magma-clone
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

The app will be available at http://localhost:3000

### 4. Deploy to Vercel (to get your own link)

1. Push this code to GitHub
2. Go to https://vercel.com
3. Import your GitHub repository
4. Vercel will deploy and give you a live URL like `your-project.vercel.app`

## Project Structure

```
magma-clone/
├── app/
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx       # Root HTML layout
│   └── page.tsx         # Main landing page component
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```
