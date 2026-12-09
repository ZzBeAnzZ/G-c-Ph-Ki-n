import { Header } from '../components/common/Header';

interface PolicyScreenProps {
  policyType: 'warranty' | 'return' | 'privacy';
}

const POLICIES = {
  warranty: {
    title: 'Chính sách bảo hành',
    updated: 'Cập nhật tháng 12/2026',
    sections: [
      {
        heading: '1. Thời gian bảo hành tiêu chuẩn',
        body: 'Tất cả sản phẩm củ sạc, cáp sạc, pin dự phòng và tai nghe Bluetooth mua tại Góc Phụ Kiện được bảo hành chính hãng từ 6 đến 18 tháng tùy dòng sản phẩm. Ốp lưng và phụ kiện bảo vệ được hỗ trợ đổi mới trong 3 tháng đầu đối với lỗi từ nhà sản xuất.',
      },
      {
        heading: '2. Điều kiện tiếp nhận bảo hành',
        body: 'Sản phẩm còn trong thời hạn bảo hành dựa trên mã đơn hàng hoặc số điện thoại mua hàng. Thiết bị còn nguyên vẹn tem nhãn, không bị nứt vỡ do rơi rớt, vào nước hoặc cháy nổ do nguồn điện không ổn định.',
      },
      {
        heading: '3. Quy trình đổi mới 1 đổi 1',
        body: 'Khách hàng có thể mang sản phẩm trực tiếp đến cửa hàng hoặc gửi chuyển phát về trung tâm chăm sóc của Góc Phụ Kiện. Thời gian kiểm tra và đổi mới trong vòng 24–48 giờ làm việc.',
      },
    ],
  },
  return: {
    title: 'Chính sách đổi trả',
    updated: 'Cập nhật tháng 12/2026',
    sections: [
      {
        heading: '1. Thời hạn đổi trả trong 7 ngày',
        body: 'Quý khách được hỗ trợ đổi sản phẩm khác hoặc hoàn tiền 100% trong vòng 7 ngày kể từ ngày nhận hàng nếu sản phẩm bị lỗi kỹ thuật, giao sai mẫu mã, sai kích thước dòng máy hoặc hư hỏng trong quá trình vận chuyển.',
      },
      {
        heading: '2. Đổi nhu cầu sử dụng',
        body: 'Trường hợp khách hàng đặt nhầm phân loại (ví dụ: nhầm đời máy iPhone), Góc Phụ Kiện hỗ trợ đổi sang đúng phân loại trong vòng 7 ngày với điều kiện sản phẩm chưa qua sử dụng và còn nguyên hộp.',
      },
      {
        heading: '3. Chi phí vận chuyển khi đổi trả',
        body: 'Góc Phụ Kiện miễn phí 100% chi phí vận chuyển hai chiều đối với các đơn hàng phát sinh lỗi từ cửa hàng hoặc nhà sản xuất.',
      },
    ],
  },
  privacy: {
    title: 'Chính sách bảo mật',
    updated: 'Cập nhật tháng 12/2026',
    sections: [
      {
        heading: '1. Thu thập thông tin khách hàng',
        body: 'Chúng tôi chỉ thu thập các thông tin cần thiết như họ tên, số điện thoại, email và địa chỉ nhận hàng để phục vụ việc xác nhận đơn hàng, giao nhận và chăm sóc bảo hành.',
      },
      {
        heading: '2. Cam kết bảo vệ dữ liệu',
        body: 'Thông tin cá nhân của khách hàng được lưu trữ an toàn và tuyệt đối không chia sẻ, mua bán hoặc trao đổi với bên thứ ba ngoài đơn vị vận chuyển thực hiện giao đơn hàng.',
      },
      {
        heading: '3. Quyền kiểm soát của khách hàng',
        body: 'Bạn có thể chỉnh sửa thông tin cá nhân, địa chỉ giao hàng hoặc yêu cầu xóa dữ liệu tài khoản bất cứ lúc nào thông qua mục Tài khoản hoặc liên hệ trực tiếp bộ phận hỗ trợ.',
      },
    ],
  },
};

export function PolicyScreen({ policyType }: PolicyScreenProps) {
  const data = POLICIES[policyType];

  return (
    <div className="pb-24">
      <Header mode="subpage" title={data.title} />

      <main className="max-w-3xl mx-auto px-4 pt-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="font-display text-lg font-bold text-slate-900">{data.title}</h2>
            <p className="text-xs text-slate-500 mt-1">{data.updated}</p>
          </div>

          <div className="space-y-4">
            {data.sections.map((sec) => (
              <section key={sec.heading} className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900">{sec.heading}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
