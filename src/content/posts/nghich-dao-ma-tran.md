---
title: "Gửi Tôi Của Năm Mười Sáu Tuổi: Giá Như Khi Ấy Đại Số Tuyến Tính Được Viết Thế Này. Kì 4 - Ma trận nghịch đảo"
description: "Kì 4 chuỗi đại số tuyến tính cho THPT: ma trận nghịch đảo là gì, khi nào một ma trận khả nghịch, công thức cho ma trận cỡ hai, và các tính chất của nghịch đảo."
date: 2026-09-28
category: "Đại số tuyến tính"
tags: ["Linear Algebra"]
draft: false
lang: vi
translationKey: nghich-dao-ma-tran
tldrEn: "The inverse undoes matrix multiplication: A-inverse times A equals the identity. A 2x2 matrix has an inverse exactly when its determinant is nonzero."
tldrVi: "Ma trận nghịch đảo hoàn tác phép nhân ma trận: A nghịch đảo nhân A bằng ma trận đơn vị. Ma trận cỡ hai có ma trận nghịch đảo khi và chỉ khi định thức khác không."
vocab:
  - { en: "inverse matrix", vi: "ma trận nghịch đảo" }
  - { en: "invertible", vi: "khả nghịch" }
  - { en: "determinant", vi: "định thức" }
  - { en: "identity matrix", vi: "ma trận đơn vị" }
  - { en: "undo", vi: "hoàn tác" }
---

Kì trước dừng lại ở một câu hỏi. Với ma trận, ta đã có phép cộng, phép trừ và phép nhân, nhưng còn thiếu phép chia.

Với số thực thì không có gì phải bàn, vì mọi $a\neq0$ đều có số nghịch đảo.

Với hai ma trận vuông cùng cỡ thì khó hơn. Kì trước ta đã thấy $AB$ và $BA$ đều tồn tại nhưng có thể khác nhau, nên câu hỏi "chia $A$ cho $B$" không có nghĩa rõ ràng.

Vì vậy kì này ta hỏi theo hướng khác. Thay vì hỏi chia thế nào, ta tìm thứ có thể **hoàn tác** phép nhân.

## Ma trận đơn vị

Muốn có một ma trận nhân vào mà không làm thay đổi gì, ta thử đặt số $1$ trên đường chéo chính và số $0$ ở mọi chỗ khác. Ma trận cỡ $n\times n$ như vậy gọi là **ma trận đơn vị** (*identity matrix*), kí hiệu $I_n$.

$$
I_2=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right],\qquad
I_3=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right].
$$

Nhân nó vào bên trái hay bên phải một ma trận có kích thước phù hợp, ta đều nhận lại đúng ma trận ấy. Chẳng hạn, xét $A=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]$:

$$
I_2A=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=A,
$$

$$
AI_3=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=A.
$$

Lý do nằm ngay trong luật hàng–cột ở kì trước. Giả sử $A$ có $n$ hàng. Ô ở hàng $i$, cột $j$ của $I_nA$ là hàng thứ $i$ của $I_n$ nhân với cột thứ $j$ của $A$, tức tổng

$$
(I_nA)_{ij}=\sum_{k=1}^{n}(I_n)_{ik}\,a_{kj}.
$$

Trong hàng thứ $i$ của $I_n$, ta có $(I_n)_{ii}=1$, còn $(I_n)_{ik}=0$ với mọi $k\neq i$. Vậy trong tổng, mọi số hạng ứng với $k\neq i$ đều bằng $0$, chỉ còn lại số hạng ứng với $k=i$, và nó bằng $1\cdot a_{ij}=a_{ij}$. Do đó $(I_nA)_{ij}=a_{ij}$ với mọi $i,j$, tức $I_nA=A$. Tương tự, khi $A$ có $n$ cột, lập luận y hệt cho thấy $AI_n=A$, vì cột thứ $j$ của $I_n$ cũng chỉ có một số $1$, ở vị trí $j$.

Ma trận đơn vị cũng là duy nhất. Giả sử $J$ cỡ $n\times n$ cũng để yên mọi ma trận khi nhân vào bên trái, tức $JA=A$ với mọi ma trận $A$ cỡ $n\times n$. Ta xác định từng phần tử của $J$.

Trước hết là các ô trên đường chéo. Cho $A$ là ma trận chỉ có số $1$ ở vị trí $(i,i)$, mọi chỗ khác bằng $0$. Ô $(i,i)$ của $JA$ là

$$
(JA)_{ii}=\sum_{k=1}^{n}j_{ik}a_{ki}=j_{ii}\cdot 1=j_{ii},
$$

vì trong $A$, chỉ có $a_{ii}=1$ còn mọi $a_{ki}$ với $k\neq i$ đều bằng $0$. Mà $JA=A$, nên ô ấy phải bằng $1$. Vậy $j_{ii}=1$.

