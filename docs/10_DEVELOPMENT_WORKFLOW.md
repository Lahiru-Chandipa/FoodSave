# FoodSave — Development Workflow

## 1. Purpose

This document defines the workflow we will follow when developing every FoodSave feature.

The objective is to make development structured, understandable, verifiable, and maintainable.

We will follow a step-by-step process rather than implementing large features without planning or review.

## 2. Development Process

Every feature must follow these nine stages.

### Stage 1 — Understand

Before implementation:

- Explain the feature and its purpose.
- Explain why the feature is needed.
- Identify the user problem it solves.
- Explain relevant technical concepts.
- Review the related project documentation.

### Stage 2 — Plan

Before writing code:

- Identify the affected modules.
- Identify the files that need to be created or modified.
- Decide the implementation approach.
- Check compatibility with the existing architecture.
- Identify dependencies and potential risks.
- Explain important engineering decisions and trade-offs.

Architecture changes require approval before implementation.

### Stage 3 — Implement

Implementation must be incremental.

Requirements:

- Provide exact file paths.
- Provide complete code when replacing or creating files.
- Keep changes focused on the current task.
- Avoid unnecessary packages.
- Follow established coding standards.
- Avoid unrelated modifications.

### Stage 4 — Understand the Code

Explain important implementation details.

Cover:

- What each important section does.
- How the components interact.
- Why the implementation uses this approach.
- Important security and performance considerations.

The goal is to help the developer understand the implementation rather than blindly copy code.

### Stage 5 — Test

Verify the implementation using relevant tests and commands.

Testing may include:

- Unit tests.
- Integration tests.
- API tests.
- Frontend tests.
- End-to-end tests.
- Manual verification.

Provide exact commands and expected results wherever useful.

### Stage 6 — Correct

If a problem occurs:

- Inspect the actual error.
- Identify the root cause.
- Explain why it happened.
- Apply a focused correction.
- Run the relevant verification again.

Do not blindly try unrelated commands or alternative solutions.

### Stage 7 — Review

Review the implementation for:

- Correctness.
- Security.
- Maintainability.
- Code quality.
- Type safety.
- Performance.
- Resource usage.
- Duplication.
- Architecture consistency.
- Regression risks.

### Stage 8 — Commit

After successful verification:

- Review the changed files.
- Check Git status.
- Use meaningful commit messages.
- Commit related changes together.
- Push changes to GitHub when appropriate.

Do not commit known broken or unverified changes.

### Stage 9 — Document

Update relevant documentation when:

- Architecture changes.
- Product behavior changes.
- API contracts change.
- Database structures change.
- Environment variables change.
- Development decisions change.
- Implementation progress changes.

Keep documentation consistent with the actual implementation.

## 3. Development Rules

The following rules must be followed throughout development:

- Do not skip important steps or assume the developer knows how to execute commands.
- Explain terminal commands before asking the developer to run them.
- Provide exact file paths.
- Provide complete code when code replacement is required.
- Explain what is changing and why.
- Do not introduce unnecessary packages.
- Notify the developer before requiring an external account, database, API, or service connection.
- Provide expected terminal output wherever useful.
- Resolve errors before proceeding when they affect the current task.
- Do not move to the next implementation step until the current step is verified.
- If the developer confirms manual verification, accept that confirmation unless further evidence is genuinely necessary.

## 4. AI Coding Agent Workflow

Every AI coding agent working on FoodSave must:

1. Read the root `AGENTS.md`.
2. Read relevant documentation.
3. Inspect the existing implementation.
4. Explain the proposed implementation plan.
5. Wait for approval before controlled architectural changes.
6. Implement only the approved scope.
7. Follow established coding standards.
8. Explain important technical decisions.
9. Run relevant tests.
10. Report changed files and verification results.
11. Identify known limitations or remaining work.
12. Update relevant documentation.

## 5. Production Quality Requirements

All implementations must aim for production-quality code.

Code should be:

- Clean.
- Readable.
- Maintainable.
- Efficient.
- Modular.
- Reusable.
- Strongly typed.
- Secure.

Avoid:

- Duplicated logic.
- Unnecessary abstractions.
- Overengineering.
- Unnecessary dependencies.
- Unhandled errors.
- Unsafe assumptions.
- Unnecessary resource consumption.

## 6. External Service Integrations

Before connecting an external service, explain:

- Why the service is required.
- What functionality it provides.
- Whether it has free or paid usage.
- Whether an account is required.
- Which credentials or environment variables are needed.
- How the integration will be tested.
- How credentials will be protected.

Never expose secrets or commit credentials to GitHub.

## 7. Definition of a Completed Feature

A feature is complete when:

- Its requirements are understood.
- Its implementation plan is approved where necessary.
- The implementation follows the established architecture.
- Code meets the project coding standards.
- Relevant tests pass.
- Important edge cases are considered.
- Security and performance have been reviewed.
- Changes are documented where necessary.
- The implementation has been reviewed.
- Git changes are committed appropriately.

## 8. Workflow Principle

Understand → Plan → Implement → Understand the Code → Test → Correct → Review → Commit → Document.

This process applies to every feature and significant code change in FoodSave.