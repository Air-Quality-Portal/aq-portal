# 1. Record architecture decisions

## Status

Accepted

## Context

We need to record the architectural decisions made on this project, so that people joining later, or the team after a transfer of ownership, can see why things are the way they are.

The related [tinacms-portal-monorepo](https://github.com/NASA-IMPACT/tinacms-portal-monorepo/tree/main/docs/adr) uses MADR, with sections for decision criteria and per-option pros and cons. This repo is a single app with fewer and smaller decisions, so a lighter format is enough.

## Decision

We will use Architecture Decision Records, as described by Michael Nygard in [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), following the [template](https://github.com/architecture-decision-record/architecture-decision-record/tree/0df435f000456d3919d121975f24f4341bc6d1fd/locales/en-001/templates/decision-record-template-by-michael-nygard) with the sections Status, Context, Decision and Consequences.

Records live in `docs/decisions/` as `NNNN-short-title.md`, numbered in order, and start from [`templates/template.md`](templates/template.md).

## Consequences

Each record is short and quick to write. Records are kept once written: a decision that changes gets a new record, and the old record's status becomes "Superseded by NNNN".

Records do not list criteria or per-option pros and cons in a fixed structure; anything relevant goes in Context.
