import { useState } from "react";
import { Stack, TextField, Button } from "@mui/material";
import { useBorrowerStore } from "../stores/useBorrowerStore";

export default function BorrowerForm() {
  const [form, setForm] = useState({ id_card_number: "", name: "", email: "" });
  const { addBorrower, isLoading } = useBorrowerStore();

  const handleSubmit = async () => {
    await addBorrower(form);
    setForm({ id_card_number: "", name: "", email: "" });
  };

  return (
    <Stack direction="row" gap={2}>
      <TextField
        label="ID Card"
        size="small"
        value={form.id_card_number}
        onChange={(e) => setForm({ ...form, id_card_number: e.target.value })}
      />
      <TextField
        label="Name"
        size="small"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <TextField
        label="Email"
        size="small"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <Button
        variant="contained"
        size="small"
        onClick={handleSubmit}
        disabled={!form.id_card_number || !form.name || !form.email || isLoading}
      >
        {isLoading ? "Adding..." : "Add"}
      </Button>
    </Stack>
  );
}
