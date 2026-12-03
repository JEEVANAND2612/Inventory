"use client";

import {
  DialogRoot,
  DialogTrigger,
  DialogBackdrop,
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
import { useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { addSupplier } from "@/redux/slices/supplierSlice";

/* =======================
   TYPES
======================= */

type SupplierForm = {
  name: string;
  contactName: string;
  phone: string;
  email: string;
  items: string;
  attachment?: string;
};

/* =======================
   COMPONENT
======================= */

export default function AddSupplierDialog() {
const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState<SupplierForm>({
    name: "",
    contactName: "",
    phone: "",
    email: "",
    items: "",
    attachment: undefined,
  });

  /* =======================
     HANDLERS
  ======================= */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileName = file.name.toLowerCase();

    // ✅ CSV / TXT → bulk supplier import
    if (fileName.endsWith(".csv") || fileName.endsWith(".txt")) {
      const reader = new FileReader();

      reader.onload = () => {
        let text = reader.result as string;
        text = text.replace(/^\uFEFF/, "").replace(/\r/g, "");

        const rows = text.split("\n").slice(1);

        rows.forEach((row) => {
          if (!row.trim()) return;

          const cols = row.split(",");
          if (cols.length < 5) return;

          dispatch(
            addSupplier({
              name: cols[0].trim(),
              contactName: cols[1].trim(),
              phone: cols[2].trim(),
              email: cols[3].trim(),
              items: cols[4].trim(),
            })
          );
        });
      };

      reader.readAsText(file, "utf-8");
    }

    // ✅ Any other file → attach to supplier
    else {
      setForm((prev) => ({
        ...prev,
        attachment: file.name,
      }));
    }
  };

  const handleSave = () => {
    dispatch(addSupplier(form));

    setForm({
      name: "",
      contactName: "",
      phone: "",
      email: "",
      items: "",
      attachment: undefined,
    });

    setOpen(false);
  };

  /* =======================
     UI
  ======================= */

  return (
    <DialogRoot open={open} onOpenChange={(e) => setOpen(e.open)} modal>
      <DialogTrigger asChild>
        <Button colorPalette="teal">+ Add Supplier</Button>
      </DialogTrigger>

      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent maxW="md">
          <DialogHeader>Add Supplier</DialogHeader>

          <DialogBody>
            <VStack gap={4}>
              <Input
                name="name"
                placeholder="Supplier Name"
                value={form.name}
                onChange={handleChange}
              />

              <Input
                name="contactName"
                placeholder="Contact Person"
                value={form.contactName}
                onChange={handleChange}
              />

              <Input
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
              />

              <Input
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />

              <Input
                name="items"
                placeholder="Items Supplied"
                value={form.items}
                onChange={handleChange}
              />

              {/* ✅ FILE UPLOAD */}
              <Input
                type="file"
                accept="*/*"
                onChange={handleFileUpload}
              />

              {form.attachment && (
                <Text fontSize="sm" color="gray.500">
                  📎 {form.attachment}
                </Text>
              )}
            </VStack>
          </DialogBody>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              colorPalette="teal"
              onClick={handleSave}
              disabled={!form.name}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
