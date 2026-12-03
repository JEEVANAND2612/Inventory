"use client";

import { Box, Flex, HStack, Text } from "@chakra-ui/react";
import { FaUserCircle } from "react-icons/fa";
import { useState } from "react";

import NotificationBell from "@/components/notifications/NotificationBell";
import UserDropdown from "@/components/UserDropdown";

export default function Navbar() {
  const [userOpen, setUserOpen] = useState(false);

  return (
    <>
      <Box
        as="nav"
        px={6}
        py={4}
        bg="teal.50"
        shadow="md"
        position="sticky"
        top={0}
        zIndex={1000}
      >
        <Flex justify="space-between" align="center">
          <Text fontSize="28px" fontWeight="bold" color="teal.500">
            Inventory
          </Text>

          <HStack gap={4}>
            {/* 🔔 Notifications */}
            <NotificationBell />

            {/* 👤 User */}
            <Box
              cursor="pointer"
              fontSize={28}
              onClick={() => setUserOpen(!userOpen)}
            >
              <FaUserCircle />
            </Box>
          </HStack>
        </Flex>
      </Box>

      {userOpen && (
        <UserDropdown onClose={() => setUserOpen(false)} />
      )}
    </>
  );
}
