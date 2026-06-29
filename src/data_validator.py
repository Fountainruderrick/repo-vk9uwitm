"""Data validation utilities."""

import re


def is_valid_email(email):
    """Validate an email address format."""
    pattern = r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
    return bool(re.match(pattern, email))


def is_valid_phone(phone):
    """Validate a phone number (supports formats like +1-234-567-8900, (234) 567-8900)."""
    cleaned = re.sub(r"[\s\-\(\)]", "", phone)
    pattern = r"^\+?\d{10,15}$"
    return bool(re.match(pattern, cleaned))


def is_valid_url(url):
    """Validate a URL format."""
    pattern = r"^https?://[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(/[^\s]*)?$"
    return bool(re.match(pattern, url))


def is_valid_ip(ip):
    """Validate an IPv4 address."""
    parts = ip.split(".")
    if len(parts) != 4:
        return False
    for part in parts:
        try:
            num = int(part)
            if num < 0 or num > 255:
                return False
            if part != str(num):
                return False
        except ValueError:
            return False
    return True


def is_strong_password(password):
    """Check if a password meets strength requirements.

    Requirements: 8+ chars, 1+ uppercase, 1+ lowercase, 1+ digit, 1+ special char.
    """
    if len(password) < 8:
        return False
    if not re.search(r"[A-Z]", password):
        return False
    if not re.search(r"[a-z]", password):
        return False
    if not re.search(r"\d", password):
        return False
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
        return False
    return True


def is_valid_date(date_str, fmt="YYYY-MM-DD"):
    """Validate a date string against the given format."""
    if fmt == "YYYY-MM-DD":
        pattern = r"^\d{4}-\d{2}-\d{2}$"
        if not re.match(pattern, date_str):
            return False
        year, month, day = map(int, date_str.split("-"))
        if month < 1 or month > 12:
            return False
        days_in_month = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
        if year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):
            days_in_month[1] = 29
        if day < 1 or day > days_in_month[month - 1]:
            return False
        return True
    return False


def is_valid_credit_card(number):
    """Validate a credit card number using the Luhn algorithm."""
    cleaned = number.replace(" ", "").replace("-", "")
    if not cleaned.isdigit() or len(cleaned) < 13 or len(cleaned) > 19:
        return False
    digits = [int(d) for d in cleaned]
    digits.reverse()
    total = 0
    for i, d in enumerate(digits):
        if i % 2 == 1:
            d *= 2
            if d > 9:
                d -= 9
        total += d
    return total % 10 == 0


def sanitize_input(text):
    """Sanitize input by removing potentially dangerous characters."""
    dangerous = ["<", ">", "&", '"', "'", ";", "--", "/*", "*/"]
    result = text
    for char in dangerous:
        result = result.replace(char, "")
    return result.strip()