Rồi các ô ngoài đường chéo. Cho $A$ là ma trận chỉ có số $1$ ở vị trí $(j,j)$, mọi chỗ khác bằng $0$, và xét ô $(i,j)$ với $i\neq j$. Ô ấy của $JA$ là

$$
(JA)_{ij}=\sum_{k=1}^{n}j_{ik}a_{kj}=j_{ij}\cdot 1=j_{ij},
$$

vì trong $A$, chỉ có $a_{jj}=1$ (còn mọi ô khác đều bằng $0$). Còn ô $(i,j)$ của chính $A$ bằng $0$, vì $A$ chỉ khác $0$ ở ô $(j,j)$ mà $i\neq j$. Mà $JA=A$, nên $j_{ij}=0$.

Vậy $j_{ii}=1$ với mọi $i$, và $j_{ij}=0$ với mọi $i\neq j$. Đó đúng là các phần tử của $I_n$, nên $J=I_n$. Khi cỡ $n$ đã rõ từ ngữ cảnh, ta thường bỏ chỉ số dưới và viết gọn là $I$.

Vì $I_n$ đóng vai trò như số $1$ đối với ma trận cỡ $n\times n$, ta quy ước $A^0=I_n$ với mọi ma trận vuông $A$ cỡ $n\times n$, tương tự quy ước $a^0=1$ cho số thực khác không (và quy ước khi viết đa thức).

## Ma trận nghịch đảo

**Định nghĩa 1.** Nếu $A$ là ma trận vuông và tồn tại ma trận $B$ cùng kích thước sao cho

$$
AB=BA=I, \tag{1}
$$

thì $A$ được gọi là **ma trận khả nghịch** (*invertible*), và $B$ là một **nghịch đảo** của $A$.

Đổi vai hai ma trận cho nhau, điều kiện (1) vẫn thế, tức $BA=AB=I$. Nên $A$ cũng là nghịch đảo của $B$, và ta gọi chúng là hai ma trận nghịch đảo của nhau.

Nếu $A$ khả nghịch thì nghịch đảo của nó là duy nhất, và ta kí hiệu nó là $A^{-1}$.

**Định lý 1.** Nếu $B$ và $C$ đều là nghịch đảo của $A$ thì $B=C$.

*Chứng minh.* Vì $BA=I$, nhân hai vế với $C$ ở bên phải.

$$
(BA)C=IC.
$$

Chuyển ngoặc theo luật kết hợp (sẽ chứng minh ở mục sau), vế trái thành $B(AC)=BI=B$, còn vế phải là $C$. Vậy $B=C$. $\square$

Vì nghịch đảo là duy nhất, ta không phải bận tâm đang dùng nghịch đảo nào, và viết gọn

$$
AA^{-1}=A^{-1}A=I. \tag{2}
$$

> Cảnh báo. Kí hiệu $A^{-1}$ không có nghĩa là $\frac1A$. Phép chia cho một ma trận không hề được định nghĩa trong đại số tuyến tính. Kí hiệu ấy chỉ là cách viết ngắn gọn cho đúng ma trận thỏa mãn (2), chứ không có gì hơn.

**Ví dụ 1.** Với

$$
A=\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right],
$$

ta tính

$$
AB=\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right]\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right]=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]=I,
$$

$$
BA=\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right]\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right]=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]=I.
$$

Vậy hai ma trận này là nghịch đảo của nhau.

## Ma trận nào không có nghịch đảo

Không phải ma trận vuông nào cũng có một ma trận $B$ thỏa (1). Xét

$$
A=\left[ \begin{array}{rrr} 1 & 4 & 0\\ 2 & 5 & 0\\ 3 & 6 & 0 \end{array} \right].
$$

Cột thứ ba của $A$ toàn số $0$. Gọi $\mathbf{c}_1,\mathbf{c}_2,\mathbf{0}$ là ba cột của $A$. Với mọi ma trận $B$ cỡ $3\times3$, công thức (4) ở kì trước cho

$$
BA=B[\,\mathbf{c}_1\ \mathbf{c}_2\ \mathbf{0}\,]=[\,B\mathbf{c}_1\ B\mathbf{c}_2\ \mathbf{0}\,].
$$

Cột thứ ba của $BA$ là vector $0$, nên $BA\neq I$. Không có $B$ nào thỏa (1).

Ma trận như thế gọi là **ma trận suy biến** (*singular*).

Lập luận trên chỉ dùng công thức tính tích theo cột ở kì trước, không cần gì mới. Thật vậy, nó đúng với mọi ma trận vuông có một cột toàn số $0$: nếu cột thứ $j$ của $A$ là $\mathbf{0}$, thì cột thứ $j$ của $BA$ là $B\mathbf{0}=\mathbf{0}$, nên $BA\neq I$. Theo cách nhìn tích theo hàng ở kì trước, nếu thay vào đó hàng thứ $i$ của $A$ toàn số $0$, thì hàng thứ $i$ của $AB$ cũng toàn số $0$, nên $AB\neq I$. Vì vậy, một ma trận vuông có một hàng hoặc một cột toàn số $0$ thì luôn suy biến.

