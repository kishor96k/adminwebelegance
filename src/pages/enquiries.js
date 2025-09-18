import React, { useState } from 'react';
import enquiries from '../data/enquiries';

function Enquiries() {
  const [filter, setFilter] = useState('All');

  const filteredEnquiries = filter === 'All' ? enquiries : enquiries.filter(e => e.status === filter);

  return (
    <div>
      <h2 className="mb-4">Enquiries</h2>

      {/* Filter Tabs */}
      <div className="mb-3">
        {['All', 'Pending', 'Approved', 'Rejected'].map((status) => (
          <button
            key={status}
            className={`btn me-2 ${filter === status ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card shadow-sm">
        <div className="card-header">Booking Requests</div>
        <div className="card-body p-0">
          <table className="table table-striped mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Venue</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEnquiries.map((enq) => (
                <tr key={enq.id}>
                  <td>{enq.id}</td>
                  <td>{enq.customer}</td>
                  <td>{enq.venue}</td>
                  <td>{enq.date}</td>
                  <td>
                    <span className={`badge ${
                      enq.status === 'Approved' ? 'bg-success' :
                      enq.status === 'Rejected' ? 'bg-danger' : 'bg-warning'
                    }`}>
                      {enq.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Enquiries;
