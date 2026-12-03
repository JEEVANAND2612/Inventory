"use client";

import { VStack, Text, Box } from "@chakra-ui/react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/redux/store";
import { setActiveMenu } from "@/redux/slices/uiSlice";

const menuItems = [
  { label: "Dashboard", href: "/inventory", key: "dashboard" },
  { label: "Inventory", href: "/inventory/inventory", key: "inventory" },
  { label: "Categories", href: "/inventory/categories", key: "categories" },
  { label: "Stock In", href: "/inventory/stock", key: "stock" },
  { label: "Suppliers", href: "/inventory/suppliers", key: "suppliers" },
  { label: "Reports & History", href: "/inventory/reports", key: "reports" },
  { label: "Settings", href: "/inventory/settings", key: "settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();

  const activeMenu = useSelector(
    (state: RootState) => state.ui.activeMenu
  );

  // ✅ Sync URL → Redux (Dashboard handled separately)
  useEffect(() => {
    const current = menuItems.find(item => {
      if (item.href === "/inventory") {
        return pathname === "/inventory"; // exact match
      }
      return pathname.startsWith(item.href);
    });

    if (current) {
      dispatch(setActiveMenu(current.key));
    }
  }, [pathname, dispatch]);

  return (
    <Box
      w="250px"
      h="calc(100vh - 64px)"
      bg="teal.100"
      p={6}
      borderRight="1px solid"
      borderColor="teal.200"
    >
      <VStack align="stretch" gap={3}>
        {menuItems.map(item => {
          const isActive =
            item.href === "/inventory"
              ? pathname === "/inventory"
              : pathname.startsWith(item.href);

          return (
            <NextLink key={item.key} href={item.href}>
              <Box
                px={4}
                py={2}
                borderRadius="md"
                bg={isActive ? "teal.300" : "transparent"}
                _hover={{ bg: "teal.200" }}
                cursor="pointer"
                transition="all 0.2s"
              >
                <Text fontWeight="medium">{item.label}</Text>
              </Box>
            </NextLink>
          );
        })}
      </VStack>
    </Box>
  );
}
