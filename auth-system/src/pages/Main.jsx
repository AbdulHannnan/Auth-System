import { useNavigate } from "react-router-dom";

function MainPage() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 className="text-3xl font-bold underline">Welcome</h1>
      <button onClick={() => navigate("/signup")} style={{ marginRight: "10px" }}>
        Signup
      </button>
      <button onClick={() => navigate("/login")}>
        Login
      </button>
    </div>
  );
}

export default MainPage;
