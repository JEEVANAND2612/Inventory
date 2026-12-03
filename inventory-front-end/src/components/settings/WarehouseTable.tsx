"use client";

import { Box, Grid, Text, HStack, IconButton, Button } from "@chakra-ui/react";
import { DeleteIcon } from "@chakra-ui/icons";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/redux/store";
import {
  loadWarehouses,
  deleteWarehouseAsync,
  Warehouse,
} from "@/redux/slices/settingsSlice";
import WarehouseDialog from "./WarehouseDialog";

export default function WarehousesTable() {
  const dispatch = useAppDispatch();
  const warehouses = useSelector((state: RootState) => state.settings.warehouses);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedWarehouse, setSelectedWarehouse] = useState<Warehouse | undefined>(undefined);

  /* =======================
     Load warehouses on mount
  ======================= */
  useEffect(() => {
    dispatch(loadWarehouses());
  }, [dispatch]);


  const handleEdit = (wh: Warehouse) => {
    setSelectedWarehouse(wh);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteWarehouseAsync(id));
  };

  /* =======================
     Render
  ======================= */
  return (
    <Box bg="white" borderRadius="lg" shadow="sm" p={4}>
      {/* Header */}
      <Grid templateColumns="2fr 2fr 1fr" bg="gray.100" px={6} py={2} fontWeight="semibold">
        <Text>Name</Text>
        <Text>Location</Text>
        <Text textAlign="center">Actions</Text>
      </Grid>

      {/* Rows */}
      {warehouses.length === 0 && (
        <Text p={4} color="gray.500">
          No warehouses found.
        </Text>
      )}

      {warehouses.map((wh) => (
        <Grid
          key={wh.id}
          templateColumns="2fr 2fr 1fr"
          px={6}
          py={2}
          borderBottom="1px solid"
          borderColor="gray.100"
          alignItems="center"
        >
          <Text>{wh.name}</Text>
          <Text>{wh.location}</Text>
          <HStack justify="center" gap={2}>
            <Button size="sm" bg="teal" onClick={() => handleEdit(wh)}>
              Edit
            </Button>
            <IconButton
              aria-label="Delete"
              size="sm"
              bg="red"
              onClick={() => handleDelete(wh.id)}
            >
              <DeleteIcon />
            </IconButton>
          </HStack>
        </Grid>
      ))}

      {/* Dialog for Add / Edit */}
      <WarehouseDialog
        open={dialogOpen}
        warehouse={selectedWarehouse}
        onClose={() => setDialogOpen(false)}
      />

      
    </Box>
  );
}
