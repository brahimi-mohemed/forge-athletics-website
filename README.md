# Forge Athletics

A modern, responsive fitness gym website built with React.

Forge Athletics is a fictional premium fitness gym focused on strength training, personal training, group classes, open gym access, and nutrition coaching. The project was designed and developed as a complete business website, with a focus on modern UI, responsive design, reusable React components, dynamic pages, and functional user flows.

## Live Demo

https://forge-athletics-gym.vercel.app/

## Screenshots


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
git clone (https://github.com/brahimi-mohemed/forge-athletics-website.git)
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
