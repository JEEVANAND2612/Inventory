"use client";

import { useEffect, useState } from "react";
import { Box, Heading, HStack, Text } from "@chakra-ui/react";
import { StockItem } from "@/redux/slices/stockSlice";

type RechartsModule = {
  BarChart: any;
  Bar: any;
  XAxis: any;
  YAxis: any;
  Tooltip: any;
  ResponsiveContainer: any;
  Legend: any;
};

type Props = {
  items?: StockItem[];
};

// Types for Tooltip position callback
type Coordinate = { x: number; y: number };
type ViewBox = { x: number; y: number; width: number; height: number };

export default function StockSummaryChart({ items = [] }: Props) {
  const [recharts, setRecharts] = useState<RechartsModule | null>(null);

  useEffect(() => {
    import("recharts").then((mod) =>
      setRecharts({
        BarChart: mod.BarChart,
        Bar: mod.Bar,
        XAxis: mod.XAxis,
        YAxis: mod.YAxis,
        Tooltip: mod.Tooltip,
        ResponsiveContainer: mod.ResponsiveContainer,
        Legend: mod.Legend,
      })
    );
  }, []);

  if (!recharts) {
    return (
      <Box bg="white" p={6} borderRadius="lg" shadow="sm">
        <Heading size="md">Stock Summary</Heading>
        <Box h="260px">Loading chart…</Box>
      </Box>
    );
  }

  if (!items.length) {
    return (
      <Box bg="white" p={6} borderRadius="lg" shadow="sm">
        <Heading size="md">Stock Summary</Heading>
        <Text color="gray.500">No stock data available</Text>
      </Box>
    );
  }

  const data = items.map((item) => ({
    name: item.itemName,
    quantity: item.quantity,
  }));

  const { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } =
    recharts;

  return (
    <Box bg="white" p={6} borderRadius="lg" shadow="sm">
      <HStack mb={4}>
        <Heading size="md">Stock Summary</Heading>
      </HStack>

      <Box h="260px">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip
              cursor={false}
              position={({
                coordinate,
                viewBox,
              }: {
                coordinate?: Coordinate;
                viewBox?: ViewBox;
              }) => {
                if (!coordinate || !viewBox) return {};

                const tooltipWidth = 120; // adjust if needed
                const margin = 10;

                const isOverflowingRight =
                  coordinate.x + tooltipWidth > viewBox.width;

                return {
                  x: isOverflowingRight
                    ? coordinate.x - tooltipWidth - margin
                    : coordinate.x + margin,
                  y: coordinate.y,
                };
              }}
            />
            <Legend />
            <Bar
              dataKey="quantity"
              name="Stock Level"
              fill="#3182ce"
              activeBar={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}
