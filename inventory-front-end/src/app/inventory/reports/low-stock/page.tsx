"use client";

import { Box, Button, Heading, Table } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { downloadPDF } from "@/lib/pdf";

export default function LowStockReportPage() {
  const lowStockData = useSelector((state: RootState) =>
    state.reports.stockData.filter((item) => item.quantity < 5)
  );

  const downloadLowStockPDF = () => {
    const headers = ["Item Name", "Quantity"];

    const rows = lowStockData.map((item) => [
      item.itemName,
      item.quantity,
    ]);

    downloadPDF(
      "Low Stock Report (Qty < 5)",
      headers,
      rows,
      "low-stock-report.pdf"
    );
  };

  return (
    <Box p={6}>
      <Heading size="lg" mb={4} color="orange.500">
        Low Stock Report 
      </Heading>

      <Button
        size="sm"
        bg="teal"
        mb={4}
        onClick={downloadLowStockPDF}
      >
        Download PDF
      </Button>

      <Table.Root size="sm" variant="outline">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>Item Name</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="end">
              Quantity
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {lowStockData.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell>{item.itemName}</Table.Cell>
              <Table.Cell textAlign="end">
                {item.quantity}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}
