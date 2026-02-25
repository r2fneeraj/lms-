# OTP Sending Script

This script allows the Staff Leave Management System to send OTPs for password resets via email.

## Prerequisites

- Python 3.x installed
- A Gmail account (or any SMTP-compatible email service)
- For Gmail: An **App Password** (standard passwords won't work due to security).

## Configuration

Open `send_otp.py` and update the following variables:

```python
SENDER_EMAIL = "your-email@gmail.com"
SENDER_PASSWORD = "your-app-password"
```

## Usage

To send an OTP to a specific email address:

```bash
python scripts/send_otp.py user@example.com
```

## Integration Note

In a production environment, your backend server (e.g., Node.js or FastAPI) would execute this script or use similar logic to send the email when a user requests a password reset.