## Ma trận cỡ hai và định thức

Xét

$$
A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right].
$$

Thay vì nhận công thức có sẵn, ta tự tìm. Theo (1), cần một ma trận $X$ sao cho $AX=I$, tức là

$$
\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]\left[ \begin{array}{cc} x_{11} & x_{12}\\ x_{21} & x_{22} \end{array} \right]=\left[ \begin{array}{cc} 1 & 0\\ 0 & 1 \end{array} \right].
$$

Nhân ra, ta được bốn phương trình. Chúng tách thành hai hệ hai ẩn, mỗi hệ cho một cột của $X$.

Hệ thứ nhất ứng với cột thứ nhất.

$$
\begin{cases} ax_{11}+bx_{21}=1\\ cx_{11}+dx_{21}=0. \end{cases}
$$

Nhân phương trình đầu với $d$, phương trình sau với $b$, rồi trừ.

$$
(ad-bc)x_{11}=d.
$$

Tương tự, nhân phương trình đầu với $c$, phương trình sau với $a$, rồi trừ theo chiều ngược lại.

$$
(ad-bc)x_{21}=-c.
$$

Với hệ thứ hai, ứng với cột thứ hai, làm y hệt thì được

$$
(ad-bc)x_{12}=-b,\qquad (ad-bc)x_{22}=a.
$$

Vậy nếu $ad-bc\neq0$ thì

$$
X=\frac{1}{ad-bc}\left[ \begin{array}{rr} d & -b\\ -c & a \end{array} \right]. \tag{3}
$$

Bốn phương trình vừa giải nói rằng cả bốn phần tử của $AX-I$ đều bằng $0$, nên ma trận $X$ ở (3) thỏa $AX=I$. Để khớp với Định nghĩa 1, ta kiểm tra trực tiếp luôn chiều $XA=I$:

$$
XA=\frac{1}{ad-bc}\left[ \begin{array}{rr} d & -b\\ -c & a \end{array} \right]\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]
=\frac{1}{ad-bc}\left[ \begin{array}{cc} ad-bc & bd-bd\\ -ca+ca & ad-bc \end{array} \right]
=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]=I.
$$

Cả $AX=I$ lẫn $XA=I$ đều đúng, nên theo Định nghĩa 1, $X$ chính là nghịch đảo của $A$.

Ngược lại, giả sử $ad-bc=0$. Nếu có ít nhất một trong bốn số $a,b,c,d$ khác $0$, thì ít nhất một trong bốn phương trình $(ad-bc)x_{11}=d$, $(ad-bc)x_{21}=-c$, $(ad-bc)x_{12}=-b$, $(ad-bc)x_{22}=a$ có vế trái bằng $0$ còn vế phải khác $0$, nên $AX=I$ vô nghiệm. Còn nếu $a=b=c=d=0$, thì $A$ là ma trận không, nên $AX=0\neq I$ với mọi $X$. Trong mọi trường hợp có $ad-bc=0$, $A$ đều không có nghịch đảo. Mục sau sẽ cho thấy về mặt hình học, khi đó ma trận ép cả mặt phẳng xuống một đường thẳng, hoặc thu về đúng một điểm nếu $A=0$.

Biểu thức $ad-bc$ xuất hiện ở cả bốn phương trình, nên ta đặt tên cho nó.

**Định nghĩa 2.** Với $A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]$, ta gọi

$$
\det(A)=ad-bc \tag{4}
$$

là **định thức** của $A$. Với ma trận vuông cỡ $n\times n$, định thức sẽ được định nghĩa tổng quát sau này; với cỡ hai thì (4) là tất cả.

Cách tìm ở trên cho ngay kết luận. Ma trận $A$ cỡ $2\times2$ khả nghịch khi và chỉ khi $\det(A)\neq0$, và khi đó (3) là công thức nghịch đảo.

**Ví dụ 2.** (a) Với $A=\left[ \begin{array}{rr} 6 & 1\\ 5 & 2 \end{array} \right]$ thì $\det(A)=6\cdot2-1\cdot5=7\neq0$, nên

$$
A^{-1}=\frac17\left[ \begin{array}{rr} 2 & -1\\ -5 & 6 \end{array} \right]
=\left[ \begin{array}{rr} \frac27 & -\frac17\\ -\frac57 & \frac67 \end{array} \right].
$$

(b) Với $A=\left[ \begin{array}{rr} -1 & 2\\ 3 & -6 \end{array} \right]$ thì $\det(A)=(-1)(-6)-2\cdot3=0$, nên $A$ suy biến.

## Định thức đo diện tích

