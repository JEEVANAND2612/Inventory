// "use client";

// import { useEffect } from "react";
// import { Box, Flex, Heading, VStack } from "@chakra-ui/react";
// import { useAppDispatch } from "@/redux/store";
// import { loadUsers } from "@/redux/slices/settingsSlice";

// import UsersTable from "@/components/settings/Users/UsersTable";
// import UserDialog from "@/components/settings/Users/UserDialog";

// export default function UsersPage() {
//   const dispatch = useAppDispatch();

//   // 🔹 Fetch users when page loads
//   useEffect(() => {
//     dispatch(loadUsers());
//   }, [dispatch]);

//   return (
//     <Box p={6}>
//       <Flex justify="space-between" mb={6}>
//         <Heading size="md">Users</Heading>
//         <UserDialog triggerLabel="+ Add User" />
//       </Flex>

//       <VStack align="stretch">
//         <UsersTable />
//       </VStack>
//     </Box>
//   );
// }

"use client";

import { useEffect } from "react";
import { Box, Flex, Heading, VStack, Button } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { useAppDispatch } from "@/redux/store";
import { loadUsers } from "@/redux/slices/settingsSlice";
import UsersTable from "@/components/settings/Users/UsersTable";
import UserDialog from "@/components/settings/Users/UserDialog";

export default function UsersPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadUsers());
  }, [dispatch]);

  return (
    <Box p={6}>
      <Flex justify="space-between" mb={6}>
        <Flex align="center" gap={3}>
  <Button
    variant="ghost"
    onClick={() => router.push("/inventory/settings")}
    p={1}
  >
    <ArrowLeft size={22} />
  </Button>
  <Heading size="md">Users</Heading>
</Flex>

        <UserDialog triggerLabel="+ Add User" />
      </Flex>

      <VStack align="stretch">
        <UsersTable />
      </VStack>
    </Box>
  );
}
