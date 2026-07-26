import { CartItem, VisualOcrResult } from '../types/bharat';

export const scanVisualReceipt = async (file: File | string): Promise<VisualOcrResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        storeName: 'Gupta Traders & Kirana Store',
        confidenceScore: 98.4,
        rawText: `GUPTA TRADERS - BILL #482
Atta 5kg Aashirvaad - 2 x Rs 230 (GST 5%) HSN 1101
Tata Salt 1kg - 3 x Rs 28 (GST 0%) HSN 2501
Fortune Sunlite Oil 1L - 2 x Rs 145 (GST 5%) HSN 1512
Surf Excel Fast 1kg - 1 x Rs 195 (GST 18%) HSN 3402
TOTAL BILL: Rs 1001`,
        scannedItems: [
          {
            id: 'ocr-1',
            name: 'Atta 5kg (Aashirvaad)',
            hindiName: 'आटा 5 किलो',
            category: 'Groceries',
            qty: 2,
            unit: 'pack',
            price: 230,
            gstRate: 5,
            hsnCode: '1101',
            stockQty: 45
          },
          {
            id: 'ocr-2',
            name: 'Tata Salt 1kg',
            hindiName: 'टाटा नमक 1 किलो',
            category: 'Groceries',
            qty: 3,
            unit: 'pack',
            price: 28,
            gstRate: 0,
            hsnCode: '2501',
            stockQty: 80
          },
          {
            id: 'ocr-3',
            name: 'Fortune Sunlite Oil 1L',
            hindiName: 'फॉर्च्यून तेल 1 ली',
            category: 'Oils',
            qty: 2,
            unit: 'bottle',
            price: 145,
            gstRate: 5,
            hsnCode: '1512',
            stockQty: 18
          },
          {
            id: 'ocr-4',
            name: 'Surf Excel Washing Powder 1kg',
            hindiName: 'सर्फ एक्सेल 1 किलो',
            category: 'Detergents',
            qty: 1,
            unit: 'pack',
            price: 195,
            gstRate: 18,
            hsnCode: '3402',
            stockQty: 12
          }
        ]
      });
    }, 1200);
  });
};
