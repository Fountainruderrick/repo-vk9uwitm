"""Comprehensive tests for the converter module."""

import pytest

from src.converter import (
    binary_to_decimal,
    celsius_to_fahrenheit,
    decimal_to_binary,
    decimal_to_hex,
    fahrenheit_to_celsius,
    gallons_to_liters,
    hex_to_decimal,
    hex_to_rgb,
    kg_to_pounds,
    km_to_miles,
    liters_to_gallons,
    miles_to_km,
    pounds_to_kg,
    rgb_to_hex,
)


class TestTemperatureConversions:
    def test_celsius_to_fahrenheit_freezing(self):
        assert celsius_to_fahrenheit(0) == 32

    def test_celsius_to_fahrenheit_boiling(self):
        assert celsius_to_fahrenheit(100) == 212

    def test_celsius_to_fahrenheit_negative(self):
        assert celsius_to_fahrenheit(-40) == -40

    def test_celsius_to_fahrenheit_body_temp(self):
        assert abs(celsius_to_fahrenheit(37) - 98.6) < 0.01

    def test_fahrenheit_to_celsius_freezing(self):
        assert fahrenheit_to_celsius(32) == 0

    def test_fahrenheit_to_celsius_boiling(self):
        assert fahrenheit_to_celsius(212) == 100

    def test_fahrenheit_to_celsius_negative(self):
        assert fahrenheit_to_celsius(-40) == -40

    def test_fahrenheit_to_celsius_body_temp(self):
        assert abs(fahrenheit_to_celsius(98.6) - 37) < 0.01


class TestDistanceConversions:
    def test_km_to_miles_zero(self):
        assert km_to_miles(0) == 0

    def test_km_to_miles_one(self):
        assert abs(km_to_miles(1) - 0.621371) < 0.001

    def test_km_to_miles_marathon(self):
        assert abs(km_to_miles(42.195) - 26.219) < 0.01

    def test_miles_to_km_zero(self):
        assert miles_to_km(0) == 0

    def test_miles_to_km_one(self):
        assert abs(miles_to_km(1) - 1.60934) < 0.01

    def test_miles_to_km_roundtrip(self):
        assert abs(miles_to_km(km_to_miles(10)) - 10) < 0.001


class TestWeightConversions:
    def test_kg_to_pounds_zero(self):
        assert kg_to_pounds(0) == 0

    def test_kg_to_pounds_one(self):
        assert abs(kg_to_pounds(1) - 2.20462) < 0.001

    def test_pounds_to_kg_zero(self):
        assert pounds_to_kg(0) == 0

    def test_pounds_to_kg_one(self):
        assert abs(pounds_to_kg(1) - 0.45359) < 0.001

    def test_kg_pounds_roundtrip(self):
        assert abs(pounds_to_kg(kg_to_pounds(50)) - 50) < 0.001


class TestNumberBaseConversions:
    def test_decimal_to_binary_zero(self):
        assert decimal_to_binary(0) == "0"

    def test_decimal_to_binary_one(self):
        assert decimal_to_binary(1) == "1"

    def test_decimal_to_binary_ten(self):
        assert decimal_to_binary(10) == "1010"

    def test_decimal_to_binary_255(self):
        assert decimal_to_binary(255) == "11111111"

    def test_decimal_to_binary_negative_raises(self):
        with pytest.raises(ValueError):
            decimal_to_binary(-1)

    def test_decimal_to_binary_float_raises(self):
        with pytest.raises(ValueError):
            decimal_to_binary(3.14)

    def test_binary_to_decimal_zero(self):
        assert binary_to_decimal("0") == 0

    def test_binary_to_decimal_one(self):
        assert binary_to_decimal("1") == 1

    def test_binary_to_decimal_1010(self):
        assert binary_to_decimal("1010") == 10

    def test_binary_to_decimal_invalid_raises(self):
        with pytest.raises(ValueError):
            binary_to_decimal("102")

    def test_hex_to_decimal_zero(self):
        assert hex_to_decimal("0") == 0

    def test_hex_to_decimal_ff(self):
        assert hex_to_decimal("ff") == 255

    def test_hex_to_decimal_uppercase(self):
        assert hex_to_decimal("1A") == 26

    def test_hex_to_decimal_invalid_raises(self):
        with pytest.raises(ValueError):
            hex_to_decimal("xyz")

    def test_decimal_to_hex_zero(self):
        assert decimal_to_hex(0) == "0"

    def test_decimal_to_hex_255(self):
        assert decimal_to_hex(255) == "ff"

    def test_decimal_to_hex_negative_raises(self):
        with pytest.raises(ValueError):
            decimal_to_hex(-1)

    def test_decimal_to_hex_float_raises(self):
        with pytest.raises(ValueError):
            decimal_to_hex(3.14)


class TestColorConversions:
    def test_rgb_to_hex_black(self):
        assert rgb_to_hex(0, 0, 0) == "#000000"

    def test_rgb_to_hex_white(self):
        assert rgb_to_hex(255, 255, 255) == "#ffffff"

    def test_rgb_to_hex_red(self):
        assert rgb_to_hex(255, 0, 0) == "#ff0000"

    def test_rgb_to_hex_invalid_range(self):
        with pytest.raises(ValueError):
            rgb_to_hex(256, 0, 0)

    def test_rgb_to_hex_negative(self):
        with pytest.raises(ValueError):
            rgb_to_hex(-1, 0, 0)

    def test_rgb_to_hex_float_raises(self):
        with pytest.raises(ValueError):
            rgb_to_hex(1.5, 0, 0)

    def test_hex_to_rgb_black(self):
        assert hex_to_rgb("#000000") == (0, 0, 0)

    def test_hex_to_rgb_white(self):
        assert hex_to_rgb("#ffffff") == (255, 255, 255)

    def test_hex_to_rgb_no_hash(self):
        assert hex_to_rgb("ff0000") == (255, 0, 0)

    def test_hex_to_rgb_invalid_length(self):
        with pytest.raises(ValueError):
            hex_to_rgb("#fff")

    def test_hex_to_rgb_invalid_chars(self):
        with pytest.raises(ValueError):
            hex_to_rgb("#gggggg")


class TestVolumeConversions:
    def test_liters_to_gallons_zero(self):
        assert liters_to_gallons(0) == 0

    def test_liters_to_gallons_one(self):
        assert abs(liters_to_gallons(1) - 0.264172) < 0.001

    def test_gallons_to_liters_zero(self):
        assert gallons_to_liters(0) == 0

    def test_gallons_to_liters_one(self):
        assert abs(gallons_to_liters(1) - 3.78541) < 0.01

    def test_liters_gallons_roundtrip(self):
        assert abs(gallons_to_liters(liters_to_gallons(10)) - 10) < 0.001
