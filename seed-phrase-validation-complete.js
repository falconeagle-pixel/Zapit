// Complete 12-Word Seed Phrase Validation Logic
// This is a standalone implementation you can use in any app

// =============================================================================
// 1. BIP39 WORDLIST LOADER
// =============================================================================

/**
 * Loads BIP39 wordlist from a text file
 * @param {string} wordlistUrl - URL to the wordlist file
 * @returns {Promise<string[]>} Array of 2048 BIP39 words
 */
const loadBIP39Wordlist = async (wordlistUrl = '/seedphrase.txt') => {
  try {
    const response = await fetch(wordlistUrl);
    const text = await response.text();
    const words = text.trim().split('\n').map(word => word.trim().toLowerCase());
    
    // Validate wordlist integrity
    if (words.length !== 2048) {
      throw new Error(`Invalid wordlist: Expected 2048 words, got ${words.length}`);
    }
    
    // Check for duplicates
    const uniqueWords = new Set(words);
    if (uniqueWords.size !== words.length) {
      throw new Error('Wordlist contains duplicate words');
    }
    
    console.log('✅ BIP39 wordlist loaded successfully');
    console.log(`   - Total words: ${words.length}`);
    console.log(`   - First 5 words: ${words.slice(0, 5).join(', ')}`);
    console.log(`   - Last 5 words: ${words.slice(-5).join(', ')}`);
    
    return words;
  } catch (error) {
    console.error('❌ Failed to load wordlist:', error);
    return [];
  }
};

// =============================================================================
// 2. VALIDATION FUNCTIONS
// =============================================================================

/**
 * Validates a single word against BIP39 wordlist
 * @param {string} word - Word to validate
 * @param {string[]} wordlist - BIP39 wordlist
 * @returns {boolean} True if word is valid
 */
const validateWord = (word, wordlist) => {
  if (!word || !wordlist || wordlist.length === 0) return false;
  return wordlist.includes(word.trim().toLowerCase());
};

/**
 * Validates a complete 12-word seed phrase
 * @param {string} seedPhrase - 12-word seed phrase
 * @param {string[]} wordlist - BIP39 wordlist
 * @returns {Object} Validation result with details
 */
const validateSeedPhrase = (seedPhrase, wordlist) => {
  const result = {
    isValid: false,
    errors: [],
    validWords: [],
    invalidWords: [],
    wordCount: 0
  };

  // Check if wordlist is loaded
  if (!wordlist || wordlist.length === 0) {
    result.errors.push('Wordlist not loaded');
    return result;
  }

  // Check if input is valid
  if (!seedPhrase || typeof seedPhrase !== 'string') {
    result.errors.push('Invalid seed phrase input');
    return result;
  }

  // Split into words and normalize
  const words = seedPhrase.trim().toLowerCase().split(/\s+/);
  result.wordCount = words.length;

  // Check if exactly 12 words
  if (words.length !== 12) {
    result.errors.push(`Seed phrase must contain exactly 12 words, got ${words.length}`);
    return result;
  }

  // Validate each word
  words.forEach((word, index) => {
    const cleanWord = word.trim().toLowerCase();
    if (wordlist.includes(cleanWord)) {
      result.validWords.push(cleanWord);
    } else {
      result.invalidWords.push({ word: cleanWord, position: index + 1 });
    }
  });

  // Check if all words are valid
  if (result.invalidWords.length > 0) {
    result.errors.push(`Invalid words found: ${result.invalidWords.map(({ word, position }) => `"${word}" at position ${position}`).join(', ')}`);
  }

  result.isValid = result.invalidWords.length === 0;
  return result;
};

// =============================================================================
// 3. REACT HOOK (for React applications)
// =============================================================================

/**
 * React hook for seed phrase validation
 * @param {string} wordlistUrl - URL to wordlist file
 * @returns {Object} Hook return object
 */
const useSeedPhraseValidation = (wordlistUrl = '/seedphrase.txt') => {
  const [wordlist, setWordlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadWordlist = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const words = await loadBIP39Wordlist(wordlistUrl);
        if (words.length === 0) {
          throw new Error('Failed to load wordlist');
        }
        setWordlist(words);
      } catch (err) {
        setError(err.message);
        console.error('Wordlist loading error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadWordlist();
  }, [wordlistUrl]);

  const validateWord = useCallback((word) => {
    return validateWord(word, wordlist);
  }, [wordlist]);

  const validateSeedPhrase = useCallback((seedPhrase) => {
    return validateSeedPhrase(seedPhrase, wordlist);
  }, [wordlist]);

  return {
    wordlist,
    isLoading,
    error,
    validateWord,
    validateSeedPhrase
  };
};

// =============================================================================
// 4. VANILLA JAVASCRIPT IMPLEMENTATION
// =============================================================================

/**
 * Vanilla JS class for seed phrase validation
 */
class SeedPhraseValidator {
  constructor(wordlistUrl = '/seedphrase.txt') {
    this.wordlist = [];
    this.isLoading = false;
    this.error = null;
    this.wordlistUrl = wordlistUrl;
  }

  async loadWordlist() {
    this.isLoading = true;
    this.error = null;

    try {
      this.wordlist = await loadBIP39Wordlist(this.wordlistUrl);
      if (this.wordlist.length === 0) {
        throw new Error('Failed to load wordlist');
      }
    } catch (err) {
      this.error = err.message;
      console.error('Wordlist loading error:', err);
    } finally {
      this.isLoading = false;
    }
  }

