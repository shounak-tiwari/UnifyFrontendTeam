import React, { useState } from "react";
import {
  IdCard,
  MessageSquareWarning,
  Building2,
  Repeat,
  Wifi,
} from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";

import Placementpage from './Placementpage'
function Faq() {
    const [complaint,setComplaint] = useState();

    if (complaint=="#placemetissues") {
        return <Placementpage/>
    }
  return (
    <>
<div className="container py-5">
  <h2 className="text-center mb-4">Support</h2>

  <div className="row g-4">

    {/* Placement */}
    <div className="col-md-6">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Placement Related Issues</h5>
          <p className="card-text text-muted">
            For placement, company, interview, or placement card related issues.
          </p>
          <button  onClick={()=>setComplaint("#placemetissues")} className="btn btn-outline-primary">
            Raise
          </button>
        </div>
      </div>
    </div>

    {/* Trainer */}
    <div className="col-md-6">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Trainer Complaint</h5>
          <p className="card-text text-muted">
            Raise a complaint regarding trainer behaviour, teaching, or class issues.
          </p>
          <button className="btn btn-outline-primary">
            Raise
          </button>
        </div>
      </div>
    </div>

    {/* Management */}
    <div className="col-md-6">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Management Complaint</h5>
          <p className="card-text text-muted">
            For complaints related to management, administration, fees, or policies.
          </p>
          <button className="btn btn-outline-primary">
            Raise
          </button>
        </div>
      </div>
    </div>

    {/* Hardware & Lab */}
    <div className="col-md-6">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Hardware & Lab Complaint</h5>
          <p className="card-text text-muted">
            Report computer, hardware, laboratory, system, or internet problems.
          </p>
          <button className="btn btn-outline-primary">
            Raise
          </button>
        </div>
      </div>
    </div>

    {/* Class / Course */}
    <div className="col-md-6">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Class / Course Complaint</h5>
          <p className="card-text text-muted">
            Raise an issue related to your class, batch, timetable, or course.
          </p>
          <button className="btn btn-outline-primary">
            Raise
          </button>
        </div>
      </div>
    </div>

    {/* Contact */}
    <div className="col-md-6">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Contact Support</h5>

          <p className="card-text mb-2">
            <strong>Phone:</strong>{" "}
            <a href="tel:8718828288">8718828288</a>
          </p>

          <p className="card-text mb-2">
            <strong>Email:</strong>{" "}
            <a href="mailto:akashtiwari@universal.in">
              akashtiwari@universal.in
            </a>
          </p>

          <p className="card-text">
            <strong>Email:</strong>{" "}
            <a href="mailto:akashtiwari@unify.in">
              akashtiwari@unify.in
            </a>
          </p>
        </div>
      </div>
    </div>

  </div>
</div>
    </>
  );
}

export default Faq;