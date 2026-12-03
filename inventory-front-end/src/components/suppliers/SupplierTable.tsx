"use client";

import { Box, Grid, Text, Flex, Link } from "@chakra-ui/react";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchSuppliers } from "@/redux/slices/supplierSlice";
import SupplierActions from "./SupplierActions";
import AttachmentDialog from "./AttachmentDialog";

export default function SupplierTable() {
  const dispatch = useAppDispatch();
  const { list: suppliers, loading } = useAppSelector((state) => state.supplier);

  useEffect(() => {
    dispatch(fetchSuppliers());
  }, [dispatch]);

  if (loading) {
    return (
      <Box bg="white" p={6} borderRadius="lg" textAlign="center">
        <Text color="gray.500">Loading suppliers...</Text>
      </Box>
    );
  }

  if (suppliers.length === 0) {
    return (
      <Box bg="white" p={6} borderRadius="lg" textAlign="center">
        <Text color="gray.500">No suppliers added yet</Text>
      </Box>
    );
  }

  return (
    <Box bg="white" borderRadius="lg" shadow="md" overflow="hidden">
      {/* Table Header */}
      <Box p={4} borderBottom="1px solid" borderColor="gray.200">
        <Text fontSize="lg" fontWeight="semibold">
          Suppliers
        </Text>
      </Box>

      <Grid
        templateColumns="2fr 3fr 3fr 2fr 1fr"
        bg="gray.50"
        px={4}
        py={3}
        fontWeight="semibold"
        fontSize="sm"
      >
        <Text>Supplier Name</Text>
        <Text>Contact Info</Text>
        <Text>Items Supplied</Text>
        <Text>Attachment</Text>
        <Text textAlign="center">Actions</Text>
      </Grid>

      {/* Table Rows */}
      {suppliers.map((supplier) => (
        <Grid
          key={supplier.id}
          templateColumns="2fr 3fr 3fr 2fr 1fr"
          px={4}
          py={4}
          borderBottom="1px solid"
          borderColor="gray.100"
          alignItems="center"
        >
          <Text fontWeight="medium">{supplier.name}</Text>

          <Box fontSize="sm" color="gray.600" whiteSpace="pre-line">
            {supplier.contactName}{"\n"}
            {supplier.phone}{"\n"}
            {supplier.email}
          </Box>

          <Text fontSize="sm" color="gray.600">
            {supplier.items}
          </Text>

          {/* Attachment */}
          <Box fontSize="sm" color="blue.500" cursor="pointer">
            {supplier.attachment ? (
              <AttachmentDialog supplier={supplier}>
                <Link>{`📎 ${supplier.attachment}`}</Link>
              </AttachmentDialog>
            ) : (
              "-"
            )}
          </Box>

          <Flex justify="center">
            <SupplierActions supplier={supplier} />
          </Flex>
        </Grid>
      ))}
    </Box>
  );
}
