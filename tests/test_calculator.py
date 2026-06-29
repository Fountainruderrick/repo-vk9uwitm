"""Comprehensive tests for the calculator module."""

import pytest

from src.calculator import (
    add,
    divide,
    factorial,
    gcd,
    lcm,
    multiply,
    power,
    sqrt,
    subtract,
)


class TestAdd:
    def test_positive_numbers(self):
        assert add(2, 3) == 5

    def test_negative_numbers(self):
        assert add(-1, -1) == -2

    def test_mixed_signs(self):
        assert add(-1, 1) == 0

    def test_floats(self):
        assert abs(add(0.1, 0.2) - 0.3) < 1e-10

    def test_zero(self):
        assert add(0, 0) == 0


class TestSubtract:
    def test_positive(self):
        assert subtract(5, 3) == 2

    def test_negative_result(self):
        assert subtract(3, 5) == -2

    def test_zero(self):
        assert subtract(5, 5) == 0


class TestMultiply:
    def test_positive(self):
        assert multiply(3, 4) == 12

    def test_by_zero(self):
        assert multiply(5, 0) == 0

    def test_negatives(self):
        assert multiply(-3, -4) == 12

    def test_mixed_signs(self):
        assert multiply(-3, 4) == -12


class TestDivide:
    def test_even_division(self):
        assert divide(10, 2) == 5

    def test_float_result(self):
        assert divide(7, 2) == 3.5

    def test_divide_by_zero_raises(self):
        with pytest.raises(ValueError, match="Cannot divide by zero"):
            divide(10, 0)

    def test_negative_division(self):
        assert divide(-10, 2) == -5


class TestPower:
    def test_square(self):
        assert power(3, 2) == 9

    def test_cube(self):
        assert power(2, 3) == 8

    def test_zero_exponent(self):
        assert power(5, 0) == 1

    def test_negative_exponent(self):
        assert power(2, -1) == 0.5


class TestSqrt:
    def test_perfect_square(self):
        assert sqrt(16) == 4

    def test_zero(self):
        assert sqrt(0) == 0

    def test_non_perfect_square(self):
        assert abs(sqrt(2) - 1.41421356) < 0.0001

    def test_negative_raises(self):
        with pytest.raises(ValueError, match="negative number"):
            sqrt(-1)


class TestFactorial:
    def test_zero(self):
        assert factorial(0) == 1

    def test_one(self):
        assert factorial(1) == 1

    def test_five(self):
        assert factorial(5) == 120

    def test_ten(self):
        assert factorial(10) == 3628800

    def test_negative_raises(self):
        with pytest.raises(ValueError):
            factorial(-1)

    def test_float_raises(self):
        with pytest.raises(ValueError):
            factorial(3.5)


class TestGcd:
    def test_coprime(self):
        assert gcd(7, 13) == 1

    def test_common_factor(self):
        assert gcd(12, 8) == 4

    def test_same_number(self):
        assert gcd(5, 5) == 5

    def test_one_zero(self):
        assert gcd(5, 0) == 5

    def test_negative_numbers(self):
        assert gcd(-12, 8) == 4


class TestLcm:
    def test_basic(self):
        assert lcm(4, 6) == 12

    def test_coprime(self):
        assert lcm(3, 7) == 21

    def test_same_number(self):
        assert lcm(5, 5) == 5

    def test_one_zero(self):
        assert lcm(5, 0) == 0

    def test_both_zero(self):
        assert lcm(0, 0) == 0
