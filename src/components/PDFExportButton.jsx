// src/components/PDFExportButton.jsx
/* eslint-disable no-unused-vars */

import React, { useContext } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; 
import * as htmlToImage from "html-to-image";
import { motion } from "framer-motion";
import { FaFilePdf } from "react-icons/fa";
import { toast } from "react-toastify";
import { ListContext } from "../context/ListContext";

const PDFExportButton = () => {
  const { items, category } = useContext(ListContext);

  // PDF Image Export
  const exportPDFImage = async () => {
    const input = document.getElementById("my-list");
    if (!input) {
      toast.error("No content to export!");
      return;
    }

    try {
      const imgData = await htmlToImage.toPng(input);
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const img = new Image();
      img.src = imgData;
      await new Promise((resolve) => (img.onload = resolve));

      const imgWidth = pageWidth;
      const imgHeight = (img.height * imgWidth) / img.width;

      if (imgHeight < pageHeight) {
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      } else {
        let heightLeft = imgHeight;
        let y = 0;
        while (heightLeft > 0) {
          pdf.addImage(imgData, "PNG", 0, y, imgWidth, imgHeight);
          heightLeft -= pageHeight;
          y -= pageHeight;
          if (heightLeft > 0) pdf.addPage();
        }
      }

      pdf.save("QuickList_Image.pdf");
      toast.success("PDF Image Exported Successfully!");
    } catch (error) {
      console.error("PDF Export Error:", error);
      toast.error("Failed to export PDF Image.");
    }
  };

  // PDF Excel-style Table Export
  const exportPDFExcelStyle = () => {
    if (items.length === 0) {
      toast.error("No items to export!");
      return;
    }

    try {
      const pdf = new jsPDF("p", "mm", "a4");

      // Title
      pdf.setFontSize(18);
      pdf.text(`${category} List`, 14, 20);

      // Prepare table rows
      const tableColumn = ["S.No", "Item Name", "Price"];
      const tableRows = items.map((item, index) => [
        index + 1,
        item.name,
        `₹${item.price.toFixed(2)}`
      ]);

      // Generate table
      autoTable(pdf, {
        head: [tableColumn],
        body: tableRows,
        startY: 30,
        theme: "grid",
        headStyles: { fillColor: [220, 220, 220] },
      });

      // Totals
      const totalItems = items.length;
      const totalCost = items.reduce((sum, item) => sum + item.price, 0);

      pdf.setFontSize(14);
      pdf.text(`Total Items: ${totalItems}`, 14, pdf.lastAutoTable.finalY + 10);
      pdf.text(`Total Cost: ₹${totalCost.toFixed(2)}`, 14, pdf.lastAutoTable.finalY + 20);

      // Save PDF
      pdf.save(`${category}_List.pdf`);
      toast.success("PDF Excel-style Exported Successfully!");
    } catch (error) {
      console.error("PDF Table Export Error:", error);
      toast.error("Failed to export PDF Excel-style.");
    }
  };

  return (
    <div className="flex md:flex-row flex-col justify-center mt-6 gap-8">
      <motion.button
        onClick={exportPDFExcelStyle}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-md hover:opacity-90 transition"
      >
        <FaFilePdf size={18} /> Export as PDF (Excel Format)
      </motion.button>

      <motion.button
        onClick={exportPDFImage}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-xl shadow-md hover:opacity-90 transition"
      >
        <FaFilePdf size={18} /> Export as PDF Image
      </motion.button>
    </div>
  );
};

export default PDFExportButton;
