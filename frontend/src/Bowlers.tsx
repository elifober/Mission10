import { useEffect, useState } from "react";
import './App.css'


type Bowler = {
  fullName: string;
  bowlerAddress: string;
  bowlerCity: string;
  bowlerState: string;
  bowlerZip: string;
  bowlerPhoneNumber: string;
  teamName: string;
};

export default function Bowlers() {
  const [bowlers, setBowlers] = useState<Bowler[]>([]);

  useEffect(() => {
    fetch("http://localhost:5056/bowlers")
      .then((res) => res.json())
      .then((data: Bowler[]) => {
        console.log("Bowlers from API:", data);
        setBowlers(data);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Zip</th>
            <th>Phone</th>
            <th>Team</th>
          </tr>
        </thead>
        <tbody>
          {bowlers.map((b, idx) => (
            <tr key={idx}>
              <td>{b.fullName}</td>
              <td>{b.bowlerAddress}</td>
              <td>{b.bowlerCity}</td>
              <td>{b.bowlerState}</td>
              <td>{b.bowlerZip}</td>
              <td>{b.bowlerPhoneNumber}</td>
              <td>{b.teamName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}