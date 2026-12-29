// Question Bank & 90-minute Exam Presets for Toán Cao Cấp (Kinh tế / Kế toán)
// Extracted from the provided Studocu / Đề Ôn Tập & OT1–OT62 materials.

window.TCC_QUESTION_BANK = [
  // ========================
  // DẠNG 1 & 2: MA TRẬN & ĐỊNH THỨC (Câu 2 trong đề 90p - ~15 phút)
  // ========================
  {
    id: "D1.2",
    topic: "Ma trận khả nghịch & Định thức",
    expectedMinutes: 15,
    title: "Tìm điều kiện khả nghịch và ma trận nghịch đảo",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & m & 6 \\ 4 & 8 & 2m \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để ma trận $A$ khả nghịch.
(b) Tính ma trận nghịch đảo (nếu có) của $A$ khi $m = 5$.`,
    answer: String.raw`(a) $|A| = 2(m - 4)(m - 6)$, nên $A$ khả nghịch khi $m \neq 4$ và $m \neq 6$.
(b) $A^{-1} = \begin{pmatrix} -1 & -2 & 3/2 \\ -2 & 1 & 0 \\ 2 & 0 & -1/2 \end{pmatrix}$`,
    reason: String.raw`1. Tính định thức $\det(A)$ bằng khai triển hoặc biến đổi sơ cấp: $\det(A) = 2(m-4)(m-6)$. Ma trận vuông khả nghịch $\Leftrightarrow \det(A) \neq 0 \Leftrightarrow m \neq 4, m \neq 6$.
2. Với $m = 5$, $\det(A) = 2(1)(-1) = -2 \neq 0$. Dùng ma trận phụ hợp $A^{-1} = \frac{1}{\det(A)} A^*$ hoặc khử Gauss-Jordan $(A \mid I) \to (I \mid A^{-1})$ để tìm $A^{-1}$.`
  },
  {
    id: "D2.1",
    topic: "Ma trận khả nghịch & Định thức",
    expectedMinutes: 15,
    title: "Ma trận tham số m khả nghịch",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & 1 & 3 \\ 1 & m & 2 \\ 1 & 1 & m \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để ma trận $A$ khả nghịch.
(b) Tính ma trận nghịch đảo (nếu có) của $A$ khi $m = 2$.`,
    answer: String.raw`(a) $|A| = (m - 1)(m - 3)$, khả nghịch khi $m \neq 1$ và $m \neq 3$.
(b) $A^{-1} = \begin{pmatrix} -2 & -1 & 4 \\ 0 & 1 & -1 \\ 1 & 0 & -1 \end{pmatrix}$`,
    reason: String.raw`1. Lấy $h_2 - h_1$ và $h_3 - h_1$ để đưa về dạng tam giác trên: $|A| = (m-1)(m-3)$.
2. Khi $m=2$, $|A| = (1)(-1) = -1$. Tính các phần bù đại số $A_{ij}$ hoặc khử Gauss-Jordan để ra $A^{-1}$.`
  },
  {
    id: "D3.1",
    topic: "Ma trận khả nghịch & Định thức",
    expectedMinutes: 15,
    title: "Điều kiện khả nghịch & nghịch đảo cấp 3",
    prompt: String.raw`Cho tham số $m \in \mathbb{R}$ và ma trận:
$$A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & m & 1 \\ 1 & 2 & m - 3 \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để ma trận $A$ khả nghịch.
(b) Tính ma trận nghịch đảo (nếu có) của $A$ khi $m = 3$.`,
    answer: String.raw`(a) $|A| = (m - 2)(m - 4)$, khả nghịch khi $m \neq 2$ và $m \neq 4$.
(b) $A^{-1} = \begin{pmatrix} 2 & -2 & 1 \\ -1 & 1 & 0 \\ 1 & 0 & -1 \end{pmatrix}$`,
    reason: String.raw`1. Biến đổi $h_2 - h_1$ và $h_3 - h_1$ được $\det(A) = (m-2)(m-4)$.
2. Tại $m=3$, $\det(A) = -1 \neq 0$, tính $A^{-1} = -A^*$.`
  },
  {
    id: "OT10",
    topic: "Ma trận khả nghịch & Định thức",
    expectedMinutes: 15,
    title: "Ma trận khả nghịch (OT10)",
    prompt: String.raw`Cho ma trận:
$$A = \begin{pmatrix} 1 & 2 & 3 \\ 1 & m+1 & 1 \\ 1 & 2 & m \end{pmatrix}$$
(a) Tìm điều kiện của $m$ để $A$ khả nghịch.
(b) Tìm ma trận nghịch đảo của $A$ khi $m = 2$.`,
    answer: String.raw`(a) $\det(A) = (m - 1)(m - 3) \Rightarrow m \neq 1, m \neq 3$.
(b) Khi $m=2$, $\det(A) = -1$, $A^{-1} = \begin{pmatrix} -4 & -2 & 7 \\ 1 & 1 & -2 \\ 1 & 0 & -1 \end{pmatrix}$`,
    reason: String.raw`Lấy $h_2 - h_1$ và $h_3 - h_1$: $\det(A) = (m-1)(m-3)$. Thay $m=2$ rồi dùng ma trận phụ hợp hoặc khử Gauss-Jordan.`
  },

  // ========================
  // DẠNG 3 & 4: HỆ PHƯƠNG TRÌNH TUYẾN TÍNH (Câu 1 trong đề 90p - ~18 phút)
  // ========================
  {
    id: "D1.1",
    topic: "Hệ phương trình tuyến tính",
    expectedMinutes: 18,
    title: "Giải hệ 4 ẩn bằng phương pháp khử Gauss",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x_1 + 2x_2 + 3x_3 + x_4 = 1 \\ 2x_1 + 5x_2 + x_3 - 2x_4 = 1 \\ 2x_1 + 3x_2 + 11x_3 + 5x_4 = 3 \\ 3x_1 + 8x_2 - x_3 - 5x_4 = 1 \end{cases}$$`,
    answer: String.raw`$(x_1; x_2; x_3; x_4) = (3 - 13a;\; 5a - 1;\; a;\; 0),\; a \in \mathbb{R}$`,
    reason: String.raw`Lập ma trận bổ sung $(A \mid b)$, khử Gauss đưa về dạng bậc thang rút gọn. Hạng $r(A) = r(A \mid b) = 3 < 4$ (4 ẩn), nên hệ có vô số nghiệm phụ thuộc 1 tham số tự do $x_3 = a \in \mathbb{R}$, suy ra $x_4 = 0, x_2 = 5a - 1, x_1 = 3 - 13a$.`
  },
  {
    id: "D2.2",
    topic: "Hệ phương trình tuyến tính",
    expectedMinutes: 18,
    title: "Giải hệ 4 ẩn bằng khử Gauss (Đề 2)",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x_1 + 2x_2 + x_3 + x_4 = 5 \\ 2x_1 + 5x_2 - x_3 - x_4 = 8 \\ x_1 + 3x_2 - 2x_3 + 2x_4 = 7 \\ 3x_1 + 8x_2 - 3x_3 + x_4 = 15 \end{cases}$$`,
    answer: String.raw`$(x_1; x_2; x_3; x_4) = (2 - 7a;\; 1 + 3a;\; a;\; 1),\; a \in \mathbb{R}$`,
    reason: String.raw`Khử Gauss trên ma trận mở rộng thu được 3 phương trình độc lập (1 hàng bằng 0), $r = 3 < 4$. Đặt $x_3 = a \in \mathbb{R}$, giải ngược ra $x_4 = 1, x_2 = 1 + 3a, x_1 = 2 - 7a$.`
  },
  {
    id: "D3.2",
    topic: "Hệ phương trình tuyến tính",
    expectedMinutes: 18,
    title: "Giải hệ 3 ẩn bằng khử Gauss (Đề 3)",
    prompt: String.raw`Giải hệ phương trình tuyến tính (trên $\mathbb{R}$) bằng phương pháp khử Gauss:
$$\begin{cases} x + 2y + z = 3 \\ 3x + 8y - 2z = 1 \\ x + 4y - 3z = 1 \end{cases}$$`,
    answer: String.raw`$(x; y; z) = (-25;\; 11;\; 6)$`,
    reason: String.raw`Đưa ma trận mở rộng về dạng bậc thang: $r(A) = r(A \mid b) = 3$, hệ có nghiệm duy nhất. Thế ngược từ dưới lên tìm được $z = 6, y = 11, x = -25$.`
  },
  {
    id: "OT17",
    topic: "Hệ phương trình tuyến tính",
    expectedMinutes: 18,
    title: "Giải hệ theo công thức Cramer (OT17)",
    prompt: String.raw`Giải hệ phương trình tuyến tính sau bằng công thức Cramer (biện luận theo $m$ nếu cần):
$$\begin{cases} 3x_1 + 2x_2 - 2x_3 = 1 \\ 2x_1 - x_2 + 3x_3 = 1 \\ 7x_1 + 3x_3 = m \end{cases}$$`,
    answer: String.raw`$\Delta = -33 \neq 0$, hệ luôn có nghiệm duy nhất:
$x_1 = \frac{4m - 12}{-33}$, $x_2 = \frac{-23m + 69}{-33}$ ... (tính cụ thể $\Delta_1, \Delta_2, \Delta_3 / \Delta$).`,
    reason: String.raw`Tính định thức ma trận hệ số $\Delta = \det(A)$. Vì $\Delta \neq 0$ nên hệ là hệ Cramer có nghiệm duy nhất $x_i = \Delta_i / \Delta$.`
  },

  // ========================
  // DẠNG 6: CỰC TRỊ HÀM HAI BIẾN (Câu 3 trong đề 90p - ~18 phút)
  // ========================
  {
    id: "D1.3",
    topic: "Cực trị hàm hai biến",
    expectedMinutes: 18,
    title: "Tìm cực trị hàm hai biến bậc 3",
    prompt: String.raw`Tìm cực trị của hàm số hai biến sau:
$$f(x; y) = x^3 + 3xy^2 - 3x^2 - 3y^2$$`,
    answer: String.raw`Điểm cực đại: $(0; 0),\; f_{\text{CĐ}} = 0$.
Điểm cực tiểu: $(2; 0),\; f_{\text{CT}} = -4$.
Điểm yên ngựa (không phải cực trị): $(1; 1)$ và $(1; -1)$.`,
    reason: String.raw`1. Đạo hàm riêng cấp 1: $f'_x = 3x^2 + 3y^2 - 6x = 0$, $f'_y = 6xy - 6y = 6y(x-1) = 0$.
2. Giải hệ tìm 4 điểm dừng: $(0;0), (2;0), (1;1), (1;-1)$.
3. Tính $A = f''_{xx} = 6x-6$, $B = f''_{xy} = 6y$, $C = f''_{yy} = 6x-6$, xét $\Delta = B^2 - AC$ (hoặc $AC - B^2$) tại từng điểm dừng.`
  },
  {
    id: "D2.3",
    topic: "Cực trị hàm hai biến",
    expectedMinutes: 18,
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
    topic: "Cực trị hàm hai biến",
    expectedMinutes: 18,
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
    topic: "Cực trị hàm hai biến",
    expectedMinutes: 18,
    title: "Tìm cực trị hàm hai biến (OT25)",
    prompt: String.raw`Tìm cực trị của hàm số hai biến:
$$f(x; y) = x^3 + y^3 - 6xy$$`,
    answer: String.raw`Điểm cực tiểu: $(2; 2)$ với $f_{\text{CT}} = -8$. Điểm $(0; 0)$ là điểm yên ngựa.`,
    reason: String.raw`$f'_x = 3x^2 - 6y = 0, f'_y = 3y^2 - 6x = 0 \Rightarrow (0;0)$ và $(2;2)$. Tại $(0;0)$, $AC - B^2 = -36 < 0$ (yên ngựa). Tại $(2;2)$, $AC - B^2 = 108 > 0$ và $A = 12 > 0$ (cực tiểu).`
  },

  // ========================
  // DẠNG 7 & 8: TÍCH PHÂN (Câu 4 trong đề 90p - ~18 phút)
  // ========================
  {
    id: "D1.4",
    topic: "Tích phân xác định",
    expectedMinutes: 18,
    title: "Tích phân từng phần & phân thức hữu tỉ",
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
    topic: "Tích phân xác định",
    expectedMinutes: 18,
    title: "Tích phân đổi biến & từng phần (Đề 2)",
    prompt: String.raw`Tính tích phân sau:
$$\int_0^1 x^5 e^{x^2} \, dx$$`,
    answer: String.raw`$\dfrac{e - 2}{2}$`,
    reason: String.raw`Đặt $t = x^2 \Rightarrow dt = 2x\,dx$, đổi cận $0 \to 0, 1 \to 1$. Tích phân thành $\frac{1}{2}\int_0^1 t^2 e^t dt$, sau đó tích phân từng phần 2 lần.`
  },
  {
    id: "OT38+OT40",
    topic: "Tích phân xác định",
    expectedMinutes: 18,
    title: "Tích phân từng phần (OT38 & OT40)",
    prompt: String.raw`Tính các tích phân sau:
(a) $\displaystyle \int_0^1 x^2 e^{3x} \, dx$
(b) $\displaystyle \int_0^1 x \ln(x^2 + 1) \, dx$`,
    answer: String.raw`(a) $\dfrac{5e^3 - 2}{27}$
(b) $\ln 2 - \dfrac{1}{2}$`,
    reason: String.raw`(a) Từng phần 2 lần với $u = x^2, dv = e^{3x}dx$.
(b) Đổi biến $t = x^2 + 1 \Rightarrow dt = 2x\,dx$, rồi từng phần $\frac{1}{2}\int_1^2 \ln t \, dt$.`
  },

  // ========================
  // DẠNG 9 & 10: PHƯƠNG TRÌNH VI PHÂN (Câu 5 trong đề 90p - ~21 phút)
  // ========================
  {
    id: "D1.5",
    topic: "Phương trình vi phân",
    expectedMinutes: 21,
    title: "PTVP tuyến tính cấp 1 & cấp 2 hệ số hằng",
    prompt: String.raw`Giải các phương trình vi phân sau:
(a) $y' + 8xy = (x^3 + x)e^{-3x^2}$
(b) $y'' - 4y' + 5y = (8x + 10)e^{3x}$`,
    answer: String.raw`(a) $y = \dfrac{1}{2}x^2 e^{-3x^2} + C e^{-4x^2},\; (C \in \mathbb{R})$
(b) $y = e^{2x}(C_1 \cos x + C_2 \sin x) + (4x + 1)e^{3x},\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`(a) PTVP tuyến tính cấp 1: thừa số tích phân $\mu(x) = e^{\int 8x\,dx} = e^{4x^2}$, nhân 2 vế được $(y e^{4x^2})' = (x^3+x)e^{x^2}$, đặt $t = x^2$ để tích phân.
(b) PT đặc trưng $k^2 - 4k + 5 = 0 \Rightarrow k = 2 \pm i$, nghiệm thuần nhất $y_0 = e^{2x}(C_1\cos x + C_2\sin x)$. Nghiệm riêng dạng $y_r = (Ax + B)e^{3x}$ vì $\alpha = 3$ không phải nghiệm đặc trưng.`
  },
  {
    id: "D2.5",
    topic: "Phương trình vi phân",
    expectedMinutes: 21,
    title: "PTVP cấp 2 hệ số hằng (Đề 2)",
    prompt: String.raw`Giải phương trình vi phân sau:
$$y'' + 5y' + 6y = (4x - 7)e^{-3x}$$`,
    answer: String.raw`$y = C_1 e^{-3x} + C_2 e^{-2x} + (-2x^2 + 3x)e^{-3x},\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`PT đặc trưng $k^2 + 5k + 6 = 0 \Rightarrow k = -3, k = -2$. Vì $\alpha = -3$ là nghiệm đơn của PT đặc trưng nên nghiệm riêng có dạng $y_r = x(Ax + B)e^{-3x}$. Thay vào tìm $A = -2, B = 3$.`
  },
  {
    id: "D3.4",
    topic: "Phương trình vi phân",
    expectedMinutes: 21,
    title: "PTVP cấp 1 & cấp 2 hệ số hằng (Đề 3)",
    prompt: String.raw`Giải các phương trình vi phân sau:
(a) $y' + 3x^2 y = (3x + 4)e^{x - x^3}$
(b) $y'' - 7y' + 12y = (6x + 19)e^x$`,
    answer: String.raw`(a) $y = e^{-x^3}\big((3x + 1)e^x + C\big),\; (C \in \mathbb{R})$
(b) $y = C_1 e^{3x} + C_2 e^{4x} + (x + 4)e^x,\; (C_1, C_2 \in \mathbb{R})$`,
    reason: String.raw`(a) Thừa số tích phân $e^{\int 3x^2 dx} = e^{x^3}$, đưa về $(y e^{x^3})' = (3x+4)e^x$, từng phần ra $(3x+1)e^x + C$.
(b) PT đặc trưng $k^2 - 7k + 12 = 0 \Rightarrow k = 3, 4$. $\alpha = 1$ không trùng nghiệm nên $y_r = (Ax + B)e^x \Rightarrow A = 1, B = 4$.`
  }
];

