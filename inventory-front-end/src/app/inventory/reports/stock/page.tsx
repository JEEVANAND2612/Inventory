"use client";

import { Box, Button, Heading, Table } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { downloadPDF } from "@/lib/pdf";

export default function StockReportPage() {
  const stockData = useSelector(
    (state: RootState) => state.reports.stockData
  );

  const downloadStockPDF = () => {
    const headers = ["Item Name", "Quantity", "Price"];

    const rows = stockData.map((item) => [
      item.itemName,
      item.quantity,
      `₹${item.price}`,
    ]);

    downloadPDF(
      "Stock Report",
      headers,
      rows,
      "stock-report.pdf"
    );
  };

  return (
    <Box p={6}>
      <Heading size="lg" mb={4} color="teal">
        Stock Report
      </Heading>

      <Button
        size="sm"
        bg="teal"
        mb={4}
        onClick={downloadStockPDF}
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
            <Table.ColumnHeader textAlign="end">
              Price
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {stockData.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell>{item.itemName}</Table.Cell>
              <Table.Cell textAlign="end">
                {item.quantity}
              </Table.Cell>
              <Table.Cell textAlign="end">
                ₹{item.price}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}