Cách tìm ở trên cho ta công thức, và cuối kì trước ta cũng đã thấy biểu thức $ad-bc$ xuất hiện mà chưa rõ lý do. Để hiểu vì sao lại là biểu thức này, và $\det(A)=0$ có ý nghĩa hình học gì, hãy xem $A$ như một phép biến đổi mặt phẳng và hỏi: nó làm diện tích thay đổi bao nhiêu lần?

Với $A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]$, hai cột của $A$ là $(a,c)^T$ và $(b,d)^T$. Theo cách nhìn theo cột của phép nhân ma trận với vector ở kì trước, ma trận này biến vector $(x,y)^T$ thành $(ax+by,\;cx+dy)^T$, tức là thành tổng

$$
x(a,c)^T+y(b,d)^T.
$$

Cụ thể, $(1,0)^T$ biến thành $(a,c)^T$ và $(0,1)^T$ biến thành $(b,d)^T$, nên ô vuông đơn vị ở góc phần tư thứ nhất bị biến thành hình bình hành có hai cạnh $(a,c)^T$ và $(b,d)^T$.

Hình bình hành ấy có diện tích $|ad-bc|$. Chọn $(a,c)^T$ làm đáy (có độ dài $\sqrt{a^2+c^2}$ khi khác không), chiều cao chính là thành phần của $(b,d)^T$ vuông góc với $(a,c)^T$, bằng $|ad-bc|/\sqrt{a^2+c^2}$ (đó là khoảng cách từ điểm $(b,d)^T$ tới đường thẳng $cx-ay=0$ chứa cạnh đáy; trong trường hợp riêng $c=0$, đáy nằm trên trục $Ox$ và chiều cao chính là $|d|$ theo phương trục $Oy$). Nhân đáy với cao ta được đúng $\sqrt{a^2+c^2}\cdot\frac{|ad-bc|}{\sqrt{a^2+c^2}}=|ad-bc|$ (còn khi $(a,c)^T=(0,0)^T$, cả diện tích lẫn $|ad-bc|$ đều bằng $0$).

![Định thức đo diện tích](/images/nghich-dao-ma-tran/dien-tich-dinh-thuc.svg)

Với $A=\left[ \begin{array}{rr} 2 & 1\\ 0 & 1 \end{array} \right]$ thì $\det(A)=2$. Hình bình hành có cạnh $(2,0)^T$ và $(1,1)^T$, diện tích gấp $2$ lần ô vuông đơn vị.

Với $A=\left[ \begin{array}{rr} 1 & 1\\ 1 & 1 \end{array} \right]$ thì $\det(A)=0$, vì hai cột bằng nhau. Hai cạnh cùng hướng nên hình bình hành bẹp thành một đoạn thẳng, diện tích bằng $0$.

Như vậy $\det(A)=0$ có một nghĩa rất cụ thể, chứ không chỉ là một điều kiện đại số. Ma trận ấy không giữ được mặt phẳng hai chiều mà nén toàn bộ mặt phẳng xuống một đường thẳng (hoặc về đúng một điểm $(0,0)^T$ nếu $A=0$). Trong ví dụ vừa rồi, $(x,y)^T$ được đưa tới $(x+y)(1,1)^T$, nên mọi điểm nằm trên cùng đường thẳng $x+y=k$ đều rơi vào cùng một chỗ là $k(1,1)^T$. Vô số điểm khác nhau bị dồn về một chỗ, và thông tin về vị trí bị mất.

Nó cũng giải thích vì sao $\det(A)\neq0$ đi cùng với việc $A$ khả nghịch. Khi một ma trận không ép dẹt mặt phẳng, không có hai điểm đầu vào khác nhau nào bị dồn vào một chỗ, nên còn đủ thông tin để khôi phục từng điểm ban đầu và tìm được ma trận hoàn tác nó.

## Giải hệ phương trình bằng nghịch đảo

Xét hệ hai ẩn

$$
\begin{cases} ax+by=u\\ cx+dy=v, \end{cases}
$$

và giả sử $\det(A)=ad-bc\neq0$, nên $A$ khả nghịch. Viết lại hệ thành $A\mathbf{x}=\mathbf{b}$ với $\mathbf{x}=\left( \begin{array}{c} x\\ y \end{array} \right)$ và $\mathbf{b}=\left( \begin{array}{c} u\\ v \end{array} \right)$, rồi nhân hai vế với $A^{-1}$ ở bên trái.

$$
A^{-1}A\mathbf{x}=A^{-1}\mathbf{b},
$$

nên $I\mathbf{x}=A^{-1}\mathbf{b}$, tức là $\mathbf{x}=A^{-1}\mathbf{b}$. Thay (3) vào:

$$
\left( \begin{array}{c} x\\ y \end{array} \right)
=\frac{1}{ad-bc}\left[ \begin{array}{rr} d & -b\\ -c & a \end{array} \right]\left( \begin{array}{c} u\\ v \end{array} \right),
$$

tức là

