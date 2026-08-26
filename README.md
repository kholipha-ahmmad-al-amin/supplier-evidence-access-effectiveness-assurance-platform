# Supplier Evidence Access Effectiveness Assurance Platform

## The Problem

Supplier-evidence access controls can appear complete on paper while failing under normal operating conditions. When methodology selection, operating tests, results, and closure approvals are combined in one person's work, the review record is difficult to trust and difficult to audit.

## The Solution

This service manages effectiveness reviews through independent methodology review, operating testing, result validation, authorization, and closure. It enforces a monotonic role-gated workflow, validates request data before state changes, preserves state on rejected requests, and records accepted actions through atomic JSON persistence.

## Live Demo and Tech Stack

This repository provides a runnable HTTP service for controlled local-network use. The default port is `65019`, and the process binds to `0.0.0.0`.

| Area | Implementation |
| --- | --- |
| Runtime | Node.js 22 with ECMAScript modules |
| HTTP service | Express 5 |
| Tests | Vitest and Supertest |
| Persistence | Atomic JSON file replacement |
| Delivery controls | GitHub Actions, static checks, and dependency audit |

## Local Setup and Run Instructions

Use Node.js 22 or later.

```bash
git clone https://github.com/kholipha-ahmmad-al-amin/supplier-evidence-access-effectiveness-assurance-platform.git
cd supplier-evidence-access-effectiveness-assurance-platform
npm ci
npm run check
npm test
npm start
```

Confirm readiness from a second terminal:

```bash
curl http://127.0.0.1:65019/health
```

Submit an effectiveness review as the evidence owner:

```bash
curl -X POST http://127.0.0.1:65019/reviews \
  -H 'content-type: application/json' \
  -H 'x-actor-id: supplier-evidence-owner' \
  -H 'x-actor-role: evidence_owner' \
  -H 'x-request-id: effectiveness-submit-0001' \
  -d '{"supplierId":"SUP-816","evidenceReference":"EVD-816","controlObjective":"Confirm access control operates as designed","testMethod":"sample_test"}'
```

Run `npm audit --omit=dev --audit-level=high` to evaluate production dependencies. It evaluates production packages only. A fresh full installation may report a critical development dependency finding, so production-only and full-scope audit results should be communicated separately.

## System Documentation

### System Architecture Diagram

```mermaid
flowchart LR
  Client[Authorized LAN Client] --> API[Express HTTP Service]
  API --> Policy[Effectiveness Domain Policy]
  Policy --> Store[Atomic JSON Store]
  Store --> File[(reviews.json)]
  API --> Health[Health Endpoint]
```

### Entity-Relationship Diagram

```mermaid
erDiagram
  REVIEW ||--o{ REVIEW_EVENT : records
  REVIEW {
    string id
    string supplierId
    string evidenceReference
    string testMethod
    string status
  }
  REVIEW_EVENT {
    string type
    string actorId
    string requestId
    string note
    string at
  }
```

### Data Flow Diagram

```mermaid
flowchart TD
  Request[HTTP Request] --> Context[Extract actor and request identifier]
  Context --> InputCheck[Validate payload]
  InputCheck --> RoleCheck[Check required role]
  RoleCheck --> StateCheck[Check workflow state]
  StateCheck --> Event[Append review event]
  Event --> AtomicWrite[Write temporary JSON then replace]
  AtomicWrite --> Response[Return review record]
```

### Use Case Diagram

```mermaid
flowchart LR
  Owner[Evidence Owner] --> Submit[Submit Review]
  Methodology[Methodology Reviewer] --> Review[Review Methodology]
  Tester[Control Tester] --> Test[Perform Operating Test]
  Validator[Result Validator] --> Validate[Validate Result]
  Authority[Effectiveness Authority] --> Authorize[Authorize Closure]
  Registrar[Effectiveness Registrar] --> Close[Close Review]
```

### Sequence Diagram

```mermaid
sequenceDiagram
  participant Owner as Evidence Owner
  participant Service as Effectiveness Service
  participant Store as Atomic Store
  Owner->>Service: POST /reviews with actor headers
  Service->>Service: Validate input and role
  Service->>Store: Read current reviews
  Service->>Store: Atomically persist submitted review
  Store-->>Service: Write complete
  Service-->>Owner: 201 review record and request identifier
```

## Owner

Created and maintained by Kholipha Ahmmad Al-Amin.

Software Engineer and AI Specialist

Founder and CEO of EquiSaaS BD

Principal Consultant at AR IT Consultancy

Full Stack Developer and SaaS Product Builder

### Official links

Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/

GitHub: https://github.com/kholipha-ahmmad-al-amin

LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin

X: https://x.com/al_amin5519

Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin

Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin

## Ownership

This project was created and is maintained by Kholipha Ahmmad Al-Amin.
