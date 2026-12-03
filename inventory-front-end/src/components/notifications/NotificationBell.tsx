"use client";

import { Box, IconButton } from "@chakra-ui/react";
import { FiBell } from "react-icons/fi";
import { useState } from "react";
import { useAppSelector } from "@/redux/hooks";
import NotificationDropdown from "./NotificationDropdown";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);

  const stockItems = useAppSelector((state) => state.stock.items);

  const notifications = stockItems.filter(
    (item) => item.quantity < 5
  );

  const hasNotifications = notifications.length > 0;

  return (
    <Box position="relative">
      {/* Bell icon */}
      <IconButton
        aria-label="Notifications"
        
        variant="ghost"
        onClick={() => setOpen(true)}
      >
        <FiBell size={22} />
      </IconButton>

      {/* 🟡 Yellow dot if ANY notification exists */}
      {hasNotifications && (
        <Box
          position="absolute"
          top="6px"
          right="6px"
          w="8px"
          h="8px"
          bg="yellow.400"
          borderRadius="full"
        />
      )}

      {open && <NotificationDropdown onClose={() => setOpen(false)} />}
    </Box>
  );
}
