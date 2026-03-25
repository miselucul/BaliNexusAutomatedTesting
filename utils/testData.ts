// utils/testData.ts

/**
 * QA Test Data for BaliNexus E2E Automation
 * Purpose:
 * - Centralized test data for positive, negative, and edge cases
 * - Used across multiple test scenarios (forms, filters, subscriptions)
 */

export const testData = {
  
  //positive test data
  validUser: {
    name: 'QA',
    email: 'qatesting@test.com',
    phone: '81234567890',
    message: 'I am interested in investing in Bali properties.',
  },

  validSubscription: {
    email: 'qatesting@test.com',
  },

  //negative test data
  invalidInputs: {
    emptyFields: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },

    invalidEmailFormats: {
      noAtSymbol: 'invalidemail.com',
      noDomain: 'test@',
      noUsername: '@test.com',
      specialCharacters: 'test@@example..com',
    },

    invalidPhoneNumbers: {
      tooShort: '123',
      tooLong: '12345678901234567890',
      withLetters: '81234abcde',
      withSymbols: '+62-812-3456-7890',
    },

    longInputValues: {
      name: 'A'.repeat(300),
      email: `test${'a'.repeat(200)}@example.com`,
      message: 'M'.repeat(1000),
    },
  },

  //edge cases data
  edgeCases: {
    borderlinePhone: '8123456789', // minimum valid length
    borderlineEmail: 'a@b.co',
    whitespaceInput: '   ',
    sqlInjectionAttempt: "' OR 1=1 --",
    xssAttempt: "<script>alert('XSS')</script>",
  },

  //filter test data
  filters: {
    validLocation: 'Canggu',
    invalidLocation: 'UnknownPlaceXYZ',
    priceRange: {
      min: 100000,
      max: 500000,
    },
  },

  //language selection test data
  languages: {
    default: 'EN',
    alternatives: ['ID', 'DE', 'FR'],
  },
};