# FoodSave — Deployment Guide

## 1. Purpose

This document defines the planned deployment architecture and deployment process for FoodSave.

The application will use separate hosting services for the frontend and backend, with MongoDB Atlas providing the cloud database.

Deployment will happen after the application has been developed and tested locally.

## 2. Planned Deployment Architecture

| Component | Planned service | Purpose |
|---|---|---|
| Frontend | Vercel | React application hosting |
| Backend | Railway | Node.js and Express API hosting |
| Database | MongoDB Atlas | Cloud database |
| Source code | GitHub | Version control and deployment source |
| Food images | Cloudinary | Image storage |

These are planned integrations, not all confirmed services.

## 3. Architecture Overview

The planned production architecture:

1. Users access the FoodSave frontend hosted on Vercel.
2. The frontend communicates with the backend API hosted on Railway.
3. The backend connects to MongoDB Atlas.
4. Food images are stored using Cloudinary when that integration is implemented.
5. Source code is maintained in GitHub.

Vercel and Railway are hosting services, not databases.

MongoDB Atlas must be provisioned separately and connected to the backend using a MongoDB connection URI.

## 4. Frontend Deployment — Vercel

Vercel is the planned hosting service for the React + Vite frontend.

Deployment preparation:

- Ensure the frontend builds successfully.
- Configure the production API base URL.
- Configure required frontend environment variables.
- Connect the GitHub repository.
- Configure the correct frontend root directory.
- Configure build and output settings.
- Deploy the application.
- Verify the deployed frontend.

The frontend must communicate with the production backend rather than a local development server.

## 5. Backend Deployment — Railway

Railway is the planned hosting service for the Node.js + Express backend.

Deployment preparation:

- Ensure the backend builds successfully.
- Configure the production start command.
- Configure required environment variables.
- Connect the GitHub repository.
- Configure the backend root directory.
- Configure the required network and application settings.
- Deploy the backend.
- Verify the API health endpoint.

The backend must connect to MongoDB Atlas using its production connection URI.

## 6. Database Deployment — MongoDB Atlas

MongoDB Atlas will provide the cloud database.

Deployment preparation:

- Create and configure the database deployment.
- Configure database access securely.
- Configure network access.
- Create appropriate database credentials.
- Obtain the MongoDB connection URI.
- Store the URI in Railway's backend environment variables.
- Verify that the deployed backend can connect to the database.

Never commit database credentials or connection URIs to GitHub.

## 7. Environment Variables

Production environment variables must be configured through the hosting services.

- Backend variables belong in Railway.
- Frontend variables belong in Vercel.
- Sensitive values must never be exposed through frontend variables.
- Local development credentials must not be reused carelessly in production.

Refer to `13_ENVIRONMENT_VARIABLES.md` for the environment variable specification.

## 8. Deployment Security

Before production deployment:

- Use HTTPS.
- Configure restrictive CORS.
- Configure secure authentication cookies.
- Verify cookie and CSRF protections.
- Configure production secrets.
- Enable appropriate rate limiting.
- Ensure sensitive information is not logged.
- Verify that administrative routes are protected.
- Verify that backend authorization is enforced.
- Confirm that `.env` files are excluded from Git.

## 9. Deployment Verification

After deployment, verify:

### Frontend
- The production website loads.
- Navigation works.
- Pages render correctly.
- API requests reach the production backend.
- No development URLs or secrets are exposed.

### Backend
- The health endpoint responds successfully.
- Authentication endpoints work.
- Validation and error handling work.
- CORS is correctly configured.
- Database connectivity works.
- Protected endpoints enforce authorization.

### Database
- The backend can read and write expected data.
- Database access is restricted.
- Credentials are not exposed.

### Complete application
- Registration and login work.
- Role-based access works.
- Providers can manage food listings.
- Recipients can create reservations.
- Reservation workflows work correctly.
- Important user workflows pass E2E tests.

## 10. Deployment and Release Process

The planned release process:

1. Complete the feature implementation.
2. Run relevant tests.
3. Review security and configuration.
4. Verify the production build locally.
5. Commit and push approved changes to GitHub.
6. Deploy to the appropriate hosting service.
7. Verify the deployed application.
8. Investigate and resolve deployment issues.
9. Document important deployment changes.

## 11. External Service Setup

Before connecting Vercel, Railway, MongoDB Atlas, or any other external service, explain:

- Why the service is needed.
- What it provides.
- Whether it is free or paid.
- Account setup requirements.
- Required credentials.
- Environment variable configuration.
- Connection verification.
- Credential protection.

Do not assume that a planned service has already been connected.

## 12. Deployment Status

All services in this document are part of the planned deployment architecture.

Actual account setup, service configuration, and deployment will be completed during the deployment stage of the roadmap.