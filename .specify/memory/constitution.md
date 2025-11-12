<!--
Sync Impact Report

- Version change: TODO: unknown → 0.1.0
- Modified principles: (added) Code Quality; Testing Standards; UX Consistency; Performance Requirements
- Added sections: Development Workflow (expanded), Governance (clarified amendment process)
- Removed sections: None
- Templates requiring updates: .specify/templates/plan-template.md ✅ updated (Constitution Check guidance aligned)
	.specify/templates/spec-template.md ✅ updated (User Scenarios & Testing mandatory clarified)
	.specify/templates/tasks-template.md ✅ updated (Tests MUST be included when constitution requires)
	.specify/templates/commands/*.md ⚠ pending (manual review for agent-specific names)
- Follow-up TODOs: RATIFICATION_DATE unknown → TODO(RATIFICATION_DATE): provide original adoption date
-->

# Speckit Demo Constitution

## Core Principles

### I. Code Quality (NON-NEGOTIABLE)
All production code MUST be clear, maintainable, and reviewable. This includes:

- Enforced style and static analysis: repository MUST include linters and formatters
- Code changes MUST include unit tests covering logic and edge cases
- Complex or risky changes MUST include design notes and high-level diagrams in the
	feature plan

Rationale: High code quality reduces defects, speeds reviews, and lowers long-term
maintenance cost.

### II. Testing Standards (NON-NEGOTIABLE)
Testing is required at multiple levels and MUST follow the "test-first" mindset where
practical.

- Unit tests: required for new logic and bug fixes; coverage targets are defined per
	project (default: 70% statements unless the project sets a different target)
- Integration tests: required for cross-component contracts, third-party integrations,
	and public APIs
- End-to-end / Acceptance tests: REQUIRED for P1 user journeys described in specs
- Test artifacts (fixtures, mocks) MUST be stored alongside tests with clear
	documentation

Rationale: Tests catch regressions early and define clear acceptance criteria for
features.

### III. User Experience Consistency (MUST)
User-facing features MUST follow established UX patterns to ensure predictability and
accessibility.

- Design tokens, color, spacing, and typography MUST be centralized when applicable
- Interactions for similar flows MUST behave consistently (errors, loading states,
	confirmations)
- Accessibility checkpoints (keyboard nav, screen reader labels, contrast) MUST be
	included in acceptance criteria for user-facing features

Rationale: Consistent UX reduces user confusion and support burden; accessibility is a
baseline requirement.

### IV. Performance Requirements (SHOULD with explicit thresholds)
Performance goals MUST be specified in plan.md and measurable in the success criteria.

- Response-time budgets and resource budgets (e.g., p95 latency, memory limits) MUST
	be declared for features that affect latency or scale
- Performance tests or benchmarks MUST be added for features with stated goals
- Changes that increase resource usage by >20% at baseline load require approval and
	a mitigation plan

Rationale: Explicit performance requirements prevent regressions and promote
architectural choices that scale.

## Development Workflow

All changes MUST follow the repository workflow: feature branch → PR → CI checks →
merge. The CI pipeline MUST validate linting, unit tests, and (where applicable)
integration tests before merge.

- Code review: every PR MUST have at least one reviewer, include a short description of
	the change, related plan/spec link, and testing steps
- Release/versioning: follow semantic versioning for released artifacts. API or
	contract-breaking changes MUST be coordinated and documented in the migration notes

## Governance

Amendments to this constitution MUST be proposed in a PR targeting `.specify/memory/`
and include a clear rationale and migration plan. Approval requires consensus from at
least two maintainers (or a maintainer + documented stakeholder) and CI green on the
PR.

- RATIFICATION: TODO(RATIFICATION_DATE): original adoption date unknown — please
	provide
- LAST_AMENDED: 2025-11-11
- CONSTITUTION_VERSION: 0.1.0

**Version**: 0.1.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2025-11-11

