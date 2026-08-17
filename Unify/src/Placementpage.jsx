import React from "react";

function Placementpage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">

          <div className="card shadow-sm border-0">
            <div className="card-body p-4">

              <h2 className="text-center mb-2">
                What's Your Query?
              </h2>

              <p className="text-center text-muted mb-4">
                Please fill in the details below and submit your query.
              </p>

              <form method="post">

                {/* Name */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Contact Number */}
                <div className="mb-3">
                  <label htmlFor="contact" className="form-label">
                    Contact Number
                  </label>

                  <input
                    type="tel"
                    id="contact"
                    name="contact"
                    className="form-control"
                    placeholder="Enter your contact number"
                    required
                  />
                </div>

                {/* Problem */}
                <div className="mb-3">
                  <label htmlFor="problem" className="form-label">
                    Problem in Brief
                  </label>

                  <textarea
                    id="problem"
                    name="problem"
                    className="form-control"
                    rows="4"
                    placeholder="Describe your problem briefly"
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Submit Query
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Placementpage;
