"use client";

import {
  DialogRoot,
  DialogTrigger,
  DialogPositioner,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Button,
  Input,
  VStack,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
  SelectContent,
  SelectItem,
  createListCollection,
  Text,
} from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { useAppDispatch } from "@/redux/store";
import { addUserAsync, updateUserAsync } from "@/redux/slices/settingsSlice";
import { User as SliceUser, UserRole } from "@/redux/slices/settingsSlice";
import { User as FormUser, UserCreate } from "@/types/user";

/* =======================
   Role options
======================= */
const roleCollection = createListCollection({
  items: [
    { label: "Admin", value: "Admin" },
    { label: "Staff", value: "Staff" },
    { label: "Viewer", value: "Viewer" },
  ],
});

interface Props {
  triggerLabel: string;
  user?: FormUser;
}

/* =======================
   Component
======================= */
export default function UserDialog({ triggerLabel, user }: Props) {
  const dispatch = useAppDispatch();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emptyForm: FormUser = {
    id: "",
    employee_id: "",
    email: "",
    name: "",
    password: "",
    role: "Staff",
  };

  const [form, setForm] = useState<FormUser>(emptyForm);

  /* =======================
     Populate form on edit
  ======================= */
  useEffect(() => {
    if (user) {
      setForm({
        ...user,
        password: "", // never prefill password
      });
    } else {
      setForm(emptyForm);
    }
  }, [user, open]);

  /* =======================
     Map form → redux user
  ======================= */
  const mapFormToSliceUser = (f: FormUser): SliceUser => ({
    id: f.id || "",
    employee_id: f.employee_id,
    email: f.email,
    name: f.name,
    password: f.password || "",
    role: f.role,
  });

  /* =======================
     Map form → UserCreate
  ======================= */
  const mapFormToUserCreate = (f: FormUser): UserCreate => ({
    employee_id: f.employee_id,
    email: f.email,
    name: f.name,
    password: f.password || "",
    role: f.role,
  });

  /* =======================
     Save handler
  ======================= */
  const handleSave = async () => {
    setLoading(true);
    setError(null);

    try {
      if (user) {
        // Update existing user
        const payload = mapFormToSliceUser(form);
        const { id, ...data } = payload; // id separate, rest is UserCreate
        await dispatch(updateUserAsync({ id, data })).unwrap();
      } else {
        // Create new user
        const payload = mapFormToUserCreate(form);
        await dispatch(addUserAsync(payload)).unwrap();
      }

      setOpen(false);
      setForm(emptyForm);
    } catch (err: any) {
      setError(err?.detail || err?.message || "Failed to save user");
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     Render
  ======================= */
  return (
    <DialogRoot
      open={open}
      onOpenChange={(e) => {
        setOpen(e.open);
        if (!e.open) {
          setError(null);
          setForm(emptyForm);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button colorPalette="teal">{triggerLabel}</Button>
      </DialogTrigger>

      <DialogPositioner>
        <DialogContent>
          <DialogHeader>{user ? "Edit User" : "Add User"}</DialogHeader>

          <DialogBody>
            <VStack gap={4} align="stretch">
              <Input
                placeholder="Employee ID (Eg: Emp-001)"
                value={form.employee_id}
                onChange={(e) =>
                  setForm({ ...form, employee_id: e.target.value })
                }
                disabled={loading}
              />

              <Input
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                disabled={loading}
              />

              <Input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                disabled={loading}
              />

              {!user && (
                <Input
                  placeholder="Password"
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  disabled={loading}
                />
              )}

              <SelectRoot
                collection={roleCollection}
                value={[form.role]}
                onValueChange={(v) =>
                  setForm({
                    ...form,
                    role: v.value[0] as UserRole,
                  })
                }
              >
                <SelectTrigger disabled={loading}>
                  <SelectValueText placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {roleCollection.items.map((item) => (
                    <SelectItem key={item.value} item={item}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </SelectRoot>

              {error && (
                <Text color="red.500" fontSize="sm">
                  {error}
                </Text>
              )}
            </VStack>
          </DialogBody>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              colorPalette="teal"
              onClick={handleSave}
              loading={loading}
              disabled={
                !form.employee_id ||
                !form.email ||
                !form.name ||
                (!user && !form.password)
              }
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
