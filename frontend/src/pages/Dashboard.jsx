import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
    const [sweets, setSweets] = useState([]);

    useEffect(() => {
        API.get("/sweets").then(res => setSweets(res.data));
    }, []);

    return (
        <div>
            {sweets.map(s => (
                <div key={s._id}>
                    <h3>{s.name}</h3>
                    <button disabled={s.quantity === 0}>Purchase</button>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;
