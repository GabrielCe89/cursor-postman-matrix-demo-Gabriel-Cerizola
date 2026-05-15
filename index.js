
const express = require("express");
const { z } = require("zod");

const app = express();
app.use(express.json());

const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  age: z.number().min(13)
});

app.post("/users", (req, res) => {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: result.error.flatten().fieldErrors
    });
  }

  const { password, ...userWithoutPassword } = result.data;

  return res.status(201).json({
    message: "User created",
    user: userWithoutPassword
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
