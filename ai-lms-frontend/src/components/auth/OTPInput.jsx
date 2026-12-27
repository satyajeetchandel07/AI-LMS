import { Box, TextField } from "@mui/material";
import { useRef } from "react";

export default function OTPInput({ value = "", onChange }) {
  const inputRefs = useRef([]);
  const digits = value.replace(/\D/g, "").slice(0, 6).split("");

  const updateDigits = (nextDigits) => {
    onChange?.(nextDigits.join(""));
  };

  const handleChange = (index, digit) => {
    const nextDigits = [...digits];
    nextDigits[index] = digit.replace(/\D/g, "").slice(-1);

    if (!nextDigits[index]) {
      nextDigits.splice(index, 1, "");
    }

    updateDigits(nextDigits);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (pastedDigits) {
      updateDigits(pastedDigits.split(""));
      inputRefs.current[Math.min(pastedDigits.length, 5)]?.focus();
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      mt={3}
      mb={3}
    >
      {[...Array(6)].map((_, index) => (
        <TextField
          key={index}
          value={digits[index] || ""}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          inputRef={(element) => {
            inputRefs.current[index] = element;
          }}
          inputProps={{
            maxLength: 1,
            inputMode: "numeric",
            pattern: "[0-9]*",
            "aria-label": `OTP digit ${index + 1}`,
            style: {
              textAlign: "center",
              fontSize: 24,
            },
          }}
          sx={{
            width: 55,

            "& .MuiOutlinedInput-root": {
              bgcolor: "#0F172A",
              color: "#F8FAFC",
              borderRadius: 3,
            },
          }}
        />
      ))}
    </Box>
  );
}
