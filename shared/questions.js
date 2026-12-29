// Question Bank & 75-minute Exam Presets for Toán Cao Cấp (Kinh tế / Kế toán — UFM, Phenikaa, K16)
// Format: 5 câu = 75 phút (15 + 13 + 15 + 15 + 17 = 75p), mỗi đề có đúng 1 câu Chặn 10!

window.TCC_QUESTION_BANK = [
  // ========================
  // SLOT 2 — DẠNG 1 & 2: ĐỊNH THỨC & MA TRẬN KHẢ NGHỊCH (13 phút)
  // ========================
  {
    id: "OT1+OT3",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Tính định thức cấp 3 số thực & tham số m (Dạng 1: OT1, OT3)",
    prompt: String.raw`Tính các định thức sau:
(a) $D_1 = \begin{vmatrix} 7 & 2 & 5 \\ 3 & -5 & -1 \\ 8 & 6 & 5 \end{vmatrix}$
(b) $D_2 = \begin{vmatrix} 1 & m+1 & m \\ 1 & m & m+1 \\ 1 & 1 & m \end{vmatrix}$`,
    answer: String.raw`(a) $D_1 = 111$
(b) $D_2 = m$`,
    reason: String.raw`(a) Khai triển theo hàng/cột hoặc quy tắc Sarrus (hoặc lấy $h_1 - h_3 = (-1, -4, 0)$ để rút gọn): $D_1 = 7(-25 + 6) - 2(15 + 8) + 5(18 + 40) = -133 - 46 + 290 = 111$.
(b) Biến đổi sơ cấp: $h_2 \leftarrow h_2 - h_1 = (0, -1, 1)$ và $h_3 \leftarrow h_3 - h_1 = (0, -m, 0)$. Khai triển theo cột 1: $D_2 = 1 \cdot \big((-1)\cdot 0 - 1\cdot(-m)\big) = m$.`
  },
  {
    id: "D1.2",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Tìm điều kiện khả nghịch và ma trận nghịch đảo (Đề 1)",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & m & 6 \\ 4 & 8 & 2m \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để ma trận $A$ khả nghịch.
(b) Tính ma trận nghịch đảo (nếu có) của $A$ khi $m = 5$.`,
    answer: String.raw`(a) $|A| = 2(m - 4)(m - 6)$, nên $A$ khả nghịch khi $m \neq 4$ và $m \neq 6$.
(b) $A^{-1} = \begin{pmatrix} -1 & -2 & 3/2 \\ -2 & 1 & 0 \\ 2 & 0 & -1/2 \end{pmatrix}$`,
    reason: String.raw`1. Biến đổi $h_2 - 2h_1$, $h_3 - 4h_1$: $\det(A) = 2(m-4)(m-6) \neq 0 \Leftrightarrow m \neq 4, m \neq 6$.
2. Với $m = 5$, $\det(A) = -2 \neq 0$. Dùng ma trận phụ hợp $A^{-1} = \frac{1}{\det(A)} A^*$ hoặc khử Gauss-Jordan $(A \mid I) \to (I \mid A^{-1})$.`
  },
  {
    id: "D2.1",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Ma trận tham số m khả nghịch (Đề 2)",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & 1 & 3 \\ 1 & m & 2 \\ 1 & 1 & m \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để ma trận $A$ khả nghịch.
(b) Tính ma trận nghịch đảo (nếu có) của $A$ khi $m = 2$.`,
    answer: String.raw`(a) $|A| = (m - 1)(m - 3)$, khả nghịch khi $m \neq 1$ và $m \neq 3$.
(b) $A^{-1} = \begin{pmatrix} -2 & -1 & 4 \\ 0 & 1 & -1 \\ 1 & 0 & -1 \end{pmatrix}$`,
    reason: String.raw`1. Lấy $h_2 - h_1$ và $h_3 - h_1$ đưa về dạng tam giác trên: $|A| = (m-1)(m-3)$.
2. Khi $m=2$, $|A| = -1$. Tính các phần bù đại số $A_{ij}$ hoặc khử Gauss-Jordan để ra $A^{-1}$.`
  },
  {
    id: "D3.1",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Điều kiện khả nghịch & nghịch đảo cấp 3 (Đề 3)",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & m & 1 \\ 1 & 2 & m - 3 \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để ma trận $A$ khả nghịch.
(b) Tính ma trận nghịch đảo (nếu có) của $A$ khi $m = 3$.`,
    answer: String.raw`(a) $|A| = (m - 2)(m - 4)$, khả nghịch khi $m \neq 2$ và $m \neq 4$.
(b) $A^{-1} = \begin{pmatrix} 2 & -2 & 1 \\ -1 & 1 & 0 \\ 1 & 0 & -1 \end{pmatrix}$`,
    reason: String.raw`1. Biến đổi $h_2 - h_1$ và $h_3 - h_1$ được $\det(A) = (m-2)(m-4)$.
2. Tại $m=3$, $\det(A) = -1 \neq 0$, suy ra $A^{-1} = -A^*$.`
  },
  {
    id: "OT10",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Ma trận khả nghịch bằng phụ hợp / khử (Dạng 2: OT10)",
    prompt: String.raw`Cho ma trận:
$$A = \begin{pmatrix} 1 & 2 & 3 \\ 1 & m+1 & 1 \\ 1 & 2 & m \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để $A$ khả nghịch.
(b) Tìm ma trận nghịch đảo của $A$ khi $m = 2$.`,
    answer: String.raw`(a) $\det(A) = (m - 1)(m - 3) \Rightarrow m \neq 1$ và $m \neq 3$.
(b) Khi $m=2$, $\det(A) = -1$, $A^{-1} = \begin{pmatrix} -4 & 2 & 7 \\ 1 & 1 & -2 \\ 1 & 0 & -1 \end{pmatrix}$ — lưu ý kiểm tra dấu $A_{12}$: $A^{-1} = \begin{pmatrix} -4 & -2 & 7 \\ 1 & 1 & -2 \\ 1 & 0 & -1 \end{pmatrix}$.`,
    reason: String.raw`Lấy $h_2 - h_1 = (0, m-1, -2)$ và $h_3 - h_1 = (0, 0, m-3) \Rightarrow \det(A) = (m-1)(m-3)$. Thay $m=2$ có $A = \begin{pmatrix}1&2&3\\1&3&1\\1&2&2\end{pmatrix}$, nhân thử $A \cdot A^{-1} = I_3$ với $A^{-1} = \begin{pmatrix} -4 & -2 & 7 \\ 1 & 1 & -2 \\ 1 & 0 & -1 \end{pmatrix}$.`
  },
  {
    id: "OT6",
    slot: 2,
    isChan10: true,
    topic: "Chặn 10 — Đề cương & KTKD",
    expectedMinutes: 13,
    title: "[Chặn 10 - Đề cương OT6] Ma trận nghịch đảo chứa tham số tổng quát m bằng phụ hợp",
    prompt: String.raw`Cho ma trận phụ thuộc tham số $m \in \mathbb{R}$:
$$C = \begin{pmatrix} 1 & m & m \\ 3 & 2m + 1 & 2m \\ 2 & 4m & 4m + 2 \end{pmatrix}$$
Chứng minh $C$ luôn khả nghịch với mọi $m \in \mathbb{R}$ và tính ma trận nghịch đảo $C^{-1}$ theo $m$ bằng phương pháp ma trận phụ hợp.`,
    answer: String.raw`$\det(C) = 2 \neq 0,\;\forall m \in \mathbb{R}$, nên $C$ luôn khả nghịch.
$$C^{-1} = \dfrac{1}{2}\begin{pmatrix} 8m + 2 & -2m & -m \\ -8m - 6 & 2m + 2 & m \\ 8m - 2 & -2m & 1 - m \end{pmatrix}$$`,
    reason: String.raw`1. Bẫy chặn 10: Sinh viên khai triển trực tiếp rất dễ nhầm dấu bậc 2 của $m^2$. Nếu lấy $c_3 - c_2 = (0, 0, 2)^T$ rồi khai triển cột 3: $\det(C) = 2 \cdot \begin{vmatrix} 1 & m \\ 3 & 2m+1 \end{vmatrix}$? Chú ý cột 2 là $(m, 2m+1, 4m)^T$, cột 3 là $(m, 2m, 4m+2)^T \Rightarrow c_3 - c_2 = (0, -1, 2)^T$. Khai triển ra các số hạng $m^2$ triệt tiêu sạch, còn $\det(C) = 2 \neq 0$ với mọi $m$.
2. Tính 9 phần bù đại số $C_{ij}$ (mọi số hạng $m^2$ trong $C_{11}, C_{21}, C_{31}$ cũng triệt tiêu thành bậc nhất theo $m$), chuyển vị ma trận phụ hợp rồi chia cho $\det(C) = 2$.`
  },

  // ========================
  // SLOT 1 — DẠNG 3: HỆ PHƯƠNG TRÌNH TUYẾN TÍNH — KHỬ GAUSS / GAUSS-JORDAN (15 phút)
  // ========================
  {
    id: "D1.1",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Khử Gauss",
    expectedMinutes: 15,
    title: "Giải hệ 4 ẩn bằng phương pháp khử Gauss (Đề 1)",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x_1 + 2x_2 + 3x_3 + x_4 = 1 \\ 2x_1 + 5x_2 + x_3 - 2x_4 = 1 \\ 2x_1 + 3x_2 + 11x_3 + 5x_4 = 3 \\ 3x_1 + 8x_2 - x_3 - 5x_4 = 1 \end{cases}$$`,
    answer: String.raw`$(x_1; x_2; x_3; x_4) = (3 - 13a;\; 5a - 1;\; a;\; 0),\; a \in \mathbb{R}$`,
    reason: String.raw`Lập ma trận bổ sung $(A \mid b)$, khử Gauss đưa về bậc thang. Hạng $r(A) = r(A \mid b) = 3 < 4$ (4 ẩn), hệ có vô số nghiệm phụ thuộc 1 tham số tự do $x_3 = a \in \mathbb{R}$, suy ra $x_4 = 0, x_2 = 5a - 1, x_1 = 3 - 13a$.`
  },
  {
    id: "D2.2",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Khử Gauss",
    expectedMinutes: 15,
    title: "Giải hệ 4 ẩn bằng khử Gauss (Đề 2)",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x_1 + 2x_2 + x_3 + x_4 = 5 \\ 2x_1 + 5x_2 - x_3 - x_4 = 8 \\ x_1 + 3x_2 - 2x_3 + 2x_4 = 7 \\ 3x_1 + 8x_2 - 3x_3 + x_4 = 15 \end{cases}$$`,
    answer: String.raw`$(x_1; x_2; x_3; x_4) = (2 - 7a;\; 1 + 3a;\; a;\; 1),\; a \in \mathbb{R}$`,
    reason: String.raw`Khử Gauss trên ma trận mở rộng thu được 3 hàng khác 0, $r(A) = r(A \mid b) = 3 < 4$. Đặt $x_3 = a \in \mathbb{R}$, giải ngược ra $x_4 = 1, x_2 = 1 + 3a, x_1 = 2 - 7a$.`
  },
  {
    id: "D3.2",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Khử Gauss",
    expectedMinutes: 15,
    title: "Giải hệ 3 ẩn bằng khử Gauss (Đề 3)",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x + 2y + z = 3 \\ 3x + 8y - 2z = 1 \\ x + 4y - 3z = 1 \end{cases}$$`,
    answer: String.raw`$(x; y; z) = (-25;\; 11;\; 6)$`,
    reason: String.raw`Đưa ma trận mở rộng về dạng bậc thang: $r(A) = r(A \mid b) = 3$, hệ có nghiệm duy nhất. Thế ngược từ dưới lên tìm được $z = 6, y = 11, x = -25$.`
  },

  // ========================
  // SLOT 1 — DẠNG 4: HỆ PHƯƠNG TRÌNH TUYẾN TÍNH — CÔNG THỨC CRAMER (15 phút)
  // ========================
  {
    id: "OT17",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Công thức Cramer",
    expectedMinutes: 15,
    title: "Giải hệ tuyến tính bằng Công thức Cramer theo m (Dạng 4: OT17)",
    prompt: String.raw`Giải hệ phương trình tuyến tính sau bằng **Công thức Cramer** (với tham số $m \in \mathbb{R}$):
$$\begin{cases} 3x_1 + 2x_2 - 2x_3 = 1 \\ 2x_1 - x_2 + 3x_3 = 1 \\ 7x_1 + 3x_3 = m \end{cases}$$`,
    answer: String.raw`$\Delta = 7 \neq 0$, hệ luôn có nghiệm duy nhất với mọi $m \in \mathbb{R}$:
$$\left(x_1;\; x_2;\; x_3\right) = \left(\dfrac{4m - 9}{7};\; \dfrac{38 - 13m}{7};\; 3 - m\right)$$`,
    reason: String.raw`1. Định thức ma trận hệ số:
$\Delta = \begin{vmatrix} 3 & 2 & -2 \\ 2 & -1 & 3 \\ 7 & 0 & 3 \end{vmatrix} = 3(-3) - 2(6 - 21) - 2(7) = -9 + 30 - 14 = 7 \neq 0$.
2. Tính 3 định thức con Cramer bằng cách thay cột hệ số tự do $(1, 1, m)^T$:
- $\Delta_1 = \begin{vmatrix} 1 & 2 & -2 \\ 1 & -1 & 3 \\ m & 0 & 3 \end{vmatrix} = 4m - 9 \Rightarrow x_1 = \dfrac{\Delta_1}{\Delta} = \dfrac{4m - 9}{7}$.
- $\Delta_2 = \begin{vmatrix} 3 & 1 & -2 \\ 2 & 1 & 3 \\ 7 & m & 3 \end{vmatrix} = 38 - 13m \Rightarrow x_2 = \dfrac{\Delta_2}{\Delta} = \dfrac{38 - 13m}{7}$.
- $\Delta_3 = \begin{vmatrix} 3 & 2 & 1 \\ 2 & -1 & 1 \\ 7 & 0 & m \end{vmatrix} = 21 - 7m \Rightarrow x_3 = \dfrac{\Delta_3}{\Delta} = 3 - m$.`
  },
  {
    id: "OT18",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Công thức Cramer",
    expectedMinutes: 15,
    title: "Giải hệ tuyến tính bằng Công thức Cramer (Dạng 4: OT18)",
    prompt: String.raw`Giải hệ phương trình tuyến tính sau bằng **Công thức Cramer** (với tham số $m \in \mathbb{R}$):
$$\begin{cases} x_1 - 3x_2 + 2x_3 = 0 \\ 2x_1 + 4x_2 - 2x_3 = m \\ 5x_1 + 5x_2 - 6x_3 = m \end{cases}$$`,
    answer: String.raw`$\Delta = -40 \neq 0$, hệ có nghiệm duy nhất với mọi $m \in \mathbb{R}$:
$$\left(x_1;\; x_2;\; x_3\right) = \left(\dfrac{m}{4};\; \dfrac{m}{4};\; \dfrac{m}{4}\right)$$`,
    reason: String.raw`1. Tính định thức chính:
$\Delta = \begin{vmatrix} 1 & -3 & 2 \\ 2 & 4 & -2 \\ 5 & 5 & -6 \end{vmatrix} = 1(-24 + 10) + 3(-12 + 10) + 2(10 - 20) = -14 - 6 - 20 = -40 \neq 0$.
2. Thay cột vế phải $(0, m, m)^T$ vào từng cột 1, 2, 3:
- $\Delta_1 = \begin{vmatrix} 0 & -3 & 2 \\ m & 4 & -2 \\ m & 5 & -6 \end{vmatrix} = -10m$
- $\Delta_2 = \begin{vmatrix} 1 & 0 & 2 \\ 2 & m & -2 \\ 5 & m & -6 \end{vmatrix} = -10m$
- $\Delta_3 = \begin{vmatrix} 1 & -3 & 0 \\ 2 & 4 & m \\ 5 & 5 & m \end{vmatrix} = -10m$
3. Áp dụng công thức Cramer $x_i = \dfrac{\Delta_i}{\Delta} = \dfrac{-10m}{-40} = \dfrac{m}{4}$ cho cả $i = 1, 2, 3$.`
  },
  {
    id: "CRAMER_KT1",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Công thức Cramer",
    expectedMinutes: 15,
    title: "Ứng dụng Công thức Cramer tìm giá cân bằng thị trường 3 hàng hóa (UFM / Phenikaa KTKD)",
    prompt: String.raw`Xét thị trường gồm 3 mặt hàng liên quan có hàm cung ($Q_{si}$) và hàm cầu ($Q_{di}$) phụ thuộc vào giá $(P_1, P_2, P_3)$ như sau:
$$\begin{cases} Q_{s1} = -10 + 2P_1, & Q_{d1} = 40 - 2P_1 + P_2 + P_3 \\ Q_{s2} = -5 + 3P_2, & Q_{d2} = 35 + P_1 - 2P_2 + P_3 \\ Q_{s3} = -5 + 2P_3, & Q_{d3} = 20 + P_1 + P_2 - 2P_3 \end{cases}$$
Thiết lập hệ phương trình cân bằng thị trường ($Q_{si} = Q_{di}$) và giải tìm bộ giá cân bằng $(P_1; P_2; P_3)$ bằng **Công thức Cramer**.`,
    answer: String.raw`Hệ cân bằng: $\begin{cases} 4P_1 - P_2 - P_3 = 50 \\ -P_1 + 5P_2 - P_3 = 40 \\ -P_1 - P_2 + 4P_3 = 25 \end{cases}$
$\Delta = 65,\; \Delta_1 = 1300,\; \Delta_2 = 975,\; \Delta_3 = 975 \Rightarrow (P_1; P_2; P_3) = (20;\; 15;\; 15)$.`,
    reason: String.raw`1. Cho $Q_{si} = Q_{di}$ ($i=1,2,3$) chuyển vế thu được hệ tuyến tính $A P = b$ với $A = \begin{pmatrix}4&-1&-1\\-1&5&-1\\-1&-1&4\end{pmatrix}$ và $b = \begin{pmatrix}50\\40\\25\end{pmatrix}$.
2. Tính $\Delta = \det(A) = 4(20 - 1) + 1(-4 - 1) - 1(1 + 5) = 76 - 5 - 6 = 65 \neq 0$.
3. Tính $\Delta_1 = 1300, \Delta_2 = 975, \Delta_3 = 975$. Theo Cramer: $P_1 = \frac{1300}{65} = 20$, $P_2 = \frac{975}{65} = 15$, $P_3 = \frac{975}{65} = 15$.`
  },
  {
    id: "CHAN10_CRAMER_GAUSS",
    slot: 1,
    isChan10: true,
    topic: "Chặn 10 — Đề cương & KTKD",
    expectedMinutes: 15,
    title: "[Chặn 10] Giải và biện luận trọn vẹn hệ PTTT theo m (Cramer + Suy biến Δ = 0)",
    prompt: String.raw`Giải và biện luận hệ phương trình tuyến tính sau theo tham số thực $m$:
$$\begin{cases} m x_1 + x_2 + x_3 = 1 \\ x_1 + m x_2 + x_3 = m \\ x_1 + x_2 + m x_3 = m^2 \end{cases}$$`,
    answer: String.raw`- Khi $m \neq 1$ và $m \neq -2$: hệ có nghiệm duy nhất $\left(x_1;\; x_2;\; x_3\right) = \left(-\dfrac{m+1}{m+2};\; \dfrac{1}{m+2};\; \dfrac{(m+1)^2}{m+2}\right)$.
- Khi $m = 1$: hệ có vô số nghiệm phụ thuộc 2 tham số $(1 - a - b;\; a;\; b)$ với $a, b \in \mathbb{R}$.
- Khi $m = -2$: hệ **vô nghiệm**.`,
    reason: String.raw`1. Tính định thức chính (cộng 3 cột vào cột 1 rồi rút $m+2$): $\Delta = (m - 1)^2 (m + 2)$.
2. Bẫy chặn 10: Đa số sinh viên chỉ giải trường hợp Cramer $\Delta \neq 0 \Leftrightarrow m \neq 1, -2$ mà bỏ sót hoặc kết luận bừa khi $\Delta = 0$:
- Với $m \neq 1, -2$: tính $\Delta_1 = -(m-1)^2(m+1)$, $\Delta_2 = (m-1)^2$, $\Delta_3 = (m-1)^2(m+1)^2$, chia cho $\Delta$ rút gọn $(m-1)^2$.
- Với $m = 1$: thế trực tiếp vào hệ được 3 phương trình giống hệt nhau $x_1 + x_2 + x_3 = 1$, hạng $r(A) = r(A\mid b) = 1 < 3 \Rightarrow$ vô số nghiệm 2 tham số tự do.
- Với $m = -2$: cộng 3 phương trình vế theo vế được $0 = 1 + (-2) + 4 = 3$ (vô lý), tức $r(A) = 2 < r(A\mid b) = 3 \Rightarrow$ hệ vô nghiệm.`
  },

  // ========================
  // SLOT 3 — DẠNG 5 & 6: ĐẠO HÀM RIÊNG, VI PHÂN & CỰC TRỊ HÀM HAI BIẾN (15 phút)
  // ========================
  {
    id: "OT21+OT24",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Vi phân toàn phần & Đạo hàm riêng cấp hai (Dạng 5: OT21, OT24)",
    prompt: String.raw`(a) Cho hàm số $z = e^{xy - x^2}$. Hãy tính vi phân toàn phần $dz$ và giá trị $dz(0; 1)$.
(b) Cho hàm số $f(x; y) = \dfrac{x^2}{2} + xy + y^2 + e^{x - y}$. Tính giá trị biểu thức:
$$B = f''_{xx} + 2f''_{xy} + f''_{yy}$$`,
    answer: String.raw`(a) $dz = e^{xy - x^2}\big[(y - 2x)\,dx + x\,dy\big]$; tại $(0; 1)$ ta có $dz(0; 1) = dx$.
(b) $B = 5$ (hằng số với mọi $x, y$).`,
    reason: String.raw`(a) $z'_x = (y - 2x)e^{xy - x^2}$, $z'_y = x e^{xy - x^2} \Rightarrow dz = z'_x dx + z'_y dy$. Thay $x = 0, y = 1$: $z'_x(0;1) = 1, z'_y(0;1) = 0 \Rightarrow dz(0;1) = dx$.
(b) $f'_x = x + y + e^{x-y}$, $f'_y = x + 2y - e^{x-y} \Rightarrow f''_{xx} = 1 + e^{x-y}$, $f''_{xy} = 1 - e^{x-y}$, $f''_{yy} = 2 + e^{x-y}$. Cộng lại các số hạng chứa $e^{x-y}$ triệt tiêu: $B = 1 + 2 + 2 = 5$.`
  },
  {
    id: "D1.3",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Tìm cực trị hàm hai biến bậc 3 (Đề 1)",
    prompt: String.raw`Tìm cực trị của hàm số hai biến sau:
$$f(x; y) = x^3 + 3xy^2 - 3x^2 - 3y^2$$`,
    answer: String.raw`Điểm cực đại: $(0; 0),\; f_{\text{CĐ}} = 0$.
Điểm cực tiểu: $(2; 0),\; f_{\text{CT}} = -4$.
Điểm yên ngựa (không phải cực trị): $(1; 1)$ và $(1; -1)$.`,
    reason: String.raw`1. Đạo hàm riêng cấp 1: $f'_x = 3x^2 + 3y^2 - 6x = 0$, $f'_y = 6xy - 6y = 6y(x-1) = 0$.
2. Giải hệ tìm 4 điểm dừng: $(0;0), (2;0), (1;1), (1;-1)$.
3. Tính $A = f''_{xx} = 6x-6$, $B = f''_{xy} = 6y$, $C = f''_{yy} = 6x-6$, xét dấu $AC - B^2$ tại từng điểm dừng.`
  },
  {
    id: "D2.3",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Tìm cực trị hàm hai biến (Đề 2)",
    prompt: String.raw`Tìm cực trị của hàm số hai biến sau:
$$f(x; y) = x^3 + 3xy^2 - 15x - 12y$$`,
    answer: String.raw`Điểm cực đại: $(-2; -1),\; f_{\text{CĐ}} = 28$.
Điểm cực tiểu: $(2; 1),\; f_{\text{CT}} = -28$.
Điểm yên ngựa: $(1; 2)$ và $(-1; -2)$.`,
    reason: String.raw`1. $f'_x = 3x^2 + 3y^2 - 15 = 0 \Rightarrow x^2 + y^2 = 5$; $f'_y = 6xy - 12 = 0 \Rightarrow xy = 2$.
2. Giải ra 4 điểm dừng $(2;1), (-2;-1), (1;2), (-1;-2)$.
3. Xét $A = 6x, B = 6y, C = 6x \Rightarrow AC - B^2 = 36(x^2 - y^2)$ để kết luận.`
  },
  {
    id: "D3.3",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Tìm cực trị hàm hai biến (Đề 3)",
    prompt: String.raw`Tìm cực trị của hàm số hai biến sau:
$$f(x; y) = x^3 + 3x(y^2 - 2y)$$`,
    answer: String.raw`Điểm cực đại: $(-1; 1),\; f_{\text{CĐ}} = 2$.
Điểm cực tiểu: $(1; 1),\; f_{\text{CT}} = -2$.
Điểm yên ngựa: $(0; 0)$ và $(0; 2)$.`,
    reason: String.raw`1. $f'_x = 3x^2 + 3y^2 - 6y = 0$, $f'_y = 6x(y - 1) = 0$.
2. Với $x = 0 \Rightarrow y = 0$ hoặc $y = 2$. Với $y = 1 \Rightarrow x = \pm 1$.
3. Tính $A = 6x, B = 6(y-1), C = 6x$ và xét dấu $AC - B^2$.`
  },
  {
    id: "OT25",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Tìm cực trị hàm hai biến đối xứng (Dạng 6: OT25)",
    prompt: String.raw`Tìm cực trị của hàm số hai biến:
$$f(x; y) = x^3 + y^3 - 6xy$$`,
    answer: String.raw`Điểm cực tiểu: $(2; 2)$ với $f_{\text{CT}} = -8$. Điểm $(0; 0)$ là điểm yên ngựa.`,
    reason: String.raw`$f'_x = 3x^2 - 6y = 0, f'_y = 3y^2 - 6x = 0 \Rightarrow (0;0)$ và $(2;2)$. Tại $(0;0)$, $AC - B^2 = -36 < 0$ (yên ngựa). Tại $(2;2)$, $AC - B^2 = 108 > 0$ và $A = 12 > 0$ (cực tiểu).`
  },
  {
    id: "OT28",
    slot: 3,
    isChan10: true,
    topic: "Chặn 10 — Đề cương & KTKD",
    expectedMinutes: 15,
    title: "[Chặn 10 - Đề cương OT28] Cực trị hàm 2 biến bậc 5 có nghiệm dừng phân số & A = C = 0",
    prompt: String.raw`Tìm cực trị của hàm số hai biến (câu cuối Dạng 6 trong đề cương):
$$f(x; y) = x^5 + 20xy^2 - 40xy + 15x$$`,
    answer: String.raw`- Điểm cực đại: $(-1; 1),\; f_{\text{CĐ}} = 4$.
- Điểm cực tiểu: $(1; 1),\; f_{\text{CT}} = -4$.
- Hai điểm yên ngựa (không đạt cực trị): $\left(0; \dfrac{1}{2}\right)$ và $\left(0; \dfrac{3}{2}\right)$.`,
    reason: String.raw`1. Đạo hàm riêng cấp 1:
$f'_x = 5x^4 + 20y^2 - 40y + 15 = 0$ và $f'_y = 40xy - 40x = 40x(y - 1) = 0$.
2. Bẫy chặn 10: Từ $f'_y = 0$ tách 2 nhánh:
- Nhánh $y = 1 \Rightarrow 5x^4 - 5 = 0 \Rightarrow x = \pm 1 \Rightarrow (1; 1)$ và $(-1; 1)$.
- Nhánh $x = 0$ (rất nhiều bạn quên thế ngược $x=0$ vào $f'_x = 0$!): $20y^2 - 40y + 15 = 0 \Leftrightarrow 4y^2 - 8y + 3 = 0 \Rightarrow y = \frac{1}{2}$ hoặc $y = \frac{3}{2}$.
3. Đạo hàm cấp 2: $A = f''_{xx} = 20x^3,\; B = f''_{xy} = 40(y - 1),\; C = f''_{yy} = 40x$.
- Tại $(1;1)$: $A = 20 > 0, B = 0, C = 40 \Rightarrow AC - B^2 = 800 > 0 \Rightarrow$ Cực tiểu ($f = -4$).
- Tại $(-1;1)$: $A = -20 < 0, B = 0, C = -40 \Rightarrow AC - B^2 = 800 > 0 \Rightarrow$ Cực đại ($f = 4$).
- Tại $(0; 1/2)$ và $(0; 3/2)$: $A = 0, C = 0, B = \pm 20 \Rightarrow AC - B^2 = -400 < 0 \Rightarrow$ Điểm yên ngựa.`
  },
  {
    id: "OT23+LAGRANGE",
    slot: 3,
    isChan10: true,
    topic: "Chặn 10 — Đề cương & KTKD",
    expectedMinutes: 15,
    title: "[Chặn 10 - OT23 & KTKD] Vi phân toàn phần cấp 2 & Cực trị ràng buộc Lagrange",
    prompt: String.raw`(a) *(Đề cương OT23)* Cho hàm số $z = x^3 y^2 - 4xy^3$. Tính vi phân toàn phần cấp hai $d^2 z$.
(b) *(Tối ưu KTKD UFM/Phenikaa)* Một doanh nghiệp sản xuất hai mặt hàng với hàm tổng chi phí $TC(Q_1, Q_2) = Q_1^2 + Q_1 Q_2 + Q_2^2 + 10$. Theo hợp đồng, tổng sản lượng bắt buộc là $Q_1 + Q_2 = 30$. Dùng phương pháp **nhân tử Lagrange** tìm $(Q_1; Q_2)$ để chi phí tối thiểu và tính $TC_{\min}$.`,
    answer: String.raw`(a) $d^2 z = 6xy^2\,dx^2 + 12(x^2 y - 2y^2)\,dx\,dy + (2x^3 - 24xy)\,dy^2$.
(b) $(Q_1; Q_2) = (15;\; 15)$ và $TC_{\min} = 685$.`,
    reason: String.raw`(a) $z'_x = 3x^2 y^2 - 4y^3,\; z'_y = 2x^3 y - 12xy^2 \Rightarrow z''_{xx} = 6xy^2,\; z''_{xy} = 6x^2 y - 12y^2,\; z''_{yy} = 2x^3 - 24xy$. Bẫy hay sai: quên hệ số $2$ trước $z''_{xy} dx\,dy$ trong công thức $d^2 z = z''_{xx} dx^2 + 2z''_{xy} dx\,dy + z''_{yy} dy^2$.
(b) Lập hàm Lagrange $L(Q_1, Q_2, \lambda) = Q_1^2 + Q_1 Q_2 + Q_2^2 + 10 + \lambda(30 - Q_1 - Q_2)$. Giải hệ $L'_{Q_1} = 2Q_1 + Q_2 - \lambda = 0$, $L'_{Q_2} = Q_1 + 2Q_2 - \lambda = 0$, $Q_1 + Q_2 = 30 \Rightarrow Q_1 = Q_2 = 15, \lambda = 45$. Kiểm tra điều kiện đủ: $d^2 L = 2\,dQ_1^2 + 2\,dQ_1 dQ_2 + 2\,dQ_2^2 > 0$ (hoặc định thức Hessian bao viền $|\bar{H}| = -2 < 0$) $\Rightarrow$ đạt cực tiểu tại $(15; 15)$, $TC_{\min} = 685$.`
  },

  // ========================
  // SLOT 4 — DẠNG 7 & 8: TÍCH PHÂN XÁC ĐỊNH (15 phút)
  // ========================
  {
    id: "D1.4",
    slot: 4,
    isChan10: false,
    topic: "Tích phân xác định",
    expectedMinutes: 15,
    title: "Tích phân từng phần & phân thức hữu tỉ (Đề 1)",
    prompt: String.raw`Tính các tích phân sau:
(a) $\displaystyle \int_1^e (x^3 + 1)\ln x \, dx$
(b) $\displaystyle \int_1^2 \frac{dx}{2x^2 + 5x - 3}$`,
    answer: String.raw`(a) $\dfrac{3e^4 + 17}{16}$
(b) $\dfrac{1}{7}\ln\dfrac{12}{5}$`,
    reason: String.raw`(a) Từng phần: đặt $u = \ln x \Rightarrow du = \frac{dx}{x}$; $dv = (x^3+1)dx \Rightarrow v = \frac{x^4}{4} + x$.
(b) Phân tích mẫu $2x^2 + 5x - 3 = (2x - 1)(x + 3)$, tách thành $\frac{1}{7}\left(\frac{2}{2x-1} - \frac{1}{x+3}\right)$ rồi lấy nguyên hàm $\ln$.`
  },
  {
    id: "D2.4",
    slot: 4,
    isChan10: false,
    topic: "Tích phân xác định",
    expectedMinutes: 15,
    title: "Tích phân đổi biến kết hợp từng phần (Đề 2)",
    prompt: String.raw`Tính tích phân sau:
$$\int_0^1 x^5 e^{x^2} \, dx$$`,
    answer: String.raw`$\dfrac{e - 2}{2}$`,
    reason: String.raw`Đặt $t = x^2 \Rightarrow dt = 2x\,dx$, đổi cận $0 \to 0, 1 \to 1$. Tích phân thành $\frac{1}{2}\int_0^1 t^2 e^t dt$, sau đó tích phân từng phần 2 lần.`
  },
  {
    id: "OT38+OT40",
    slot: 4,
    isChan10: false,
    topic: "Tích phân xác định",
    expectedMinutes: 15,
    title: "Tích phân từng phần & đổi biến (OT38 & OT40)",
    prompt: String.raw`Tính các tích phân sau:
(a) $\displaystyle \int_0^1 x^2 e^{3x} \, dx$
(b) $\displaystyle \int_0^1 x \ln(x^2 + 1) \, dx$`,
    answer: String.raw`(a) $\dfrac{5e^3 - 2}{27}$
(b) $\ln 2 - \dfrac{1}{2}$`,
    reason: String.raw`(a) Từng phần 2 lần với $u = x^2, dv = e^{3x}dx$.
(b) Đổi biến $t = x^2 + 1 \Rightarrow dt = 2x\,dx$, rồi từng phần $\frac{1}{2}\int_1^2 \ln t \, dt$.`
  },
  {
    id: "OT33+OT43",
    slot: 4,
    isChan10: true,
    topic: "Chặn 10 — Đề cương & KTKD",
    expectedMinutes: 15,
    title: "[Chặn 10 - Đề cương OT33 & OT43] Tích phân ẩn arctan & Từng phần lặp vòng tuần hoàn",
    prompt: String.raw`Tính các tích phân sau (trong Đề cương ôn tập cuối kì):
(a) *(OT33)* $\displaystyle I_1 = \int_0^1 \frac{x^2}{x^6 + 1} \, dx$
(b) *(OT43)* $\displaystyle I_2 = \int_0^\pi e^{-x} \sin 2x \, dx$`,
    answer: String.raw`(a) $I_1 = \dfrac{\pi}{12}$
(b) $I_2 = \dfrac{2}{5}\left(1 - e^{-\pi}\right)$`,
    reason: String.raw`(a) Bẫy đổi biến bậc cao: viết $x^6 + 1 = (x^3)^2 + 1$, đặt $t = x^3 \Rightarrow dt = 3x^2 dx$, cận $0 \to 1$. Khi đó $I_1 = \frac{1}{3}\int_0^1 \frac{dt}{t^2 + 1} = \frac{1}{3}\big[\arctan t\big]_0^1 = \frac{1}{3}\cdot\frac{\pi}{4} = \frac{\pi}{12}$.
(b) Tích phân từng phần **lặp vòng 2 lần**:
- Lần 1 ($u = \sin 2x, dv = e^{-x}dx$): $I_2 = \big[-e^{-x}\sin 2x\big]_0^\pi + 2\int_0^\pi e^{-x}\cos 2x\,dx = 2\int_0^\pi e^{-x}\cos 2x\,dx$.
- Lần 2 ($u = \cos 2x, dv = e^{-x}dx$): $\int_0^\pi e^{-x}\cos 2x\,dx = \big[-e^{-x}\cos 2x\big]_0^\pi - 2\int_0^\pi e^{-x}\sin 2x\,dx = (1 - e^{-\pi}) - 2I_2$.
- Suy ra $I_2 = 2(1 - e^{-\pi}) - 4I_2 \Leftrightarrow 5I_2 = 2(1 - e^{-\pi}) \Rightarrow I_2 = \frac{2}{5}(1 - e^{-\pi})$ (cực dễ nhầm dấu cộng/trừ thành $-3I_2$!).`
  },

  // ========================
  // SLOT 5 — DẠNG 9 & 10: PHƯƠNG TRÌNH VI PHÂN (17 phút)
  // ========================
  {
    id: "D1.5",
    slot: 5,
    isChan10: false,
    topic: "Phương trình vi phân",
    expectedMinutes: 17,
    title: "PTVP tuyến tính cấp 1 & cấp 2 hệ số hằng (Đề 1)",
    prompt: String.raw`Giải các phương trình vi phân sau:
(a) $y' + 8xy = (x^3 + x)e^{-3x^2}$
(b) $y'' - 4y' + 5y = (8x + 10)e^{3x}$`,
    answer: String.raw`(a) $y = \dfrac{1}{2}x^2 e^{-3x^2} + C e^{-4x^2},\; (C \in \mathbb{R})$
(b) $y = e^{2x}(C_1 \cos x + C_2 \sin x) + (4x + 1)e^{3x},\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`(a) Thừa số tích phân $\mu(x) = e^{\int 8x\,dx} = e^{4x^2}$, nhân 2 vế được $(y e^{4x^2})' = (x^3+x)e^{x^2}$, đặt $t = x^2$ để tích phân.
(b) PT đặc trưng $k^2 - 4k + 5 = 0 \Rightarrow k = 2 \pm i$, nghiệm thuần nhất $y_0 = e^{2x}(C_1\cos x + C_2\sin x)$. Nghiệm riêng $y_r = (Ax + B)e^{3x}$ vì $\alpha = 3$ không trùng nghiệm đặc trưng.`
  },
  {
    id: "D2.5",
    slot: 5,
    isChan10: false,
    topic: "Phương trình vi phân",
    expectedMinutes: 17,
    title: "PTVP cấp 2 hệ số hằng có cộng hưởng nghiệm đơn (Đề 2)",
    prompt: String.raw`Giải phương trình vi phân sau:
$$y'' + 5y' + 6y = (4x - 7)e^{-3x}$$`,
    answer: String.raw`$y = C_1 e^{-3x} + C_2 e^{-2x} + (-2x^2 + 3x)e^{-3x},\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`PT đặc trưng $k^2 + 5k + 6 = 0 \Rightarrow k = -3, k = -2$. Vì $\alpha = -3$ là nghiệm đơn của PT đặc trưng nên nghiệm riêng có dạng $y_r = x(Ax + B)e^{-3x}$. Thay vào tìm $A = -2, B = 3$.`
  },
  {
    id: "D3.4",
    slot: 5,
    isChan10: false,
    topic: "Phương trình vi phân",
    expectedMinutes: 17,
    title: "PTVP cấp 1 & cấp 2 hệ số hằng (Đề 3)",
    prompt: String.raw`Giải các phương trình vi phân sau:
(a) $y' + 3x^2 y = (3x + 4)e^{x - x^3}$
(b) $y'' - 7y' + 12y = (6x + 19)e^x$`,
    answer: String.raw`(a) $y = e^{-x^3}\big((3x + 1)e^x + C\big),\; (C \in \mathbb{R})$
(b) $y = C_1 e^{3x} + C_2 e^{4x} + (x + 4)e^x,\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`(a) Thừa số tích phân $e^{\int 3x^2 dx} = e^{x^3}$, đưa về $(y e^{x^3})' = (3x+4)e^x$, từng phần ra $(3x+1)e^x + C$.
(b) PT đặc trưng $k^2 - 7k + 12 = 0 \Rightarrow k = 3, 4$. $\alpha = 1$ không trùng nghiệm nên $y_r = (Ax + B)e^x \Rightarrow A = 1, B = 4$.`
  },
  {
    id: "OT46+OT62",
    slot: 5,
    isChan10: true,
    topic: "Chặn 10 — Đề cương & KTKD",
    expectedMinutes: 17,
    title: "[Chặn 10 - Đề cương OT46 & OT62] PTVP bẫy nghiệm kỳ dị y = 0 & Cộng hưởng lượng giác",
    prompt: String.raw`Giải các phương trình vi phân sau (trong Đề cương ôn tập cuối kì):
(a) *(OT46)* $y\,dx = (x^2 - 4)(y + 1)\,dy$
(b) *(OT62)* $y'' + y = \cos x + \sin x$`,
    answer: String.raw`(a) $\dfrac{1}{4}\ln\left|\dfrac{x - 2}{x + 2}\right| = y + \ln|y| + C$ ($C \in \mathbb{R}$), **và nghiệm kỳ dị $y = 0$** (cùng $x = \pm 2$ nếu xét $x$ theo $y$).
(b) $y = C_1 \cos x + C_2 \sin x + \dfrac{x}{2}(\sin x - \cos x),\; (C_1, C_2 \in \mathbb{R})$.`,
    reason: String.raw`(a) **Bẫy chặn 10 trong đáp số đề cương OT46:** Trước khi chia hai vế cho $y(x^2 - 4)$ để tách biến, phải xét riêng $y = 0 \Rightarrow dy = 0$, thay vào PT gốc thấy $0 = 0$ thỏa mãn $\Rightarrow y = 0$ là nghiệm! Nếu không ghi $y = 0$ sẽ bị trừ 0.25–0.5đ chặn 10. Khi $y \neq 0, x \neq \pm 2$: $\int \frac{dx}{x^2 - 4} = \int \frac{y + 1}{y} dy \Leftrightarrow \frac{1}{4}\ln\left|\frac{x-2}{x+2}\right| = y + \ln|y| + C$.
(b) **Bẫy cộng hưởng lượng giác (câu chốt OT62 của đề cương):** PT đặc trưng $k^2 + 1 = 0 \Rightarrow k = \pm i$. Vế phải dạng $e^{0x}(\cos x + \sin x)$ có $\alpha \pm i\beta = \pm i$ **trùng đúng nghiệm đặc trưng**, nên nghiệm riêng bắt buộc phải nhân thêm $x$: $y_r = x(A\cos x + B\sin x)$. Đạo hàm cấp 2 thế vào $y''_r + y_r = -2A\sin x + 2B\cos x = \cos x + \sin x \Rightarrow A = -\frac{1}{2}, B = \frac{1}{2}$.`
  }
];

// Preset 75-minute exams: 5 câu (15 + 13 + 15 + 15 + 17 = 75 phút), mỗi đề có đúng 4 câu chuẩn + 1 câu Chặn 10!
window.TCC_EXAM_PRESETS = [
  {
    id: "random-cramer-gauss",
    name: "Đề Ngẫu Nhiên Chuẩn 75' (4 câu chuẩn + 1 câu Chặn 10 bất kỳ)",
    description: "75 phút (5 câu): Bốc đủ 5 dạng (Gauss/Cramer, Ma trận, Vi phân/Cực trị, Tích phân, PTVP) và gài ngẫu nhiên đúng 1 câu Chặn 10.",
    questionIds: []
  },
  {
    id: "de-1",
    name: "Đề Số 1 — Khử Gauss & Chặn 10 PTVP (75')",
    description: "75 phút: Hệ Gauss (Đ1.1) + Ma trận (Đ1.2) + Cực trị (Đ1.3) + Tích phân (Đ1.4) + [Chặn 10] PTVP kỳ dị & cộng hưởng (OT46, OT62).",
    questionIds: ["D1.1", "D1.2", "D1.3", "D1.4", "OT46+OT62"]
  },
  {
    id: "de-2-cramer",
    name: "Đề Số 2 — Công Thức Cramer & Chặn 10 Cực Trị Bậc 5 (75')",
    description: "75 phút: Hệ Cramer (OT17) + Ma trận (Đ2.1) + [Chặn 10] Cực trị bậc 5 (OT28) + Tích phân (Đ2.4) + PTVP (Đ2.5).",
    questionIds: ["OT17", "D2.1", "OT28", "D2.4", "D2.5"]
  },
  {
    id: "de-3-cramer-kt",
    name: "Đề Số 3 — Cramer Kinh Tế & Chặn 10 Tích Phân Lặp Vòng (75')",
    description: "75 phút: Hệ Cramer thị trường + Định thức (OT1, OT3) + Vi phân (OT21, OT24) + [Chặn 10] Tích phân arctan & lặp vòng (OT33, OT43) + PTVP (Đ3.4).",
    questionIds: ["CRAMER_KT1", "OT1+OT3", "OT21+OT24", "OT33+OT43", "D3.4"]
  },
  {
    id: "de-4-mix",
    name: "Đề Số 4 — Cramer OT18 & Chặn 10 Ma Trận Tham Số (75')",
    description: "75 phút: Hệ Cramer (OT18) + [Chặn 10] Nghịch đảo chứa m (OT6) + Cực trị (Đ3.3) + Tích phân (OT38, OT40) + PTVP (Đ1.5).",
    questionIds: ["OT18", "OT6", "D3.3", "OT38+OT40", "D1.5"]
  },
  {
    id: "de-5-chan10-he",
    name: "Đề Số 5 — Chặn 10 Biện Luận Hệ Suy Biến Δ = 0 (75')",
    description: "75 phút: [Chặn 10] Biện luận Cramer & Δ=0 + Ma trận (OT10) + Cực trị (OT25) + Tích phân (Đ1.4) + PTVP (Đ3.4).",
    questionIds: ["CHAN10_CRAMER_GAUSS", "OT10", "OT25", "D1.4", "D3.4"]
  },
  {
    id: "de-6-chan10-ktkd",
    name: "Đề Số 6 — Khử Gauss & Chặn 10 Lagrange KTKD (75')",
    description: "75 phút: Hệ Gauss (Đ2.2) + Ma trận (Đ3.1) + [Chặn 10] Vi phân cấp 2 & Lagrange (OT23) + Tích phân (Đ2.4) + PTVP (Đ2.5).",
    questionIds: ["D2.2", "D3.1", "OT23+LAGRANGE", "D2.4", "D2.5"]
  }
];

function inferSlot(q) {
  if (q.slot >= 1 && q.slot <= 5) return q.slot;
  const t = q.topic || "";
  if (t.includes("Hệ")) return 1;
  if (t.includes("Định thức") || t.includes("Ma trận")) return 2;
  if (t.includes("Cực trị") || t.includes("Vi phân")) return 3;
  if (t.includes("Tích phân")) return 4;
  if (t.includes("Phương trình vi phân")) return 5;
  if (q.expectedMinutes <= 13) return 2;
  if (q.expectedMinutes >= 17) return 5;
  return 3;
}

function isBossQuestion(q) {
  return Boolean(q.isChan10 || (q.topic && q.topic.includes("Chặn 10")));
}

window.buildExamQuestions = function (presetId, customBank) {
  const bank = customBank && customBank.length ? customBank : window.TCC_QUESTION_BANK;
  const preset = window.TCC_EXAM_PRESETS.find((p) => p.id === presetId) || window.TCC_EXAM_PRESETS[0];

  if (preset.id === "random-cramer-gauss" || preset.id === "random") {
    // Find which slots have at least 1 Chặn 10 question available
    const slotsWithBoss = [1, 2, 3, 4, 5].filter((slotNum) =>
      bank.some((q) => inferSlot(q) === slotNum && isBossQuestion(q))
    );
    const chosenBossSlot =
      slotsWithBoss.length > 0
        ? slotsWithBoss[Math.floor(Math.random() * slotsWithBoss.length)]
        : -1;

    return [1, 2, 3, 4, 5]
      .map((slotNum) => {
        const wantBoss = slotNum === chosenBossSlot;
        let pool = bank.filter((q) => inferSlot(q) === slotNum && isBossQuestion(q) === wantBoss);
        if (!pool.length) {
          pool = bank.filter((q) => inferSlot(q) === slotNum);
        }
        if (!pool.length) return null;
        return pool[Math.floor(Math.random() * pool.length)];
      })
      .filter(Boolean);
  }

  return preset.questionIds
    .map((id) => bank.find((q) => q.id === id))
    .filter(Boolean);
};
