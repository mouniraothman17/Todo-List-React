import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import Grid from "@mui/material/GridLegacy";
import TextField from "@mui/material/TextField";
import { useState, useEffect, useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import { TodosContext } from "../contexts/TodosContext";
export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayTodosType] = useState("all");
  

  const completedTodos = todos.filter((t) => t.isCompleted);
  const unCompletedTodos = todos.filter((t) => !t.isCompleted);
  let todosToBeRendered = todos;
  if (displayedTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType === "not-completed") {
    todosToBeRendered = unCompletedTodos;
  }
  const todosJSX = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storedTodos);
  }, []);

  function changeDislayedType(e) {
    setDisplayTodosType(e.target.value);
  }
  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTitleInput("");
  }

  return (
    <Container maxWidth="sm">
      <Card sx={{ minWidth: 275 }} style={{
        maxHeight: "80vh",
        overflow:"scroll"
      }}>
        <CardContent>
          <Typography
            variant="h1"
            style={{ fontWeight: "bold", textAlign: "center" }}
          >
            مهامي
          </Typography>
          <Divider />
          <ToggleButtonGroup
            style={{ direction: "ltr", marginTop: "30px", textAlign: "center" }}
            color="primary"
            value={displayedTodosType}
            exclusive
            onChange={changeDislayedType}
            aria-label="Platform"
          >
            <ToggleButton value="not-completed">غير المنجز</ToggleButton>

            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {todosJSX}
          <Grid container spacing={2} style={{ marginTop: "20px" }}>
            <Grid item xs={8}>
              <TextField
                value={titleInput}
                onChange={(e) => {
                  setTitleInput(e.target.value);
                }}
                id="outlined-basic"
                style={{ width: "100%" }}
                label="عنوان المهمة"
                variant="outlined"
              />
            </Grid>
            <Grid
              item
              xs={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <Button
                onClick={() => {
                  handleAddClick();
                }}
                disabled={titleInput.length === 0}
                variant="contained"
                style={{ width: "100%", height: "100%" }}
              >
                إضافة
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}
