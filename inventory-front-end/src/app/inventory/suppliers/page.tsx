"use client";

import { Box, Flex } from "@chakra-ui/react";
import SupplierTable from "@/components/suppliers/SupplierTable";
import AddSupplierDialog from "@/components/suppliers/AddSupplierDialog";

export default function SuppliersPage() {
  return (
    <Box p={6}>
      <Flex justify="flex-end" mb={6}>
        <AddSupplierDialog />
      </Flex>

      <SupplierTable />
    </Box>
  );
}
