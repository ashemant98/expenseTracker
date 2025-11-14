// const expenseModel = require("../models/transcationModel");

// const addExpenseController = async (req, res) => {
//   try {
//     const { title, amount, category, date } = req.body;
//     const userId = req.id;

//     const result = await expenseModel.create({
//       title,
//       amount,
//       category,
//       date,
//       userId,
//     });

//     res.status(200).json({
//       message: "Expense added successfully",
//       success: true,
//       result,
//     });
//   } catch (e) {
//     console.log(e);
//     console.log("error in add Expense controller");
//   }
// };

// const getAllExpense = async (req, res) => {
//   try {
//     const userId = req.id;

//     const data = await expenseModel.find({
//       userId,
//     });

//     res.json({
//       success: true,
//       message: "Expenses fetched successfully",
//       data,
//     });
//   } catch (e) {
//     console.log(e);
//     console.log("error in getting expenses");
//     res.json({
//       message: "error in getting expense details",
//       e,
//     });
//   }
// };

// module.exports = { addExpenseController, getAllExpense };
