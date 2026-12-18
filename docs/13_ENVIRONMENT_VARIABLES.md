# FoodSave — Environment Variables

## 1. Purpose

This document defines how FoodSave manages environment variables and application configuration.

Environment variables are used to configure the application without hardcoding environment-specific values or exposing sensitive credentials.

This document covers local development and planned production environments.

## 2. Environment Configuration

FoodSave will use separate configuration for:

- Local development.
- Testing.
- Production.

Each environment may require different database connections, URLs, credentials, and service configuration.

Never reuse production secrets in local development or testing.

## 3. Environment Files

The project will use environment files where appropriate.

Planned files:

```text
FoodSave/
├── client/
│   ├── .env
│   └── .env.example
│
└── server/
    ├── .env
    └── .env.example