import logo from "./logo.svg";
import "./App.css";
import TodoList from "./components/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/TodosContext";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },

  palette: {
    primary: {
      main:"#dd2c00"
    }
  }
});
const initialTodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب ",
    details: "mmmmm",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب ",
    details: "mmmmm",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب ",
    details: "mmmmm",
    isCompleted: false,
  },
];
function App() {
  const [todos, setTodos] = useState(initialTodos);

  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          direction: "rtl",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          backgroundColor: "#918f8f",
        }}
      >
        7
        <TodosContext.Provider value={{todos,setTodos}}>
          <TodoList /> 
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
