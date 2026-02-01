const PDFDocument = require("pdfkit");

const createPdf = (res, filename = "report.pdf") => {
  const doc = new PDFDocument({ margin: 50 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=${filename}`);
  doc.pipe(res);
  return doc;
};

module.exports = {
  createPdf,
};
