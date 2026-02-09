import React, { useState } from "react";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import "./Addtask.css";
import axios from "axios";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

function Addtask() {
  let UserId = localStorage.getItem("UserId");

  const navigate = useNavigate();
  const [task, setTask] = useState({
    taskname: "",
    utask: "",
    taskid: UserId,
  });

  const input = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.taskname == "" && task.utask == "") {
      alert("Type Something");
    } else {
      axios
        .post("http://localhost:3030/task", task)
        .then((result) => {
          alert("Task Saved");
          navigate("/dashboard");
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  return (
    <div>
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            minWidth: 400,
            minHeight: 200,
          }}
        >
          {
            <form>
              <TextField
                label="Enter your task name"
                variant="outlined"
                fullWidth
                value={task.taskname}
                onChange={input}
                name="taskname"
                sx={{ mb: 2 }}
              />
              <TextField
                label="Enter your task"
                variant="outlined"
                fullWidth
                value={task.utask}
                onChange={input}
                name="utask"
                sx={{ mb: 2 }}
                required
              />
              <Button variant="contained" type="submit" onClick={handleSubmit}>
                Add Task
              </Button>
            </form>
          }
        </Paper>
      </Box>
    </div>
  );
}

export default Addtask;
