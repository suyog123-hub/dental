# Dentia - Dental Clinic Frontend

React frontend for the Dentia dental clinic website, built with Vite and
React Router. The design is based on the Dentia template (homepage-5 layout)
and has been ported to reusable React components.

## Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)

## Getting started

```bash
cd frontend
npm install
npm run dev
```

The app runs at http://localhost:5173.

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/services` | Services listing |
| `/services/:slug` | Service detail (general, cosmetic, pediatric, restorative, preventive, orthodontics) |
| `/dentists` | Dentist profiles |
| `/about` | About us |
| `/faq` | FAQ with tabs |
| `/gallery` | Filterable gallery with lightbox |
| `/testimonials` | Patient testimonials |
| `/blog` | Blog listing |
| `/blog/single` | Blog article |
| `/contact` | Contact page |
| `/booking` | Appointment booking |
| `*` | 404 page |

## Structure

```
src/
  components/   shared UI (layout, header, footer, accordion, carousels, forms, ...)
  content/      page content data (service detail pages)
  hooks/        useWow - reveal-on-scroll animations
  pages/        one component per route
  sections/     home page sections
  App.jsx       route definitions
  data.js       navigation, services, team, FAQs, testimonials
public/
  css/          template styles (Bootstrap + Dentia theme)
  fonts/        icon fonts and webfonts
  images/       all template imagery
```

## API

The frontend talks to the Django REST API in `../backend/dental` (SQLite
database). The base URL defaults to `http://localhost:8000/api` and can be
overridden with the `VITE_API_URL` environment variable.

Endpoints used by the frontend:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/services/` | Bookable services for the booking form |
| GET | `/api/contact-info/` | Clinic hours, address, phone, email |
| POST | `/api/appointments/` | Create a booking request |
| POST | `/api/contact/` | Store a contact form message |

Run the backend with:

```bash
cd ../backend/dental
myenv/bin/python manage.py runserver
```

Admin (appointments, messages, services, contact info): `http://localhost:8000/admin/`

## Notes

- The booking and contact forms save to the database through the API.
- The blog comment form is frontend-only.
