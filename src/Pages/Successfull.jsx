import React from "react";
import { Typography, Paper } from "@mui/material";

export default function Successfull() {
  return (
    <Paper sx={{ p: 4, textAlign: "center", mt: 8 }}>
      <Typography variant="h5">✅ Your Registered info was saved successfully!</Typography>
    </Paper>
  );
}