$$
x=\frac{du-bv}{ad-bc},\qquad y=\frac{av-cu}{ad-bc}. \tag{5}
$$

Đã có khử Gauss–Jordan từ hai kì trước, ta có cần thêm cách này không?

Với một hệ hai ẩn có hệ số là những con số cụ thể thì không: phép khử nhanh hơn và không phải tính $A^{-1}$ trước (ta chỉ chia cho phần tử chốt khi cần chuẩn hóa về $1$, chứ không phải mang mẫu số định thức ngay từ đầu). Nghịch đảo có lợi khi hệ số là chữ, như ở (5). Chạy phép khử trên chữ thì bước nào cũng phải mang theo các biểu thức của $a,b,c,d$ cùng phân thức, rất dễ nhầm, còn (5) thì cho thẳng nghiệm.

Lợi thế lớn hơn nằm ở chỗ khác. Khi một hệ vuông $n$ ẩn có ma trận hệ số $A$ khả nghịch, việc giải $A\mathbf{x}=\mathbf{b}$ quy về một phép nhân duy nhất: $\mathbf{x}=A^{-1}\mathbf{b}$. Nếu cần giải hệ với nhiều vế phải $\mathbf{b}$ khác nhau nhưng cùng một ma trận hệ số $A$, thì chính ma trận $A^{-1}$ đó biến mọi vế phải thành nghiệm mà không phải chạy lại phép khử từ đầu.

## Nghịch đảo của một tích

Giả sử $A$ và $B$ đều khả nghịch. Khi đó tích $AB$ cũng khả nghịch, và nghịch đảo của nó là $B^{-1}A^{-1}$.

**Định lý 2.** Nếu $A$ và $B$ là hai ma trận vuông khả nghịch cùng cỡ thì $AB$ khả nghịch và

$$
(AB)^{-1}=B^{-1}A^{-1}. \tag{6}
$$

*Chứng minh.* Chỉ cần nhân thử theo cả hai chiều.

$$
(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I.
$$

Ở chiều kia, $(B^{-1}A^{-1})(AB)=B^{-1}(A^{-1}A)B=B^{-1}IB=B^{-1}B=I$. Vậy (6) đúng. $\square$

Thứ tự đã bị đảo, y như công thức ở mục chuyển vị của kì trước. Hai ma trận khả nghịch nói chung không giao hoán, nên không thể đảo thứ tự trong (6).

**Ví dụ 3.** Với

$$
A=\left[ \begin{array}{rr} 1 & 2\\ 1 & 3 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 3 & 2\\ 2 & 2 \end{array} \right],
$$

ta có

$$
AB=\left[ \begin{array}{rr} 7 & 6\\ 9 & 8 \end{array} \right],\qquad
(AB)^{-1}=\frac12\left[ \begin{array}{rr} 8 & -6\\ -9 & 7 \end{array} \right]=\left[ \begin{array}{rr} 4 & -3\\ -\frac92 & \frac72 \end{array} \right].
$$

Mặt khác, $\det(A)=1$ và $\det(B)=2$, nên

$$
A^{-1}=\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right],\qquad
B^{-1}=\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right].
$$

Nhân theo đúng thứ tự (6).

$$
B^{-1}A^{-1}
=\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right]\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right]
=\left[ \begin{array}{rr} 4 & -3\\ -\frac92 & \frac72 \end{array} \right],
$$

đúng bằng $(AB)^{-1}$.

Nhân theo thứ tự ngược lại thì ra một ma trận khác.

$$
A^{-1}B^{-1}
=\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right]\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right]
=\left[ \begin{array}{rr} 5 & -6\\ -2 & \frac52 \end{array} \right]\neq (AB)^{-1}.
$$

**Định lý 3.** Nếu $A$ và $B$ là hai ma trận vuông cùng cỡ và $AB$ là ma trận suy biến, thì ít nhất một trong hai ma trận $A$ hoặc $B$ là ma trận suy biến.

*Chứng minh.* Phản chứng. Nếu cả $A$ và $B$ đều khả nghịch thì theo Định lý 2, $AB$ khả nghịch, trái với giả thiết $AB$ suy biến. $\square$

Nói cách khác, nhân hai ma trận khả nghịch không bao giờ ra một ma trận suy biến. Tích đã suy biến thì ít nhất một thừa số phải suy biến.

## Những luật còn giữ, và bốn luật không

Ở kì trước, phép cộng hai ma trận và phép nhân ma trận với một số đều làm trên từng phần tử, còn mỗi phần tử của tích hai ma trận là một tổng các tích. Nhờ đó, những quy luật số học chỉ dựa vào việc gom nhóm phép cộng và phân phối phép nhân **mà không đổi thứ tự các thừa số ma trận** vẫn giữ nguyên cho ma trận.

Sách giáo trình liệt kê hơn hai tá quy luật như vậy. Chúng đều theo cùng một cơ chế từng phần tử, nên kiểm tra một trường hợp tiêu biểu là đủ thấy cách hoạt động. Giả sử $A$ cỡ $m\times r$ và $B,C$ cỡ $r\times n$. Khi đó

