//  Import area
import React, { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

//  Toast imports
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Register() {
  //  Single state for form data
  const [form, setForm] = useState({ name: "", email: "" });

  const navigate = useNavigate();

  //  Single input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  //  Form submission handler
const handleSubmit = async (e) => {
  e.preventDefault();

  // Optional: Simple validation
  if (!form.name.trim() || !form.email.trim()) {
    toast.warn("Please fill all this Info..");
    return;
  }

  //  Log form data to console
  console.log("Submitted Form Data:", form);

  try {
    //  API call to Strapi with axios
    await axios.post("http://localhost:1337/api/emails", {
      data: form,
    });

    //  Show success toast
    toast.success("Login Successful!");

    //  Delay redirect so toast shows
    setTimeout(() => {
      navigate("/success");
    }, 4000);
  } catch (err) {
    //  Error toast
    toast.error("Submission failed. Please try again.");
    console.error("Login error:", err);
  }
};


  return (
    <>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 400, mx: "auto", mt: 8 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Login
        </Typography>

        {/* 📝 Form Starts */}
        <form onSubmit={handleSubmit}>
      
          <TextField
            label="Enter Your Name"
            name="email"
            fullWidth
            margin="normal"
            value={form.email}
            onChange={handleChange}
            type="email"
            required
          />
          <TextField
            label="Enter You email"
            name="password"
            fullWidth
            margin="normal"
            value={form.password}
            onChange={handleChange}
            type="password"
            required
          />
          <Button
            type="submit"
            fullWidth
            variant="contained-black"
            sx={{ mt: 2 }}
          >
            Submit
          </Button>
        </form>
      </Paper>

      {/* ✅ Toast container to display notifications */}
      <ToastContainer position="top-right" autoClose={4000} />
    </>
  );
}