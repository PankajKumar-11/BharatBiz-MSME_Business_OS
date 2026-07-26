import { CartItem, VoiceCommandResult } from '../types/bharat';

export const parseVoiceCommand = async (inputTranscript?: string): Promise<VoiceCommandResult> => {
  const sampleVoicePrompts = [
    {
      transcript: 'दो पैकेट आशीर्वाद आटा और तीन टाटा नमक बिल करो',
      language: 'HI' as const,
      items: [
        { id: 'v1', name: 'Atta 5kg (Aashirvaad)', hindiName: 'आटा 5 किलो', category: 'Groceries', qty: 2, unit: 'pack', price: 230, gstRate: 5, hsnCode: '1101', stockQty: 45 },
        { id: 'v2', name: 'Tata Salt 1kg', hindiName: 'टाटा नमक 1 किलो', category: 'Groceries', qty: 3, unit: 'pack', price: 28, gstRate: 0, hsnCode: '2501', stockQty: 80 }
      ]
    },
    {
      transcript: 'Add 2 bottles of Fortune Oil and 1 Surf Excel',
      language: 'EN' as const,
      items: [
        { id: 'v3', name: 'Fortune Sunlite Oil 1L', hindiName: 'फॉर्च्यून तेल 1 ली', category: 'Oils', qty: 2, unit: 'bottle', price: 145, gstRate: 5, hsnCode: '1512', stockQty: 18 },
        { id: 'v4', name: 'Surf Excel Washing Powder 1kg', hindiName: 'सर्फ एक्सेल 1 किलो', category: 'Detergents', qty: 1, unit: 'pack', price: 195, gstRate: 18, hsnCode: '3402', stockQty: 12 }
      ]
    }
  ];

  return new Promise((resolve) => {
    setTimeout(() => {
      const chosen = sampleVoicePrompts[Math.floor(Math.random() * sampleVoicePrompts.length)];
      resolve({
        transcript: inputTranscript || chosen.transcript,
        detectedLanguage: chosen.language,
        matchedItems: chosen.items,
        intent: 'ADD_TO_CART'
      });
    }, 1000);
  });
};
