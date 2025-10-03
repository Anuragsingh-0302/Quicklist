// src/utils/pdfUtils.js
 
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportListAsPDF = (items, totalItems, totalCost, listType) => {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(18);
  doc.text(`${listType} List`, 14, 20);

  // Table
  const tableColumn = ["S.No", "Item Name", "Price"];
  const tableRows = [];

  items.forEach((item, index) => {
    const rowData = [
      index + 1,
      item.name,
      `₹${item.price}`,
    ];
    tableRows.push(rowData);
  });

  // ✅ Correct way to call autotable
  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 30,
  });

  // Totals
  doc.setFontSize(14);
  doc.text(`Total Items: ${totalItems}`, 14, doc.lastAutoTable.finalY + 10);
  doc.text(`Total Cost: ₹${totalCost}`, 14, doc.lastAutoTable.finalY + 20);

  // Save
  doc.save(`${listType}_List.pdf`);
};
