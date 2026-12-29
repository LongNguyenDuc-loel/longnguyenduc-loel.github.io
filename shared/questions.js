// Question Bank & 75-minute Exam Generator — Strictly aligned to Đề Cương Toán Cao Cấp (Dạng 1 – Dạng 10)
// - 100% pure syllabus topics (Dạng 1–10): Định thức, Ma trận khả nghịch, Hệ Gauss/Gauss-Jordan, Hệ Cramer,
//   Đạo hàm riêng & Vi phân cấp 1–2, Cực trị tự do hàm 2 biến, Tích phân đổi biến/từng phần, PTVP cấp 1 & cấp 2 hệ số hằng.
// - ZERO copy-pasted numbers from the Đề cương PDF (so answers cannot be memorized or looked up from the handout!).
// - Format: 5 câu = 75 phút (15 + 13 + 15 + 15 + 17 = 75'), mỗi đề có đúng 4 câu chuẩn + 1 câu Chặn 10.

window.TCC_QUESTION_BANK = [
  // ========================
  // SLOT 2 — DẠNG 1 & 2: ĐỊNH THỨC & MA TRẬN KHẢ NGHỊCH (13 phút)
  // ========================
  {
    id: "M1_DET",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Tính định thức cấp 3 số thực & chứa tham số m (Dạng 1)",
    prompt: String.raw`Hãy tính các định thức sau:
(a) $D_1 = \begin{vmatrix} 5 & -2 & 3 \\ 2 & 4 & -1 \\ 6 & 1 & 2 \end{vmatrix}$
(b) $D_2 = \begin{vmatrix} 1 & m + 2 & m \\ 1 & m & m + 2 \\ 1 & 2 & m \end{vmatrix}$`,
    answer: String.raw`(a) $D_1 = -1$
(b) $D_2 = 2m$`,
    reason: String.raw`(a) Khai triển theo hàng 1: $D_1 = 5(8 + 1) - (-2)(4 + 6) + 3(2 - 24) = 45 + 20 - 66 = -1$.
(b) Biến đổi sơ cấp $h_2 \leftarrow h_2 - h_1 = (0, -2, 2)$ và $h_3 \leftarrow h_3 - h_1 = (0, -m, 0)$. Khai triển theo cột 1: $D_2 = (-2)\cdot 0 - 2\cdot(-m) = 2m$.`
  },
  {
    id: "M2_INV",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Điều kiện khả nghịch & tìm ma trận nghịch đảo (Dạng 2)",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & m & 2 \\ 3 & 6 & m + 1 \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để ma trận $A$ khả nghịch.
(b) Tính ma trận nghịch đảo (nếu có) của $A$ khi $m = 3$.`,
    answer: String.raw`(a) $|A| = (m - 2)(m - 4)$, nên $A$ khả nghịch khi $m \neq 2$ và $m \neq 4$.
(b) Khi $m = 3$: $A^{-1} = \begin{pmatrix} 0 & 2 & -1 \\ 2 & -1 & 0 \\ -3 & 0 & 1 \end{pmatrix}$`,
    reason: String.raw`1. Lấy $h_2 - 2h_1 = (0, m - 4, 0)$ và $h_3 - 3h_1 = (0, 0, m - 2) \Rightarrow |A| = (m - 4)(m - 2) \neq 0 \Leftrightarrow m \neq 2, m \neq 4$.
2. Khi $m = 3$, $|A| = -1 \neq 0$. Dùng phương pháp ma trận phụ hợp hoặc khử Gauss-Jordan $(A \mid I) \to (I \mid A^{-1})$ thu được $A^{-1}$ (nhân kiểm tra $A \cdot A^{-1} = I_3$).`
  },
  {
    id: "M3_INV",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Điều kiện khả nghịch & ma trận nghịch đảo tại m = 0 (Dạng 2)",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & -1 & 2 \\ 1 & m & 1 \\ 1 & -1 & m + 1 \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để $A$ khả nghịch.
(b) Tính $A^{-1}$ khi $m = 0$.`,
    answer: String.raw`(a) $|A| = (m + 1)(m - 1) = m^2 - 1 \Rightarrow m \neq \pm 1$.
(b) Khi $m = 0$: $A^{-1} = \begin{pmatrix} -1 & 1 & 1 \\ 0 & 1 & -1 \\ 1 & 0 & -1 \end{pmatrix}$`,
    reason: String.raw`1. Biến đổi $h_2 - h_1 = (0, m + 1, -1)$ và $h_3 - h_1 = (0, 0, m - 1) \Rightarrow |A| = m^2 - 1 \neq 0 \Leftrightarrow m \neq \pm 1$.
2. Với $m = 0$, $|A| = -1$, tính ma trận phụ hợp $A^*$ rồi đổi dấu được $A^{-1} = -A^*$.`
  },
  {
    id: "M4_INV",
    slot: 2,
    isChan10: false,
    topic: "Định thức & Ma trận khả nghịch",
    expectedMinutes: 13,
    title: "Khử Gauss-Jordan / Phụ hợp tìm ma trận nghịch đảo (Dạng 2)",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$B = \begin{pmatrix} 1 & 3 & 1 \\ 1 & m & 2 \\ 1 & 3 & m \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để $B$ khả nghịch.
(b) Tìm ma trận nghịch đảo $B^{-1}$ khi $m = 2$.`,
    answer: String.raw`(a) $|B| = (m - 3)(m - 1) \Rightarrow m \neq 1$ và $m \neq 3$.
(b) Khi $m = 2$: $B^{-1} = \begin{pmatrix} 2 & 3 & -4 \\ 0 & -1 & 1 \\ -1 & 0 & 1 \end{pmatrix}$`,
    reason: String.raw`1. Lấy $h_2 - h_1 = (0, m - 3, 1)$ và $h_3 - h_1 = (0, 0, m - 1) \Rightarrow |B| = (m - 3)(m - 1)$.
2. Thay $m = 2 \Rightarrow |B| = -1$, dùng ma trận phụ hợp hoặc biến đổi sơ cấp hàng tìm được $B^{-1}$.`
  },
  {
    id: "M_BOSS",
    slot: 2,
    isChan10: true,
    topic: "Chặn 10 — Đề cương",
    expectedMinutes: 13,
    title: "[Chặn 10 - Dạng 2] Ma trận nghịch đảo chứa tham số tổng quát m bằng phụ hợp",
    prompt: String.raw`Cho ma trận phụ thuộc tham số thực $m$:
$$C = \begin{pmatrix} 1 & m & 2m \\ 3 & 3m + 1 & 6m + 2 \\ -2 & 2m & 4m - 1 \end{pmatrix}$$
Chứng minh $C$ khả nghịch với mọi $m \in \mathbb{R}$ và tìm ma trận nghịch đảo $C^{-1}$ theo $m$ bằng phương pháp ma trận phụ hợp.`,
    answer: String.raw`$\det(C) = -1 \neq 0,\;\forall m \in \mathbb{R}$, nên $C$ luôn khả nghịch.
$$C^{-1} = \begin{pmatrix} 3m + 1 & -m & 0 \\ 24m + 1 & 1 - 8m & 2 \\ -12m - 2 & 4m & -1 \end{pmatrix}$$`,
    reason: String.raw`1. **Bẫy chặn 10:** Nếu khai triển trực tiếp rất dễ nhầm dấu bậc hai của $m^2$. Biến đổi cột $c_3 \leftarrow c_3 - 2c_2 = (0, 0, -1)^T$, khai triển theo cột 3 được $\det(C) = (-1)\cdot\begin{vmatrix} 1 & m \\ 3 & 3m+1 \end{vmatrix} = -(3m + 1 - 3m) = -1 \neq 0$ với mọi $m \in \mathbb{R}$.
2. Tính 9 phần bù đại số $C_{ij}$ (mọi số hạng chứa $m^2$ đều tự triệt tiêu về bậc nhất theo $m$), chuyển vị ma trận phụ hợp và chia cho $\det(C) = -1$.`
  },

  // ========================
  // SLOT 1 — DẠNG 3: HỆ PHƯƠNG TRÌNH TUYẾN TÍNH — KHỬ GAUSS / GAUSS-JORDAN (15 phút)
  // ========================
  {
    id: "G1_GAUSS",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Khử Gauss",
    expectedMinutes: 15,
    title: "Giải hệ 4 ẩn bằng phương pháp khử Gauss (Dạng 3)",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x_1 + 2x_2 + x_3 + x_4 = 3 \\ 2x_1 + 5x_2 - x_4 = 2 \\ x_1 + x_2 + 3x_3 + 3x_4 = 6 \\ 3x_1 + 7x_2 + x_3 = 5 \end{cases}$$`,
    answer: String.raw`$(x_1;\; x_2;\; x_3;\; x_4) = (4 - 5a;\; 2a - 1;\; a;\; 1),\; a \in \mathbb{R}$`,
    reason: String.raw`Lập ma trận bổ sung $(A \mid b)$ và khử Gauss: dễ thấy phương trình (4) là tổng của (1) và (2) nên triệt tiêu thành hàng $0$. Đưa 3 hàng đầu về bậc thang rút gọn có $r(A) = r(A \mid b) = 3 < 4$: $x_4 = 1$, đặt ẩn tự do $x_3 = a \in \mathbb{R} \Rightarrow x_2 = 2a - 1,\; x_1 = 4 - 5a$.`
  },
  {
    id: "G2_GAUSS",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Khử Gauss",
    expectedMinutes: 15,
    title: "Giải hệ 4 ẩn vô số nghiệm bằng khử Gauss-Jordan (Dạng 3)",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss hoặc Gauss-Jordan:
$$\begin{cases} x_1 + x_2 - x_3 + x_4 = 2 \\ 2x_1 + 3x_2 + x_3 - 2x_4 = 10 \\ x_1 + 2x_2 + 2x_3 + 3x_4 = 2 \\ 3x_1 + 4x_2 - x_4 = 12 \end{cases}$$`,
    answer: String.raw`$(x_1;\; x_2;\; x_3;\; x_4) = (1 + 4a;\; 2 - 3a;\; a;\; -1),\; a \in \mathbb{R}$`,
    reason: String.raw`Biến đổi sơ cấp trên $(A \mid b)$: hàng 4 bằng hàng 1 cộng hàng 2 nên triệt tiêu. Ba hàng còn lại độc lập tuyến tính ($r(A) = r(A \mid b) = 3 < 4$), tìm được $x_4 = -1$; đặt $x_3 = a \in \mathbb{R} \Rightarrow x_2 = 2 - 3a,\; x_1 = 1 + 4a$.`
  },
  {
    id: "G3_GAUSS",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Khử Gauss",
    expectedMinutes: 15,
    title: "Giải hệ 3 ẩn nghiệm duy nhất bằng khử Gauss (Dạng 3)",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x + 3y - z = 2 \\ 2x + 5y + z = 9 \\ x + 2y + 3z = 10 \end{cases}$$`,
    answer: String.raw`$(x;\; y;\; z) = (-7;\; 4;\; 3)$`,
    reason: String.raw`Khử ẩn cột 1 ($h_2 - 2h_1$, $h_3 - h_1$) được $-y + 3z = 5$ và $-y + 4z = 8$. Trừ hai phương trình ra $z = 3 \Rightarrow y = 4 \Rightarrow x = 2 - 12 + 3 = -7$.`
  },

  // ========================
  // SLOT 1 — DẠNG 4: HỆ PHƯƠNG TRÌNH TUYẾN TÍNH — CÔNG THỨC CRAMER (15 phút)
  // ========================
  {
    id: "CR1_CRAMER",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Công thức Cramer",
    expectedMinutes: 15,
    title: "Giải hệ tuyến tính bằng Công thức Cramer theo m (Dạng 4)",
    prompt: String.raw`Giải hệ phương trình tuyến tính sau bằng **Công thức Cramer** (với tham số $m \in \mathbb{R}$):
$$\begin{cases} 2x_1 + x_2 - x_3 = 2 \\ x_1 - x_2 + 2x_3 = 1 \\ 3x_1 + 2x_3 = m \end{cases}$$`,
    answer: String.raw`$\Delta = -3 \neq 0$, hệ có nghiệm duy nhất với mọi $m \in \mathbb{R}$:
$$\left(x_1;\; x_2;\; x_3\right) = \left(\dfrac{6 - m}{3};\; \dfrac{5m - 15}{3};\; m - 3\right)$$`,
    reason: String.raw`1. Định thức chính: $\Delta = \begin{vmatrix} 2 & 1 & -1 \\ 1 & -1 & 2 \\ 3 & 0 & 2 \end{vmatrix} = 2(-2) - 1(2 - 6) - 1(3) = -4 + 4 - 3 = -3 \neq 0$.
2. Tính các định thức Cramer khi thay cột vế phải $(2, 1, m)^T$:
- $\Delta_1 = m - 6 \Rightarrow x_1 = \dfrac{m - 6}{-3} = \dfrac{6 - m}{3}$.
- $\Delta_2 = 15 - 5m \Rightarrow x_2 = \dfrac{15 - 5m}{-3} = \dfrac{5m - 15}{3}$.
- $\Delta_3 = 9 - 3m \Rightarrow x_3 = \dfrac{9 - 3m}{-3} = m - 3$.`
  },
  {
    id: "CR2_CRAMER",
    slot: 1,
    isChan10: false,
    topic: "Hệ PTTT — Công thức Cramer",
    expectedMinutes: 15,
    title: "Giải hệ tuyến tính chứa tham số m bằng Công thức Cramer (Dạng 4)",
    prompt: String.raw`Giải hệ phương trình tuyến tính sau bằng **Công thức Cramer** (với tham số $m \in \mathbb{R}$):
$$\begin{cases} x_1 - 2x_2 + x_3 = 0 \\ 3x_1 + 2x_2 - x_3 = m \\ 2x_1 + 6x_2 - 5x_3 = m \end{cases}$$`,
    answer: String.raw`$\Delta = -16 \neq 0$, hệ có nghiệm duy nhất với mọi $m \in \mathbb{R}$:
$$\left(x_1;\; x_2;\; x_3\right) = \left(\dfrac{m}{4};\; \dfrac{3m}{16};\; \dfrac{m}{8}\right)$$`,
    reason: String.raw`1. Tính định thức ma trận hệ số: $\Delta = 1(-10 + 6) + 2(-15 + 2) + 1(18 - 4) = -4 - 26 + 14 = -16 \neq 0$.
2. Thay cột $(0, m, m)^T$ vào từng cột: $\Delta_1 = -4m,\; \Delta_2 = -3m,\; \Delta_3 = -2m$.
3. Theo Cramer: $x_1 = \frac{-4m}{-16} = \frac{m}{4},\; x_2 = \frac{3m}{16},\; x_3 = \frac{m}{8}$.`
  },
  {
    id: "SYS_BOSS",
    slot: 1,
    isChan10: true,
    topic: "Chặn 10 — Đề cương",
    expectedMinutes: 15,
    title: "[Chặn 10 - Dạng 3 & 4] Giải và biện luận trọn vẹn hệ PTTT theo m (Cramer & Suy biến Δ = 0)",
    prompt: String.raw`Giải và biện luận đầy đủ hệ phương trình tuyến tính sau theo tham số thực $m$:
$$\begin{cases} x_1 + 2x_2 + x_3 = 1 \\ 2x_1 + (m + 3)x_2 + 2x_3 = 3 \\ x_1 + 2x_2 + (m - 1)x_3 = m - 1 \end{cases}$$`,
    answer: String.raw`- Khi $m \neq 1$ và $m \neq 2$: hệ có nghiệm duy nhất $\left(x_1;\; x_2;\; x_3\right) = \left(-\dfrac{2}{m - 1};\; \dfrac{1}{m - 1};\; 1\right)$.
- Khi $m = 1$: hệ **vô nghiệm**.
- Khi $m = 2$: hệ có **vô số nghiệm** $(x_1;\; x_2;\; x_3) = (-1 - a;\; 1;\; a)$ với $a \in \mathbb{R}$.`,
    reason: String.raw`1. Biến đổi $h_2 - 2h_1 \Rightarrow (m - 1)x_2 = 1$ và $h_3 - h_1 \Rightarrow (m - 2)x_3 = m - 2$, suy ra $\Delta = (m - 1)(m - 2)$.
2. **Bẫy chặn 10:** Phải xét đủ cả 2 giá trị làm $\Delta = 0$:
- Nếu $m \neq 1, m \neq 2$ ($\Delta \neq 0$): dùng Cramer hoặc thế ngược được $x_3 = 1,\; x_2 = \frac{1}{m-1},\; x_1 = -\frac{2}{m-1}$.
- Nếu $m = 1$: phương trình hai trở thành $0\cdot x_2 = 1$ (vô lý, $r(A) = 1 < r(A \mid b) = 2$) $\Rightarrow$ vô nghiệm.
- Nếu $m = 2$: phương trình ba trở thành $0\cdot x_3 = 0$, còn $x_2 = 1$ và $x_1 + 2(1) + x_3 = 1$ ($r(A) = r(A \mid b) = 2 < 3$) $\Rightarrow$ đặt $x_3 = a \in \mathbb{R} \Rightarrow x_1 = -1 - a$.`
  },

  // ========================
  // SLOT 3 — DẠNG 5 & 6: ĐẠO HÀM RIÊNG, VI PHÂN & CỰC TRỊ HÀM HAI BIẾN (15 phút)
  // ========================
  {
    id: "VP1_DIFF",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Vi phân toàn phần cấp 1 & Biểu thức đạo hàm riêng cấp 2 (Dạng 5)",
    prompt: String.raw`(a) Cho hàm số $z = e^{2xy - x^2}$. Hãy tính vi phân toàn phần $dz$ và giá trị $dz(0; 2)$.
(b) Cho hàm số $f(x; y) = x^2 + 3xy + 2y^2 + e^{2x - y}$. Tính giá trị biểu thức:
$$P = f''_{xx} + 4f''_{xy} + 4f''_{yy}$$`,
    answer: String.raw`(a) $dz = 2e^{2xy - x^2}\big[(y - x)\,dx + x\,dy\big]$; tại $(0; 2)$ có $dz(0; 2) = 4\,dx$.
(b) $P = 30$ (hằng số với mọi $x, y$).`,
    reason: String.raw`(a) $z'_x = (2y - 2x)e^{2xy - x^2}$, $z'_y = 2x e^{2xy - x^2}$. Tại $(0; 2)$: $z'_x(0; 2) = 4,\; z'_y(0; 2) = 0 \Rightarrow dz(0; 2) = 4\,dx$.
(b) $f'_x = 2x + 3y + 2e^{2x-y},\; f'_y = 3x + 4y - e^{2x-y} \Rightarrow f''_{xx} = 2 + 4e^{2x-y},\; f''_{xy} = 3 - 2e^{2x-y},\; f''_{yy} = 4 + e^{2x-y}$. Thế vào $P$: phần mũ $(4 - 8 + 4)e^{2x-y} = 0$, còn $2 + 4(3) + 4(4) = 30$.`
  },
  {
    id: "E1_EXT",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Tìm cực trị tự do của hàm số hai biến bậc 3 (Dạng 6)",
    prompt: String.raw`Tìm cực trị của hàm số hai biến sau:
$$f(x; y) = x^3 + 3xy^2 - 6x^2 - 6y^2$$`,
    answer: String.raw`- Điểm cực đại: $(0; 0),\; f_{\text{CĐ}} = 0$.
- Điểm cực tiểu: $(4; 0),\; f_{\text{CT}} = -32$.
- Điểm yên ngựa (không đạt cực trị): $(2; 2)$ và $(2; -2)$.`,
    reason: String.raw`1. $f'_x = 3x^2 + 3y^2 - 12x = 0,\; f'_y = 6xy - 12y = 6y(x - 2) = 0$.
2. Với $y = 0 \Rightarrow x = 0$ hoặc $x = 4$. Với $x = 2 \Rightarrow y^2 = 4 \Rightarrow y = \pm 2$.
3. Xét $A = 6x - 12,\; B = 6y,\; C = 6x - 12$: tại $(0;0)$ có $AC - B^2 = 144 > 0, A = -12 < 0$ (cực đại); tại $(4;0)$ có $AC - B^2 = 144 > 0, A = 12 > 0$ (cực tiểu); tại $(2;\pm 2)$ có $AC - B^2 = -144 < 0$ (yên ngựa).`
  },
  {
    id: "E2_EXT",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Tìm cực trị của hàm số hai biến (Dạng 6)",
    prompt: String.raw`Tìm cực trị của hàm số hai biến sau:
$$f(x; y) = x^3 + 3xy^2 - 51x - 24y$$`,
    answer: String.raw`- Điểm cực đại: $(-4; -1),\; f_{\text{CĐ}} = 152$.
- Điểm cực tiểu: $(4; 1),\; f_{\text{CT}} = -152$.
- Điểm yên ngựa: $(1; 4)$ và $(-1; -4)$.`,
    reason: String.raw`1. $f'_x = 3(x^2 + y^2 - 17) = 0,\; f'_y = 6(xy - 4) = 0 \Rightarrow x^2 + y^2 = 17$ và $xy = 4$.
2. Giải hệ được 4 điểm dừng $(4; 1), (-4; -1), (1; 4), (-1; -4)$.
3. Tính $A = 6x,\; B = 6y,\; C = 6x \Rightarrow AC - B^2 = 36(x^2 - y^2)$: dương tại $(\pm 4; \pm 1)$ và âm tại $(\pm 1; \pm 4)$.`
  },
  {
    id: "E3_EXT",
    slot: 3,
    isChan10: false,
    topic: "Đạo hàm riêng, Vi phân & Cực trị",
    expectedMinutes: 15,
    title: "Tìm cực trị hàm hai biến đối xứng (Dạng 6)",
    prompt: String.raw`Tìm cực trị của hàm số hai biến:
$$f(x; y) = x^3 + y^3 - 12xy$$`,
    answer: String.raw`- Điểm cực tiểu: $(4; 4)$ với $f_{\text{CT}} = -64$.
- Điểm $(0; 0)$ là điểm yên ngựa (không đạt cực trị).`,
    reason: String.raw`$f'_x = 3x^2 - 12y = 0,\; f'_y = 3y^2 - 12x = 0 \Rightarrow y = \frac{x^2}{4} \Rightarrow x^4 - 64x = 0 \Rightarrow (0; 0)$ và $(4; 4)$. Tại $(0; 0)$: $AC - B^2 = -144 < 0$. Tại $(4; 4)$: $AC - B^2 = 432 > 0$ và $A = 24 > 0 \Rightarrow$ cực tiểu.`
  },
  {
    id: "E_BOSS",
    slot: 3,
    isChan10: true,
    topic: "Chặn 10 — Đề cương",
    expectedMinutes: 15,
    title: "[Chặn 10 - Dạng 6] Cực trị hàm 2 biến bậc 5 có nghiệm dừng phân số & A = C = 0",
    prompt: String.raw`Tìm cực trị của hàm số hai biến:
$$f(x; y) = x^5 + 20xy^2 - 80xy + 75x$$`,
    answer: String.raw`- Điểm cực đại: $(-1; 2),\; f_{\text{CĐ}} = 4$.
- Điểm cực tiểu: $(1; 2),\; f_{\text{CT}} = -4$.
- Hai điểm yên ngựa (không đạt cực trị): $\left(0; \dfrac{3}{2}\right)$ và $\left(0; \dfrac{5}{2}\right)$.`,
    reason: String.raw`1. Đạo hàm cấp 1: $f'_x = 5x^4 + 20y^2 - 80y + 75 = 0$ và $f'_y = 40x(y - 2) = 0$.
2. **Bẫy chặn 10:** Từ $f'_y = 0$ phải tách đủ 2 trường hợp:
- Với $y = 2 \Rightarrow 5x^4 - 5 = 0 \Rightarrow x = \pm 1 \Rightarrow (1; 2)$ và $(-1; 2)$.
- Với $x = 0$ (dễ bỏ sót!): $20y^2 - 80y + 75 = 0 \Leftrightarrow 4y^2 - 16y + 15 = 0 \Rightarrow y = \frac{3}{2}$ hoặc $y = \frac{5}{2}$.
3. Tính $A = 20x^3,\; B = 40(y - 2),\; C = 40x$:
- Tại $(1; 2)$: $AC - B^2 = 800 > 0, A = 20 > 0 \Rightarrow$ cực tiểu ($f = -4$).
- Tại $(-1; 2)$: $AC - B^2 = 800 > 0, A = -20 < 0 \Rightarrow$ cực đại ($f = 4$).
- Tại $(0; 3/2)$ và $(0; 5/2)$: $A = C = 0,\; B = \pm 20 \Rightarrow AC - B^2 = -400 < 0 \Rightarrow$ không phải cực trị.`
  },
  {
    id: "VP_BOSS",
    slot: 3,
    isChan10: true,
    topic: "Chặn 10 — Đề cương",
    expectedMinutes: 15,
    title: "[Chặn 10 - Dạng 5] Đạo hàm riêng cấp 2 hàm hợp mũ & Vi phân toàn phần cấp 2",
    prompt: String.raw`(a) Cho hàm số $f(x; y) = x e^{x^2 y}$. Tính đầy đủ các đạo hàm riêng cấp hai $f''_{xx},\; f''_{xy},\; f''_{yy}$.
(b) Cho hàm số $z = 2x^3 y^2 - 3xy^4$. Tính vi phân toàn phần cấp hai $d^2 z$ và tính $d^2 z(1; -1)$.`,
    answer: String.raw`(a) $f''_{xx} = 2y(2x^2 y + 3)e^{x^2 y},\quad f''_{xy} = x^2(2x^2 y + 3)e^{x^2 y},\quad f''_{yy} = x^5 e^{x^2 y}$.
(b) $d^2 z = 12xy^2\,dx^2 + 24(x^2 y - y^3)\,dx\,dy + (4x^3 - 36xy^2)\,dy^2$; tại $(1; -1)$ có $d^2 z(1; -1) = 12\,dx^2 - 32\,dy^2$.`,
    reason: String.raw`(a) $f'_x = (1 + 2x^2 y)e^{x^2 y},\; f'_y = x^3 e^{x^2 y}$. Đạo hàm lần nữa theo quy tắc tích $(u\cdot v)'$ (rất dễ thiếu số hạng khi đạo hàm $f'_x$ theo $x$ và $y$!).
(b) $z''_{xx} = 12xy^2,\; z''_{xy} = 12x^2 y - 12y^3,\; z''_{yy} = 4x^3 - 36xy^2$. **Bẫy chặn 10:** Công thức $d^2 z = z''_{xx}dx^2 + 2z''_{xy}dx\,dy + z''_{yy}dy^2$ có hệ số $2$ ở số hạng chéo ($2\cdot 12 = 24$). Tại $(1; -1)$: $z''_{xx} = 12,\; z''_{xy} = 0,\; z''_{yy} = -32$.`
  },

  // ========================
  // SLOT 4 — DẠNG 7 & 8: TÍCH PHÂN XÁC ĐỊNH (15 phút)
  // ========================
  {
    id: "I1_INT",
    slot: 4,
    isChan10: false,
    topic: "Tích phân xác định",
    expectedMinutes: 15,
    title: "Tích phân từng phần & phân thức hữu tỉ (Dạng 7 & 8)",
    prompt: String.raw`Tính các tích phân sau:
(a) $\displaystyle \int_1^e (x^2 + 2)\ln x \, dx$
(b) $\displaystyle \int_1^2 \frac{dx}{3x^2 + 5x - 2}$`,
    answer: String.raw`(a) $\dfrac{2e^3 + 19}{9}$
(b) $\dfrac{1}{7}\ln\dfrac{15}{8}$`,
    reason: String.raw`(a) Từng phần với $u = \ln x \Rightarrow du = \frac{dx}{x}$ và $dv = (x^2 + 2)dx \Rightarrow v = \frac{x^3}{3} + 2x$: được $\big[(\frac{x^3}{3}+2x)\ln x\big]_1^e - \int_1^e (\frac{x^2}{3} + 2)dx = (\frac{e^3}{3} + 2e) - (\frac{e^3 - 1}{9} + 2e - 2) = \frac{2e^3 + 19}{9}$.
(b) Phân tích mẫu $3x^2 + 5x - 2 = (3x - 1)(x + 2)$, tách thành $\frac{1}{7}\left(\frac{3}{3x - 1} - \frac{1}{x + 2}\right) \Rightarrow \frac{1}{7}\left[\ln\left|\frac{3x - 1}{x + 2}\right|\right]_1^2 = \frac{1}{7}\ln\frac{15}{8}$.`
  },
  {
    id: "I2_INT",
    slot: 4,
    isChan10: false,
    topic: "Tích phân xác định",
    expectedMinutes: 15,
    title: "Tích phân đổi biến kết hợp từng phần (Dạng 7 & 8)",
    prompt: String.raw`Tính tích phân sau:
$$\int_0^1 x^5 e^{-x^2} \, dx$$`,
    answer: String.raw`$1 - \dfrac{5}{2e}$`,
    reason: String.raw`Đặt $t = x^2 \Rightarrow dt = 2x\,dx$ (cận $0 \to 1$), đưa tích phân về $\frac{1}{2}\int_0^1 t^2 e^{-t}\,dt$. Tích phân từng phần 2 lần được $\frac{1}{2}\big[-(t^2 + 2t + 2)e^{-t}\big]_0^1 = \frac{1}{2}\left(2 - \frac{5}{e}\right) = 1 - \frac{5}{2e}$.`
  },
  {
    id: "I3_INT",
    slot: 4,
    isChan10: false,
    topic: "Tích phân xác định",
    expectedMinutes: 15,
    title: "Tích phân từng phần hàm mũ & logarit (Dạng 7 & 8)",
    prompt: String.raw`Tính các tích phân sau:
(a) $\displaystyle \int_0^1 x^2 e^{2x} \, dx$
(b) $\displaystyle \int_0^1 x \ln(x^2 + 2) \, dx$`,
    answer: String.raw`(a) $\dfrac{e^2 - 1}{4}$
(b) $\dfrac{3\ln 3 - 2\ln 2 - 1}{2}$`,
    reason: String.raw`(a) Từng phần 2 lần ($u = x^2, dv = e^{2x}dx$): nguyên hàm là $\left(\frac{x^2}{2} - \frac{x}{2} + \frac{1}{4}\right)e^{2x}$, thế cận $0 \to 1$ được $\frac{e^2 - 1}{4}$.
(b) Đặt $t = x^2 + 2 \Rightarrow dt = 2x\,dx$ (cận $2 \to 3$), được $\frac{1}{2}\int_2^3 \ln t\,dt = \frac{1}{2}\big[t\ln t - t\big]_2^3 = \frac{3\ln 3 - 2\ln 2 - 1}{2}$.`
  },
  {
    id: "I_BOSS",
    slot: 4,
    isChan10: true,
    topic: "Chặn 10 — Đề cương",
    expectedMinutes: 15,
    title: "[Chặn 10 - Dạng 7 & 8] Tích phân đổi biến ẩn arctan & Từng phần lặp vòng tuần hoàn",
    prompt: String.raw`Tính các tích phân sau:
(a) $\displaystyle I_1 = \int_0^{\sqrt{3}} \frac{x}{x^4 + 9} \, dx$
(b) $\displaystyle I_2 = \int_0^{\pi/2} e^{-2x} \cos x \, dx$`,
    answer: String.raw`(a) $I_1 = \dfrac{\pi}{24}$
(b) $I_2 = \dfrac{e^{-\pi} + 2}{5}$`,
    reason: String.raw`(a) **Bẫy đổi biến ẩn $\arctan$:** Đặt $t = x^2 \Rightarrow dt = 2x\,dx$, đổi cận $0 \to 3$. Khi đó $I_1 = \frac{1}{2}\int_0^3 \frac{dt}{t^2 + 3^2} = \frac{1}{2}\cdot\frac{1}{3}\left[\arctan\frac{t}{3}\right]_0^3 = \frac{1}{6}\cdot\frac{\pi}{4} = \frac{\pi}{24}$.
(b) **Từng phần lặp vòng 2 lần:**
- Lần 1 ($u = \cos x, dv = e^{-2x}dx$): $I_2 = \left[-\frac{1}{2}e^{-2x}\cos x\right]_0^{\pi/2} - \frac{1}{2}\int_0^{\pi/2} e^{-2x}\sin x\,dx = \frac{1}{2} - \frac{1}{2}J$.
- Lần 2 trên $J$ ($u = \sin x, dv = e^{-2x}dx$): $J = \left[-\frac{1}{2}e^{-2x}\sin x\right]_0^{\pi/2} + \frac{1}{2}I_2 = -\frac{1}{2}e^{-\pi} + \frac{1}{2}I_2$.
- Thế lại: $I_2 = \frac{1}{2} + \frac{1}{4}e^{-\pi} - \frac{1}{4}I_2 \Leftrightarrow \frac{5}{4}I_2 = \frac{2 + e^{-\pi}}{4} \Rightarrow I_2 = \frac{e^{-\pi} + 2}{5}$.`
  },

  // ========================
  // SLOT 5 — DẠNG 9 & 10: PHƯƠNG TRÌNH VI PHÂN (17 phút)
  // ========================
  {
    id: "DE1_ODE",
    slot: 5,
    isChan10: false,
    topic: "Phương trình vi phân",
    expectedMinutes: 17,
    title: "PTVP tuyến tính cấp 1 & cấp 2 hệ số hằng nghiệm phức (Dạng 9 & 10)",
    prompt: String.raw`Giải các phương trình vi phân sau:
(a) $y' + 6xy = (x^3 + 2x)e^{-2x^2}$
(b) $y'' - 2y' + 2y = (4x + 2)e^{2x}$`,
    answer: String.raw`(a) $y = \dfrac{1}{2}(x^2 + 1)e^{-2x^2} + C e^{-3x^2},\; (C \in \mathbb{R})$
(b) $y = e^x(C_1 \cos x + C_2 \sin x) + (2x - 1)e^{2x},\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`(a) Thừa số tích phân $\mu(x) = e^{\int 6x\,dx} = e^{3x^2} \Rightarrow (y e^{3x^2})' = (x^3 + 2x)e^{x^2}$. Đặt $t = x^2 \Rightarrow \frac{1}{2}\int (t + 2)e^t dt = \frac{1}{2}(t + 1)e^t + C$.
(b) PT đặc trưng $k^2 - 2k + 2 = 0 \Rightarrow k = 1 \pm i \Rightarrow y_0 = e^x(C_1\cos x + C_2\sin x)$. Vì $\alpha = 2$ không phải nghiệm đặc trưng, đặt $y_r = (Ax + B)e^{2x}$, thế vào tìm được $A = 2, B = -1$.`
  },
  {
    id: "DE2_ODE",
    slot: 5,
    isChan10: false,
    topic: "Phương trình vi phân",
    expectedMinutes: 17,
    title: "PTVP tuyến tính cấp 2 có nghiệm riêng trùng nghiệm đơn (Dạng 10)",
    prompt: String.raw`Giải phương trình vi phân sau:
$$y'' + 3y' + 2y = (6x - 5)e^{-2x}$$`,
    answer: String.raw`$y = C_1 e^{-x} + C_2 e^{-2x} - (3x^2 + x)e^{-2x},\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`PT đặc trưng $k^2 + 3k + 2 = 0 \Rightarrow k = -1,\; k = -2$. Vì $\alpha = -2$ trùng nghiệm đơn của PT đặc trưng nên đặt $y_r = x(Ax + B)e^{-2x} = (Ax^2 + Bx)e^{-2x}$. Thế vào PT tìm được $-2Ax + (2A - B) = 6x - 5 \Rightarrow A = -3,\; B = -1$.`
  },
  {
    id: "DE3_ODE",
    slot: 5,
    isChan10: false,
    topic: "Phương trình vi phân",
    expectedMinutes: 17,
    title: "PTVP tuyến tính cấp 1 & cấp 2 hệ số hằng (Dạng 9 & 10)",
    prompt: String.raw`Giải các phương trình vi phân sau:
(a) $y' + 2xy = (2x + 3)e^{x - x^2}$
(b) $y'' - 5y' + 6y = (4x + 2)e^x$`,
    answer: String.raw`(a) $y = e^{-x^2}\big((2x + 1)e^x + C\big),\; (C \in \mathbb{R})$
(b) $y = C_1 e^{2x} + C_2 e^{3x} + (2x + 4)e^x,\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`(a) Nhân thừa số tích phân $e^{x^2}$ được $(y e^{x^2})' = (2x + 3)e^x$, tích phân từng phần vế phải ra $(2x + 1)e^x + C$.
(b) PT đặc trưng $k^2 - 5k + 6 = 0 \Rightarrow k = 2, 3$. Với $\alpha = 1 \notin \{2, 3\}$, đặt $y_r = (Ax + B)e^x \Rightarrow 2Ax + (2B - 3A) = 4x + 2 \Rightarrow A = 2, B = 4$.`
  },
  {
    id: "DE_BOSS",
    slot: 5,
    isChan10: true,
    topic: "Chặn 10 — Đề cương",
    expectedMinutes: 17,
    title: "[Chặn 10 - Dạng 9 & 10] PTVP bẫy sót nghiệm kỳ dị & Cộng hưởng lượng giác",
    prompt: String.raw`Giải các phương trình vi phân sau:
(a) $(y - 1)\,dx = (x^2 - 9)(y + 2)\,dy$
(b) $y'' + 4y = 8\cos 2x - 4\sin 2x$`,
    answer: String.raw`(a) $\dfrac{1}{6}\ln\left|\dfrac{x - 3}{x + 3}\right| = y + 3\ln|y - 1| + C$ ($C \in \mathbb{R}$), **và nghiệm kỳ dị $y = 1$** (cùng $x = \pm 3$ nếu xét $x$ theo $y$).
(b) $y = C_1 \cos 2x + C_2 \sin 2x + x(\cos 2x + 2\sin 2x),\; (C_1, C_2 \in \mathbb{R})$.`,
    reason: String.raw`(a) **Bẫy chặn 10 sót nghiệm kỳ dị:** Trước khi chia cho $(y - 1)(x^2 - 9)$, phải xét $y - 1 = 0 \Leftrightarrow y = 1 \Rightarrow dy = 0$, thế vào PT thấy $0 = 0$ thỏa mãn $\Rightarrow y = 1$ là nghiệm! Khi $y \neq 1, x \neq \pm 3$: $\int \frac{dx}{x^2 - 9} = \int \left(1 + \frac{3}{y - 1}\right)dy \Leftrightarrow \frac{1}{6}\ln\left|\frac{x - 3}{x + 3}\right| = y + 3\ln|y - 1| + C$.
(b) **Bẫy cộng hưởng lượng giác:** PT đặc trưng $k^2 + 4 = 0 \Rightarrow k = \pm 2i$ trùng đúng tần số $\pm 2i$ của vế phải, bắt buộc nhân thêm $x$: $y_r = x(A\cos 2x + B\sin 2x)$. Thế vào $y''_r + 4y_r = 4B\cos 2x - 4A\sin 2x = 8\cos 2x - 4\sin 2x \Rightarrow B = 2,\; A = 1$.`
  }
];

// ========================
// PROCEDURAL FRESH-NUMBERS GENERATOR (Chống học thuộc đáp án 100%, mỗi lần bấm ra số mới!)
// Strictly follows Dạng 1–10 of the Đề cương, 75 minutes (15+13+15+15+17), 4 standard + 1 Chặn 10.
// ========================
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateFreshExam75() {
  const bossSlot = pick([1, 2, 3, 4, 5]);
  const tag = Math.random().toString(36).slice(2, 5).toUpperCase();
  const questions = [];

  // --- SLOT 1 (15'): Hệ PTTT (Gauss hoặc Cramer, hoặc Chặn 10 Biện luận Δ = 0) ---
  if (bossSlot === 1) {
    const p = pick([1, 2, 3]);
    const q = pick([-3, -2, 4]);
    const c2 = 4 - p;
    const c3 = 1 - q;
    const c2Str = c2 >= 0 ? `m + ${c2}` : `m - ${Math.abs(c2)}`;
    const c3Str = c3 >= 0 ? `m + ${c3}` : `m - ${Math.abs(c3)}`;
    const diffQP = q - p;
    questions.push({
      id: `GEN_S1_BOSS_${tag}`,
      slot: 1,
      isChan10: true,
      topic: "Chặn 10 — Đề cương",
      expectedMinutes: 15,
      title: "[Chặn 10 - Số mới] Giải & biện luận trọn vẹn hệ PTTT theo m (Cramer & Δ = 0)",
      prompt: String.raw`Giải và biện luận đầy đủ hệ phương trình tuyến tính sau theo tham số thực $m$:
$$\begin{cases} x_1 + 2x_2 + x_3 = 1 \\ 2x_1 + (${c2Str})x_2 + 2x_3 = 3 \\ x_1 + 2x_2 + (${c3Str})x_3 = ${c3Str} \end{cases}$$`,
      answer: String.raw`- Khi $m \neq ${p}$ và $m \neq ${q}$: nghiệm duy nhất $\left(x_1;\; x_2;\; x_3\right) = \left(-\dfrac{2}{m - ${p}};\; \dfrac{1}{m - ${p}};\; 1\right)$.
- Khi $m = ${p}$: hệ **vô nghiệm**.
- Khi $m = ${q}$: hệ có **vô số nghiệm** $\left(${1} - \dfrac{2}{${diffQP}} - a;\; \dfrac{1}{${diffQP}};\; a\right),\; a \in \mathbb{R}$.`,
      reason: String.raw`Khử $h_2 - 2h_1 \Rightarrow (m - ${p})x_2 = 1$ và $h_3 - h_1 \Rightarrow (m - ${q})x_3 = m - ${q}$, nên $\Delta = (m - ${p})(m - ${q})$. Xét đủ 3 trường hợp: $m \notin \{${p}, ${q}\}$ (nghiệm duy nhất Cramer), $m = ${p}$ ($0\cdot x_2 = 1 \Rightarrow$ vô nghiệm), và $m = ${q}$ ($0\cdot x_3 = 0 \Rightarrow$ vô số nghiệm 1 tham số tự do $x_3 = a$).`
    });
  } else {
    const useCramer = Math.random() < 0.5;
    const r1 = pick([-3, -2, -1, 1, 2, 3]);
    const r2 = pick([-3, -2, 1, 2, 4]);
    const r3 = pick([-2, 1, 2, 3]);
    if (useCramer) {
      // Matrix [[2, 1, -1], [1, -1, 2], [3, 0, 2]] has det = -3
      const b1 = 2 * r1 + r2 - r3;
      const b2 = r1 - r2 + 2 * r3;
      const b3 = 3 * r1 + 2 * r3;
      questions.push({
        id: `GEN_S1_CR_${tag}`,
        slot: 1,
        isChan10: false,
        topic: "Hệ PTTT — Công thức Cramer",
        expectedMinutes: 15,
        title: "Giải hệ 3 ẩn bằng Công thức Cramer (Số mới)",
        prompt: String.raw`Giải hệ phương trình tuyến tính sau bằng **Công thức Cramer**:
$$\begin{cases} 2x_1 + x_2 - x_3 = ${b1} \\ x_1 - x_2 + 2x_3 = ${b2} \\ 3x_1 + 2x_3 = ${b3} \end{cases}$$`,
        answer: String.raw`$\Delta = -3 \neq 0,\quad \Delta_1 = ${-3 * r1},\quad \Delta_2 = ${-3 * r2},\quad \Delta_3 = ${-3 * r3} \Rightarrow (x_1;\; x_2;\; x_3) = (${r1};\; ${r2};\; ${r3})$.`,
        reason: String.raw`Tính định thức ma trận hệ số $\Delta = -3 \neq 0$. Thay cột hệ số tự do $(${b1}, ${b2}, ${b3})^T$ lần lượt vào cột 1, 2, 3 tính $\Delta_1, \Delta_2, \Delta_3$ rồi lấy $x_i = \Delta_i / \Delta$.`
      });
    } else {
      // Matrix [[1, 2, -1], [2, 3, 1], [1, 1, 3]] has det = -1
      const b1 = r1 + 2 * r2 - r3;
      const b2 = 2 * r1 + 3 * r2 + r3;
      const b3 = r1 + r2 + 3 * r3;
      questions.push({
        id: `GEN_S1_GS_${tag}`,
        slot: 1,
        isChan10: false,
        topic: "Hệ PTTT — Khử Gauss",
        expectedMinutes: 15,
        title: "Giải hệ tuyến tính bằng phương pháp khử Gauss (Số mới)",
        prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x_1 + 2x_2 - x_3 = ${b1} \\ 2x_1 + 3x_2 + x_3 = ${b2} \\ x_1 + x_2 + 3x_3 = ${b3} \end{cases}$$`,
        answer: String.raw`$(x_1;\; x_2;\; x_3) = (${r1};\; ${r2};\; ${r3})$`,
        reason: String.raw`Lập ma trận bổ sung, khử $h_2 - 2h_1$ và $h_3 - h_1$ đưa về dạng tam giác trên ($r(A) = r(A \mid b) = 3$), sau đó thế ngược từ $x_3$ lên $x_2, x_1$.`
      });
    }
  }

  // --- SLOT 2 (13'): Định thức & Ma trận khả nghịch ---
  if (bossSlot === 2) {
    const k = pick([2, 3, 4]);
    // C = [[1, m, k*m], [2, 2m+1, 2*k*m + k], [-1, m, k*m - 1]] => c3 - k*c2 = [0, 0, -1]^T, det(C) = -1 for all m!
    // Let's compute exact linear formula for C^-1 = -adj(C) by evaluating -adj(C) at m=0 and m=1!
    const evalInv = (m) => {
      const A = [
        [1, m, k * m],
        [2, 2 * m + 1, 2 * k * m + k],
        [-1, m, k * m - 1]
      ];
      const cof = [
        [A[1][1] * A[2][2] - A[1][2] * A[2][1], -(A[1][0] * A[2][2] - A[1][2] * A[2][0]), A[1][0] * A[2][1] - A[1][1] * A[2][0]],
        [-(A[0][1] * A[2][2] - A[0][2] * A[2][1]), A[0][0] * A[2][2] - A[0][2] * A[2][0], -(A[0][0] * A[2][1] - A[0][1] * A[2][0])],
        [A[0][1] * A[1][2] - A[0][2] * A[1][1], -(A[0][0] * A[1][2] - A[0][2] * A[1][0]), A[0][0] * A[1][1] - A[0][1] * A[1][0]]
      ];
      return [0, 1, 2].map((i) => [0, 1, 2].map((j) => -cof[j][i]));
    };
    const inv0 = evalInv(0);
    const inv1 = evalInv(1);
    const fmtLin = (c0, slope) => {
      if (slope === 0) return String(c0);
      const mPart = slope === 1 ? "m" : slope === -1 ? "-m" : `${slope}m`;
      if (c0 === 0) return mPart;
      return c0 > 0 ? `${mPart} + ${c0}` : `${mPart} - ${Math.abs(c0)}`;
    };
    const rowsLatex = [0, 1, 2]
      .map((i) => [0, 1, 2].map((j) => fmtLin(inv0[i][j], inv1[i][j] - inv0[i][j])).join(" & "))
      .join(" \\\\ ");

    questions.push({
      id: `GEN_S2_BOSS_${tag}`,
      slot: 2,
      isChan10: true,
      topic: "Chặn 10 — Đề cương",
      expectedMinutes: 13,
      title: "[Chặn 10 - Số mới] Tìm ma trận nghịch đảo theo tham số tổng quát m",
      prompt: String.raw`Cho ma trận chứa tham số $m \in \mathbb{R}$:
$$C = \begin{pmatrix} 1 & m & ${k}m \\ 2 & 2m + 1 & ${2 * k}m + ${k} \\ -1 & m & ${k}m - 1 \end{pmatrix}$$
Chứng minh $C$ khả nghịch với mọi $m \in \mathbb{R}$ và tìm $C^{-1}$ theo $m$ bằng phương pháp ma trận phụ hợp.`,
      answer: String.raw`$\det(C) = -1 \neq 0,\;\forall m \in \mathbb{R}$.
$$C^{-1} = \begin{pmatrix} ${rowsLatex} \end{pmatrix}$$`,
      reason: String.raw`Lấy $c_3 - ${k}c_2 = (0, 0, -1)^T$, khai triển theo cột 3 được $\det(C) = -1 \neq 0,\;\forall m$. Tính 9 phần bù đại số $C_{ij}$ (các số hạng $m^2$ triệt tiêu sạch), chuyển vị rồi đổi dấu được $C^{-1}$.`
    });
  } else {
    const a = pick([1, 2, 3]);
    // A = [[1, a, 1], [1, m, 2], [1, a, m]] => h2-h1=[0, m-a, 1], h3-h1=[0, 0, m-1] => det = (m - a)(m - 1).
    // Pick root1 = 1, root2 = a + 2 so m0 = a + 1 gives det = (1)(-1) = -1!
    const r2 = a + 2;
    const m0 = a + 1;
    // Matrix: [[1, r2, 1], [1, m, 2], [1, r2, m]] -> h2-h1=[0, m-r2, 1], h3-h1=[0, 0, m-1], det=(m-r2)(m-1). At m=m0=a+1: (m0-r2)=-1, (m0-1)=a => det=-a. To keep det=-1 integer: set h3=[1, r2, m - a + 1] -> h3-h1=[0, 0, m - a], roots are a and a+2, at m0=a+1 det = (-1)(1) = -1!
    const cShift = 1 - a;
    const c33Str = cShift === 0 ? "m" : cShift > 0 ? `m + ${cShift}` : `m - ${Math.abs(cShift)}`;
    const M = [
      [1, r2, 1],
      [1, m0, 2],
      [1, r2, m0 + cShift]
    ];
    const cof = [
      [M[1][1] * M[2][2] - M[1][2] * M[2][1], -(M[1][0] * M[2][2] - M[1][2] * M[2][0]), M[1][0] * M[2][1] - M[1][1] * M[2][0]],
      [-(M[0][1] * M[2][2] - M[0][2] * M[2][1]), M[0][0] * M[2][2] - M[0][2] * M[2][0], -(M[0][0] * M[2][1] - M[0][1] * M[2][0])],
      [M[0][1] * M[1][2] - M[0][2] * M[1][1], -(M[0][0] * M[1][2] - M[0][2] * M[1][0]), M[0][0] * M[1][1] - M[0][1] * M[1][0]]
    ];
    const invLatex = [0, 1, 2]
      .map((i) => [0, 1, 2].map((j) => String(-cof[j][i])).join(" & "))
      .join(" \\\\ ");
    questions.push({
      id: `GEN_S2_INV_${tag}`,
      slot: 2,
      isChan10: false,
      topic: "Định thức & Ma trận khả nghịch",
      expectedMinutes: 13,
      title: "Tìm điều kiện khả nghịch và ma trận nghịch đảo (Số mới)",
      prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & ${r2} & 1 \\ 1 & m & 2 \\ 1 & ${r2} & ${c33Str} \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để $A$ khả nghịch.
(b) Tìm ma trận nghịch đảo $A^{-1}$ khi $m = ${m0}$.`,
      answer: String.raw`(a) $|A| = (m - ${a})(m - ${r2}) \Rightarrow m \neq ${a}$ và $m \neq ${r2}$.
(b) Khi $m = ${m0}$: $A^{-1} = \begin{pmatrix} ${invLatex} \end{pmatrix}$`,
      reason: String.raw`Biến đổi $h_2 - h_1 = (0, m - ${r2}, 1)$ và $h_3 - h_1 = (0, 0, m - ${a}) \Rightarrow |A| = (m - ${r2})(m - ${a})$. Tại $m = ${m0}$ có $|A| = -1$, tính ma trận phụ hợp đổi dấu được $A^{-1}$.`
    });
  }

  // --- SLOT 3 (15'): Vi phân & Cực trị hàm hai biến ---
  if (bossSlot === 3) {
    const c = pick([1, 2, 3]);
    const bCoef = 40 * c;
    const dCoef = 20 * c * c - 5;
    const yLowNum = 2 * c - 1;
    const yHighNum = 2 * c + 1;
    questions.push({
      id: `GEN_S3_BOSS_${tag}`,
      slot: 3,
      isChan10: true,
      topic: "Chặn 10 — Đề cương",
      expectedMinutes: 15,
      title: "[Chặn 10 - Số mới] Cực trị hàm 2 biến bậc 5 có nghiệm dừng phân số",
      prompt: String.raw`Tìm cực trị của hàm số hai biến:
$$f(x; y) = x^5 + 20xy^2 - ${bCoef}xy + ${dCoef}x$$`,
      answer: String.raw`- Điểm cực đại: $(-1; ${c}),\; f_{\text{CĐ}} = 4$.
- Điểm cực tiểu: $(1; ${c}),\; f_{\text{CT}} = -4$.
- Hai điểm yên ngựa: $\left(0; \dfrac{${yLowNum}}{2}\right)$ và $\left(0; \dfrac{${yHighNum}}{2}\right)$.`,
      reason: String.raw`$f'_y = 40x(y - ${c}) = 0 \Rightarrow y = ${c}$ (cho $5x^4 - 5 = 0 \Leftrightarrow x = \pm 1$) hoặc $x = 0$ (thế vào $f'_x = 20(y - ${c})^2 - 5 = 0 \Leftrightarrow y = ${c} \pm \frac{1}{2}$, bẫy rất dễ bỏ sót!). Xét $A = 20x^3,\; B = 40(y - ${c}),\; C = 40x$ để kết luận.`
    });
  } else {
    const k = pick([1, 2, 3]);
    const c6 = 6 * k;
    const xMin = 4 * k;
    const xSad = 2 * k;
    const fMin = -32 * k * k * k;
    questions.push({
      id: `GEN_S3_EXT_${tag}`,
      slot: 3,
      isChan10: false,
      topic: "Đạo hàm riêng, Vi phân & Cực trị",
      expectedMinutes: 15,
      title: "Tìm cực trị của hàm số hai biến (Số mới)",
      prompt: String.raw`Tìm cực trị của hàm số hai biến sau:
$$f(x; y) = x^3 + 3xy^2 - ${c6}x^2 - ${c6}y^2$$`,
      answer: String.raw`- Điểm cực đại: $(0; 0),\; f_{\text{CĐ}} = 0$.
- Điểm cực tiểu: $(${xMin}; 0),\; f_{\text{CT}} = ${fMin}$.
- Điểm yên ngựa: $(${xSad}; ${xSad})$ và $(${xSad}; -${xSad})$.`,
      reason: String.raw`$f'_x = 3(x^2 + y^2 - ${4 * k}x) = 0,\; f'_y = 6y(x - ${xSad}) = 0 \Rightarrow 4$ điểm dừng $(0;0), (${xMin};0), (${xSad}; \pm ${xSad})$. Dùng $A = 6x - ${2 * c6},\; B = 6y,\; C = 6x - ${2 * c6}$ xét dấu $AC - B^2$.`
    });
  }

  // --- SLOT 4 (15'): Tích phân xác định ---
  if (bossSlot === 4) {
    const a = pick([2, 3, 4]);
    const a2 = a * a;
    const denomArc = 12 * a;
    const denomLoop = a2 + 4;
    questions.push({
      id: `GEN_S4_BOSS_${tag}`,
      slot: 4,
      isChan10: true,
      topic: "Chặn 10 — Đề cương",
      expectedMinutes: 15,
      title: "[Chặn 10 - Số mới] Tích phân ẩn arctan & Tích phân từng phần lặp vòng",
      prompt: String.raw`Tính các tích phân sau:
(a) $\displaystyle I_1 = \int_0^{\sqrt[3]{${a}}} \frac{x^2}{x^6 + ${a2}} \, dx$
(b) $\displaystyle I_2 = \int_0^\pi e^{-${a}x} \sin 2x \, dx$`,
      answer: String.raw`(a) $I_1 = \dfrac{\pi}{${denomArc}}$
(b) $I_2 = \dfrac{2\left(1 - e^{-${a}\pi}\right)}{${denomLoop}}$`,
      reason: String.raw`(a) Đặt $t = x^3 \Rightarrow dt = 3x^2 dx$ (cận $0 \to ${a}$), đưa về $\frac{1}{3}\int_0^{${a}} \frac{dt}{t^2 + ${a}^2} = \frac{1}{3\cdot ${a}}\arctan(1) = \frac{\pi}{${denomArc}}$.
(b) Tích phân từng phần lặp vòng 2 lần thu được $\left(1 + \frac{4}{${a2}}\right)I_2 = \frac{2(1 - e^{-${a}\pi})}{${a2}} \Rightarrow I_2 = \frac{2(1 - e^{-${a}\pi})}{${denomLoop}}$.`
    });
  } else {
    const k = pick([2, 3, 4]);
    const numA = 1 + 16 * k;
    const kMinus1 = k - 1;
    const k2 = k * k;
    questions.push({
      id: `GEN_S4_INT_${tag}`,
      slot: 4,
      isChan10: false,
      topic: "Tích phân xác định",
      expectedMinutes: 15,
      title: "Tính tích phân xác định bằng từng phần (Số mới)",
      prompt: String.raw`Tính các tích phân sau:
(a) $\displaystyle \int_1^e (x^3 + ${k})\ln x \, dx$
(b) $\displaystyle \int_0^1 x e^{${k}x} \, dx$`,
      answer: String.raw`(a) $\dfrac{3e^4 + ${numA}}{16}$
(b) $\dfrac{${kMinus1 === 1 ? "" : kMinus1}e^{${k}} + 1}{${k2}}$`,
      reason: String.raw`(a) Đặt $u = \ln x,\; dv = (x^3 + ${k})dx \Rightarrow v = \frac{x^4}{4} + ${k}x$.
(b) Đặt $u = x,\; dv = e^{${k}x}dx \Rightarrow \left[\frac{x}{${k}}e^{${k}x} - \frac{1}{${k2}}e^{${k}x}\right]_0^1 = \frac{${kMinus1}e^{${k}} + 1}{${k2}}$.`
    });
  }

  // --- SLOT 5 (17'): Phương trình vi phân ---
  if (bossSlot === 5) {
    const a = pick([2, 3, 4]);
    const w = pick([2, 3]);
    const w2 = w * w;
    const twoW = 2 * w;
    const aMinus1 = a - 1;
    questions.push({
      id: `GEN_S5_BOSS_${tag}`,
      slot: 5,
      isChan10: true,
      topic: "Chặn 10 — Đề cương",
      expectedMinutes: 17,
      title: "[Chặn 10 - Số mới] PTVP bẫy nghiệm kỳ dị & Cộng hưởng lượng giác",
      prompt: String.raw`Giải các phương trình vi phân sau:
(a) $(y - ${a})\,dx = (x^2 - 1)(y - ${aMinus1})\,dy$
(b) $y'' + ${w2}y = ${twoW}\cos ${w}x$`,
      answer: String.raw`(a) $\dfrac{1}{2}\ln\left|\dfrac{x - 1}{x + 1}\right| = y + \ln|y - ${a}| + C$ ($C \in \mathbb{R}$), **và nghiệm kỳ dị $y = ${a}$**.
(b) $y = C_1 \cos ${w}x + C_2 \sin ${w}x + x\sin ${w}x,\; (C_1, C_2 \in \mathbb{R})$.`,
      reason: String.raw`(a) **Bẫy chặn 10:** Xét riêng $y = ${a} \Rightarrow dy = 0$ thỏa mãn PT ($0 = 0$) trước khi chia tách biến $\frac{dx}{x^2 - 1} = \left(1 + \frac{1}{y - ${a}}\right)dy$.
(b) PT đặc trưng $k^2 + ${w2} = 0 \Rightarrow k = \pm ${w}i$ trùng tần số vế phải (cộng hưởng), đặt $y_r = x(A\cos ${w}x + B\sin ${w}x) \Rightarrow A = 0, B = 1$.`
    });
  } else {
    const r1 = pick([1, 2]);
    const r2 = pick([3, 4]);
    const sumR = r1 + r2;
    const prodR = r1 * r2;
    const twoR1 = 2 * r1;
    const denomYr = (1 + r1) * (1 + r2);
    questions.push({
      id: `GEN_S5_ODE_${tag}`,
      slot: 5,
      isChan10: false,
      topic: "Phương trình vi phân",
      expectedMinutes: 17,
      title: "Giải PTVP tuyến tính cấp 1 & cấp 2 hệ số hằng (Số mới)",
      prompt: String.raw`Giải các phương trình vi phân sau:
(a) $y' + ${twoR1}xy = 2x e^{-${r1}x^2}$
(b) $y'' - ${sumR}y' + ${prodR}y = e^{-x}$`,
      answer: String.raw`(a) $y = (x^2 + C)e^{-${r1}x^2},\; (C \in \mathbb{R})$
(b) $y = C_1 e^{${r1}x} + C_2 e^{${r2}x} + \dfrac{1}{${denomYr}}e^{-x},\; (C_1, C_2 \in \mathbb{R})$`,
      reason: String.raw`(a) Nhân thừa số tích phân $\mu(x) = e^{${r1}x^2}$ được $(y e^{${r1}x^2})' = 2x \Rightarrow y e^{${r1}x^2} = x^2 + C$.
(b) PT đặc trưng $k^2 - ${sumR}k + ${prodR} = 0 \Rightarrow k = ${r1}, ${r2}$. Vì $\alpha = -1$ không trùng nghiệm nên đặt $y_r = A e^{-x} \Rightarrow (1 + ${sumR} + ${prodR})A = 1 \Rightarrow A = \frac{1}{${denomYr}}$.`
    });
  }

  return questions;
}

