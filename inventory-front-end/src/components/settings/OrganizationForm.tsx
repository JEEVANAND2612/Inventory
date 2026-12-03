"use client";

import { Box, Stack, Input, Button, HStack, Text } from "@chakra-ui/react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, useAppDispatch } from "@/redux/store";
import {
  loadOrganization,
  saveOrganizationAsync,
  updateOrganizationAsync,
  Organization,
} from "@/redux/slices/settingsSlice";
import { useEffect, useState } from "react";

export default function OrganizationForm() {
  const dispatch = useAppDispatch();
  const org = useSelector((state: RootState) => state.settings.organization);

  const [form, setForm] = useState<Organization>({
    name: "",
    businessType: "",
    email: "",
  });

  const [isEditing, setIsEditing] = useState(true); // default edit mode

  // Load organization on mount
  useEffect(() => {
    dispatch(loadOrganization());
  }, [dispatch]);

  // Populate form and set view mode if org exists
  useEffect(() => {
    if (org && org.name) {
      setForm(org);
      setIsEditing(false); // switch to read-only
    }
  }, [org]);

  const handleSave = () => {
    if (org && org.name) {
      dispatch(updateOrganizationAsync(form));
    } else {
      dispatch(saveOrganizationAsync(form));
    }
    setIsEditing(false);
  };

  return (
    <Box maxW="520px" p={4} borderRadius="md" bg="white" shadow="sm">
      {/* Header with optional Edit button */}
      <HStack justify="space-between" mb={4}>
        <Text fontSize="lg" fontWeight="semibold">
          Organization Details
        </Text>
        {!isEditing && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </Button>
        )}
      </HStack>

      <Stack gap={4}>
        {/* Organization Name */}
        <Box>
          <Text fontSize="sm" fontWeight="medium" mb={1}>
            Organization Name
          </Text>
          <Input
            value={form.name}
            readOnly={!isEditing}
            placeholder="Organization Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </Box>

        {/* Business Type */}
        <Box>
          <Text fontSize="sm" fontWeight="medium" mb={1}>
            Business Type
          </Text>
          <Input
            value={form.businessType}
            readOnly={!isEditing}
            placeholder="Business Type"
            onChange={(e) =>
              setForm({ ...form, businessType: e.target.value })
            }
          />
        </Box>

        {/* Email */}
        <Box>
          <Text fontSize="sm" fontWeight="medium" mb={1}>
            Contact Email
          </Text>
          <Input
            value={form.email}
            readOnly={!isEditing}
            type="email"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </Box>

        {/* Save/Update button only in edit mode */}
        {isEditing && (
          <Button
            colorScheme="teal"
            onClick={handleSave}
            disabled={!form.name || !form.businessType || !form.email}
          >
            {org && org.name ? "Update" : "Save Organization"}
          </Button>
        )}
      </Stack>
    </Box>
  );
}
