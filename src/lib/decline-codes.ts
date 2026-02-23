import { DeclineCode } from './types';

export const DECLINE_CODES: DeclineCode[] = [
  {
    code: 'D01',
    name: 'Insufficient Funds',
    description: 'The cardholder\'s account does not have enough available balance to cover the transaction amount. This is the most common decline reason across all regions.',
    category: 'issuer',
    severity: 'low',
    resolutionSteps: [
      'Ask the cardholder to verify their available balance',
      'Suggest using an alternative payment method',
      'Recommend trying a lower amount if partial payment is supported',
      'The cardholder may need to transfer funds or wait for a pending deposit'
    ],
    commonCauses: [
      'Account balance below transaction amount',
      'Pending transactions reducing available balance',
      'Monthly spending limit reached',
      'Holds from hotels or gas stations reducing available balance'
    ]
  },
  {
    code: 'D02',
    name: 'Expired Card',
    description: 'The card used for the transaction has passed its expiration date. The issuing bank will not authorize transactions on expired cards.',
    category: 'issuer',
    severity: 'low',
    resolutionSteps: [
      'Ask the cardholder to check the expiration date on their card',
      'Suggest using the replacement card if one was issued',
      'Recommend contacting the issuing bank for a new card',
      'Verify the expiration date was entered correctly'
    ],
    commonCauses: [
      'Card physically expired',
      'Replacement card not yet activated',
      'Incorrect expiration date entered',
      'Auto-renewal card not received by cardholder'
    ]
  },
  {
    code: 'D03',
    name: 'Do Not Honor',
    description: 'A generic decline from the issuing bank without a specific reason. The bank has chosen not to authorize the transaction. This is a catch-all code that may require cardholder to contact their bank.',
    category: 'issuer',
    severity: 'medium',
    resolutionSteps: [
      'Advise the cardholder to contact their issuing bank directly',
      'Suggest trying the transaction again after a few minutes',
      'Recommend using an alternative payment method',
      'If persistent, the cardholder may need to pre-authorize the transaction with their bank'
    ],
    commonCauses: [
      'Bank risk assessment triggered',
      'Unusual spending pattern detected',
      'Geographic restriction on the card',
      'Internal bank policy violation'
    ]
  },
  {
    code: 'D04',
    name: 'Invalid Card Number',
    description: 'The card number provided does not pass validation checks (Luhn algorithm) or is not recognized by the card network.',
    category: 'network',
    severity: 'low',
    resolutionSteps: [
      'Ask the cardholder to re-enter the card number carefully',
      'Verify no digits were transposed or missing',
      'Check that the correct card type was selected',
      'If the card is new, it may not yet be activated'
    ],
    commonCauses: [
      'Typo in card number entry',
      'Card number copied incorrectly',
      'Using a deactivated or canceled card',
      'Virtual card number expired'
    ]
  },
  {
    code: 'D05',
    name: 'Stolen Card',
    description: 'The card has been reported as stolen. No further authorization attempts should be made. This is a security-critical decline.',
    category: 'fraud',
    severity: 'critical',
    resolutionSteps: [
      'Do NOT retry the transaction',
      'Do NOT return the card if presented in person',
      'Flag the transaction for fraud review',
      'Advise using a completely different payment method',
      'Report the incident to the fraud prevention team'
    ],
    commonCauses: [
      'Card reported stolen by the legitimate cardholder',
      'Bank detected unauthorized use',
      'Card compromised in a data breach',
      'Skimming or cloning detected'
    ]
  },
  {
    code: 'D06',
    name: 'Processor Decline',
    description: 'The payment processor declined the transaction due to internal rules or connectivity issues. This is not related to the cardholder\'s account.',
    category: 'processor',
    severity: 'medium',
    resolutionSteps: [
      'Wait 2-3 minutes and retry the transaction',
      'Check processor status page for known outages',
      'If retries fail, try routing through an alternative processor',
      'Escalate to the payment operations team if the issue persists'
    ],
    commonCauses: [
      'Processor system maintenance',
      'Temporary connectivity issue',
      'Processor risk rules triggered',
      'Rate limiting on the merchant account'
    ]
  },
  {
    code: 'D07',
    name: 'Exceeds Withdrawal Limit',
    description: 'The transaction amount exceeds the cardholder\'s daily or per-transaction withdrawal limit set by the issuing bank.',
    category: 'issuer',
    severity: 'low',
    resolutionSteps: [
      'Suggest splitting the transaction into smaller amounts',
      'Advise the cardholder to request a temporary limit increase from their bank',
      'Recommend trying the transaction at a different time (next day)',
      'Use an alternative payment method for the full amount'
    ],
    commonCauses: [
      'Daily transaction limit reached',
      'Single transaction amount exceeds limit',
      'International transaction limits applied',
      'New account with restricted limits'
    ]
  },
  {
    code: 'D08',
    name: 'Lost Card',
    description: 'The card has been reported as lost by the cardholder. Authorization attempts will be denied. Similar to stolen card handling.',
    category: 'fraud',
    severity: 'critical',
    resolutionSteps: [
      'Do NOT retry the transaction',
      'Flag for fraud review if suspicious activity is detected',
      'Advise the customer to use an alternative payment method',
      'If in person, retain the card and contact the bank'
    ],
    commonCauses: [
      'Cardholder reported card as lost',
      'Replacement card already issued',
      'Old card details being used after reporting loss'
    ]
  },
  {
    code: 'D09',
    name: 'CVV Mismatch',
    description: 'The Card Verification Value (CVV/CVC) entered does not match the one on file with the issuing bank. This is a security verification failure.',
    category: 'cardholder',
    severity: 'medium',
    resolutionSteps: [
      'Ask the cardholder to re-enter the CVV from the back of their card',
      'Verify they are reading the correct 3 or 4 digit code',
      'For Amex, remind them the code is 4 digits on the front',
      'If repeated failures, suggest contacting the issuing bank'
    ],
    commonCauses: [
      'Incorrect CVV entered',
      'Using stored credentials with outdated CVV',
      'Card recently replaced with new CVV',
      'Confusing CVV with PIN'
    ]
  },
  {
    code: 'D10',
    name: 'Restricted Card',
    description: 'The card has been restricted by the issuing bank for certain types of transactions, merchants, or geographic regions.',
    category: 'issuer',
    severity: 'medium',
    resolutionSteps: [
      'Advise the cardholder to contact their bank to remove restrictions',
      'Check if the merchant category is blocked on the card',
      'Verify international transactions are enabled',
      'Suggest using a different card without restrictions'
    ],
    commonCauses: [
      'Card restricted to domestic transactions only',
      'Merchant category code (MCC) blocked',
      'Corporate card with spending category limits',
      'Parental controls on the account'
    ]
  },
  {
    code: 'D11',
    name: 'Suspected Fraud',
    description: 'The issuing bank\'s fraud detection system has flagged this transaction as potentially fraudulent based on spending patterns, location, or other risk factors.',
    category: 'fraud',
    severity: 'high',
    resolutionSteps: [
      'Advise the cardholder to contact their bank to verify the transaction',
      'The bank may send an SMS or push notification for verification',
      'After verification, retry the transaction',
      'If the cardholder confirms it\'s legitimate, the bank can whitelist the merchant'
    ],
    commonCauses: [
      'Unusual transaction amount for this cardholder',
      'Transaction from unexpected geographic location',
      'Rapid succession of transactions',
      'First-time purchase at this merchant type'
    ]
  },
  {
    code: 'D12',
    name: 'Authentication Required',
    description: 'The transaction requires additional authentication (3D Secure / Verified by Visa / Mastercard SecureCode) that was not completed.',
    category: 'network',
    severity: 'medium',
    resolutionSteps: [
      'Ensure 3D Secure is properly implemented in the checkout flow',
      'Retry the transaction with 3DS authentication enabled',
      'If the cardholder abandoned 3DS, guide them through the process',
      'Check if the 3DS service is experiencing issues'
    ],
    commonCauses: [
      '3D Secure challenge not completed by cardholder',
      '3DS timeout during authentication',
      'Merchant not enrolled in 3DS program',
      'Bank requires SCA (Strong Customer Authentication)'
    ]
  },
  {
    code: 'D13',
    name: 'Invalid Transaction',
    description: 'The transaction request was malformed or contained invalid data that the processor or network could not process.',
    category: 'processor',
    severity: 'low',
    resolutionSteps: [
      'Verify all transaction parameters are correctly formatted',
      'Check currency code matches the processor requirements',
      'Ensure the amount is within acceptable ranges',
      'Review API logs for specific field validation errors'
    ],
    commonCauses: [
      'Incorrect currency code for the region',
      'Amount formatting error (too many decimals)',
      'Missing required transaction fields',
      'Duplicate transaction ID'
    ]
  },
  {
    code: 'D14',
    name: 'Network Unavailable',
    description: 'The card network (Visa, Mastercard, etc.) is temporarily unavailable or experiencing connectivity issues between the processor and the issuing bank.',
    category: 'network',
    severity: 'high',
    resolutionSteps: [
      'Wait 5-10 minutes and retry the transaction',
      'Check card network status pages for known issues',
      'If the cardholder has cards on multiple networks, try an alternative',
      'Escalate to payment operations if affecting multiple transactions'
    ],
    commonCauses: [
      'Card network maintenance window',
      'Regional network outage',
      'Connectivity issues between processor and network',
      'High traffic causing timeouts'
    ]
  },
  {
    code: 'D15',
    name: 'Currency Not Supported',
    description: 'The card or processor does not support the currency in which the transaction was attempted. Common in cross-border Latin American payments.',
    category: 'processor',
    severity: 'low',
    resolutionSteps: [
      'Verify the transaction currency is supported by the processor',
      'Check if the card supports international/multi-currency transactions',
      'Try processing in the local currency of the card\'s issuing country',
      'Enable dynamic currency conversion if available'
    ],
    commonCauses: [
      'Attempting USD transaction on local-currency-only card',
      'Processor not configured for the requested currency',
      'Cross-border transaction with unsupported currency pair',
      'Local regulations restricting certain currencies'
    ]
  }
];

export function getDeclineCode(code: string): DeclineCode | undefined {
  return DECLINE_CODES.find(dc => dc.code === code);
}

export function searchDeclineCodes(query: string): DeclineCode[] {
  const q = query.toLowerCase();
  return DECLINE_CODES.filter(dc =>
    dc.code.toLowerCase().includes(q) ||
    dc.name.toLowerCase().includes(q) ||
    dc.description.toLowerCase().includes(q) ||
    dc.category.toLowerCase().includes(q) ||
    dc.commonCauses.some(c => c.toLowerCase().includes(q)) ||
    dc.resolutionSteps.some(s => s.toLowerCase().includes(q))
  );
}
