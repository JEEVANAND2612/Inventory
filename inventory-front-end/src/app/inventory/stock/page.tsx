"use client"

import { Box, Flex, VStack, Button } from "@chakra-ui/react"
import { useState } from "react"
import StockFilters from "@/components/Stock/StockFilters"
import StockTable from "@/components/Stock/StockTable"
import AddStockModal from "@/components/Stock/AddStockModal"

export default function StockPage() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Box maxW="8xl" mx="auto">
      <Flex justify="flex-end" mb={6}>
        <Button bg="teal.800" onClick={() => setIsOpen(true)}>
          + Add Stock
        </Button>
      </Flex>

      <AddStockModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />

      <VStack gap={6} align="stretch">
        <StockFilters />
        <StockTable />
      </VStack>
    </Box>
  )
}
