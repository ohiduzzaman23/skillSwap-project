# SkillSwap - A Local Skill Exchange Platform

## Purpose

SkillSwap is a single-page application for offering, learning, and trading skills locally.

## Live Demo

Live URL: https://your-live-url.netlify.app

## Key Features

- Firebase Authentication (Email/Password + Google)
- Protected Skill Details page with booking form
- Responsive UI for mobile/tablet/desktop
- Hero slider using Swiper
- Animations using AOS / Framer Motion
- Toast notifications with react-hot-toast

## Tech Stack

React, Vite, Firebase, React Router, Swiper, AOS, react-hot-toast

## Setup

1. Clone repo
2. Create `.env.local` with your Firebase keys (see example)
3. `npm install`
4. `npm run dev`

## Deploy

- Recommended: Netlify / Firebase Hosting / Surge
- Ensure you add the deployed domain to Firebase Authorized Domains.

## Notes

- Password requirements: >=6 chars, at least one uppercase and one lowercase.
- Protected routes redirect to login and then back to intended page.
