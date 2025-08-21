import { useState } from "react";
import { InputField } from "./Components/InputField/Inputfield.tsx"; // ✅ fixed path
import { DataTable, type Column } from "./Components/DataTable/DataTable.tsx";
import "./index.css"; // ✅ Tailwind here

interface User {
  id: number;
  name: string;
  email: string;
}

const columns: Column<User>[] = [
  { key: "id", title: "ID", dataIndex: "id", sortable: true },
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

const data: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" },
];

function App() {
  const [value, setValue] = useState("");

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Component Demo</h1>

      {/* InputField Demo */}
      <InputField
        label="Name"
        placeholder="Enter name"
        variant="outlined"
        size="md"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <InputField
        label="Email"
        placeholder="Enter email"
        variant="filled"
        size="sm"
        helperText="We'll never share your email"
      />
      <InputField
        label="Password"
        placeholder="Enter password"
        type="password"
        variant="ghost"
        size="lg"
        clearable
      />
      <InputField label="Loading State" placeholder="Fetching..." loading />
      <InputField
        label="Invalid Field"
        placeholder="Enter username"
        invalid
        errorMessage="This field is required"
      />

      {/* DataTable Demo */}
      <DataTable
        data={data}
        columns={columns}
        selectable
        onRowSelect={(rows) => console.log("Selected:", rows)}
      />
    </div>
  );
}

export default App;
