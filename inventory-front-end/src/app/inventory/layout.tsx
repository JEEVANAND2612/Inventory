// app/(inventory)/layout.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/sidebar";
import AppBreadcrumb from "@/components/AppBreadcrumb.tsx";
import { Box, Flex } from "@chakra-ui/react";

export default async function InventoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = (await cookies()).get("access_token")?.value;

  if (!token) {
    redirect("/sign-in");
  }

  return (
    <>
      <Navbar />

      {/* Main layout wrapper */}
      <Flex
        h="calc(100vh - 64px)"
        overflow="hidden"   // 🔒 prevent layout scrolling
      >
        <Sidebar />

        {/* Content area */}
        <Box
          flex="1"
          bg="gray.50"
          display="flex"
          flexDirection="column"
          overflow="hidden" 
        >
          <AppBreadcrumb />

          {/* Scrollable content */}
            <Box
              flex="1"
              p={3}
              overflowY="auto"
              css={{
                "&::-webkit-scrollbar": {
                  width: "0px",
                  display: "none",
                },
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {children}
            </Box>

        </Box>
      </Flex>
    </>
  );
}