// Preset 75-minute exams: 5 câu (15 + 13 + 15 + 15 + 17 = 75 phút), mỗi đề có đúng 4 câu chuẩn + 1 câu Chặn 10!
window.TCC_EXAM_PRESETS = [
  {
    id: "fresh-generated",
    name: "Đề Tự Sinh Số Mới Tinh 75' (Chống học thuộc đáp án — 4 câu chuẩn + 1 Chặn 10)",
    description: "75 phút (5 câu): Mỗi lần bấm tự sinh bộ hệ số mới 100% bám sát Dạng 1–10 Đề cương, có sẵn đáp số & lời giải trong /admin.",
    questionIds: []
  },
  {
    id: "random-cramer-gauss",
    name: "Đề Bốc Ngẫu Nhiên Từ Ngân Hàng Đề Mới 75' (4 câu chuẩn + 1 Chặn 10)",
    description: "75 phút (5 câu): Bốc ngẫu nhiên từ 22 câu biên soạn mới theo đúng Dạng 1–10 Đề cương (số liệu khác hoàn toàn file PDF).",
    questionIds: []
  },
  {
    id: "de-1",
    name: "Đề Mới Số 1 — Khử Gauss & Chặn 10 PTVP (75')",
    description: "75 phút: Hệ Gauss 4 ẩn + Ma trận khả nghịch + Cực trị 2 biến + Tích phân + [Chặn 10] PTVP kỳ dị & cộng hưởng.",
    questionIds: ["G1_GAUSS", "M2_INV", "E1_EXT", "I1_INT", "DE_BOSS"]
  },
  {
    id: "de-2-cramer",
    name: "Đề Mới Số 2 — Công Thức Cramer & Chặn 10 Cực Trị Bậc 5 (75')",
    description: "75 phút: Hệ Cramer theo m + Ma trận khả nghịch + [Chặn 10] Cực trị bậc 5 nghiệm phân số + Tích phân + PTVP.",
    questionIds: ["CR1_CRAMER", "M3_INV", "E_BOSS", "I2_INT", "DE2_ODE"]
  },
  {
    id: "de-3-cramer-tichphan",
    name: "Đề Mới Số 3 — Cramer & Chặn 10 Tích Phân Lặp Vòng (75')",
    description: "75 phút: Hệ Cramer + Định thức cấp 3 + Vi phân toàn phần + [Chặn 10] Tích phân arctan & lặp vòng + PTVP.",
    questionIds: ["CR2_CRAMER", "M1_DET", "VP1_DIFF", "I_BOSS", "DE3_ODE"]
  },
  {
    id: "de-4-matran",
    name: "Đề Mới Số 4 — Gauss 3 Ẩn & Chặn 10 Ma Trận Tham Số (75')",
    description: "75 phút: Hệ Gauss 3 ẩn + [Chặn 10] Nghịch đảo chứa tham số tổng quát m + Cực trị + Tích phân + PTVP.",
    questionIds: ["G3_GAUSS", "M_BOSS", "E2_EXT", "I3_INT", "DE1_ODE"]
  },
  {
    id: "de-5-bienluan",
    name: "Đề Mới Số 5 — Chặn 10 Biện Luận Hệ Suy Biến Δ = 0 (75')",
    description: "75 phút: [Chặn 10] Biện luận Cramer & Δ=0 + Ma trận khả nghịch + Cực trị đối xứng + Tích phân + PTVP.",
    questionIds: ["SYS_BOSS", "M4_INV", "E3_EXT", "I1_INT", "DE3_ODE"]
  },
  {
    id: "de-6-viphan2",
    name: "Đề Mới Số 6 — Khử Gauss & Chặn 10 Vi Phân Cấp 2 (75')",
    description: "75 phút: Hệ Gauss 4 ẩn + Ma trận khả nghịch + [Chặn 10] Đạo hàm cấp 2 hàm hợp & Vi phân cấp 2 + Tích phân + PTVP.",
    questionIds: ["G2_GAUSS", "M2_INV", "VP_BOSS", "I2_INT", "DE2_ODE"]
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
  if (presetId === "fresh-generated") {
    return generateFreshExam75();
  }

  const bank = customBank && customBank.length ? customBank : window.TCC_QUESTION_BANK;
  const preset = window.TCC_EXAM_PRESETS.find((p) => p.id === presetId) || window.TCC_EXAM_PRESETS[0];

  if (preset.id === "fresh-generated") {
    return generateFreshExam75();
  }

  if (preset.id === "random-cramer-gauss" || preset.id === "random") {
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
