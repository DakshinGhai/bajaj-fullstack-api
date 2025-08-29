const express = require("express");

const app = express();
app.use(express.json());

const isNumeric = (str) => {
  return /^[0-9]+$/.test(str);
};

const alternatingCaps = (str) => {
  return str
    .split("")
    .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");
};
app.get("/", (req, res) => {
  res.json({ status: "running" });
});
app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;
    if (!data || !Array.isArray(data)) {
      return res
        .status(400)
        .json({ is_success: false, error: "Invalid input" });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    data.forEach((item) => {
      if (isNumeric(item)) {
        const num = parseInt(item);
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
      } else {
        special_characters.push(item);
      }
    });

    const concat_string = alternatingCaps(
      alphabets
        .map((a) => a.toLowerCase())
        .reverse()
        .join("")
    );

    const response = {
      is_success: true,
      user_id: "dakshin_ghai_16042004",
      email: "dakshin.ghai2022@vit.ac.in",
      roll_number: "22BRS1073",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string,
    };

    res.status(200).json(response);
  } catch (err) {
    res.status(500).json({ is_success: false, error: err.message });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
