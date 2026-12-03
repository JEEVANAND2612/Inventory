"use client";
import { Box, Grid, Text, IconButton, HStack } from "@chakra-ui/react";
import { useEffect, useState, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchStock, deleteStock } from "@/redux/slices/stockSlice";
import UpdateStockModal from "./UpdateStockModal";
import { EditIcon, DeleteIcon } from "@chakra-ui/icons";

export default function StockTable() {
  const dispatch = useAppDispatch();
  const { items, loading, filters } = useAppSelector((state) => state.stock); // <-- get filters
  const [selectedItem, setSelectedItem] = useState<any>(null);

  useEffect(() => {
    dispatch(fetchStock());
  }, [dispatch]);

  // Apply filters
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesName = item.itemName
        .toLowerCase()
        .includes(filters.itemName.toLowerCase());
      const matchesCategory =
        filters.category === "all" || item.categoryId === filters.category;
      return matchesName && matchesCategory;
    });
  }, [items, filters]);

  if (loading) return <Text>Loading...</Text>;
  if (filteredItems.length === 0)
    return (
      <Box bg="white" p={6} borderRadius="lg" textAlign="center">
        <Text color="gray.500">No stocks added yet</Text>
      </Box>
    );

  return (
    <>
      <Box bg="white" rounded="lg" overflow="hidden">
        <Grid templateColumns="2fr 1fr 1fr 1fr" p={4} bg="gray.100" fontWeight="medium">
          <Text>Item</Text>
          <Text>Qty</Text>
          <Text>Price</Text>
          <Text textAlign="center">Actions</Text>
        </Grid>

        {filteredItems.map((item) => (
          <Grid
            key={item.id}
            templateColumns="2fr 1fr 1fr 1fr"
            p={4}
            alignItems="center"
            borderBottom="1px solid"
            borderColor="gray.200"
          >
            <Text>{item.itemName}</Text>
            <Text>{item.quantity}</Text>
            <Text>₹ {item.price}</Text>

            <HStack justify="center" gap={2}>
              <IconButton
                aria-label="Edit"
                size="sm"
                bg="teal.700"
                color="white"
                _hover={{ bg: "gray.800" }}
                onClick={() => setSelectedItem(item)}
              >
                <EditIcon  boxSize={4} />
              </IconButton>

              <IconButton
                aria-label="Delete"
                size="sm"
                bg="red.500"
                color="white"
                _hover={{ bg: "red.600" }}
                onClick={() => dispatch(deleteStock(item.id))}
              >
                <DeleteIcon boxSize={4} />
              </IconButton>
            </HStack>
          </Grid>
        ))}
      </Box>

      <UpdateStockModal open={!!selectedItem} item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}