$$
\begin{aligned}
(A(B+C))_{ij} &= \sum_{k=1}^{r}a_{ik}(b_{kj}+c_{kj})\\
              &= \sum_{k=1}^{r}\bigl(a_{ik}b_{kj}+a_{ik}c_{kj}\bigr)\\
              &= (AB)_{ij}+(AC)_{ij},
\end{aligned}
$$

nên $A(B+C)=AB+AC$. Với các quy luật cộng, nhân vô hướng và phân phối dưới đây—giả sử các ma trận có kích thước phù hợp để mọi tổng và tích đều xác định, còn $a,b$ là số thực—cách kiểm tra cũng chỉ là tính từng phần tử hoặc tách một tổng như vậy:

$$
\begin{gathered}
A+B=B+A,\qquad A+(B+C)=(A+B)+C,\\
(B+C)A=BA+CA,\\
a(B+C)=aB+aC,\qquad (a+b)C=aC+bC,\\
a(bC)=(ab)C,\qquad a(BC)=(aB)C=B(aC).
\end{gathered}
$$

Riêng tính kết hợp của phép nhân ma trận, $A(BC)=(AB)C$, dùng cùng ý tưởng đó qua một tổng kép. Cho $A$ cỡ $m\times r$, $B$ cỡ $r\times p$, và $C$ cỡ $p\times n$. So sánh phần tử ở vị trí $(i,j)$ của hai vế:

$$
((AB)C)_{ij}=\sum_{\ell=1}^{p}(AB)_{i\ell}\,c_{\ell j}=\sum_{\ell=1}^{p}\left(\sum_{k=1}^{r}a_{ik}b_{k\ell}\right)c_{\ell j}=\sum_{\ell=1}^{p}\sum_{k=1}^{r}a_{ik}b_{k\ell}c_{\ell j},
$$

$$
(A(BC))_{ij}=\sum_{k=1}^{r}a_{ik}\,(BC)_{kj}=\sum_{k=1}^{r}a_{ik}\left(\sum_{\ell=1}^{p}b_{k\ell}c_{\ell j}\right)=\sum_{k=1}^{r}\sum_{\ell=1}^{p}a_{ik}b_{k\ell}c_{\ell j}.
$$

Cả hai biểu thức đều cộng đúng cùng một tập các số hạng $a_{ik}b_{k\ell}c_{\ell j}$ với $1\le k\le r$ và $1\le \ell\le p$, chỉ khác thứ tự lấy tổng. Vì thế $(AB)C=A(BC)$, hoàn tất chỗ đã dùng ở Định lý 1.

Có bốn luật không còn đúng, mỗi luật hỏng theo một kiểu.

**Phép nhân không giao hoán.** Kì trước đã chỉ ra điều này bằng hai ma trận cụ thể.

**Quy tắc giản ước hỏng.** Với số thực, $ab=ac$ và $a\neq0$ kéo theo $b=c$. Với ma trận thì không.

$$
A=\left[ \begin{array}{rr} 0 & 1\\ 0 & 2 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 1 & 0\\ 3 & 4 \end{array} \right],\qquad
C=\left[ \begin{array}{rr} 2 & 0\\ 3 & 4 \end{array} \right].
$$

Ta có

$$
AB=\left[ \begin{array}{rr} 3 & 4\\ 6 & 8 \end{array} \right],\qquad
AC=\left[ \begin{array}{rr} 3 & 4\\ 6 & 8 \end{array} \right],
$$

trong khi $B\neq C$. Nếu giản ước $A$ ở hai vế, ta sẽ đi tới kết luận sai.

> Vì sao quy tắc giản ước hỏng? Với số thực, điều kiện $a\neq0$ là đủ để giản ước vì một số khác không luôn có nghịch đảo, nên nhân hai số khác nhau với $a$ không thể làm chúng bằng nhau. Với ma trận thì $A\neq0$ không đủ. Ma trận $A$ ở trên khác không, nhưng nó biến hai ma trận $B$ và $C$ khác nhau thành cùng một tích.
>
> Nên muốn một quy tắc giản ước đúng với ma trận, ta phải đòi điều kiện mạnh hơn nhiều so với "khác không": khả nghịch (để có thể nhân hai vế với $A^{-1}$ ở bên trái).

**Tích bằng không mà hai thừa số khác không.** Với số thực, $ab=0$ thì $a=0$ hoặc $b=0$. Với ma trận, hai thừa số dưới đây đều khác không mà tích vẫn bằng không.

$$
\left[ \begin{array}{rr} 0 & 1\\ 0 & 2 \end{array} \right]\left[ \begin{array}{rr} 3 & 7\\ 0 & 0 \end{array} \right]=\left[ \begin{array}{rr} 0 & 0\\ 0 & 0 \end{array} \right].
$$

