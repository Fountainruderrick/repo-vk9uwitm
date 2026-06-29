"""Comprehensive tests for the string_utils module."""

from src.string_utils import (
    caesar_cipher,
    capitalize_words,
    count_consonants,
    count_vowels,
    is_anagram,
    is_palindrome,
    remove_duplicates,
    reverse,
    truncate,
    word_frequency,
)


class TestReverse:
    def test_basic(self):
        assert reverse("hello") == "olleh"

    def test_empty(self):
        assert reverse("") == ""

    def test_single_char(self):
        assert reverse("a") == "a"

    def test_palindrome(self):
        assert reverse("racecar") == "racecar"


class TestIsPalindrome:
    def test_palindrome(self):
        assert is_palindrome("racecar") is True

    def test_not_palindrome(self):
        assert is_palindrome("hello") is False

    def test_case_insensitive(self):
        assert is_palindrome("Racecar") is True

    def test_with_spaces(self):
        assert is_palindrome("was it a car or a cat I saw") is True

    def test_empty(self):
        assert is_palindrome("") is True


class TestCapitalizeWords:
    def test_basic(self):
        assert capitalize_words("hello world") == "Hello World"

    def test_already_capitalized(self):
        assert capitalize_words("Hello World") == "Hello World"

    def test_all_lowercase(self):
        assert capitalize_words("the quick brown fox") == "The Quick Brown Fox"

    def test_single_word(self):
        assert capitalize_words("hello") == "Hello"


class TestCountVowels:
    def test_basic(self):
        assert count_vowels("hello") == 2

    def test_no_vowels(self):
        assert count_vowels("rhythm") == 0

    def test_all_vowels(self):
        assert count_vowels("aeiou") == 5

    def test_case_insensitive(self):
        assert count_vowels("AEIOU") == 5

    def test_empty(self):
        assert count_vowels("") == 0


class TestCountConsonants:
    def test_basic(self):
        assert count_consonants("hello") == 3

    def test_no_consonants(self):
        assert count_consonants("aeiou") == 0

    def test_with_spaces(self):
        assert count_consonants("hi there") == 4

    def test_empty(self):
        assert count_consonants("") == 0


class TestTruncate:
    def test_no_truncation_needed(self):
        assert truncate("hello", 10) == "hello"

    def test_truncation(self):
        assert truncate("hello world", 8) == "hello..."

    def test_exact_length(self):
        assert truncate("hello", 5) == "hello"

    def test_custom_suffix(self):
        assert truncate("hello world", 9, suffix="~") == "hello wo~"


class TestRemoveDuplicates:
    def test_basic(self):
        assert remove_duplicates("aabbcc") == "abc"

    def test_no_duplicates(self):
        assert remove_duplicates("abc") == "abc"

    def test_all_same(self):
        assert remove_duplicates("aaaa") == "a"

    def test_preserves_order(self):
        assert remove_duplicates("banana") == "ban"

    def test_empty(self):
        assert remove_duplicates("") == ""


class TestCaesarCipher:
    def test_shift_one(self):
        assert caesar_cipher("abc", 1) == "bcd"

    def test_shift_wrap_around(self):
        assert caesar_cipher("xyz", 3) == "abc"

    def test_uppercase(self):
        assert caesar_cipher("ABC", 1) == "BCD"

    def test_mixed_case(self):
        assert caesar_cipher("Hello", 13) == "Uryyb"

    def test_non_alpha_unchanged(self):
        assert caesar_cipher("Hello, World!", 5) == "Mjqqt, Btwqi!"

    def test_shift_zero(self):
        assert caesar_cipher("hello", 0) == "hello"

    def test_full_rotation(self):
        assert caesar_cipher("hello", 26) == "hello"


class TestWordFrequency:
    def test_basic(self):
        freq = word_frequency("the cat sat on the mat")
        assert freq["the"] == 2
        assert freq["cat"] == 1

    def test_case_insensitive(self):
        freq = word_frequency("Hello hello HELLO")
        assert freq["hello"] == 3

    def test_punctuation_stripped(self):
        freq = word_frequency("hello, world! hello.")
        assert freq["hello"] == 2
        assert freq["world"] == 1

    def test_empty(self):
        assert word_frequency("") == {}


class TestIsAnagram:
    def test_anagram(self):
        assert is_anagram("listen", "silent") is True

    def test_not_anagram(self):
        assert is_anagram("hello", "world") is False

    def test_case_insensitive(self):
        assert is_anagram("Listen", "Silent") is True

    def test_with_spaces(self):
        assert is_anagram("astronomer", "moon starer") is True

    def test_empty_strings(self):
        assert is_anagram("", "") is True
