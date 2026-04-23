import "../pages/Services.css";
export default function Services() {
  return (
    <div className="services">
      <table>
        <thead>
          <tr>
            <th>SID</th>
            <th>Service</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>S001</td>
            <td>Medical</td>
          </tr>
          <tr>
            <td>S002</td>
            <td>Education</td>
          </tr>
          <tr>
            <td>S003</td>
            <td>Technical</td>
          </tr>
          <tr>
            <td>S004</td>
            <td>Food and Shelter</td>
          </tr>
          <tr>
            <td>S005</td>
            <td>Legal Support</td>
          </tr>
          <tr>
            <td>S006</td>
            <td>Counseling</td>
          </tr>
          <tr>
            <td>S007</td>
            <td>Employment Support</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}