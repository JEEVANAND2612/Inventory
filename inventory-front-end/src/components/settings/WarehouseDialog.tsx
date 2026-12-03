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
  Text,
} from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { useAppDispatch } from "@/redux/store";
import {
  addWarehouseAsync,
  updateWarehouseAsync,
  Warehouse,
  WarehouseCreate,
} from "@/redux/slices/settingsSlice";

interface Props {
  warehouse?: Warehouse;
  open: boolean;
  onClose: () => void;
}

export default function WarehouseDialog({ warehouse, open, onClose }: Props) {
  const dispatch = useAppDispatch();

  const emptyForm: WarehouseCreate = {
    name: "",
    location: "",
  };

  const [form, setForm] = useState<WarehouseCreate>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* Populate form for edit */
  useEffect(() => {
    if (warehouse) {
      setForm({
        name: warehouse.name,
        location: warehouse.location,
      });
    } else {
      setForm(emptyForm);
    }
  }, [warehouse, open]);

  const handleSave = async () => {
    setLoading(true);
    setError(null);

    try {
      if (warehouse) {
        await dispatch(
          updateWarehouseAsync({ id: warehouse.id, data: form })
        ).unwrap();
      } else {
        await dispatch(addWarehouseAsync(form)).unwrap();
      }

      onClose();
      setForm(emptyForm);
    } catch (err: any) {
      setError(err?.detail || err?.message || "Failed to save warehouse");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DialogRoot open={open} onOpenChange={(e) => !e.open && onClose()}>
      <DialogPositioner>
        <DialogContent>
          <DialogHeader>{warehouse ? "Edit Warehouse" : "Add Warehouse"}</DialogHeader>

          <DialogBody>
            <VStack gap={4} align="stretch">
              <Input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                disabled={loading}
              />
              <Input
                placeholder="Location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                disabled={loading}
              />
              {error && (
                <Text color="red.500" fontSize="sm">
                  {error}
                </Text>
              )}
            </VStack>
          </DialogBody>

          <DialogFooter>
            <Button variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button bg="teal" onClick={handleSave} loading={loading} disabled={!form.name || !form.location}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
