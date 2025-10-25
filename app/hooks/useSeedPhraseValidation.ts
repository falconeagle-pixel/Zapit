import { useState, useEffect, useCallback } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  validWords: string[];
  invalidWords: { word: string; position: number }[];
}

interface UseSeedPhraseValidationReturn {
  wordlist: string[];
  isLoading: boolean;
  validateSeedPhrase: (seedPhrase: string) => ValidationResult;
  validateWord: (word: string) => boolean;
}

// Load BIP39 wordlist from public file
const loadWordlist = async (): Promise<string[]> => {
  try {
    const response = await fetch('/seedphrase.txt');
    const text = await response.text();
    const words = text.trim().split('\n').map(word => word.trim().toLowerCase());
    return words;
  } catch (error) {
    console.error('Failed to load wordlist:', error);
    return [];
  }
};

export const useSeedPhraseValidation = (): UseSeedPhraseValidationReturn => {
  const [wordlist, setWordlist] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load wordlist on mount
  useEffect(() => {
    const loadWordlistData = async () => {
      setIsLoading(true);
      const words = await loadWordlist();
      setWordlist(words);
      setIsLoading(false);
    };

    loadWordlistData();
  }, []);

  // Validate a single word against the wordlist
  const validateWord = useCallback((word: string): boolean => {
    if (wordlist.length === 0) return true; // Skip validation if wordlist not loaded
    return wordlist.includes(word.trim().toLowerCase());
  }, [wordlist]);

  // Validate a complete 12-word seed phrase
  const validateSeedPhrase = useCallback((seedPhrase: string): ValidationResult => {
    const errors: string[] = [];
    const validWords: string[] = [];
    const invalidWords: { word: string; position: number }[] = [];

    // Check if wordlist is loaded
    if (wordlist.length === 0) {
      return {
        isValid: false,
        errors: ['Wordlist not loaded yet'],
        validWords: [],
        invalidWords: []
      };
    }

    // Check if input is valid
    if (!seedPhrase || typeof seedPhrase !== 'string') {
      return {
        isValid: false,
        errors: ['Invalid seed phrase input'],
        validWords: [],
        invalidWords: []
      };
    }

    // Split into words and normalize
    const words = seedPhrase.trim().toLowerCase().split(/\s+/);

    // Check if exactly 12 words
    if (words.length !== 12) {
      errors.push(`Seed phrase must contain exactly 12 words, got ${words.length}`);
      return {
        isValid: false,
        errors,
        validWords: [],
        invalidWords: []
      };
    }

    // Validate each word
    words.forEach((word, index) => {
      const cleanWord = word.trim().toLowerCase();
      if (wordlist.includes(cleanWord)) {
        validWords.push(cleanWord);
      } else {
        invalidWords.push({ word: cleanWord, position: index + 1 });
      }
    });

    // Check if all words are valid
    if (invalidWords.length > 0) {
      errors.push(`Invalid words found: ${invalidWords.map(({ word, position }) => `"${word}" at position ${position}`).join(', ')}`);
    }

    return {
      isValid: invalidWords.length === 0,
      errors,
      validWords,
      invalidWords
    };
  }, [wordlist]);

  return {
    wordlist,
    isLoading,
    validateSeedPhrase,
    validateWord
  };
};
