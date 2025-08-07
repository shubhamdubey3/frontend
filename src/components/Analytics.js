import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { BarChart3, Star, TrendingUp, Calendar } from 'lucide-react';
import Loading from './Loading';

const Analytics = () => {
  const [taskCounts, setTaskCounts] = useState([]);
  const [averageRatings, setAverageRatings] = useState([]);
  const [overallStats, setOverallStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [countsResponse, ratingsResponse] = await Promise.all([
        axios.get('https://backend-mgo5.onrender.com/api/analytics/task-counts'),
        axios.get('https://backend-mgo5.onrender.com/api/analytics/average-ratings')
      ]);

      setTaskCounts(countsResponse.data.data.taskCounts);
      setAverageRatings(ratingsResponse.data.data.averageRatings);
      setOverallStats(ratingsResponse.data.data.overallStats);
    } catch (error) {
      toast.error('Failed to fetch analytics data');
      console.error('Analytics error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#ffc107';
      case 'in-progress':
        return '#17a2b8';
      case 'completed':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  if (loading) {
    return <Loading />;
  }

  const totalTasks = taskCounts.reduce((sum, item) => sum + item.count, 0);

  return (
    <div>
      <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#333', marginBottom: '30px' }}>
        Analytics Dashboard
      </h1>

      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="analytics-title">
            <BarChart3 size={20} style={{ marginRight: '8px' }} />
            Total Tasks
          </div>
          <div className="analytics-value">{totalTasks}</div>
        </div>

        <div className="analytics-card">
          <div className="analytics-title">
            <Star size={20} style={{ marginRight: '8px' }} />
            Average Rating
          </div>
          <div className="analytics-value">
            {overallStats.overallAverageRating || 0}
          </div>
          <div style={{ fontSize: '14px', color: '#666', marginTop: '4px' }}>
            {overallStats.totalRatedTasks || 0} rated tasks
          </div>
        </div>

        <div className="analytics-card">
          <div className="analytics-title">
            <TrendingUp size={20} style={{ marginRight: '8px' }} />
            Completion Rate
          </div>
          <div className="analytics-value">
            {totalTasks > 0 
              ? Math.round((taskCounts.find(t => t.status === 'completed')?.count || 0) / totalTasks * 100)
              : 0}%
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
        {/* Task Counts by Status */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>Tasks by Status</h3>
          {taskCounts.length > 0 ? (
            <div>
              {taskCounts.map((item) => (
                <div
                  key={item.status}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid #e1e5e9'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: getStatusColor(item.status)
                      }}
                    />
                    <span style={{ textTransform: 'capitalize', fontWeight: '500' }}>
                      {item.status.replace('-', ' ')}
                    </span>
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '18px' }}>
                    {item.count}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#666', textAlign: 'center' }}>No tasks found</p>
          )}
        </div>

        {/* Average Ratings by Status */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>Average Ratings by Status</h3>
          {averageRatings.length > 0 ? (
            <div>
              {averageRatings.map((item) => (
                <div
                  key={item.status}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid #e1e5e9'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: getStatusColor(item.status)
                      }}
                    />
                    <span style={{ textTransform: 'capitalize', fontWeight: '500' }}>
                      {item.status.replace('-', ' ')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: '700', fontSize: '18px' }}>
                      {item.averageRating}
                    </span>
                    <span style={{ fontSize: '12px', color: '#666' }}>
                      ({item.count} tasks)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#666', textAlign: 'center' }}>No rated tasks found</p>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="card" style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '20px', color: '#333' }}>Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>Total Tasks</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#667eea' }}>{totalTasks}</div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>Completed Tasks</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#28a745' }}>
              {taskCounts.find(t => t.status === 'completed')?.count || 0}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>Rated Tasks</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#ffc107' }}>
              {overallStats.totalRatedTasks || 0}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>Overall Rating</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#667eea' }}>
              {overallStats.overallAverageRating || 0}/5
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics; 