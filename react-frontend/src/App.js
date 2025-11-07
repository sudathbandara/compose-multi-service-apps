import { useEffect, useState } from "react";

function App() {
  const [dotnetMsg, setDotnetMsg] = useState("");
  const [nodeMsg, setNodeMsg] = useState("");

  useEffect(() => {
    fetch(`${process.env.REACT_APP_DOTNET_API}/api/dotnet`)
      .then(res => res.text())
      .then(setDotnetMsg);

    fetch(`${process.env.REACT_APP_NODE_API}/api/node`)
      .then(res => res.text())
      .then(setNodeMsg);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>⚛️ React + .NET + Node + Redis Multi-Service Example</h2>
      <p><b>.NET says:</b> {dotnetMsg}</p>
      <p><b>Node says:</b> {nodeMsg}</p>
    </div>
  );
}

export default App;
