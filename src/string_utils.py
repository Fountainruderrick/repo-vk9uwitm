"""String manipulation utilities."""


def reverse(s):
    """Return the reversed string."""
    return s[::-1]


def is_palindrome(s):
    """Check if a string is a palindrome (case-insensitive, ignoring spaces)."""
    cleaned = s.lower().replace(" ", "")
    return cleaned == cleaned[::-1]


def capitalize_words(s):
    """Capitalize the first letter of each word."""
    return " ".join(word.capitalize() for word in s.split())


def count_vowels(s):
    """Count the number of vowels in a string."""
    return sum(1 for c in s.lower() if c in "aeiou")


def count_consonants(s):
    """Count the number of consonants in a string."""
    return sum(1 for c in s.lower() if c.isalpha() and c not in "aeiou")


def truncate(s, max_length, suffix="..."):
    """Truncate a string to max_length, appending suffix if truncated."""
    if len(s) <= max_length:
        return s
    return s[: max_length - len(suffix)] + suffix


def remove_duplicates(s):
    """Remove duplicate characters, preserving first occurrence order."""
    seen = set()
    result = []
    for c in s:
        if c not in seen:
            seen.add(c)
            result.append(c)
    return "".join(result)


def caesar_cipher(text, shift):
    """Encrypt text using Caesar cipher with the given shift."""
    result = []
    for char in text:
        if char.isalpha():
            base = ord("A") if char.isupper() else ord("a")
            shifted = (ord(char) - base + shift) % 26 + base
            result.append(chr(shifted))
        else:
            result.append(char)
    return "".join(result)


def word_frequency(text):
    """Return a dictionary of word frequencies in the text."""
    words = text.lower().split()
    freq = {}
    for word in words:
        cleaned = "".join(c for c in word if c.isalnum())
        if cleaned:
            freq[cleaned] = freq.get(cleaned, 0) + 1
    return freq


def is_anagram(s1, s2):
    """Check if two strings are anagrams of each other."""
    clean1 = sorted(s1.lower().replace(" ", ""))
    clean2 = sorted(s2.lower().replace(" ", ""))
    return clean1 == clean2
