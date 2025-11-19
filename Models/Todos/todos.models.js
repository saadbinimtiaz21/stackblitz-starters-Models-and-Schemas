import mongoose from "mongoose"

const TodoSchema = new mongoose.Schema
(
  {
    content: {
      type: true,
      required: true
    },
    complete:{
      type: Boolean,
      default: false
    },
    createdby:{
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    SubTodo:[
      {
        type:mongoose.Schema.Types.ObjectId,
        ref:"SubTodo"
      }
    ] // Array of sub todos

},{timeseries: true}
)
export const Todo = new mongoose.model("Todo" , TodoSchema) 