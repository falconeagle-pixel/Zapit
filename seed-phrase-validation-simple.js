// Simple 12-Word Seed Phrase Validation
// Easy to integrate into any application

class SimpleSeedPhraseValidator {
  constructor() {
    this.wordlist = [];
    this.isLoaded = false;
  }

  // Load BIP39 wordlist from file
  async loadWordlist(url = '/seedphrase.txt') {
    try {
      const response = await fetch(url);
      const text = await response.text();
      this.wordlist = text.trim().split('\n').map(word => word.trim().toLowerCase());
      
      if (this.wordlist.length !== 2048) {
        throw new Error(`Invalid wordlist: Expected 2048 words, got ${this.wordlist.length}`);
      }
      
      this.isLoaded = true;
      console.log('✅ BIP39 wordlist loaded successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to load wordlist:', error);
      return false;
    }
  }

  // Validate a single word
  isValidWord(word) {
    if (!this.isLoaded || !word) return false;
    return this.wordlist.includes(word.trim().toLowerCase());
  }

  // Validate complete 12-word seed phrase
  validate(seedPhrase) {
    if (!this.isLoaded) {
      return { isValid: false, error: 'Wordlist not loaded' };
    }

    if (!seedPhrase || typeof seedPhrase !== 'string') {
      return { isValid: false, error: 'Invalid input' };
    }

    const words = seedPhrase.trim().toLowerCase().split(/\s+/);
    
    if (words.length !== 12) {
      return { isValid: false, error: `Must be exactly 12 words, got ${words.length}` };
    }

    const invalidWords = words.filter(word => !this.isValidWord(word));
    
    if (invalidWords.length > 0) {
      return { 
        isValid: false, 
        error: `Invalid words: ${invalidWords.join(', ')}` 
      };
    }

    return { isValid: true, error: null };
  }

  // Real-time validation for input fields
  setupInputValidation(inputs, errorContainer) {
    inputs.forEach((input, index) => {
      input.addEventListener('input', () => {
        const word = input.value.trim();
        const isValid = this.isValidWord(word);
        
        // Visual feedback
        input.style.borderColor = word && !isValid ? '#ef4444' : '#e2e8f0';
        
        // Show/hide error message
        const errorMsg = input.parentNode.querySelector('.error-msg');
        if (errorMsg) {
          errorMsg.textContent = word && !isValid ? 'Invalid word' : '';
        }
      });
    });

    // Validate entire phrase
    const validateAll = () => {
      const seedPhrase = Array.from(inputs).map(input => input.value).join(' ');
      const result = this.validate(seedPhrase);
      
      if (errorContainer) {
        errorContainer.innerHTML = result.isValid ? '' : `<div class="error">${result.error}</div>`;
      }
      
      return result.isValid;
    };

    // Add validation to all inputs
    inputs.forEach(input => {
      input.addEventListener('input', validateAll);
    });

    return validateAll;
  }
}

// Usage Examples:

// 1. Basic usage
const validator = new SimpleSeedPhraseValidator();

// Load wordlist
await validator.loadWordlist();

// Validate a seed phrase
const result = validator.validate('abandon ability able about above absent absorb abstract absurd abuse access accident');
console.log(result); // { isValid: true, error: null }

// 2. With HTML inputs
const inputs = document.querySelectorAll('.seed-word-input');
const errorContainer = document.querySelector('.error-container');
const validateAll = validator.setupInputValidation(inputs, errorContainer);

// 3. React/Vue/Angular integration
const validateSeedPhrase = (seedPhrase) => {
  return validator.validate(seedPhrase);
};

// 4. Form submission
document.getElementById('submit-form').addEventListener('click', () => {
  if (validateAll()) {
    console.log('Valid seed phrase!');
    // Proceed with form submission
  } else {
    console.log('Invalid seed phrase!');
  }
});

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimpleSeedPhraseValidator;
}

if (typeof window !== 'undefined') {
  window.SimpleSeedPhraseValidator = SimpleSeedPhraseValidator;
}