  validateWord(word) {
    return validateWord(word, this.wordlist);
  }

  validateSeedPhrase(seedPhrase) {
    return validateSeedPhrase(seedPhrase, this.wordlist);
  }

  // Real-time validation for input fields
  validateInputField(inputElement, errorElement) {
    const word = inputElement.value.trim();
    const isValid = this.validateWord(word);
    
    if (word && !isValid) {
      inputElement.classList.add('invalid');
      if (errorElement) {
        errorElement.textContent = 'Invalid word';
        errorElement.style.display = 'block';
      }
    } else {
      inputElement.classList.remove('invalid');
      if (errorElement) {
        errorElement.style.display = 'none';
      }
    }
    
    return isValid;
  }
}

// =============================================================================
// 5. COMPLETE REACT COMPONENT EXAMPLE
// =============================================================================

const SeedPhraseInput = ({ onValidSeedPhrase }) => {
  const { wordlist, isLoading, validateWord, validateSeedPhrase } = useSeedPhraseValidation();
  const [seedWords, setSeedWords] = useState(Array(12).fill(''));
  const [wordValidationStates, setWordValidationStates] = useState(Array(12).fill(true));
  const [seedPhraseErrors, setSeedPhraseErrors] = useState([]);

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

  const handleSubmit = () => {
    const seedPhrase = seedWords.join(' ');
    const validation = validateSeedPhrase(seedPhrase);
    
    if (validation.isValid) {
      onValidSeedPhrase(seedPhrase);
    } else {
      setSeedPhraseErrors(validation.errors);
    }
  };

  if (isLoading) {
    return <div>Loading wordlist...</div>;
  }

  return (
    <div className="seed-phrase-container">
      <div className="grid grid-cols-2 gap-3">
        {seedWords.map((word, i) => (
          <div key={i} className="relative">
            <input
              placeholder={`Word ${i + 1}`}
              value={word}
              onChange={(e) => handleWordChange(i, e.target.value)}
              className={`border rounded-lg px-3 py-2 text-sm ${
                word.trim() && !wordValidationStates[i] 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-slate-200'
              }`}
            />
            {word.trim() && !wordValidationStates[i] && (
              <div className="absolute -bottom-5 left-0 text-xs text-red-500">
                Invalid word
              </div>
            )}
          </div>
        ))}
      </div>
      
      {seedPhraseErrors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mt-4">
          <div className="text-sm text-red-800">
            <strong>Validation Errors:</strong>
            <ul className="mt-1 list-disc list-inside">
              {seedPhraseErrors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      
      <button 
        onClick={handleSubmit}
        disabled={seedPhraseErrors.length > 0}
        className={`w-full py-4 font-semibold rounded-xl transition-colors mt-4 ${
          seedPhraseErrors.length > 0
            ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        Continue
      </button>
    </div>
  );
};

// =============================================================================
// 6. USAGE EXAMPLES
// =============================================================================

// Example 1: Vanilla JavaScript
const validator = new SeedPhraseValidator();
await validator.loadWordlist();

const result = validator.validateSeedPhrase('abandon ability able about above absent absorb abstract absurd abuse access accident');
console.log('Validation result:', result);

// Example 2: React Hook
const MyComponent = () => {
  const { wordlist, isLoading, validateSeedPhrase } = useSeedPhraseValidation();
  
  const handleValidation = (seedPhrase) => {
    const result = validateSeedPhrase(seedPhrase);
    if (result.isValid) {
      console.log('Valid seed phrase!');
    } else {
      console.log('Invalid seed phrase:', result.errors);
    }
  };
  
  return <div>Your component here</div>;
};

// Example 3: Direct function calls
const wordlist = await loadBIP39Wordlist('/seedphrase.txt');
const validation = validateSeedPhrase('your seed phrase here', wordlist);

// =============================================================================
// 7. CSS STYLES (add to your CSS file)
// =============================================================================

const cssStyles = `
.seed-phrase-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.seed-phrase-container input {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 12px;
  font-size: 14px;
  background-color: #f8fafc;
  transition: all 0.2s;
}

.seed-phrase-container input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.seed-phrase-container input.invalid {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.seed-phrase-container .error-message {
  color: #ef4444;
  font-size: 12px;
  margin-top: 4px;
}

.seed-phrase-container .validation-errors {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  padding: 12px;
  margin-top: 16px;
}

.seed-phrase-container .validation-errors strong {
  color: #991b1b;
  font-size: 14px;
}

.seed-phrase-container .validation-errors ul {
  margin-top: 8px;
  padding-left: 20px;
}

.seed-phrase-container .validation-errors li {
  color: #991b1b;
  font-size: 12px;
  margin-bottom: 4px;
}
`;

// =============================================================================
// 8. EXPORTS (for module systems)
// =============================================================================

// For Node.js/CommonJS
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    loadBIP39Wordlist,
    validateWord,
    validateSeedPhrase,
    useSeedPhraseValidation,
    SeedPhraseValidator,
    SeedPhraseInput
  };
}

// For ES6 modules
if (typeof exports !== 'undefined') {
  export {
    loadBIP39Wordlist,
    validateWord,
    validateSeedPhrase,
    useSeedPhraseValidation,
    SeedPhraseValidator,
    SeedPhraseInput
  };
}

// For browser global
if (typeof window !== 'undefined') {
  window.SeedPhraseValidation = {
    loadBIP39Wordlist,
    validateWord,
    validateSeedPhrase,
    useSeedPhraseValidation,
    SeedPhraseValidator,
    SeedPhraseInput
  };
}
