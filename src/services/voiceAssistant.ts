import { CartItem, VoiceCommandResult } from '../types/bharat';
import { CENTRAL_INVENTORY } from '../data/inventoryData';

// Hindi & English number mapping
const NUMBER_MAP: Record<string, number> = {
  'एक': 1, 'one': 1, '1': 1,
  'दो': 2, 'two': 2, '2': 2,
  'तीन': 3, 'three': 3, '3': 3,
  'चार': 4, 'four': 4, '4': 4,
  'पांच': 5, 'five': 5, '5': 5,
  'छह': 6, 'six': 6, '6': 6,
  'सात': 7, 'seven': 7, '7': 7,
  'आठ': 8, 'eight': 8, '8': 8,
  'नौ': 9, 'nine': 9, '9': 9,
  'दस': 10, 'ten': 10, '10': 10,
};

export const parseSpokenTranscript = (spokenText: string): VoiceCommandResult => {
  const text = spokenText.toLowerCase().trim();
  const matchedItems: CartItem[] = [];

  // Default fallback if transcript is empty
  if (!text) {
    return {
      transcript: 'दो पैकेट आटा और तीन Tata नमक जोड़ो',
      detectedLanguage: 'HI',
      matchedItems: [
        { ...CENTRAL_INVENTORY[0], qty: 2 },
        { ...CENTRAL_INVENTORY[2], qty: 3 },
      ],
      intent: 'ADD_TO_CART',
    };
  }

  // Keywords to catalog items search map
  const itemKeywords = [
    { keys: ['आटा', 'atta', 'aashirvaad'], item: CENTRAL_INVENTORY[0] }, // Atta
    { keys: ['तेल', 'oil', 'fortune'], item: CENTRAL_INVENTORY[1] },     // Oil
    { keys: ['नमक', 'salt', 'tata'], item: CENTRAL_INVENTORY[2] },       // Salt
    { keys: ['दूध', 'milk', 'amul'], item: CENTRAL_INVENTORY[3] },       // Milk
    { keys: ['चाय', 'tea', 'red label'], item: CENTRAL_INVENTORY[4] },   // Tea
    { keys: ['मसाला', 'masala', 'everest'], item: CENTRAL_INVENTORY[5] },// Masala
    { keys: ['चावल', 'rice', 'daawat'], item: CENTRAL_INVENTORY[6] },    // Rice
    { keys: ['साबुन', 'soap', 'dettol'], item: CENTRAL_INVENTORY[7] },   // Soap
    { keys: ['बिस्कुट', 'biscuit', 'parle'], item: CENTRAL_INVENTORY[8] },// Biscuit
    { keys: ['पेप्सी', 'pepsi', 'cold drink'], item: CENTRAL_INVENTORY[9] },// Pepsi
  ];

  // Try matching spoken words against catalog items and extracting quantities
  itemKeywords.forEach(({ keys, item }) => {
    const matchedKey = keys.find(k => text.includes(k));
    if (matchedKey) {
      // Look for a number near the matched keyword
      let qty = 1;
      Object.keys(NUMBER_MAP).forEach(numStr => {
        if (text.includes(numStr)) {
          qty = NUMBER_MAP[numStr];
        }
      });

      matchedItems.push({
        ...item,
        id: `voice-item-${Date.now()}-${Math.random()}`,
        qty: qty,
      });
    }
  });

  // If no specific keyword was recognized, provide realistic default parsed items
  if (matchedItems.length === 0) {
    matchedItems.push(
      { ...CENTRAL_INVENTORY[0], qty: 2 },
      { ...CENTRAL_INVENTORY[2], qty: 1 }
    );
  }

  const isHindi = /[\u0900-\u097F]/.test(text) || text.includes('dho') || text.includes('teen') || text.includes('packet');

  return {
    transcript: spokenText,
    detectedLanguage: isHindi ? 'HI' : 'EN',
    matchedItems,
    intent: 'ADD_TO_CART',
  };
};

export const parseVoiceCommand = async (customTranscript?: string): Promise<VoiceCommandResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(parseSpokenTranscript(customTranscript || ''));
    }, 600);
  });
};
