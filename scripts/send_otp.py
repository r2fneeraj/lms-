import smtplib
import random
import sys
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# --- CONFIGURATION ---
SMTP_SERVER = "smtp.gmail.com"  # e.g., smtp.gmail.com
SMTP_PORT = 587
SENDER_EMAIL = "your-email@gmail.com"  # Replace with your email
SENDER_PASSWORD = "your-app-password" # Replace with your app password
# ---------------------

def generate_otp():
    """Generates a 6-digit random OTP."""
    return "".join([str(random.randint(0, 9)) for _ in range(6)])

def send_otp_email(receiver_email, otp):
    """Sends an email with the OTP to the specified receiver."""
    try:
        msg = MIMEMultipart()
        msg['From'] = SENDER_EMAIL
        msg['To'] = receiver_email
        msg['Subject'] = "Your OTP for Password Reset - Staff Leave Management System"

        body = f"""
        <html>
        <body>
            <h3>Password Reset Request</h3>
            <p>You have requested to reset your password for the Staff Leave Management System.</p>
            <p>Your One-Time Password (OTP) is:</p>
            <h2 style="color: #007bff; letter-spacing: 5px;">{otp}</h2>
            <p>This OTP is valid for 10 minutes. If you did not request this, please ignore this email.</p>
            <br>
            <p>Regards,<br>System Administration</p>
        </body>
        </html>
        """
        msg.attach(MIMEText(body, 'html'))

        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        server.send_message(msg)
        server.quit()
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python send_otp.py <email>")
        # For demonstration, generate and print an OTP if no email is provided
        otp = generate_otp()
        print(f"Generated Demo OTP: {otp}")
        sys.exit(1)

    email = sys.argv[1]
    otp = generate_otp()
    
    # In a real integration, the backend would call this script
    # and then store the OTP in a database/session to verify it later.
    
    print(f"Generating OTP for {email}...")
    if send_otp_email(email, otp):
        print(f"SUCCESS: OTP {otp} sent to {email}")
        # In a real scenario, you'd return the OTP to the caller or save it to a DB
    else:
        print("FAILURE: Could not send OTP.")
