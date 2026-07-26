import { CompletedBillRecord } from '../components/RecentBillsModal';

export const exportSalesToCsv = (bills: CompletedBillRecord[]) => {
  const headers = ['Invoice No', 'Timestamp', 'Payment Mode', 'Phone', 'Item Count', 'Grand Total (INR)'];
  const rows = bills.map(b => [
    b.invoiceNo,
    b.timestamp,
    b.paymentMode,
    b.phone,
    b.items.reduce((s, i) => s + i.qty, 0),
    b.grandTotal,
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  downloadBlob(csvContent, `BharatBiz_Sales_Report_${new Date().toISOString().slice(0,10)}.csv`, 'text/csv');
};

export const exportUdhaarToCsv = (entries: Array<{ name: string; phone: string; balance: number; lastPurchase: string; status: string }>) => {
  const headers = ['Customer Name', 'Phone Number', 'Balance (INR)', 'Last Purchase', 'Status'];
  const rows = entries.map(e => [
    `"${e.name}"`,
    e.phone,
    e.balance,
    `"${e.lastPurchase}"`,
    e.status,
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  downloadBlob(csvContent, `BharatBiz_Udhaar_Ledger_${new Date().toISOString().slice(0,10)}.csv`, 'text/csv');
};

const downloadBlob = (content: string, filename: string, contentType: string) => {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
