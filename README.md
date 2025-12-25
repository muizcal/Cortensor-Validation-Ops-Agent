# Cortensor Validation Ops Agent (Agentic Trust)

> An agentic validation assistant that uses Cortensor’s decentralized inference and PoI/PoUW scoring to turn AI outputs into verifiable, trust-scored artifacts.



## Table of Contents
1. [Project Overview](#project-overview)
2. [Core Use Case](#core-use-case)
3. [Features](#features)
4. [Validation Flow](#validation-flow)
5. [API Endpoints](#api-endpoints)
6. [Evidence Bundles](#evidence-bundles)
7. [Optional Enhancements](#optional-enhancements)
8. [Setup & Run](#setup--run)
9. [License](#license)



## Project Overview

The **Cortensor Validation Ops Agent** is designed to monitor AI outputs, repositories, or system responses and verify their reliability using:

- **Decentralized inference (Cortensor)**
- **Redundant inference across multiple workers (PoI)**
- **Validator-based scoring (PoUW)**

The agent autonomously performs validation checks, aggregates results, and produces trust scores without human intervention.



## Core Use Case

Pick **one** for demo:

- **Research Ops Agent:** Reads AI-generated summaries of repositories or documents and verifies consistency.
- **DevOps Agent:** Monitors system outputs or validator responses and flags unreliable data.

> Only one is required for the hackathon demo.



## Features

1. **Agentic Assistant**
   - Triggers inference requests via Cortensor
   - Decides when to validate
   - Aggregates results
   - Produces trust scores automatically

2. **PoI / PoUW Validation Utilities**
   - Redundant inference
   - Semantic similarity checks
   - Outlier detection
   - Deterministic policy tests
   - Weighted trust score (0–100)

3. **Evidence Bundles**
   - Machine-verifiable JSON output
   - Optional storage on IPFS
   - ERC-8004-style artifacts (bonus)

4. **Validation Endpoint**
   - `POST /infer`
   - `POST /validate` → returns trust score, evidence bundle, disagreement flags



## Validation Flow

Example JSON output:
<pre>json
{
  "task_id": "uuid",
  "input_hash": "0x...",
  "outputs": [
    {"worker_id": "A", "hash": "0x..."},
    {"worker_id": "B", "hash": "0x..."}
  ],
  "validation": {
    "method": ["redundancy", "embedding_distance"],
    "validator_scores": [82, 90, 87],
    "final_trust_score": 86
  },
  "timestamp": "ISO-8601"
}</pre>


## API Endpoints

- POST /infer → submits input for inference

- POST /validate → returns:

- Trust score

- Evidence bundle

- Disagreement flags


## Setup & Run

- Clone the repo:
<pre>git clone <your-repo-url>
cd cortensor-validation-agent
</pre>

- Install dependencies:
<pre>npm install
</pre>

- Run development server:
<pre>npm run dev</pre>

