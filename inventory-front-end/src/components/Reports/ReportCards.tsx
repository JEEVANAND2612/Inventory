"use client";

import { Box, Button, Grid, HStack, Text } from "@chakra-ui/react";
import { CalendarIcon, WarningIcon } from "@chakra-ui/icons";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { fetchStockReport } from "@/redux/slices/reportSlice";

export default function ReportCards() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleStockReport = async () => {
    await dispatch(fetchStockReport()).unwrap();
    router.push("/inventory/reports/stock");
  };

  const handleLowStockReport = async () => {
    await dispatch(fetchStockReport()).unwrap();
    router.push("/inventory/reports/low-stock");
  };

  return (
    <Grid
        templateColumns="repeat(2, minmax(280px, 1fr))"
        gap={6}
      >

      {/* Stock Report */}
      <Box p={6} bg="white" borderRadius="lg" shadow="sm">
        <HStack mb={3}>
          <CalendarIcon boxSize={6} color="blue.500" />
          <Text fontWeight="semibold">Stock Report</Text>
        </HStack>

        <Button size="sm" colorPalette="teal" onClick={handleStockReport}>
          Generate Report
        </Button>
      </Box>

      {/* Low Stock Report */}
      <Box p={6} bg="white" borderRadius="lg" shadow="sm">
        <HStack mb={3}>
          <WarningIcon boxSize={6} color="orange.400" />
          <Text fontWeight="semibold">Low Stock Report</Text>
        </HStack>

        <Button size="sm" colorPalette="teal" onClick={handleLowStockReport}>
          Generate Report
        </Button>
      </Box>
    </Grid>
  );
}
