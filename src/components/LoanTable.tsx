import { useEffect } from "react";
import { List, ListItem, ListItemText, Button, Chip, Typography } from "@mui/material";
import { useLoanStore } from "../stores/useLoanStore";

export default function LoanTable() {
  const { loans, isLoading, error, fetchLoans, returnLoan } = useLoanStore();

  useEffect(() => {
    fetchLoans();
  }, [fetchLoans]);

  if (isLoading) {
    return <Typography>Loading loans...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  return (
    <List>
      {loans.map((l) => (
        <ListItem
          key={l.id}
          secondaryAction={
            l.status === "ACTIVE" && (
              <Button onClick={() => returnLoan(l.id)}>Return</Button>
            )
          }
        >
          <ListItemText
            primary={`#${l.id} Borrower:${l.borrower_id} Book:${l.book_id} | ${l.status}`}
            secondary={`Borrowed: ${l.borrowed_at} • Due: ${l.due_at} ${
              l.returned_at ? "• Returned: " + l.returned_at : ""
            }`}
          />
          {l.is_overdue && (
            <Chip label="Overdue" color="error" sx={{ ml: 2 }} />
          )}
          {l.is_late && <Chip label="Late" color="warning" sx={{ ml: 1 }} />}
        </ListItem>
      ))}
    </List>
  );
}
