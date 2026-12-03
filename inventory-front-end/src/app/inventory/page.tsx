"use client";

import { Box, SimpleGrid } from "@chakra-ui/react";
import { FiBox, FiAlertTriangle } from "react-icons/fi";
import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchStock } from "@/redux/slices/stockSlice";

import StatCard from "@/components/Dashboard/StatCard";
import LowStockTable from "@/components/Dashboard/LowStockTable";
import StockSummaryChart from "@/components/Dashboard/StockSummaryChart";

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.stock);

  useEffect(() => {
    dispatch(fetchStock());
  }, [dispatch]);

  const LOW_STOCK_THRESHOLD = 5;

  const totalItems = items.length;
const lowStockItems = items.filter(
  (item) => item.quantity < LOW_STOCK_THRESHOLD
);
  return (
    <Box maxW="8xl" mx="auto" p={6}>
      {/* Top stats */}
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} mb={8}>
        <StatCard
          title="Total Items"
          value={totalItems.toString()}
          icon={FiBox}
          loading={loading}
        />

        <StatCard
          title="Low Stock Alerts"
          value={lowStockItems.length.toString()}
          icon={FiAlertTriangle}
          loading={loading}
        />
      </SimpleGrid>

      <Box maxW="5xl" mx="auto">
        <SimpleGrid columns={1} gap={6}>
          <LowStockTable items={lowStockItems} />
          <StockSummaryChart items={items} />
        </SimpleGrid>
      </Box>
    </Box>
  );
}
