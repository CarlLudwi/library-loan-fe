import { Stack, Typography } from "@mui/material";
import LoanForm from "../components/LoanForm";
import LoanTable from "../components/LoanTable";

export default function LoansPage() {
  return (
    <Stack gap={2}>
      <Typography variant="h5">Loans</Typography>
      <LoanForm />
      <LoanTable />
    </Stack>
  );
}
