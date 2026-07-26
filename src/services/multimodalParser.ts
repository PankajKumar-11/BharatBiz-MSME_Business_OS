export interface WireframeAnalysis {
  detectedComponents: string[];
  suggestedLayout: string;
  colorTheme: string;
  detectedText: string[];
  complexityScore: number;
}

/**
 * Simulates AI Computer Vision parsing of a kirana receipt or business document.
 * In production this would call Gemini Vision / GPT-4V with the uploaded image.
 */
export const analyzeWireframeImage = async (_file: File | string): Promise<WireframeAnalysis> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        detectedComponents: [
          'Store Header with GSTIN & Address',
          'Itemised Product Table (Name, Qty, Rate, GST%)',
          'HSN Code Column for Each Product',
          'CGST / SGST Tax Breakdown Row',
          'Grand Total with Round-Off',
          'UPI QR Code & Payment Mode Footer',
        ],
        suggestedLayout: 'BharatBiz POS Bill — A4 GST Invoice Format',
        colorTheme: 'Professional Light SaaS (Emerald #059669 on White)',
        detectedText: [
          'Gupta Kirana & General Store',
          'GSTIN: 27AAACG1234F1Z8',
          'Aashirvaad Chakki Atta 5kg  ×2  ₹460',
          'Fortune Sunlite Oil 1L  ×1  ₹145',
          'CGST (9%): ₹30.25  SGST (9%): ₹30.25',
          'Grand Total: ₹695.50',
          'Pay via UPI: 9876543210@paytm',
        ],
        complexityScore: 88,
      });
    }, 1100);
  });
};
