import React from 'react';
import { X, Bell, Check, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatTimeAgo } from '../lib/utils';

export const NotificationDrawer: React.FC = () => {
  const {
    notifications,
    isNotificationDrawerOpen,
    setIsNotificationDrawerOpen,
    markNotificationAsRead,
    openRequestDetail,
    t
  } = useApp();

  if (!isNotificationDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsNotificationDrawerOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-semibold">{t.account.notifications}</h2>
            <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2 py-0.5 rounded-full font-medium">
              {notifications.length}
            </span>
          </div>
          <button
            id="close-notifications-btn"
            onClick={() => setIsNotificationDrawerOpen(false)}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center text-slate-400">
              <Bell className="w-12 h-12 stroke-1 mb-2 text-slate-300" />
              <p className="text-sm font-medium">{t.account.noOrders}</p>
              <p className="text-xs text-slate-400 mt-1">Updates on your orders and masters will appear here</p>
            </div>
          ) : (
            notifications.map((n) => {
              const isUnread = !n.readAt;
              return (
                <div
                  key={n.id}
                  id={`notification-item-${n.id}`}
                  onClick={() => {
                    if (isUnread) markNotificationAsRead(n.id);
                    if (n.requestId) {
                      setIsNotificationDrawerOpen(false);
                      openRequestDetail(n.requestId);
                    }
                  }}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                    isUnread
                      ? 'bg-emerald-50/70 border-emerald-200 shadow-sm'
                      : 'bg-white border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isUnread ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {n.type === 'MATCHED' ? (
                        <Check className="w-4 h-4" />
                      ) : n.type === 'STATUS_UPDATED' ? (
                        <Clock className="w-4 h-4" />
                      ) : (
                        <AlertCircle className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <h4 className="text-sm font-semibold text-slate-800 truncate">{n.title}</h4>
                        <span className="text-[11px] text-slate-400 whitespace-nowrap">
                          {formatTimeAgo(n.createdAt)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{n.body}</p>
                      {n.requestId && (
                        <div className="mt-2 flex items-center text-[11px] font-medium text-emerald-600 gap-1 hover:underline">
                          <span>{t.addRequest.viewRequestBtn}</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-100 bg-slate-50 text-center">
          <p className="text-[11px] text-slate-400">
            Dastras Telegram Mini App • Real-time instant alerts
          </p>
        </div>
      </div>
    </div>
  );
};
