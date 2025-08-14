import Header from "./components/todo/Header";
import Main from "./components/todo/Main";
import { TodoProvider } from "./context/TodoContext";

function App() {
  return (
    <TodoProvider>
      <Header />
      <Main />
    </TodoProvider>
  );
}

export default App;
