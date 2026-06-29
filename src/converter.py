"""Data conversion utilities."""


def celsius_to_fahrenheit(celsius):
    """Convert Celsius to Fahrenheit."""
    return celsius * 9 / 5 + 32


def fahrenheit_to_celsius(fahrenheit):
    """Convert Fahrenheit to Celsius."""
    return (fahrenheit - 32) * 5 / 9


def km_to_miles(km):
    """Convert kilometers to miles."""
    return km * 0.621371


def miles_to_km(miles):
    """Convert miles to kilometers."""
    return miles / 0.621371


def kg_to_pounds(kg):
    """Convert kilograms to pounds."""
    return kg * 2.20462


def pounds_to_kg(pounds):
    """Convert pounds to kilograms."""
    return pounds / 2.20462


def decimal_to_binary(n):
    """Convert a non-negative integer to binary string."""
    if not isinstance(n, int) or n < 0:
        raise ValueError("Input must be a non-negative integer")
    if n == 0:
        return "0"
    return bin(n)[2:]


def binary_to_decimal(binary_str):
    """Convert a binary string to decimal integer."""
    if not all(c in "01" for c in binary_str):
        raise ValueError("Invalid binary string")
    return int(binary_str, 2)


def hex_to_decimal(hex_str):
    """Convert a hexadecimal string to decimal integer."""
    try:
        return int(hex_str, 16)
    except ValueError:
        raise ValueError(f"Invalid hexadecimal string: {hex_str}")


def decimal_to_hex(n):
    """Convert a non-negative integer to hexadecimal string."""
    if not isinstance(n, int) or n < 0:
        raise ValueError("Input must be a non-negative integer")
    return hex(n)[2:]


def rgb_to_hex(r, g, b):
    """Convert RGB values to hex color string."""
    for val in (r, g, b):
        if not isinstance(val, int) or val < 0 or val > 255:
            raise ValueError("RGB values must be integers between 0 and 255")
    return f"#{r:02x}{g:02x}{b:02x}"


def hex_to_rgb(hex_color):
    """Convert hex color string to RGB tuple."""
    hex_color = hex_color.lstrip("#")
    if len(hex_color) != 6:
        raise ValueError("Invalid hex color format")
    try:
        r = int(hex_color[0:2], 16)
        g = int(hex_color[2:4], 16)
        b = int(hex_color[4:6], 16)
        return (r, g, b)
    except ValueError:
        raise ValueError("Invalid hex color format")


def liters_to_gallons(liters):
    """Convert liters to US gallons."""
    return liters * 0.264172


def gallons_to_liters(gallons):
    """Convert US gallons to liters."""
    return gallons / 0.264172
