"use client";

import {
  Box,
  Button,
  HStack,
  Text,
  VStack,
  Portal,
} from "@chakra-ui/react";
import { WarningIcon } from "@chakra-ui/icons";
import { useAppSelector } from "@/redux/hooks";

export default function NotificationDropdown({
  onClose,
}: {
  onClose: () => void;
}) {
  const stockItems = useAppSelector((state) => state.stock.items);

  // 🔥 derive notifications from stock
  const notifications = stockItems
    .filter((item) => item.quantity < 5)
    .map((item) => ({
      id: item.id,
      title: item.itemName,
      message:
        item.quantity === 0
          ? "Out of stock"
          : `Low stock · Only ${item.quantity} left`,
      type: item.quantity === 0 ? "error" : "warning",
    }));

  return (
    <Portal>
      {/* 🔲 Click-away overlay */}
      <Box
        position="fixed"
        inset={0}
        zIndex={1999}
        onClick={onClose}
      />

      {/* 🔔 Notification panel */}
      <Box
        position="fixed"
        top="72px"
        right="32px"
        w="360px"
        bg="white"
        borderRadius="lg"
        boxShadow="0 10px 30px rgba(0,0,0,0.12)"
        zIndex={2000}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <Box px={5} pt={4} pb={3}>
          <Text fontWeight="semibold">Notifications</Text>
        </Box>

        <Box h="1px" bg="gray.200" />

        {/* Content */}
        <Box px={5} py={4}>
          {notifications.length === 0 ? (
            <Text
              fontSize="sm"
              color="gray.500"
              textAlign="center"
              py={6}
            >
              No notifications 
            </Text>
          ) : (
            <VStack align="stretch" gap={4}>
              {notifications.map((item) => (
                <HStack key={item.id} align="start" gap={3}>
                  <WarningIcon
                    mt={1}
                    boxSize="14px"
                    color={
                      item.type === "error"
                        ? "red.500"
                        : "orange.400"
                    }
                  />

                  <Box flex="1">
                    <Text fontSize="sm" fontWeight="medium">
                      {item.title}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      {item.message}
                    </Text>
                  </Box>
                </HStack>
              ))}
            </VStack>
          )}
        </Box>

        {/* <Box h="1px" bg="gray.200" /> */}

        {/* Footer */}
        {/* <Box px={5} py={3}>
          <Button
            variant="plain"
            size="sm"
            w="full"
            color="gray.700"
            onClick={onClose}
          >
            View all
          </Button>
        </Box> */}
      </Box>
    </Portal>
  );
}