Cả hai cột của ma trận bên phải đều là bội của $(1,0)^T$, trong khi cột thứ nhất của ma trận bên trái là $\mathbf{0}=(0,0)^T$. Theo công thức nhân theo cột, mỗi cột của tích chỉ là một bội của cột thứ nhất toàn số $0$ đó, nên cả tích bằng ma trận không. Định lý 3 cho biết điều này tất yếu xảy ra: ma trận không là ma trận suy biến, nên ít nhất một thừa số phải suy biến (thực ra ở đây *cả hai* thừa số đều suy biến—ma trận bên trái có một cột toàn $0$, còn ma trận bên phải có một hàng toàn $0$).

**Bình phương của tổng.** Với số thực, $(a+b)^2=a^2+2ab+b^2$, vì $ab=ba$. Với ma trận thì ta chỉ viết được

$$
(A+B)^2=A^2+AB+BA+B^2,
$$

và chỉ rút gọn được thành $A^2+2AB+B^2$ khi $AB=BA$.

Với hai ma trận $A$ và $B$ ở Ví dụ 3, ta tính được

$$
A^2=\left[ \begin{array}{rr} 3 & 8\\ 4 & 11 \end{array} \right],\qquad
B^2=\left[ \begin{array}{rr} 13 & 10\\ 10 & 8 \end{array} \right],\qquad
AB=\left[ \begin{array}{rr} 7 & 6\\ 9 & 8 \end{array} \right],\qquad
BA=\left[ \begin{array}{rr} 5 & 12\\ 4 & 10 \end{array} \right].
$$

Nên

$$
(A+B)^2=\left[ \begin{array}{rr} 28 & 36\\ 27 & 37 \end{array} \right],\qquad
A^2+2AB+B^2=\left[ \begin{array}{rr} 30 & 30\\ 32 & 35 \end{array} \right].
$$

Hai ma trận này không bằng nhau.

## Lũy thừa và đa thức ma trận

Với ma trận vuông $A$ cỡ $n\times n$, ta đặt các lũy thừa không âm cho số nguyên $k\ge 1$ theo cách quen thuộc (với $A^k$ là tích của $k$ ma trận $A$):

$$
A^0=I_n,\qquad A^1=A,\qquad A^2=AA,\qquad A^k=\underbrace{AA\cdots A}_{k}.
$$

Và nếu $A$ khả nghịch, thì với mọi số nguyên $k\ge 1$ các lũy thừa âm là

$$
A^{-2}=A^{-1}A^{-1},\qquad A^{-k}=\left(A^{-1}\right)^k.
$$

Với các số nguyên $r,s\ge 0$ (và với mọi số nguyên $r,s\in\mathbb{Z}$ khi $A$ khả nghịch), các quy tắc lũy thừa quen thuộc vẫn đúng:

$$
A^{r}A^{s}=A^{r+s},\qquad (A^{r})^{s}=A^{rs}. \tag{7}
$$

Vì sao? Mọi lũy thừa không âm của $A$ chỉ là phép nhân lặp lại của cùng một ma trận $A$, nên thứ tự không bao giờ thành vấn đề: với $r,s\ge 1$, $A^rA^s=AA\cdots A\,AA\cdots A$ chỉ đơn giản là gom ngoặc theo luật kết hợp thành một dãy gồm $r+s$ thừa số $A$ (còn nếu $r=0$ hay $s=0$ thì $A^0=I_n$ giữ nguyên thừa số kia). Khi $A$ khả nghịch và có số mũ âm, các cặp kề nhau $AA^{-1}=I_n$ hoặc $A^{-1}A=I_n$ triệt tiêu lẫn nhau, và nhờ $(A^{-1})^{-1}=A$ cùng $(A^k)^{-1}=(A^{-1})^k$, cả hai đẳng thức mở rộng cho mọi số nguyên $r,s\in\mathbb{Z}$.

Với mọi đa thức $p$ và $q$, ta có $p(A)q(A)=q(A)p(A)$. Muốn hiểu vì sao, trước hết cần định nghĩa đa thức ma trận.

Với $A$ vuông và

$$
p(x)=a_0+a_1x+a_2x^2+\cdots+a_mx^m,
$$

ta đặt

$$
p(A)=a_0I+a_1A+a_2A^2+\cdots+a_mA^m. \tag{8}
$$

Hằng số $a_0$ được thay bằng ma trận $a_0I$, vì phép cộng một số với một ma trận chưa được định nghĩa. Cách viết này cũng khớp với quy ước $A^0=I$ cho số hạng bậc không.

Vì các lũy thừa của $A$ giao hoán với nhau ($A^rA^s=A^{r+s}=A^{s+r}=A^sA^r$) và số vô hướng có thể đưa ra ngoài tích, khi khai triển $p(A)q(A)$ và $q(A)p(A)$ ta thu được cùng một tổng các số hạng. Giữa các đa thức của cùng một ma trận $A$, tính giao hoán được khôi phục—điều mà hai ma trận tùy ý không có.