// Preset 90-minute exams (5 questions each, totaling 90 minutes)
window.TCC_EXAM_PRESETS = [
  {
    id: "de-1",
    name: "Đề Ôn Tập Số 1 (Chuẩn 90 phút)",
    description: "5 câu chuẩn cấu trúc đề thi kết thúc học phần (18 + 15 + 18 + 18 + 21 = 90 phút).",
    questionIds: ["D1.1", "D1.2", "D1.3", "D1.4", "D1.5"]
  },
  {
    id: "de-2",
    name: "Đề Ôn Tập Số 2 (90 phút)",
    description: "5 câu luyện tập tốc độ (Hệ Gauss, Ma trận, Cực trị, Tích phân, PTVP cấp 2).",
    questionIds: ["D2.2", "D2.1", "D2.3", "D2.4", "D2.5"]
  },
  {
    id: "de-3",
    name: "Đề Ôn Tập Số 3 (90 phút)",
    description: "5 câu tổng hợp (Hệ 3 ẩn, Ma trận, Cực trị, Tích phân OT, PTVP cấp 1 & 2).",
    questionIds: ["D3.2", "D3.1", "D3.3", "OT38+OT40", "D3.4"]
  },
  {
    id: "random",
    name: "Đề Ngẫu Nhiên từ Ngân Hàng Câu Hỏi (90 phút)",
    description: "Chọn ngẫu nhiên 1 câu mỗi dạng (5 dạng = 90 phút).",
    questionIds: [] // generated dynamically
  }
];

window.buildExamQuestions = function (presetId, customBank) {
  const bank = customBank && customBank.length ? customBank : window.TCC_QUESTION_BANK;
  const preset = window.TCC_EXAM_PRESETS.find((p) => p.id === presetId) || window.TCC_EXAM_PRESETS[0];

  if (preset.id === "random") {
    const topics = [
      "Hệ phương trình tuyến tính",
      "Ma trận khả nghịch & Định thức",
      "Cực trị hàm hai biến",
      "Tích phân xác định",
      "Phương trình vi phân"
    ];
    return topics
      .map((topic) => {
        const pool = bank.filter((q) => q.topic === topic);
        if (!pool.length) return null;
        return pool[Math.floor(Math.random() * pool.length)];
      })
      .filter(Boolean);
  }

  return preset.questionIds
    .map((id) => bank.find((q) => q.id === id))
    .filter(Boolean);
};
