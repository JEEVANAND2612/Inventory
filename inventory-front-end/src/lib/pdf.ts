import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function downloadPDF(
  title: string,
  headers: string[],
  rows: (string | number)[][],
  fileName: string
) {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text(title, 14, 15);

  autoTable(doc, {
    startY: 25,
    head: [headers],
    body: rows,
    styles: {
      fontSize: 10,
    },
    headStyles: {
      fillColor: [22, 160, 133], // teal-ish
    },
  });

  doc.save(fileName);
}
