"use client";

import { Box, Grid, Text, HStack, IconButton } from "@chakra-ui/react";
import { DeleteIcon } from "@chakra-ui/icons";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/redux/store";
import { deleteUserAsync } from "@/redux/slices/settingsSlice";
import UserDialog from "./UserDialog";

export default function UsersTable() {
  const users = useSelector((state: RootState) => state.settings.users);
  const dispatch = useAppDispatch();

  if (users.length === 0) {
    return <Text>No users yet.</Text>;
  }

  const handleDelete = async (id: string) => {
    try {
      await dispatch(deleteUserAsync(id)).unwrap();
    } catch (err: any) {
      console.error("Failed to delete user:", err.message || err);
    }
  };

  return (
    <Box bg="white" borderRadius="lg" shadow="sm">
      {/* Header */}
      <Grid
        templateColumns="2fr 2fr 2fr 1fr"
        bg="gray.100"
        px={6}
        py={4}
        fontWeight="semibold"
      >
        <Text>Employee ID</Text>
        <Text>Name</Text>
        <Text>Role</Text>
        <Text textAlign="center">Actions</Text>
      </Grid>

      {/* Rows */}
      {users.map((user) => (
        <Grid
          key={user.id}
          templateColumns="2fr 2fr 2fr 1fr"
          px={6}
          py={4}
          borderBottom="1px solid"
          borderColor="gray.100"
        >
          {/* Show employee_id instead of id */}
          <Text>{user.employee_id}</Text>
          <Text>{user.name}</Text>
          <Text>{user.role}</Text>

          <HStack justify="center">
            <UserDialog triggerLabel="Edit" user={user} />
            <IconButton
              aria-label="Delete"
              size="sm"
              bg="red"
              onClick={() => handleDelete(user.id)}
            >
              <DeleteIcon />
            </IconButton>
          </HStack>
        </Grid>
      ))}
    </Box>
  );
}
