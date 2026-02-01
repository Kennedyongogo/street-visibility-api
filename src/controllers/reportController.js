const PDFDocument = require("pdfkit");
const { Trip, PhotoSubmission, Driver } = require("../models");

const summary = async (req, res) => {
  try {
    const [tripCount, photoCount, driverCount] = await Promise.all([
      Trip.count(),
      PhotoSubmission.count(),
      Driver.count(),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalTrips: tripCount,
        totalPhotos: photoCount,
        totalDrivers: driverCount,
      },
    });
  } catch (error) {
    console.error("Report summary error:", error);
    return res.status(500).json({
      success: false,
      message: "Error generating report summary",
    });
  }
};

const exportPdf = async (req, res) => {
  try {
    const [tripCount, photoCount, driverCount] = await Promise.all([
      Trip.count(),
      PhotoSubmission.count(),
      Driver.count(),
    ]);

    const doc = new PDFDocument({ margin: 50 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=report.pdf");

    doc.fontSize(18).text("Tracking Report", { align: "center" });
    doc.moveDown(1.5);

    doc.fontSize(12).text(`Total Drivers: ${driverCount}`);
    doc.text(`Total Trips: ${tripCount}`);
    doc.text(`Total Photo Submissions: ${photoCount}`);
    doc.moveDown();
    doc.text(`Generated At: ${new Date().toISOString()}`);

    doc.pipe(res);
    doc.end();
  } catch (error) {
    console.error("Export PDF error:", error);
    return res.status(500).json({
      success: false,
      message: "Error generating PDF report",
    });
  }
};

module.exports = {
  summary,
  exportPdf,
};
