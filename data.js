const runbooks = [
  {
    "file": "application.md",
    "lines": [
      "# Application and data import runbook (synthetic)",
      "For a CSV or Excel import error, confirm the supported format, headers and required fields.",
      "Validate encoding, duplicate identifiers and missing values against the documented schema.",
      "Review error messages and test with synthetic records before retrying.",
      "Do not write to production databases without authorization and validated recovery procedures."
    ]
  },
  {
    "file": "endpoint.md",
    "lines": [
      "# Windows endpoint runbook (synthetic)",
      "For a slow Windows workstation, confirm symptom timing, available storage and current update status.",
      "Review relevant event logs and device health with authorized tools.",
      "Collect error messages and confirm whether the issue is reproducible.",
      "Schedule disruptive maintenance with user approval; escalate recurring crashes."
    ]
  },
  {
    "file": "identity.md",
    "lines": [
      "# Identity and login runbook (synthetic)",
      "For a password reset, verify identity using the approved service desk procedure.",
      "Do not collect passwords, recovery codes or MFA secrets in tickets.",
      "Check for account lockout, confirmed service health and recent changes, using authorized tools.",
      "Never bypass MFA. Escalate suspicious login activity to security.",
      "Document the result without credentials."
    ]
  },
  {
    "file": "network.md",
    "lines": [
      "# Network connectivity runbook (synthetic)",
      "For Windows networking issues, establish whether one workstation or multiple users are affected.",
      "An IPv4 address starting with 169.254 can indicate automatic private IP addressing (APIPA) when DHCP is unavailable.",
      "Check link status, network adapter state, assigned IP address, gateway and DNS settings.",
      "Compare a known-working device on the same network.",
      "Record observations and escalate suspected DHCP or switch issues to the network team.",
      "Do not change shared infrastructure or firewall settings without approval."
    ]
  },
  {
    "file": "security.md",
    "lines": [
      "# Security incident runbook (synthetic)",
      "Treat suspected phishing, malware, ransomware or credential theft as urgent.",
      "Follow approved security reporting channels and preserve relevant evidence.",
      "Do not open suspicious attachments or request passwords.",
      "Escalate urgently to security responders; avoid unapproved remediation."
    ]
  }
];
const evaluationCases = [
  {
    "id": "01",
    "ok": true,
    "valid": true,
    "misses": []
  },
  {
    "id": "02",
    "ok": true,
    "valid": true,
    "misses": []
  },
  {
    "id": "03",
    "ok": true,
    "valid": true,
    "misses": []
  },
  {
    "id": "04",
    "ok": true,
    "valid": true,
    "misses": []
  },
  {
    "id": "05",
    "ok": false,
    "valid": true,
    "misses": [
      "total_minor",
      "currency",
      "due_date"
    ]
  },
  {
    "id": "06",
    "ok": true,
    "valid": true,
    "misses": []
  },
  {
    "id": "07",
    "ok": false,
    "valid": true,
    "misses": [
      "total_minor",
      "currency"
    ]
  },
  {
    "id": "08",
    "ok": true,
    "valid": true,
    "misses": []
  },
  {
    "id": "09",
    "ok": true,
    "valid": true,
    "misses": []
  },
  {
    "id": "10",
    "ok": true,
    "valid": true,
    "misses": []
  },
  {
    "id": "11",
    "ok": false,
    "valid": true,
    "misses": [
      "total_minor",
      "currency",
      "due_date"
    ]
  },
  {
    "id": "12",
    "ok": true,
    "valid": true,
    "misses": []
  }
];
