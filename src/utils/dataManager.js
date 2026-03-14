import * as XLSX from 'xlsx';

export const exportToExcel = (expenses, shoppingProjects) => {
  try {
    const combinedData = [];

    // 1. Add General Expenses
    expenses.forEach(exp => {
      combinedData.push({
        "Type": "General Expense",
        "Date": exp.date,
        "Name / Description": exp.description,
        "Category / Project": exp.category,
        "Amount": exp.amount,
        "Tax Amount": exp.taxAmount || 0,
        "Is Business": exp.isBusiness ? 'Yes' : 'No',
        "URL": ""
      });
    });

    // 2. Add Shopping Projects
    shoppingProjects.forEach(proj => {
      proj.items.forEach(item => {
        combinedData.push({
          "Type": "Shopping Item",
          "Date": "N/A",
          "Name / Description": item.name,
          "Category / Project": proj.name,
          "Amount": item.price,
          "Tax Amount": item.taxAmount || 0,
          "Is Business": item.isBusiness ? 'Yes' : 'No',
          "URL": item.url || ""
        });
      });
    });

    // 3. Create Sheet and Workbook
    const combinedSheet = XLSX.utils.json_to_sheet(combinedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, combinedSheet, "All Expenses");

    // 4. Generate & Download XLSX file
    const fileName = `ProExpense_Export_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, fileName);

  } catch (error) {
    console.error("Failed to export to Excel", error);
  }
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

