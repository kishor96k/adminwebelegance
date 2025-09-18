import React from 'react';
import stats from '../data/stats';
import enquiries from '../data/enquiries';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const bookingTrends = [
  { month: 'Jan', bookings: 5 },
  { month: 'Feb', bookings: 8 },
  { month: 'Mar', bookings: 12 },
  { month: 'Apr', bookings: 7 },
  { month: 'May', bookings: 15 }
];

function Dashboard() {
  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      {/* Stats */}
      <div className="row mb-4">
        {stats.map((item, index) => (
          <div key={index} className="col-md-4 mb-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5>{item.title}</h5>
                <p className="display-6">{item.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header">Booking Trends</div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={bookingTrends}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="bookings" stroke="#007bff" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      
    </div>
  );
}

export default Dashboard;
