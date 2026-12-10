# Security Policy

## Reporting a vulnerability

Please do not publish exploit details, credentials, private customer information, or a working attack in a public issue.

Report a suspected vulnerability privately to the repository maintainer through GitHub's private vulnerability reporting feature. Include the affected file or version, impact, reproduction steps, and a suggested mitigation when possible.

## Safety design

HET is an instruction-only skill plus local, dependency-free review utilities. It should not:
- Request, expose, or persist secrets.
- Run arbitrary remote scripts or execute untrusted artifacts.
- Upload user files or send data to external services.
- Modify a project taste profile without authorization.
- Claim validation that has not been performed.

Review any third-party fork or modified copy before installing it. Skills influence agent behavior and should be treated as executable-adjacent instructions.
