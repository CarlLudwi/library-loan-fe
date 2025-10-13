import { useEffect, useState } from "react";
import {
  Stack,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { useBookStore } from "../stores/useBookStore";
import { useBorrowerStore } from "../stores/useBorrowerStore";
import { useLoanStore } from "../stores/useLoanStore";

export default function LoanForm() {
  const { books, fetchBooks } = useBookStore();
  const { borrowers, fetchBorrowers } = useBorrowerStore();
  const { addLoan, isLoading } = useLoanStore();
  
  const [payload, setPayload] = useState({
    borrower_id: 0,
    book_id: 0,
    due_at: "",
  });

  useEffect(() => {
    fetchBooks();
    fetchBorrowers();
  }, [fetchBooks, fetchBorrowers]);

  useEffect(() => {
    if (!payload.due_at) {
      const d = new Date();
      d.setDate(d.getDate() + 7);
      setPayload((p) => ({ ...p, due_at: d.toISOString().slice(0, 10) }));
    }
  }, []);

  const handleSubmit = async () => {
    await addLoan(payload);
    setPayload({
      borrower_id: 0,
      book_id: 0,
      due_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    });
  };

  return (
    <Stack direction="row" gap={2} alignItems="center">
      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Borrower</InputLabel>
        <Select
          label="Borrower"
          size="small"
          value={payload.borrower_id}
          onChange={(e) =>
            setPayload({ ...payload, borrower_id: Number(e.target.value) })
          }
        >
          <MenuItem value={0} disabled>
            Select borrower
          </MenuItem>
          {borrowers.map((b) => (
            <MenuItem key={b.id} value={b.id}>
              {b.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Book</InputLabel>
        <Select
          label="Book"
          size="small"
          value={payload.book_id}
          onChange={(e) =>
            setPayload({ ...payload, book_id: Number(e.target.value) })
          }
        >
          <MenuItem value={0} disabled>
            Select book
          </MenuItem>
          {books.map((b) => (
            <MenuItem key={b.id} value={b.id}>
              {b.title} (x{b.stock})
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        label="Due Date"
        type="date"
        size="small"
        InputLabelProps={{ shrink: true }}
        value={payload.due_at}
        onChange={(e) => setPayload({ ...payload, due_at: e.target.value })}
      />
      <Button
        variant="contained"
        onClick={handleSubmit}
        disabled={!payload.borrower_id || !payload.book_id || !payload.due_at || isLoading}
      >
        {isLoading ? "Creating..." : "Create Loan"}
      </Button>
    </Stack>
  );
}


