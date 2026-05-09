
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState({
    subscriptions: [],
    monthlyTotal: 0,
    yearlyTotal: 0,
    aiAdvice: [],
  });

  useEffect(() => {
    axios.get("http://localhost:5000/dashboard")
      .then((res) => setData(res.data));
  }, []);

  return (
    <div style={{
      fontFamily: "Arial",
      maxWidth: 850,
      margin: "0 auto",
      padding: 20
    }}>
      <h1 style={{fontSize: 42}}>Subscription Helper</h1>

      <p style={{fontSize: 24}}>
        Easy way to see your monthly bills.
      </p>

      <div style={{
        background: "#f3f3f3",
        borderRadius: 15,
        padding: 25,
        marginBottom: 25
      }}>
        <h2>Monthly Spending</h2>
        <h1 style={{fontSize: 50}}>
          ${data.monthlyTotal}
        </h1>

        <h2>Yearly Spending</h2>
        <h1 style={{fontSize: 40}}>
          ${data.yearlyTotal}
        </h1>
      </div>

      <h2>Your Subscriptions</h2>

      {data.subscriptions.map((sub, i) => (
        <div key={i} style={{
          border: "1px solid #ddd",
          borderRadius: 15,
          padding: 20,
          marginBottom: 20
        }}>
          <h2>{sub.name}</h2>

          <p style={{fontSize: 22}}>
            ${sub.monthly}/month
          </p>

          <p>
            Better Deal:
            <strong> {sub.cheaper}</strong>
          </p>

          {sub.unused && (
            <div style={{
              background: "#fff4d6",
              padding: 15,
              borderRadius: 10
            }}>
              You may not use this often.
            </div>
          )}

          {sub.increase && (
            <div style={{
              background: "#ffe6e6",
              padding: 15,
              borderRadius: 10,
              marginTop: 10
            }}>
              Price may increase soon.
            </div>
          )}

          <button
            style={{
              padding: 15,
              marginTop: 15,
              borderRadius: 12,
              border: "none",
              fontSize: 18,
              cursor: "pointer"
            }}
            onClick={() => window.open(sub.cancel)}
          >
            Cancel Help
          </button>
        </div>
      ))}

      <div style={{
        background: "#f9f9f9",
        padding: 25,
        borderRadius: 15
      }}>
        <h2>Simple AI Advice</h2>

        <ul style={{fontSize: 22}}>
          {data.aiAdvice.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
