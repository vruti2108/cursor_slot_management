import { useEffect, useState } from 'react';
import api from '../api';
import { ConnectRequest, RequestStatus } from '../types';
import './Dashboard.css';
import './Form.css';
import { toast } from 'react-toastify';

interface Props {
  onLogout: () => void;
}

type ActionType = 'approve' | 'reject';

const statusLabels: Record<RequestStatus, string> = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
};

const StatusPill = ({ status }: { status: RequestStatus }) => (
  <span className={`pill ${status}`}>{statusLabels[status]}</span>
);

const AdminDashboard = ({ onLogout }: Props) => {
  const [requests, setRequests] = useState<ConnectRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<RequestStatus | 'all'>('pending');
  const [modalState, setModalState] = useState<{ type: ActionType; request: ConnectRequest } | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/requests');
      setRequests(res.data.requests);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Unable to load requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = filter === 'all' ? requests : requests.filter((r) => r.status === filter);

  const handleApprove = async (payload: { adminMessage?: string; preferredDate?: string; preferredTime?: string }) => {
    if (!modalState) return;
    setSaving(true);
    try {
      await api.patch(`/requests/${modalState.request._id}/approve`, payload);
      toast.success('Request approved and email sent');
      setModalState(null);
      load();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Approve failed');
    } finally {
      setSaving(false);
    }
  };

  const handleReject = async (payload: { adminMessage: string }) => {
    if (!modalState) return;
    setSaving(true);
    try {
      await api.patch(`/requests/${modalState.request._id}/reject`, payload);
      toast.info('Request rejected');
      setModalState(null);
      load();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Reject failed');
    } finally {
      setSaving(false);
    }
  };

  const emptyState = (
    <div className="empty">
      <p>No requests in this bucket yet.</p>
    </div>
  );

  return (
    <div className="admin-dashboard-full">
      <section className="card dashboard-full">
        <div className="dashboard-header">
          <div>
            <p className="eyebrow">Admin Dashboard</p>
            <h2>Incoming Requests</h2>
            <p className="subtitle">Approve with a custom note and instant email.</p>
          </div>
          <div className="controls">
            <select value={filter} onChange={(e) => setFilter(e.target.value as any)}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="ghost" onClick={load} disabled={loading}>
              Refresh
            </button>
            <button className="ghost" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>

      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        emptyState
      ) : (
        <div className="request-grid">
          {filtered.map((req) => (
            <article key={req._id} className="request-card">
              <div className="row">
                <div>
                  <h3>{req.name}</h3>
                  <p className="muted">{req.email}</p>
                </div>
                <StatusPill status={req.status} />
              </div>
              <p className="reason">{req.reason}</p>
              <div className="meta">
                <span>Preferred: {req.preferredDate} at {req.preferredTime}</span>
              </div>
              {req.adminMessage && <div className="note">CEO note: {req.adminMessage}</div>}
              {req.status === 'pending' && (
                <div className="actions">
                  <button className="ghost" onClick={() => setModalState({ type: 'reject', request: req })}>
                    Reject
                  </button>
                  <button className="primary" onClick={() => setModalState({ type: 'approve', request: req })}>
                    Approve
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

        {modalState && (
          <ActionModal
            type={modalState.type}
            request={modalState.request}
            onClose={() => setModalState(null)}
            onApprove={handleApprove}
            onReject={handleReject}
            saving={saving}
          />
        )}
      </section>
    </div>
  );
};

interface ActionModalProps {
  type: ActionType;
  request: ConnectRequest;
  onClose: () => void;
  onApprove: (payload: { adminMessage?: string; preferredDate?: string; preferredTime?: string }) => void;
  onReject: (payload: { adminMessage: string }) => void;
  saving: boolean;
}

const ActionModal = ({ type, request, onClose, onApprove, onReject, saving }: ActionModalProps) => {
  const [adminMessage, setAdminMessage] = useState('');
  const [preferredDate, setPreferredDate] = useState(request.preferredDate);
  const [preferredTime, setPreferredTime] = useState(request.preferredTime);

  const handleSubmit = () => {
    if (type === 'approve') {
      onApprove({ adminMessage, preferredDate, preferredTime });
    } else {
      if (!adminMessage || adminMessage.length < 5) {
        toast.error('Add a short rejection note (min 5 chars)');
        return;
      }
      onReject({ adminMessage });
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal card">
        <div className="modal-header">
          <div>
            <p className="eyebrow">{type === 'approve' ? 'Approve request' : 'Reject request'}</p>
            <h3>{request.name}</h3>
            <p className="muted">{request.email}</p>
          </div>
          <button className="ghost" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="field">
          <label>Message to requester</label>
          <textarea
            rows={4}
            placeholder={type === 'approve' ? 'Share agenda, joining link, or prep notes' : 'Share why this is declined'}
            value={adminMessage}
            onChange={(e) => setAdminMessage(e.target.value)}
          />
        </div>

        {type === 'approve' && (
          <div className="form-grid">
            <div className="field">
              <label>Confirmed date</label>
              <input value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} />
            </div>
            <div className="field">
              <label>Confirmed time</label>
              <input value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} />
            </div>
          </div>
        )}

        <div className="actions">
          <button className="ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="primary" onClick={handleSubmit} disabled={saving}>
            {saving ? 'Saving...' : type === 'approve' ? 'Send approval + email' : 'Reject request'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

