# VolMy

VolMy is an Angular single-page application for volunteer fundraising and donor management. It includes public fundraising and product views and an administrative area for managing fundraisings and donors.

## Run locally

Install Node.js and npm, then install the project dependencies and start the development server:

```sh
npm install
npm start
```

Open [http://localhost:4200/](http://localhost:4200/). The administrative area is available at [http://localhost:4200/admin](http://localhost:4200/admin).

The application calls local REST APIs at `http://localhost:8080/fundraisings` and `http://localhost:8080/donors`. Start compatible backend services to use API-backed features. These URLs are currently defined in the shared fundraising and donor services.

## Build and test

```sh
npm run build
npm test
```

The production build is written to `dist/vol-my`. Tests run with Karma and Jasmine.

## Project structure

- `src/app/client/` — public-facing views.
- `src/app/admin/` — administrative workflows.
- `src/app/shared/` — shared services and types.
