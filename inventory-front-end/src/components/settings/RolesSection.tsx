// "use client";

// import { Box, Button, Text, VStack } from "@chakra-ui/react";
// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "@/redux/store";
// import { deleteRole } from "@/redux/slices/usersSlice";

// export default function RolesSection() {
//   const dispatch = useDispatch();
//   const roles = useSelector(
//     (state: RootState) => state.userRole.roles
//   );

//   if (roles.length === 0) {
//     return <Text color="gray.500">No roles created</Text>;
//   }

//   return (
//     <VStack align="stretch" gap={3}>
//       {roles.map((role) => (
//         <Box key={role.id} p={4} bg="gray.50" borderRadius="md">
//           <Text fontWeight="bold">{role.name}</Text>
//           <Button
//             size="sm"
//             colorPalette="red"
//             onClick={() => dispatch(deleteRole(role.id))}
//           >
//             Delete
//           </Button>
//         </Box>
//       ))}
//     </VStack>
//   );
// }
