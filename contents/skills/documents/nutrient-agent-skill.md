---
name: "Nutrient Agent Skill"
repo: "PSPDFKit-labs/nutrient-agent-skill"
category: documents
summary: "Document processing covering conversion, extraction, OCR, PII redaction, watermarking and digital signatures."
tags: ["document-processing", "ocr", "redaction", "watermark", "signatures", "documents"]
added: 2026-02-10
tier: cornerstone
trust: official
skillPath: "nutrient-document-processing/SKILL.md"
setup:
  docs: "https://github.com/PSPDFKit-labs/nutrient-agent-skill"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add PSPDFKit-labs/nutrient-agent-skill@nutrient-document-processing"
---

## What it does

Document processing: convert, extract, OCR, redact PII, watermark, and digital signatures.

## Source

Maintained in [PSPDFKit-labs/nutrient-agent-skill](https://github.com/PSPDFKit-labs/nutrient-agent-skill).
