import  { useEffect, useState } from "react";
import AuthServices from "../services/AuthServices";
import Products from "./Products";

const Dashboard = () => {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      const data = await AuthServices.currentUser();
      setLoading(false);
      setUser(data.username);
    };
    fetchData();
  }, []);
  if (loading) return <div>Loading .....</div>;
  return (
    <div>
      Welcome {user}
      <Products />
    </div>
  );
};

export default Dashboard;
