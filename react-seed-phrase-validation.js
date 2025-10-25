// React Hook for 12-Word Seed Phrase Validation
// Just the React code - no components

import { useState, useEffect, useCallback } from 'react';

const useSeedPhraseValidation = (wordlistUrl = '/seedphrase.txt') => {
  const [wordlist, setWordlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load BIP39 wordlist
  useEffect(() => {
    const loadWordlist = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await fetch(wordlistUrl);
        const text = await response.text();
        const words = text.trim().split('\n').map(word => word.trim().toLowerCase());
        
        if (words.length !== 2048) {
          throw new Error(`Invalid wordlist: Expected 2048 words, got ${words.length}`);
        }
        
        setWordlist(words);
        console.log('✅ BIP39 wordlist loaded successfully');
      } catch (err) {
        setError(err.message);
        console.error('❌ Failed to load wordlist:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadWordlist();
  }, [wordlistUrl]);

  // Validate a single word
  const validateWord = useCallback((word) => {
    if (!word || wordlist.length === 0) return true;
    return wordlist.includes(word.trim().toLowerCase());
  }, [wordlist]);

  // Validate complete seed phrase
  const validateSeedPhrase = useCallback((seedPhrase) => {
    const result = {
      isValid: false,
      errors: [],
      validWords: [],
      invalidWords: []
    };

    if (!wordlist || wordlist.length === 0) {
      result.errors.push('Wordlist not loaded');
      return result;
    }

    if (!seedPhrase || typeof seedPhrase !== 'string') {
      result.errors.push('Invalid input');
      return result;
    }

    const words = seedPhrase.trim().toLowerCase().split(/\s+/);
    
    if (words.length !== 12) {
      result.errors.push(`Must be exactly 12 words, got ${words.length}`);
      return result;
    }

    words.forEach((word, index) => {
      const cleanWord = word.trim().toLowerCase();
      if (wordlist.includes(cleanWord)) {
        result.validWords.push(cleanWord);
      } else {
        result.invalidWords.push({ word: cleanWord, position: index + 1 });
      }
    });

    if (result.invalidWords.length > 0) {
      result.errors.push(`Invalid words: ${result.invalidWords.map(({ word, position }) => `"${word}" at position ${position}`).join(', ')}`);
    }

    result.isValid = result.invalidWords.length === 0;
    return result;
  }, [wordlist]);

  return {
    wordlist,
    isLoading,
    error,
    validateWord,
    validateSeedPhrase
  };
};

export default useSeedPhraseValidation;

// Usage in your component:
/*
const MyComponent = () => {
  const { wordlist, isLoading, validateWord, validateSeedPhrase } = useSeedPhraseValidation();
  const [seedWords, setSeedWords] = useState(Array(12).fill(''));
  const [wordValidationStates, setWordValidationStates] = useState(Array(12).fill(true));
  const [seedPhraseErrors, setSeedPhraseErrors] = useState([]);

  // Handle individual word changes
  const handleWordChange = (index, value) => {
    const newWords = [...seedWords];
    newWords[index] = value;
    setSeedWords(newWords);

    // Validate individual word
    if (value.trim() && !isLoading) {
      const isValid = validateWord(value);
      const newValidationStates = [...wordValidationStates];
      newValidationStates[index] = isValid;
      setWordValidationStates(newValidationStates);
    }

    // Validate entire seed phrase
    const seedPhrase = newWords.join(' ');
    if (seedPhrase.trim()) {
      const validation = validateSeedPhrase(seedPhrase);
      setSeedPhraseErrors(validation.errors);
    } else {
      setSeedPhraseErrors([]);
    }
  };

  // Validate complete seed phrase
  const validateCurrentSeedPhrase = () => {
    const seedPhrase = seedWords.join(' ');
    const validation = validateSeedPhrase(seedPhrase);
    setSeedPhraseErrors(validation.errors);
    return validation.isValid;
  };

  // Handle form submission
  const handleSubmit = () => {
    if (validateCurrentSeedPhrase()) {
      console.log('Valid seed phrase:', seedWords.join(' '));
      // Proceed with valid seed phrase
    }
  };

  return (
    <div>
      {isLoading && <div>Loading wordlist...</div>}
      
      <div className="grid grid-cols-2 gap-3">
        {seedWords.map((word, i) => (
          <input
            key={i}
            placeholder={`Word ${i + 1}`}
            value={word}
            onChange={(e) => handleWordChange(i, e.target.value)}
            className={`border rounded-lg px-3 py-2 ${
              word.trim() && !wordValidationStates[i] 
                ? 'border-red-500' 
                : 'border-slate-200'
            }`}
          />
        ))}
      </div>
      
      {seedPhraseErrors.length > 0 && (
        <div className="text-red-600 text-sm mt-2">
          {seedPhraseErrors.map((error, index) => (
            <div key={index}>{error}</div>
          ))}
        </div>
      )}
      
      <button 
        onClick={handleSubmit}
        disabled={seedPhraseErrors.length > 0}
        className={`w-full py-4 rounded-xl ${
          seedPhraseErrors.length > 0
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 text-white'
        }`}
      >
        Continue
      </button>
    </div>
  );
};
*/
