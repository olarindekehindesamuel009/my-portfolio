import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header 
  style={{ 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "flex-start", 
    padding: "20px" 
  }}
>
  <img
    src="/profile.jpg"
    alt="Kehinde Samuel Olarinde"
    style={{ 
      borderRadius: "50%", 
      marginRight: "20px", 
      width: "150px", 
      height: "150px" 
    }}
  />
  <div>
    <h1>Kehinde Samuel Olarinde</h1>
    <p>Finance Professional | Data Analytics | Audit & Compliance | Corporate Finance</p>
  </div>
</header>

      <section>
        <h2>About Me</h2>
        <p>
          I’m Kehinde Olarinde, a finance and data analytics professional with 12+ years of experience in accounting, audit, and corporate finance. I specialize in turning complex data into actionable insights through financial modeling, forecasting, and dashboards using Excel, SQL, and Power BI. With strong technical expertise and nearly completed FMVA and ICAN certifications, I’m passionate about helping organizations make smarter, data-driven decisions.
        </p>
        <p>
          Hi! I’m Kehinde Samuel Olarinde, and I have a love for Numbers & Insights. 
          This portfolio showcases some of my work and ways to contact me.
        </p>
      </section>
      <section>
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>Financial Reporting & Dashboard Automation:</strong> Developed an interactive financial reporting dashboard using Excel, SQL, and Power BI to consolidate data from ERP systems. The project streamlined monthly reporting processes, improved compliance tracking, and provided real-time insights into revenue, expenses, and cash flow. This enabled senior management to make faster, data-driven decisions and improved overall business performance.
          </li>
          <li>
            <strong>Financial Forecasting & Scenario Modeling:</strong> Designed a dynamic financial forecasting model in Excel and Power BI to project revenue, expenses, and profitability across multiple business scenarios. Incorporated key drivers such as market trends, operational costs, and growth strategies to support strategic decision-making. The model enabled leadership to assess risks, compare outcomes, and plan for sustainable business growth with greater accuracy.
          </li>
        </ul>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Phone: +2347053986604</p>
        <p>Email: olarindekehindesamuel@gmail.com</p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/kehinde-olarinde" target="_blank" rel="noopener noreferrer">yourprofile</a></p>
      </section>
    </div>
  );
}

export default App;