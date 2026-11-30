import { SearchBar } from "./components/SearchBar";
import { ServiceForm } from "./components/ServiceForm";
import { ServiceList } from "./components/ServiceList";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Управление услугами</h1>
      <SearchBar />
      <ServiceForm />
      <ServiceList />
    </div>
  );
}

export default App;
