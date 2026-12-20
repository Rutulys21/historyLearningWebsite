import { useState } from "react";

import TasksPage from "./pages/TasksPage.jsx";

function App() {
  const [pageKey, setPageKey] = useState(0);

  function resetPage() {
    setPageKey((prev) => prev + 1);
  }

  return <TasksPage key={pageKey} onGoHome={resetPage} />;
}

export default App;
