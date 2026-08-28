import React, { useState } from 'react';
import { Clock, CheckCircle, AlertCircle, ArrowRight, Plus, Calendar, MapPin, Banknote } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDateTime } from '../lib/utils';
import { triggerHaptic } from '../lib/telegram';
import { RequestStatus } from '../types';

export const MyRequestsScreen: React.FC = () => {
  const { requests, openRequestDetail, setActiveTab, t } = useApp();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('active');

  const filteredRequests = requests.filter((r) => {
    if (filter === 'active') {
      return r.status !== RequestStatus.COMPLETED && r.status !== RequestStatus.CANCELLED;
    }
    if (filter === 'completed') {
      return r.status === RequestStatus.COMPLETED || r.status === RequestStatus.CANCELLED;
    }
    return true;
  });

  const getStatusColor = (status: RequestStatus) => {
    switch (status) {
      case RequestStatus.COMPLETED:
        return 'bg-emerald-100 text-emerald-800';
      case RequestStatus.CANCELLED:
        return 'bg-rose-100 text-rose-800';
      case RequestStatus.IN_PROGRESS:
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-amber-100 text-amber-800';
    }
  };

  return (
    <div className="pb-24 pt-2 max-w-md mx-auto px-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          {t.account.myOrders}
        </h2>
        <button
          onClick={() => setActiveTab('add')}
          className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-xs transition active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-200/80 p-1 rounded-2xl">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            setFilter('active');
          }}
          className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition ${
            filter === 'active'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.common.active}
        </button>
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            setFilter('completed');
          }}
          className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition ${
            filter === 'completed'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.common.completed}
        </button>
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            setFilter('all');
          }}
          className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition ${
            filter === 'all'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All ({requests.length})
        </button>
      </div>

      {/* Requests List */}
      <div className="space-y-3">
        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200/80 space-y-3">
            <Clock className="w-10 h-10 text-slate-300 mx-auto stroke-1" />
            <div>
              <h4 className="text-sm font-bold text-slate-800">{t.account.noOrders}</h4>
              <p className="text-xs text-slate-500 mt-1">
                You do not have any requests in this category yet.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('add')}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs transition"
            >
              <Plus className="w-4 h-4" />
              <span>Post Request</span>
            </button>
          </div>
        ) : (
          filteredRequests.map((req) => (
            <div
              key={req.id}
              id={`request-card-${req.id}`}
              onClick={() => openRequestDetail(req.id)}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:border-emerald-400 cursor-pointer active:scale-[0.99] transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">
                  #{req.requestNumber || '1042'}
                </span>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${getStatusColor(req.status)}`}>
                  {req.status.replace('_', ' ')}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{req.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">{req.description}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1 truncate max-w-[180px]">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  {req.city}, {req.street}
                </span>
                <span className="font-bold text-slate-800">
                  {req.budgetMin ? formatCurrency(req.budgetMin) : 'TJS'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
