
const useDocumentDownload = () => {
  function downloadAsCSV(tableData: any[], columns: any[], title: string) {
    const headers = columns.map((col) => col.name).join(",");
    const csvData = tableData
      .map((row) =>
        columns
          .map((col) => {
            const value = col.selector(row);
            return value.toString().includes(",") ? `"${value}"` : value;
          })
          .join(","),
      )
      .join("\n");

    const csv = `${headers}\n${csvData}`;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("hidden", "");
    a.setAttribute("href", url);
    a.setAttribute("download", `${title}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  return { downloadAsCSV };
};

export default useDocumentDownload;
