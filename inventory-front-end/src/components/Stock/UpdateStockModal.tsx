"use client";
import {
  DialogRoot,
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
import { useState, useEffect } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { updateStock } from "@/redux/slices/stockSlice";

type StockItem = {
  id: number;
  itemName: string;
  quantity: number;
  price: number;
};

type Props = {
  open: boolean;
  onClose: () => void;
  item: StockItem | null;
};

export default function UpdateStockModal({ open, onClose, item }: Props) {
  const dispatch = useAppDispatch();
  const [quantityChange, setQuantityChange] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (item) {
      setPrice(String(item.price));
      setQuantityChange("");
    }
  }, [item]);

  if (!item) return null;

  const handleUpdate = () => {
    const qty = Number(quantityChange);
    const newPrice = Number(price);

    dispatch(
      updateStock({
        id: item.id,
        quantity: !isNaN(qty) ? qty : item.quantity,
        price: !isNaN(newPrice) ? newPrice : item.price,
      })
    );

    onClose();
  };

  return (
    <DialogRoot open={open} onOpenChange={onClose} modal>
      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent maxW="md">
          <DialogHeader>Update Stock</DialogHeader>
          <DialogBody>
            <VStack align="stretch" gap={3}>
              <Text>Item: {item.itemName}</Text>
              <Text>Current Quantity: {item.quantity}</Text>
              <Text>Current Price: ₹ {item.price}</Text>

              <Input
                type="number"
                placeholder="+ Add / - Reduce quantity"
                value={quantityChange}
                onChange={(e) => setQuantityChange(e.target.value)}
              />
              <Input type="number" placeholder="Update price" value={price} onChange={(e) => setPrice(e.target.value)} />
            </VStack>
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button ml={3} bg="teal.800" color="white" onClick={handleUpdate}>
              Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
