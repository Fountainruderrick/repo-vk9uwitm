"""Comprehensive tests for the data_validator module."""

from src.data_validator import (
    is_strong_password,
    is_valid_credit_card,
    is_valid_date,
    is_valid_email,
    is_valid_ip,
    is_valid_phone,
    is_valid_url,
    sanitize_input,
)


class TestEmailValidation:
    def test_valid_email(self):
        assert is_valid_email("user@example.com") is True

    def test_valid_email_with_dots(self):
        assert is_valid_email("first.last@example.com") is True

    def test_valid_email_with_plus(self):
        assert is_valid_email("user+tag@example.com") is True

    def test_valid_email_subdomain(self):
        assert is_valid_email("user@sub.example.com") is True

    def test_invalid_email_no_at(self):
        assert is_valid_email("userexample.com") is False

    def test_invalid_email_no_domain(self):
        assert is_valid_email("user@") is False

    def test_invalid_email_no_tld(self):
        assert is_valid_email("user@example") is False

    def test_invalid_email_spaces(self):
        assert is_valid_email("user @example.com") is False


class TestPhoneValidation:
    def test_valid_phone_simple(self):
        assert is_valid_phone("1234567890") is True

    def test_valid_phone_with_country_code(self):
        assert is_valid_phone("+12345678900") is True

    def test_valid_phone_with_dashes(self):
        assert is_valid_phone("123-456-7890") is True

    def test_valid_phone_with_parens(self):
        assert is_valid_phone("(123) 456-7890") is True

    def test_invalid_phone_too_short(self):
        assert is_valid_phone("12345") is False

    def test_invalid_phone_letters(self):
        assert is_valid_phone("123-abc-7890") is False


class TestUrlValidation:
    def test_valid_http(self):
        assert is_valid_url("http://example.com") is True

    def test_valid_https(self):
        assert is_valid_url("https://example.com") is True

    def test_valid_with_path(self):
        assert is_valid_url("https://example.com/path/to/page") is True

    def test_invalid_no_scheme(self):
        assert is_valid_url("example.com") is False

    def test_invalid_ftp(self):
        assert is_valid_url("ftp://example.com") is False


class TestIpValidation:
    def test_valid_ip(self):
        assert is_valid_ip("192.168.1.1") is True

    def test_valid_ip_localhost(self):
        assert is_valid_ip("127.0.0.1") is True

    def test_valid_ip_zeros(self):
        assert is_valid_ip("0.0.0.0") is True

    def test_valid_ip_max(self):
        assert is_valid_ip("255.255.255.255") is True

    def test_invalid_ip_out_of_range(self):
        assert is_valid_ip("256.0.0.1") is False

    def test_invalid_ip_negative(self):
        assert is_valid_ip("-1.0.0.1") is False

    def test_invalid_ip_too_few_octets(self):
        assert is_valid_ip("192.168.1") is False

    def test_invalid_ip_too_many_octets(self):
        assert is_valid_ip("192.168.1.1.1") is False

    def test_invalid_ip_letters(self):
        assert is_valid_ip("abc.def.ghi.jkl") is False

    def test_invalid_ip_leading_zero(self):
        assert is_valid_ip("192.168.01.1") is False


class TestPasswordStrength:
    def test_strong_password(self):
        assert is_strong_password("MyP@ssw0rd") is True

    def test_weak_too_short(self):
        assert is_strong_password("Ab1!") is False

    def test_weak_no_uppercase(self):
        assert is_strong_password("myp@ssw0rd") is False

    def test_weak_no_lowercase(self):
        assert is_strong_password("MYP@SSW0RD") is False

    def test_weak_no_digit(self):
        assert is_strong_password("MyP@ssword") is False

    def test_weak_no_special(self):
        assert is_strong_password("MyPassw0rd") is False


class TestDateValidation:
    def test_valid_date(self):
        assert is_valid_date("2024-01-15") is True

    def test_valid_date_leap_year(self):
        assert is_valid_date("2024-02-29") is True

    def test_invalid_date_non_leap_year(self):
        assert is_valid_date("2023-02-29") is False

    def test_invalid_date_month_13(self):
        assert is_valid_date("2024-13-01") is False

    def test_invalid_date_month_0(self):
        assert is_valid_date("2024-00-01") is False

    def test_invalid_date_day_0(self):
        assert is_valid_date("2024-01-00") is False

    def test_invalid_date_day_32(self):
        assert is_valid_date("2024-01-32") is False

    def test_invalid_date_format(self):
        assert is_valid_date("01/15/2024") is False

    def test_unsupported_format(self):
        assert is_valid_date("2024-01-15", fmt="DD/MM/YYYY") is False

    def test_valid_date_century_leap_year(self):
        assert is_valid_date("2000-02-29") is True

    def test_invalid_date_century_non_leap(self):
        assert is_valid_date("1900-02-29") is False


class TestCreditCardValidation:
    def test_valid_visa(self):
        assert is_valid_credit_card("4111111111111111") is True

    def test_valid_with_spaces(self):
        assert is_valid_credit_card("4111 1111 1111 1111") is True

    def test_valid_with_dashes(self):
        assert is_valid_credit_card("4111-1111-1111-1111") is True

    def test_invalid_number(self):
        assert is_valid_credit_card("1234567890123456") is False

    def test_invalid_too_short(self):
        assert is_valid_credit_card("1234") is False

    def test_invalid_too_long(self):
        assert is_valid_credit_card("12345678901234567890") is False

    def test_invalid_non_digits(self):
        assert is_valid_credit_card("abcdefghijklmno") is False


class TestSanitizeInput:
    def test_clean_input_unchanged(self):
        assert sanitize_input("hello world") == "hello world"

    def test_removes_angle_brackets(self):
        assert sanitize_input("<script>alert('xss')</script>") == "scriptalert(xss)/script"

    def test_removes_ampersand(self):
        assert sanitize_input("a & b") == "a  b"

    def test_removes_quotes(self):
        assert sanitize_input('He said "hello"') == "He said hello"

    def test_removes_sql_comment(self):
        assert sanitize_input("SELECT /* comment */") == "SELECT  comment"

    def test_removes_sql_injection(self):
        assert sanitize_input("1; DROP TABLE users--") == "1 DROP TABLE users"

    def test_strips_whitespace(self):
        assert sanitize_input("  hello  ") == "hello"
