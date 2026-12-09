import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send, X } from 'lucide-react';
import { Header } from '../components/common/Header';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { useStore } from '../context/StoreContext';

export function ContactScreen() {
  const { showToast } = useStore();
  const [chatOpen, setChatOpen] = useState(false);
  const [msgText, setMsgText] = useState('');

  const handleCall = () => {
    showToast('Đang kết nối tổng đài 1900 6868 (08:30 – 21:30)', 'success');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) {
      showToast('Vui lòng nhập đầy đủ thông tin', 'error');
      return;
    }
    showToast('Đã gửi tin nhắn tới Góc Phụ Kiện. Chúng tôi sẽ phản hồi sớm!', 'success');
    setMsgText('');
    setChatOpen(false);
  };

  return (
    <div className="pb-24">
      <Header mode="subpage" title="Liên hệ" />

      <main className="max-w-xl mx-auto px-4 pt-4 space-y-4">
        <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Góc Phụ Kiện
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Cửa hàng phụ kiện điện thoại chính hãng
            </p>
          </div>

          <div className="divide-y divide-slate-100 text-sm">
            <div className="py-3 flex items-start gap-3">
              <Phone className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-500">Hotline</p>
                <p className="font-semibold text-slate-900 tabular-nums">1900 6868 · 0912 345 678</p>
              </div>
            </div>

            <div className="py-3 flex items-start gap-3">
              <Mail className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="font-semibold text-slate-900">hotro@gocphukien.vn</p>
              </div>
            </div>

            <div className="py-3 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-500">Địa chỉ cửa hàng</p>
                <p className="font-medium text-slate-900 leading-relaxed">
                  142 Võ Văn Tần, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh
                </p>
              </div>
            </div>

            <div className="py-3 flex items-start gap-3">
              <Clock className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-slate-500">Giờ mở cửa</p>
                <p className="font-medium text-slate-900 tabular-nums">
                  08:30 – 21:30 (Thứ 2 – Chủ nhật)
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <PrimaryButton variant="outline" onClick={handleCall}>
              <Phone className="w-4 h-4" />
              <span>Gọi ngay</span>
            </PrimaryButton>
            <PrimaryButton onClick={() => setChatOpen(true)}>
              <MessageCircle className="w-4 h-4" />
              <span>Nhắn tin</span>
            </PrimaryButton>
          </div>
        </section>
      </main>

      {chatOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setChatOpen(false)}
        >
          <form
            onSubmit={handleSendMessage}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-t-2xl sm:rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-900">
                Nhắn tin cho Góc Phụ Kiện
              </h3>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Đóng"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={4}
              value={msgText}
              onChange={(e) => setMsgText(e.target.value)}
              placeholder="Nhập câu hỏi về sản phẩm, bảo hành hoặc đơn hàng..."
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
            />
            <PrimaryButton type="submit" fullWidth>
              <Send className="w-4 h-4" />
              <span>Gửi tin nhắn</span>
            </PrimaryButton>
          </form>
        </div>
      )}
    </div>
  );
}
