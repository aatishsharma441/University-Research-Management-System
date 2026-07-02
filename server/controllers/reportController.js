const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');
const Publication = require('../models/Publication');
const Grant = require('../models/Grant');
const Project = require('../models/Project');

// @desc    Download Publications Excel Report
// @route   GET /api/reports/excel/publications
// @access  Private (Admin/Faculty)
exports.generatePublicationsExcel = async (req, res) => {
  try {
    const publications = await Publication.find().populate('user', ['name', 'department']);

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Publications');

    worksheet.columns = [
      { header: 'Title', key: 'title', width: 30 },
      { header: 'Type', key: 'type', width: 15 },
      { header: 'Year', key: 'year', width: 10 },
      { header: 'Authors', key: 'authors', width: 30 },
      { header: 'Status', key: 'status', width: 15 },
    ];

    publications.forEach(pub => {
      worksheet.addRow({
        title: pub.title,
        type: pub.type,
        year: pub.publicationYear,
        authors: pub.authors.join(', '),
        status: pub.status
      });
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + 'publications_report.xlsx');

    await workbook.xlsx.write(res);
    res.status(200).end();
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Download Grants Excel Report
// @route   GET /api/reports/excel/grants
// @access  Private (Admin/Faculty)
exports.generateGrantsExcel = async (req, res) => {
  try {
    const grants = await Grant.find().populate('user', ['name']);

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Grants');

    worksheet.columns = [
      { header: 'Grant Name', key: 'grantName', width: 30 },
      { header: 'Agency', key: 'fundingAgency', width: 20 },
      { header: 'Amount', key: 'amount', width: 15 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'Applicant', key: 'user', width: 25 },
    ];

    grants.forEach(grant => {
      worksheet.addRow({
        grantName: grant.grantName,
        fundingAgency: grant.fundingAgency,
        amount: grant.amount,
        status: grant.status,
        user: grant.user ? grant.user.name : 'N/A'
      });
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + 'grants_report.xlsx');

    await workbook.xlsx.write(res);
    res.status(200).end();
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Download University Research PDF Report
// @route   GET /api/reports/pdf/university
// @access  Private (Admin)
exports.generateUniversityPDF = async (req, res) => {
  try {
    const publicationsCount = await Publication.countDocuments();
    const grantsCount = await Grant.countDocuments();
    const projectsCount = await Project.countDocuments();

    const doc = new PDFDocument();
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=university_research_report.pdf');

    doc.pipe(res);

    doc.fontSize(25).text('University Research Report', { align: 'center' });
    doc.moveDown();
    
    doc.fontSize(16).text(`Total Publications: ${publicationsCount}`);
    doc.text(`Total Grants Submitted: ${grantsCount}`);
    doc.text(`Total Active Projects: ${projectsCount}`);
    
    doc.moveDown();
    doc.fontSize(12).text(`Generated on: ${new Date().toLocaleDateString()}`);

    doc.end();
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
