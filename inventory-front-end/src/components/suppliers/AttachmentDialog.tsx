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
  VStack,
  Input,
  Text,
  Link,
  Box,
  HStack,
} from "@chakra-ui/react";
import { useRef, useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { updateSupplier, Supplier } from "@/redux/slices/supplierSlice";

interface Props {
  supplier: Supplier;
  children: React.ReactNode;
}

export default function AttachmentDialog({ supplier, children }: Props) {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(supplier.attachment || null);
    const fileInputRef = useRef<HTMLInputElement>(null);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleUpdate = () => {
    if (!file) return;
    dispatch(
      updateSupplier({
        ...supplier,
        attachment: file.name, // Replace with actual upload logic if needed
      })
    );
    setEditing(false);
    setOpen(false);
  };

  return (
    <DialogRoot open={open} onOpenChange={(e) => setOpen(e.open)} modal>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent maxW="md">
          <DialogHeader color="teal.500">Attachment</DialogHeader>
          <DialogBody>
            <VStack gap={4} align="stretch">
              {preview ? (
                <Link
                    href={preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="black"
                    >
                    Open Attachment
                    </Link>

              ) : (
                <Text>No attachment uploaded.</Text>
              )}

             {editing && (
                <Box
                p={3} 
                borderRadius="md" // rounded corners
                boxShadow="md" // medium shadow
                bg="white" // optional background for shadow to show well
                >
                  <Input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    display="none"
                  />
                  <HStack gap={2}>
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      borderColor="teal.500"
                      color="black"
                      _hover={{ bg: "teal.50" }}
                      size="sm"
                    >
                      Choose file
                    </Button>
                    <Text fontSize="sm" color="black">
                      {file?.name || "No file chosen"}
                    </Text>
                  </HStack>
                </Box>
              )}

              {editing && preview && (
                <Text fontSize="sm" color="teal.500">
                  Selected File: {file?.name || supplier.attachment}
                </Text>
              )}
            </VStack>
          </DialogBody>

          <DialogFooter>
            {editing ? (
              <>
                <Button variant="outline" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
                <Button
                  bg="teal"
                  onClick={handleUpdate}
                  disabled={!file}
                >
                  Update
                </Button>
              </>
            ) : (
              <Button
                bg="teal"
                onClick={() => setEditing(true)}
                disabled={!preview}
              >
                Edit 
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
