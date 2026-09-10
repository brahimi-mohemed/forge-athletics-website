# Forge Athletics

A modern, responsive fitness gym website built with React.

Forge Athletics is a fictional premium fitness gym focused on strength training, personal training, group classes, open gym access, and nutrition coaching. The project was designed and developed as a complete business website, with a focus on modern UI, responsive design, reusable React components, dynamic pages, and functional user flows.

## Live Demo

https://forge-athletics-gym.vercel.app/

## Screenshots

<img width="417.5" height="605.5" alt="tablet1" src="https://github.com/user-attachments/assets/7bbe8077-af8a-4a2e-99d9-b7f428c867a1" />
<img width="417.5" height="605.5" alt="tablet2" src="https://github.com/user-attachments/assets/f6053655-be2f-42d6-81f5-fbe49ef0e333" />
<img width="417.5" height="605.5" alt="tablet3" src="https://github.com/user-attachments/assets/daef0e61-3fd2-46e7-922b-c606aa480710" />

<img width="302.25" height="656.25" alt="mobile3" src="https://github.com/user-attachments/assets/fc9cc4ef-7784-4ab0-8a6a-63fc10a02f0e" />
<img width="302.25" height="656.25" alt="mobile2" src="https://github.com/user-attachments/assets/0e732c74-3598-42c5-bcc4-df6942d77473" />
<img width="302.25" height="656.25" alt="mobile" src="https://github.com/user-attachments/assets/b70b4413-a8b5-4ff5-896a-dfb0dd5f3167" />

<img width="640" height="475.5" alt="desktop" src="https://github.com/user-attachments/assets/c4810943-dcd1-4caf-af37-00aa07c056eb" />
<img width="640" height="475.5" alt="desktop2" src="https://github.com/user-attachments/assets/9f196dc3-1eaf-4bb4-a1a4-66a8827bbe44" />
<img width="640" height="475.5" alt="desktop3" src="https://github.com/user-attachments/assets/03dba343-6b42-4ac0-83ed-3450ca20e14f" />

## Features

* Responsive design for desktop, tablet, and mobile
* Multi-page navigation with React Router
* Dynamic program pages using URL parameters
* Membership plans with dedicated signup flows
* Drop-in booking request
* Free trial request
* General contact/question form
* Client-side form validation
* Form loading and success states
* Responsive weekly class schedule
* Reusable components and data-driven content
* SEO-friendly page titles and metadata
* Custom favicon and Open Graph metadata
* Production deployment with Vercel

## Pages

### Home

Introduces Forge Athletics, its programs, memberships, approach, and main calls to action.

### Our Story

Presents the gym's mission, story, values, and brand philosophy.

### Our Team

Introduces Forge's trainers and explains the gym's training approach.

### Schedule

Displays the weekly class schedule with a responsive layout that adapts for smaller screens.

### Programs

Dynamic program pages for:

* Open Gym
* Personal Training
* Group Classes
* Nutrition Coaching

Each program uses a shared page structure while displaying program-specific content.

### Memberships

Displays the available membership plans and allows users to begin a membership request.

### Contact

A dynamic contact page that renders a different form depending on the requested action:

* Membership request
* Drop-in request
* Free trial request
* General question

## User Flows

The website includes several user-focused conversion paths.

### Membership

```text
Membership Plan
      ↓
Get Started
      ↓
Membership Form
      ↓
Validation
      ↓
Submission
      ↓
Success
```

### Drop-In

```text
Drop-In CTA
      ↓
Drop-In Form
      ↓
Select Date & Time
      ↓
Validation
      ↓
Submission
      ↓
Success
```

### Free Trial

```text
Free Trial CTA
      ↓
Free Trial Form
      ↓
Validation
      ↓
Submission
      ↓
Success
```

### General Contact

```text
Contact CTA
      ↓
Question Form
      ↓
Validation
      ↓
Submission
      ↓
Success
```

## Tech Stack

* React
* React Router
* JavaScript
* HTML5
* CSS3
* CSS Modules
* Vite
* Git & GitHub
* Vercel

## Project Structure

```text
src/
├── Components/
├── Pages/
├── Styles/
├── assets/
├── App.jsx
├── main.jsx
└── index.css
```

The project uses reusable React components and CSS Modules for page- and component-specific styling, while global styles are kept in `index.css`.

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

Clone the repository:

```bash
git clone https://github.com/brahimi-mohemed/forge-athletics-website.git
```

Navigate into the project:

```bash
cd forge-athletics
```

Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

The project is deployed using Vercel.

The repository is connected to Vercel so new commits pushed to the main branch can trigger a new deployment automatically.

A `vercel.json` rewrite is included to ensure React Router routes work correctly when directly accessed or refreshed.

## Notes

Forge Athletics is a fictional business created for portfolio and development purposes.

The form submission flows currently demonstrate the frontend experience, including validation, loading, and success states. They do not process real payments or create real bookings.

## What I Practiced

This project helped me practice building a complete React business website rather than an isolated application.

Key areas included:

* Component-based architecture
* React Router
* Dynamic routes and URL parameters
* Controlled forms
* Form validation
* Conditional rendering
* Responsive layouts
* Data-driven UI
* CSS Modules
* Reusable components
* Production builds
* Git/GitHub workflow
* Vercel deployment
* Basic SEO and metadata
