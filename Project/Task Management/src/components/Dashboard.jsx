import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 
import "./Dashboard.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

function Dashboard(props) {
  const navigate = useNavigate();

  //displaying username in the dashboard (login page also hava code)
  let data = localStorage.getItem("userData");
  let UserId = localStorage.getItem("UserId");
  const handleSubmitlogout = () => {
    localStorage.removeItem("userdata");
    navigate("/");
  };

  const drawerWidth = 240;
  const navItems = [{ text: "Logout", onClick: handleSubmitlogout }];

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const { window } = props;

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        MUI
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton sx={{ textAlign: "center" }} onClick={item.onClick}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const container =
    window !== undefined ? () => window().document.body : undefined;

  //navigation
  const handleSubmitnavi = (e) => {
    e.preventDefault();

    navigate("/task");
  };


  // delete
  const handleDelete = (taskid) => {
    axios
      .post(`http://localhost:3030/deletetask`, { id: taskid })
      .then(() => {
        alert("Task deleted");
        setViewtask((prev) => prev.filter((item) => item._id !== taskid));  // this line helps to remove the task from the dashboard
      })
      .catch((error) => {
        console.error("Error deleting user:", error);
      });
  };

  //logic code
  const [viewtask, setViewtask] = useState([]);

  useEffect(() => {
    axios
      .post("http://localhost:3030/viewtask")
      .then((result) => {
        const allTasks = result.data.data;

        const userTasks = allTasks.filter((task) => task.taskid === UserId);

        setViewtask(userTasks);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [UserId]); // Add UserId as a dependency

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar component="nav">
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, display: { xs: "none", sm: "block" } }}
          >
            Hi {data}
          </Typography>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            {navItems.map((item) => (
              <Button
                key={item.text}
                sx={{ color: "#fff" }}
                onClick={item.onClick}
              >
                {item.text}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="nav">
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Box component="main" sx={{ p: 3 }}>
        <Toolbar />
        <Typography component="div" sx={{ padding: 3 }}>
          <Box className="maincard">
            {viewtask.map((output) => (
              <Card
                className="subcard"
                key={output._id}
                sx={{
                  width: "100%",
                  maxWidth: 600,
                  marginBottom: 3,
                  borderRadius: 3,
                  backgroundColor: "#ffffff",
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    color="primary"
                    sx={{
                      marginBottom: 1,
                      fontWeight: 600,
                      wordBreak: "break-word",
                    }}
                  >
                    Title: {output.taskname}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {output.utask}
                  </Typography>

                  <Button
                    textAlign="center"
                    mt={4}
                    className="button"
                    variant="contained"
                    onClick={() => handleDelete(output._id)}
                    sx={{
                      paddingX: 0.5,
                      paddingY: 0.5,
                      borderRadius: 2,
                      fontWeight: "bold",
                      backgroundColor: "#1976d2",
                    }}
                  >
                    Delete
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Box textAlign="center" mt={4}>
            <Button
              className="button"
              variant="contained"
              onClick={handleSubmitnavi}
              sx={{
                paddingX: 4,
                paddingY: 1.5,
                borderRadius: 2,
                fontWeight: "bold",
                backgroundColor: "#1976d2",
              }}
            >
              Add Task
            </Button>
          </Box>
        </Typography>
      </Box>
    </Box>
  );
}

Dashboard.propTypes = {
  window: PropTypes.func,
};

export default Dashboard;

//     const handleDelete = (userId) => {
//     axios.post(`http://localhost:3030/deletetask`, { id: taskId })
//       .then(() => {
//         alert("User deleted");
//       })
//       .catch((error) => {
//         console.error("Error deleting user:", error);
//       });
//   };