**Ví dụ 4.** Với $p(x)=x^2-2x-3$ và

$$
A=\left[ \begin{array}{rr} -1 & 2\\ 0 & 3 \end{array} \right],
$$

ta có

$$
A^2=\left[ \begin{array}{rr} 1 & 4\\ 0 & 9 \end{array} \right],\qquad
A^2-2A-3I
=\left[ \begin{array}{rr} 1 & 4\\ 0 & 9 \end{array} \right]-\left[ \begin{array}{rr} -2 & 4\\ 0 & 6 \end{array} \right]-\left[ \begin{array}{rr} 3 & 0\\ 0 & 3 \end{array} \right]
=\left[ \begin{array}{rr} 0 & 0\\ 0 & 0 \end{array} \right].
$$

Vậy $p(A)$ bằng ma trận không! Hãy so sánh với số thực: đa thức $p(x)=x^2-2x-3=(x-3)(x+1)$ chỉ bằng không tại đúng hai số là $x=3$ và $x=-1$. Với ma trận, $p(A)=(A-3I)(A+I)=0$ vẫn có thể xảy ra dù cả $A-3I$ lẫn $A+I$ đều khác ma trận không (đây chính là hệ quả của việc hai ma trận khác không có thể nhân nhau ra ma trận không ở mục trước). Thực tế, nếu thay số $2$ ở góc trên phải của $A$ bằng bất kì số thực $t$ nào thì vẫn có $p(A)=0$, nên một đa thức bậc hai có thể có vô số nghiệm ma trận, dù trên tập số thực nó chỉ có tối đa hai nghiệm.

## Chuyển vị và nghịch đảo

Ở mục chuyển vị của kì trước, ta đã có $(AB)^T=B^TA^T$. Ghép điều này với (2) thì ra một đẳng thức nữa.

**Định lý 4.** Nếu $A$ khả nghịch thì $A^{T}$ cũng khả nghịch, và

$$
\left(A^{-1}\right)^{T}=\left(A^{T}\right)^{-1}. \tag{9}
$$

*Chứng minh.* Chuyển vị hai vế của $A^{-1}A=I$, rồi dùng $(AB)^T=B^TA^T$.

$$
A^{T}\left(A^{-1}\right)^{T}=\left(A^{-1}A\right)^{T}=I^{T}=I.
$$

Tương tự, $\left(A^{-1}\right)^{T}A^{T}=\left(AA^{-1}\right)^{T}=I^{T}=I$. Vậy $\left(A^{T}\right)^{-1}=\left(A^{-1}\right)^{T}$. $\square$

Với ma trận cỡ hai, điều này kiểm tra được bằng mắt:

$$
\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]^{T}
=\left[ \begin{array}{cc} a & c\\ b & d \end{array} \right].
$$

Cả hai ma trận có cùng định thức $ad-bc$, và khi tính nghịch đảo của $A^T$ theo (3), ta cũng chỉ đổi chỗ hai số $-b$ và $-c$, đúng bằng chuyển vị của $A^{-1}$.

## Ma trận lớn có khả nghịch không?

Ta đã có định nghĩa nghịch đảo, định lý tính duy nhất, và một công thức tường minh cho ma trận cỡ hai.

Nhưng công thức ấy chỉ dùng được cho cỡ hai. Một ma trận $10\times10$ thì sao? Ở cỡ hai, chỉ cần kiểm tra $ad-bc\neq0$ rồi sắp xếp lại bốn con số là có ngay mọi thứ. Với một ma trận lớn hơn, ta cần một cách khác để vừa biết nó có khả nghịch hay không, vừa tìm được nghịch đảo của nó.

Cách ấy thật ra đã có sẵn trong tay mà ta chưa dùng tới. Ở kì trước, ta thấy hàng thứ $i$ của $A\mathbf{x}$ chính là vế trái của phương trình thứ $i$ trong hệ $A\mathbf{x}=\mathbf{b}$. Vậy khử một hệ bằng các phép biến đổi hàng sơ cấp cũng chính là biến đổi ma trận hệ số $A$.

Khi đưa $A$ về dạng bậc thang rút gọn, kết quả có phải là ma trận đơn vị $I$ không? Nếu đúng vậy, mỗi phép biến đổi hàng dọc đường đi tương ứng với một phép nhân ma trận, nên cả dãy phép biến đổi ấy gộp lại thành một phép nhân ma trận duy nhất ở bên trái—và ma trận gộp đó chính là $A^{-1}$.

Chứng minh điều đó đòi hỏi phải biểu diễn từng phép biến đổi hàng thành phép nhân ma trận, để rồi gom cả một dãy phép biến đổi thành một phép nhân đặt ở bên trái. Việc ấy để dành cho kì sau.
