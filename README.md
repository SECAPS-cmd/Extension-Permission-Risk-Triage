# Extension-Permission-Risk-Triage

[# Extension Permission Risk Triage
](https://secaps-cmd.github.io/Extension-Permission-Risk-Triage/index.html)
A browser-based cybersecurity tool designed to assess
Chrome extension manifests and identify potentially
risky permissions and configurations.

## Overview

Extension Permission Risk Triage helps security analysts
perform an initial assessment of Chrome extensions by
reviewing their manifest.json configuration.

The tool provides heuristic risk scoring, severity-ranked
findings and recommended investigation steps.

## Features

- Chrome extension manifest.json analysis
- Permission risk assessment
- Broad host access detection
- Content Security Policy (CSP) review
- External update URL detection
- Severity classification
- Risk scoring out of 100
- Security investigation recommendations
- Client-side processing

## Risk Categories

| Severity | Description |
|----------|-------------|
| Critical | Significant potential security exposure |
| High | Potentially dangerous configuration |
| Medium | Configuration requiring investigation |
| Low | Lower-priority security concern |

## Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Chrome Extension Manifest V3

## Project Structure

Extension-Permission-Risk-Triage/
│
├── manifest.json
├── popup.html
├── popup.js
├── Extension Permission Risk Triage.html
└── README.md

## Installation

1. Clone or download this repository.
2. Open Google Chrome.
3. Navigate to chrome://extensions/
4. Enable Developer Mode.
5. Select Load unpacked.
6. Select the project folder.
7. Click the extension icon.
8. Launch Security Analyzer.

## Usage

1. Open the Extension Permission Risk Triage tool.
2. Paste a Chrome extension manifest.json.
3. Click Analyze Manifest.
4. Review the generated risk score.
5. Examine severity-ranked findings.
6. Follow the recommended investigation steps.

## Privacy

Manifest analysis is performed locally in the browser.
The manifest contents are not uploaded to a backend.

## Disclaimer

This tool performs heuristic security triage based
on declared manifest configurations.

It is not a malware detector and does not replace
manual source-code review, dynamic analysis or
network traffic investigation.

A low risk score does not guarantee that an
extension is safe.

## Author

SECAPS-cmd

GitHub:
https://github.com/SECAPS-cmd/Extension-Permission-Risk-Triage
