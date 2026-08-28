import React, { useState } from 'react';
import {
  ArrowLeft,
  Phone,
  MessageSquare,
  CheckCircle2,
  Clock,
  MapPin,
  Banknote,
  Star,
  ShieldCheck,
  AlertTriangle,
  UserCheck,
  Share2,
  Calendar
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RatingModal } from './RatingModal';
import { formatCurrency, formatDateTime } from '../lib/utils';
import { api } from '../lib/api';
import { triggerHaptic, openTelegramLink } from '../lib/telegram';
import { RequestStatus } from '../types';

export const RequestDetailView: React.FC = () => {
  const {
    selectedRequestId,
    setSubView,
    requests,
    refreshRequests,
    language,
    t
  } = useApp();

  const [isRatingModalOpen, setIsRatingModalOpen] = useState<boolean>(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState<boolean>(false);

  const request = requests.find((r) => r.id === selectedRequestId);

  if (!request) {
    return (
      <div className="pb-24 pt-8 max-w-md mx-auto px-4 text-center space-y-4">
        <p className="text-sm text-slate-500">Request not found.</p>
        <button
          onClick={() => setSubView('none')}
          className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-semibold"
        >
          {t.common.back}
        </button>
      </div>
    );
  }

  const handleStatusChange = async (newStatus: RequestStatus) => {
    triggerHaptic('medium');
    setIsUpdatingStatus(true);
    try {
      await api.updateRequestStatus(request.id, newStatus);
      await refreshRequests();
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case RequestStatus.SUBMITTED:
      case RequestStatus.SEARCHING:
        return {
          label: 'Searching for Master',
          color: 'bg-amber-100 text-amber-800 border-amber-300'
        };
      case RequestStatus.MATCHED:
      case RequestStatus.ACCEPTED:
        return {
          label: 'Master Assigned',
          color: 'bg-blue-100 text-blue-800 border-blue-300'
        };
      case RequestStatus.IN_PROGRESS:
        return {
          label: 'Work in Progress',
          color: 'bg-indigo-100 text-indigo-800 border-indigo-300'
        };
      case RequestStatus.COMPLETED:
        return {
          label: 'Completed',
          color: 'bg-emerald-100 text-emerald-800 border-emerald-300'
        };
      case RequestStatus.CANCELLED:
        return {
          label: 'Cancelled',
          color: 'bg-rose-100 text-rose-800 border-rose-300'
        };
      default:
        return { label: status, color: 'bg-slate-100 text-slate-700' };
    }
  };

  const statusInfo = getStatusBadge(request.status);

  // Status timeline steps
  const steps = [
    { key: RequestStatus.SUBMITTED, label: 'Submitted', done: true },
    {
      key: RequestStatus.ACCEPTED,
      label: 'Master Found',
      done: [
        RequestStatus.MATCHED,
        RequestStatus.ACCEPTED,
        RequestStatus.IN_PROGRESS,
        RequestStatus.COMPLETED
      ].includes(request.status)
    },
    {
      key: RequestStatus.IN_PROGRESS,
      label: 'In Progress',
      done: [RequestStatus.IN_PROGRESS, RequestStatus.COMPLETED].includes(request.status)
    },
    {
      key: RequestStatus.COMPLETED,
      label: 'Completed',
      done: request.status === RequestStatus.COMPLETED
    }
  ];

  return (
    <div className="pb-24 pt-2 max-w-md mx-auto px-4 space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          id="detail-back-btn"
          type="button"
          onClick={() => setSubView('none')}
          className="flex items-center gap-1 text-slate-600 hover:text-slate-900 text-xs font-semibold p-1.5 rounded-xl hover:bg-slate-100 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.common.back}</span>
        </button>

        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${statusInfo.color}`}>
          {statusInfo.label}
        </span>
      </div>

      {/* Main Request Card */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-4">
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
            Order #{request.requestNumber || '1042'}
          </span>
          <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
            {request.title}
          </h2>
          <p className="text-xs text-slate-500 mt-1">{formatDateTime(request.createdAt)}</p>
        </div>

        {/* Status Timeline */}
        <div className="pt-2 pb-1 border-t border-slate-100">
          <h4 className="text-xs font-bold text-slate-800 mb-3">{t.requests.timeline}</h4>
          <div className="flex items-center justify-between relative px-2">
            <div className="absolute left-6 right-6 top-3 h-0.5 bg-slate-200 -z-0" />
            {steps.map((st, i) => (
              <div key={st.key} className="flex flex-col items-center relative z-10">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                    st.done
                      ? 'bg-emerald-500 text-white ring-4 ring-emerald-100 shadow-xs'
                      : 'bg-white border-2 border-slate-300 text-slate-400'
                  }`}
                >
                  {st.done ? '✓' : i + 1}
                </div>
                <span className={`text-[10px] mt-1.5 font-medium ${st.done ? 'text-slate-800 font-bold' : 'text-slate-400'}`}>
                  {st.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assigned Master Card (Simulated Tajikistan Pro Master) */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-base border border-emerald-500/30">
              RM
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-bold text-white">Rustam Mirzoev</h4>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-[11px] text-slate-400">Certified Master • {request.city}</p>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>4.9</span>
            </div>
            <span className="text-[10px] text-slate-400">142 reviews</span>
          </div>
        </div>

        {/* Master Quick Actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <a
            href="tel:+992921234567"
            className="flex items-center justify-center gap-2 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold rounded-xl border border-slate-700 transition active:scale-95"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>Call Master</span>
          </a>

          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              openTelegramLink('https://t.me/dastras_support_bot');
            }}
            className="flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition active:scale-95 shadow-xs"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Telegram Chat</span>
          </button>
        </div>
      </div>

      {/* Request Details Breakdown */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-3.5 text-xs">
        <h4 className="font-bold text-slate-900 text-sm pb-1 border-b border-slate-100">
          Order Details
        </h4>

        <div className="space-y-2.5 text-slate-600">
          <div>
            <span className="font-bold text-slate-800 block mb-0.5">Description:</span>
            <p className="text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-xl">
              {request.description}
            </p>
          </div>

          <div className="flex items-start gap-2 pt-1">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-800 block">Location</span>
              <span>
                {request.city}, {request.street} {request.house} {request.apartment ? `, apt ${request.apartment}` : ''}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Banknote className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-800 block">Budget in Somoni</span>
              <span className="text-emerald-700 font-bold">
                {request.budgetMin ? `${formatCurrency(request.budgetMin)} - ${formatCurrency(request.budgetMax || request.budgetMin)}` : 'Agreed on site'}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Calendar className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-800 block">Scheduled Time</span>
              <span>{request.scheduledTime || 'ASAP'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive State Actions */}
      <div className="space-y-2 pt-1">
        {request.status !== RequestStatus.COMPLETED && (
          <button
            id="mark-completed-btn"
            type="button"
            disabled={isUpdatingStatus}
            onClick={() => {
              handleStatusChange(RequestStatus.COMPLETED);
              setIsRatingModalOpen(true);
            }}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-2xl font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Mark Work as Completed & Rate</span>
          </button>
        )}

        {request.status === RequestStatus.COMPLETED && !request.review && (
          <button
            id="rate-master-btn"
            type="button"
            onClick={() => setIsRatingModalOpen(true)}
            className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 active:scale-98 text-white rounded-2xl font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
          >
            <Star className="w-4 h-4 fill-white" />
            <span>{t.requests.rateMaster}</span>
          </button>
        )}

        {request.status !== RequestStatus.COMPLETED && request.status !== RequestStatus.CANCELLED && (
          <button
            id="cancel-request-btn"
            type="button"
            disabled={isUpdatingStatus}
            onClick={() => handleStatusChange(RequestStatus.CANCELLED)}
            className="w-full py-2.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 rounded-2xl font-semibold text-xs transition"
          >
            {t.requests.cancelRequest}
          </button>
        )}
      </div>

      {/* Review Modal */}
      <RatingModal
        requestId={request.id}
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
      />
    </div>
  );
};
