import React from "react";

const clients = [
  "TechCorp Inc.",
  "StartupXYZ",
  "Global Solutions",
  "Innovate Labs",
];

const ClientsSection = () => {
  const handleView = (name) => alert(`${name}: Project description would be displayed here.`);
  const handleProgress = (name) => {
    const progress = prompt(`Enter progress update for ${name}:`);
    if (progress) alert(`Progress updated: ${progress}`);
  };
  const handleSubmit = (name) => {
    const link = prompt(`Enter status link for ${name}:`);
    if (link) alert(`Status link submitted: ${link}`);
  };

  return (
    <section className="clients-section">
      <h2 className="section-title">MY CLIENTS</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Client Name</th>
              <th>Project Description</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client}>
                <td>{client}</td>
                <td>
                  <button className="action-btn view-btn" onClick={() => handleView(client)}>
                    View Project Description
                  </button>
                </td>
                <td>
                  <button className="action-btn write-btn" onClick={() => handleProgress(client)}>
                    Write Progress
                  </button>
                </td>
                <td>
                  <button className="action-btn submit-btn" onClick={() => handleSubmit(client)}>
                    Submit Status Link
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ClientsSection;
