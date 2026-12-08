---
title: "Gửi Tôi Của Năm Mười Sáu Tuổi: Giá Như Khi Ấy Đại Số Tuyến Tính Được Viết Thế Này. Kì 3 - Ma trận và các phép toán với ma trận"
description: "Kì 3 chuỗi đại số tuyến tính cho THPT: ma trận là gì, cộng và nhân vô hướng, nhân ma trận theo quy tắc hàng–cột, tổ hợp cột và tích ngoài, phép chuyển vị, và vết."
date: 2026-09-27
category: "Đại số tuyến tính"
tags: ["Linear Algebra"]
draft: false
lang: vi
translationKey: ma-tran-va-phep-toan
tldrEn: "Matrices store rectangular data; they can be added entry-wise, scaled, and multiplied row-by-column (non-commutatively), alongside transposition and the trace."
tldrVi: "Ma trận dùng để lưu dữ liệu dạng bảng; cộng theo từng phần tử, nhân với số vô hướng, và nhân hai ma trận theo quy tắc hàng–cột (không giao hoán), cùng với phép chuyển vị và vết."
vocab:
  - { en: "matrix", vi: "ma trận" }
  - { en: "scalar multiplication", vi: "phép nhân với số vô hướng" }
  - { en: "row-by-column", vi: "hàng–cột" }
  - { en: "commutative", vi: "giao hoán" }
  - { en: "outer product", vi: "tích ngoài" }
  - { en: "linear combination", vi: "tổ hợp tuyến tính" }
  - { en: "linearly dependent", vi: "phụ thuộc tuyến tính" }
  - { en: "transpose", vi: "chuyển vị" }
  - { en: "trace", vi: "vết" }
---

Ở hai bài trước, ta đã dùng ma trận để giải hệ phương trình. Ngoài ra, ma trận còn có nhiều ứng dụng khác trong việc ghi chép và xử lý số liệu. Chẳng hạn, ta ghi số giờ tự học của một học sinh theo từng môn và từng ngày trong tuần vào bảng dưới đây.

| | T2 | T3 | T4 | T5 | T6 | T7 | CN |
|:---|---:|---:|---:|---:|---:|---:|---:|
| Toán | 2 | 3 | 2 | 4 | 1 | 4 | 2 |
| Sử | 0 | 3 | 1 | 4 | 3 | 2 | 2 |
| Ngoại ngữ | 4 | 1 | 3 | 1 | 0 | 0 | 2 |

Bỏ tên môn và tên ngày đi, ta được bảng số liệu hình chữ nhật sau.

$$
\left[ \begin{array}{ccccccc}
2 & 3 & 2 & 4 & 1 & 4 & 2\\
0 & 3 & 1 & 4 & 3 & 2 & 2\\
4 & 1 & 3 & 1 & 0 & 0 & 2
\end{array} \right].
$$

Nếu có thêm bảng của tuần sau, ta cộng các ô tương ứng để biết tổng số giờ học trong hai tuần. Nếu tính thời lượng theo đơn vị nửa giờ, ta nhân mỗi ô với $2$. Với cả hai phép tính, chỉ cần giữ đúng vị trí các số, không cần viết lại tên môn hay tên ngày.

Ta cũng có thể gán cho mỗi ngày một trọng số để một số ngày được tính nhiều hơn các ngày khác. Trên từng hàng, ta nhân số giờ với trọng số của ngày tương ứng rồi cộng các tích lại. Phép tính này sẽ dẫn đến phép nhân ma trận.

## Ma trận là gì

**Định nghĩa 1.** Một **ma trận** (*matrix*) là một bảng chữ nhật gồm các số. Mỗi số trong bảng gọi là một **phần tử** của ma trận.

Bảng giờ học có ba hàng và bảy cột, nên ta nói nó có **kích thước** $3\times7$, hay còn gọi là **cỡ** $3\times7$. Khi ghi kích thước ma trận, số hàng đứng trước số cột.

Nếu bảng chỉ có một hàng, ta gọi nó là **vector hàng** (*row vector*). Nếu chỉ có một cột, ta gọi nó là **vector cột** (*column vector*). Hàng Toán trong bảng giờ học là một vector hàng gồm bảy số.

Ma trận cỡ $1\times1$ có cả một hàng lẫn một cột, nên cũng có thể xem là vector hàng hoặc vector cột. Vì bảng chỉ còn một số, người ta thường bỏ ngoặc, viết $[4]$ thành $4$. Ngữ cảnh cho biết $4$ đang chỉ một số hay một ma trận.

Trong bài, ta dùng chữ hoa để kí hiệu ma trận và chữ thường để kí hiệu số. Vector được viết bằng chữ thường in đậm, như $\mathbf{x}$.

Vector cột chiếm nhiều dòng. Để viết gọn trong một dòng chữ, ta liệt kê các phần tử theo hàng rồi thêm chữ $T$ ở phía trên bên phải. Chẳng hạn, $(1,2)^T$ là vector cột $\left(\begin{array}{r}1\\2\end{array}\right)$. Chữ $T$ ở đây có nghĩa là đổi hàng thành cột. Đến mục *Ma trận chuyển vị*, ta sẽ dùng chính phép đổi này cho các ma trận.

Để phân biệt với ma trận và vector, các số thông thường được gọi là **số vô hướng** (*scalar*). Nếu không nói gì thêm, ta hiểu mọi số vô hướng và mọi phần tử của ma trận đều là số thực.

Ta kí hiệu phần tử ở hàng $i$, cột $j$ của ma trận $A$ là $a_{ij}$. Ở kì một, kí hiệu này chỉ hệ số của ẩn thứ $j$ trong phương trình thứ $i$. Cách đánh số vẫn vậy, nhưng bây giờ ta dùng nó để chỉ vị trí của một phần tử trong bảng.

Nếu bảng có $m$ hàng, $n$ cột, ta viết

$$
A=\left[ \begin{array}{cccc}
a_{11} & a_{12} & \cdots & a_{1n}\\
a_{21} & a_{22} & \cdots & a_{2n}\\
\vdots & \vdots & & \vdots\\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{array} \right].
$$

Nếu không cần chép hết các phần tử, ta viết gọn $A=[a_{ij}]$. Cách viết $(A)_{ij}=a_{ij}$ cũng chỉ phần tử ở vị trí đó.

Ma trận có $n$ hàng và $n$ cột — tức số hàng bằng số cột — gọi là **ma trận vuông** **cấp** $n$, với cỡ $n\times n$. Các phần tử $a_{11},a_{22},\ldots,a_{nn}$ nằm trên **đường chéo chính**, chạy từ góc trên bên trái xuống góc dưới bên phải.

> **Ghi chú lịch sử.** Chữ "ma trận" do nhà toán học người Anh James Joseph Sylvester đặt ra năm 1850, trong bài *On a New Class of Theorems*. Trước đó, những bảng số kiểu này thường chỉ được xem như bảng hệ số để tính toán, chưa phải một đối tượng được nghiên cứu riêng.
>
> ![Chân dung James Joseph Sylvester](/images/ma-tran-va-phep-toan/sylvester.jpg)
>
> *Ảnh chụp thế kỷ 19 của James Joseph Sylvester, ảnh từ Wikimedia Commons.*
>
> Sylvester là người Do Thái. Ở Anh thế kỷ 19, sinh viên muốn nhận bằng đại học tại Oxford hay Cambridge phải kí vào 39 Tín điều của Giáo hội Anh (*Thirty-Nine Articles*). Sylvester từ chối kí. Ông đỗ kì Tripos ở Cambridge năm 1837 nhưng không nhận được bằng. Bốn năm sau, năm 1841, ông lấy bằng B.A. và M.A. tại Trinity College Dublin, nhờ một đạo luật vốn dành cho người Công giáo, nhưng cũng mở đường vào đại học cho người Do Thái.
>
> Sylvester học luật và được công nhận hành nghề luật sư tại Inner Temple năm 1850. Trong thời gian đó, ông cùng Arthur Cayley bắt đầu nghiên cứu ma trận. Hai người gặp nhau tại hội luật sư Lincoln's Inn ở London và thường bàn toán ngoài giờ làm việc.
>
> Cayley được nhận vào đoàn luật sư năm 1849. Ông hành nghề suốt mười bốn năm, đồng thời công bố khoảng 250 công trình toán học.
>
> ![Chân dung Arthur Cayley](/images/ma-tran-va-phep-toan/cayley.jpg)
>
> *Tranh vẽ Arthur Cayley, trước năm 1883, của Herbert Rose Barraud, ảnh từ Wikimedia Commons.*
>
> Theo J. J. O'Connor và E. F. Robertson, "James Joseph Sylvester" và "Arthur Cayley", *MacTutor History of Mathematics Archive*, Đại học St Andrews.

## Cộng, trừ hai ma trận và nhân ma trận với một số

**Định nghĩa 2.** Hai ma trận được gọi là **bằng nhau** nếu chúng cùng kích thước và các phần tử ở cùng vị trí bằng nhau.

Xét

$$
A=\left[ \begin{array}{cc} 2 & 1\\ 3 & x \end{array} \right],\qquad
B=\left[ \begin{array}{cc} 2 & 1\\ 3 & 5 \end{array} \right],\qquad
C=\left[ \begin{array}{ccc} 2 & 1 & 0\\ 3 & 4 & 0 \end{array} \right].
$$

Khi $x=5$, ta có $A=B$. Nếu $x\neq5$, ô hàng hai, cột hai của hai ma trận khác nhau. Còn $A$ và $C$ không thể bằng nhau, vì một ma trận có kích thước $2\times2$, ma trận kia có kích thước $2\times3$.

Với bảng giờ học, muốn cộng hai tuần thì ta cộng số giờ của cùng một môn, cùng một ngày. Chẳng hạn, ô thứ hai trên hàng Toán của tuần này phải cộng với ô thứ hai trên hàng Toán của tuần sau. Phép cộng ma trận cũng làm như vậy.

**Định nghĩa 3.** Nếu $A$ và $B$ cùng kích thước, thì $A+B$ là ma trận thu được bằng cách cộng từng cặp phần tử tương ứng, tức $(A+B)_{ij}=a_{ij}+b_{ij}$. Tương tự, $A-B$ là ma trận thu được bằng cách lấy mỗi phần tử của $A$ trừ đi phần tử tương ứng của $B$, tức $(A-B)_{ij}=a_{ij}-b_{ij}$. Hai ma trận khác kích thước không cộng hay trừ được.

Với

$$
A=\left[ \begin{array}{rrr} 2 & 1 & 3\\ -1 & 2 & 4 \end{array} \right],\qquad
B=\left[ \begin{array}{rrr} 1 & 2 & 0\\ 3 & -1 & 5 \end{array} \right],
$$

ta được

$$
A+B=\left[ \begin{array}{rrr} 3 & 3 & 3\\ 2 & 1 & 9 \end{array} \right],\qquad
A-B=\left[ \begin{array}{rrr} 1 & -1 & 3\\ -4 & 3 & -1 \end{array} \right].
$$

Lưu ý rằng chỉ có cùng tổng số ô là chưa đủ: hai ma trận phải có cùng số hàng và cùng số cột để mọi ô ở vị trí $(i,j)$ của $A$ đều ghép được với một ô cùng vị trí $(i,j)$ của $B$. Chẳng hạn, bảng $2\times3$ và bảng $2\times2$ không cộng được vì cột thứ ba của bảng đầu không có cặp. Ngay cả bảng $2\times3$ và bảng $3\times2$ — đều có sáu ô — cũng không cộng được, vì vị trí $(1,3)$ chỉ có ở bảng đầu còn $(3,1)$ chỉ có ở bảng sau.

Nhân ma trận với một số — gọi là **phép nhân với số vô hướng** (*scalar multiplication*) — cũng làm trên từng ô. Với số $c$, ta nhân mỗi phần tử của $A$ với $c$ để được $cA$. Ma trận ấy gọi là một **bội vô hướng** của $A$. Số hàng và số cột vẫn giữ nguyên. Trong bảng giờ học, đổi đơn vị từ giờ sang nửa giờ là nhân cả bảng với $2$.

Ta thường viết $-A$ thay cho $(-1)A$. Chẳng hạn, với $A$ như trên,

$$
-A=\left[ \begin{array}{rrr} -2 & -1 & -3\\ 1 & -2 & -4 \end{array} \right],\qquad
-2A=\left[ \begin{array}{rrr} -4 & -2 & -6\\ 2 & -4 & -8 \end{array} \right].
$$

## Nhân ma trận

Phép cộng làm theo từng ô, nên ta dễ nghĩ phép nhân cũng làm như thế. Nhân các ô tương ứng là một phép tính có tên riêng, gọi là tích Hadamard, và cũng đòi hỏi hai ma trận cùng cỡ. Bây giờ xét hai ma trận sau:

$$
A=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right],\qquad
B=\left[ \begin{array}{rrrr} 4 & 1 & 4 & 3\\ 0 & -1 & 3 & 1\\ 2 & 7 & 5 & 2 \end{array} \right].
$$

Ma trận $A$ có cỡ $2\times3$, còn $B$ có cỡ $3\times4$: hai ma trận khác nhau cả số hàng ($2$ so với $3$) lẫn số cột ($3$ so với $4$). Ta không thể ghép từng cặp ô tương ứng để nhân hai bảng này theo cách vừa nói.

Trong bảng giờ học, ta còn có phép lấy tổng có trọng số: nhân từng số trên một hàng với trọng số tương ứng, rồi cộng lại. Khi thay giá trị của các ẩn vào vế trái một phương trình, ta cũng làm những phép tính ấy. Có thể dùng điều đã học về hệ phương trình để hiểu cách nhân này.

Ở kì 1, ta đã viết hệ tuyến tính tổng quát dưới dạng

$$
\begin{cases}
a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1,\\
a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=b_2,\\
\vdots\\
a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n=b_m.
\end{cases}
$$

Mỗi dòng có vế trái

$$
L_i(\mathbf{x})=a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n.
$$

Kì 1 đã dùng hàm $L$ để viết phương trình $ax+by=c$ thành $L(x,y)=c$. Ở đây ta làm tương tự với $n$ ẩn. Chỉ số $i$ cho biết vế trái ấy thuộc phương trình nào trong hệ.

Cho vector $\mathbf{x}=(x_1,\ldots,x_n)^T$, ta cần thay cùng một bộ số vào tất cả các phương trình để tính $m$ giá trị

$$
L_1(\mathbf{x}),\ L_2(\mathbf{x}),\ \ldots,\ L_m(\mathbf{x}).
$$

Lấy hàng thứ nhất của bảng hệ số nhân với các ẩn tương ứng rồi cộng lại, ta được $L_1(\mathbf{x})$. Làm như vậy với hàng thứ hai, ta được $L_2(\mathbf{x})$. Với hàng thứ $i$, phép tính là

$$
L_i(\mathbf{x})=a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n=
\sum_{j=1}^{n}a_{ij}x_j. \tag{1}
$$

Ở đây kí hiệu $\sum_{j=1}^{n}$ (chữ cái Hy Lạp sigma viết hoa) là cách viết gọn cho phép cộng các số hạng khi chỉ số $j$ chạy từ $1$ đến $n$.

Ta xếp $n$ ẩn thành một vector cột và $m$ giá trị vế trái $L_i(\mathbf{x})$ thành một vector cột. Cách tính vector gồm $m$ giá trị đó được viết thành phép nhân ma trận hệ số với vector ẩn:

$$
\left[ \begin{array}{cccc}
a_{11} & a_{12} & \cdots & a_{1n}\\
a_{21} & a_{22} & \cdots & a_{2n}\\
\vdots & \vdots & & \vdots\\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{array} \right]
\left( \begin{array}{c} x_1\\ x_2\\ \vdots\\ x_n \end{array} \right)
=
\left( \begin{array}{c}
L_1(\mathbf{x})\\ L_2(\mathbf{x})\\ \vdots\\ L_m(\mathbf{x})
\end{array} \right).
$$

Gọi ma trận hệ số là $A$ và vector các vế phải là $\mathbf{b}$, ta viết cả hệ thành $A\mathbf{x}=\mathbf{b}$. Mỗi hàng của $A$ dùng để tính vế trái của một phương trình.

**Định nghĩa 4.** Cho $A$ cỡ $m\times r$ và $B$ cỡ $r\times n$. Tích $AB$ là ma trận cỡ $m\times n$ mà phần tử ở hàng $i$, cột $j$ là

$$
(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{ir}b_{rj}
=\sum_{k=1}^{r}a_{ik}b_{kj}. \tag{2}
$$

Để tính một ô của tích, ta ghép hàng thứ $i$ của $A$ với cột thứ $j$ của $B$. Nhân các cặp phần tử tương ứng rồi cộng các tích lại.

Hình dưới vẽ phép ghép ấy. Hàng $i$ của $A$ và cột $j$ của $B$ được tô màu, rồi hai dãy số ấy ghép với nhau theo từng chỉ số $k$. Ô $(i,j)$ của $AB$ là tổng của các tích thu được.

![Nhân hàng với cột](/images/ma-tran-va-phep-toan/nhan-hang-cot.svg)

Với hai ma trận vừa xét,

$$
(AB)_{23}=(2)(4)+(6)(3)+(0)(5)=26,
$$

vì ở đây hàng thứ hai của $A$ là $(2,6,0)$, còn cột thứ ba của $B$ là $(4,3,5)^T$.

Tính cả tám ô, ta được

$$
\begin{aligned}
(AB)_{11}&=(1)(4)+(2)(0)+(4)(2)=12, &
(AB)_{12}&=(1)(1)+(2)(-1)+(4)(7)=27,\\
(AB)_{13}&=(1)(4)+(2)(3)+(4)(5)=30, &
(AB)_{14}&=(1)(3)+(2)(1)+(4)(2)=13,\\
(AB)_{21}&=(2)(4)+(6)(0)+(0)(2)=8, &
(AB)_{22}&=(2)(1)+(6)(-1)+(0)(7)=-4,\\
(AB)_{23}&=26, &
(AB)_{24}&=(2)(3)+(6)(1)+(0)(2)=12.
\end{aligned}
$$

Vậy

$$
AB=\left[ \begin{array}{rrrr} 12 & 27 & 30 & 13\\ 8 & -4 & 26 & 12 \end{array} \right].
$$

Trong ví dụ trên, mỗi hàng của $A$ có ba số và mỗi cột của $B$ cũng có ba số, nên ghép được thành ba cặp. Công thức (2) đòi hỏi các cặp tương ứng như vậy. Do đó, số cột của $A$ phải bằng số hàng của $B$:

$$
(m\times r)\cdot(r\times n)=(m\times n). \tag{3}
$$

Kết quả $AB$ có một hàng ứng với mỗi hàng của $A$, và một cột ứng với mỗi cột của $B$.

Cho $A$, $B$, $C$ lần lượt có cỡ $3\times4$, $4\times7$, $7\times3$. Khi đó $AB$ có cỡ $3\times7$, $BC$ có cỡ $4\times3$, $CA$ có cỡ $7\times4$, còn $AC$, $CB$ và $BA$ đều không xác định.

Ngay cả khi cả $AB$ và $BA$ đều xác định, chúng không nhất thiết bằng nhau. Chẳng hạn,

$$
A=\left[ \begin{array}{rr} -1 & 0\\ 2 & 3 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 1 & 2\\ 3 & 0 \end{array} \right],
$$

$$
AB=\left[ \begin{array}{rr} -1 & -2\\ 11 & 4 \end{array} \right],\qquad
BA=\left[ \begin{array}{rr} 3 & 6\\ -3 & 0 \end{array} \right].
$$

Cả hai tích có cỡ $2\times2$, nhưng $AB\neq BA$. Phép nhân ma trận không giao hoán. Với số thực, ta có thể đổi chỗ hai thừa số mà giữ nguyên tích. Với ma trận, thứ tự nhân rất quan trọng.

## Ba cách nhìn cùng một tích

Công thức (2) cho phép tính từng ô của tích. Ta còn có thể tính theo cả hàng hoặc cả cột. Ở kì 2, các cột chốt giúp xác định những ẩn chính. Khi xét một ma trận mới, việc nhìn cả cột cũng có ích như vậy.

**Cách theo cột.** Ghi $\mathbf{b}_j$ là cột thứ $j$ của $B$. Khi đó

$$
AB=A[\,\mathbf{b}_1\ \mathbf{b}_2\ \cdots\ \mathbf{b}_n\,]
=[\,A\mathbf{b}_1\ A\mathbf{b}_2\ \cdots\ A\mathbf{b}_n\,]. \tag{4}
$$

Ta chứng minh đẳng thức này bằng cách so từng cột. Theo (2), phần tử thứ $i$ của cột thứ $j$ trong $AB$ là

$$
(AB)_{ij}=\sum_{k=1}^{r}a_{ik}b_{kj}.
$$

Nhắc lại công thức (1), cho ma trận $A$ cỡ $m\times r$ và vector $\mathbf{x}=(x_1,\ldots,x_r)^T$. Phần tử thứ $i$ của $A\mathbf{x}$ là

$$
(A\mathbf{x})_i=a_{i1}x_1+a_{i2}x_2+\cdots+a_{ir}x_r=\sum_{k=1}^{r}a_{ik}x_k.
$$

Ở kì 1, công thức ấy viết cho hệ $m$ phương trình $n$ ẩn, nên tổng chạy đến $n$ và chỉ số tổng đặt tên là $j$. Ở đây vector $\mathbf{b}_j$ có $r$ thành phần, nên tổng chạy đến $r$; và vì ta đã dùng $j$ cho cột đang xét, chỉ số tổng đổi tên thành $k$.

Bây giờ cho $\mathbf{x}=\mathbf{b}_j$. Cột thứ $j$ của $B$ có thành phần thứ $k$ là $b_{kj}$, nên $x_k=(\mathbf{b}_j)_k=b_{kj}$. Thay vào công thức trên, ta được

$$
(A\mathbf{b}_j)_i=\sum_{k=1}^{r}a_{ik}(\mathbf{b}_j)_k=\sum_{k=1}^{r}a_{ik}b_{kj}.
$$

Vậy phần tử thứ $i$ của $A\mathbf{b}_j$ bằng phần tử thứ $i$ của cột thứ $j$ trong $AB$. Vì hai số bằng nhau với mọi $i$, cột thứ $j$ của $AB$ chính là $A\mathbf{b}_j$. Điều này đúng với mỗi $j$, nên các cột của $AB$ lần lượt là $A\mathbf{b}_1,\ldots,A\mathbf{b}_n$.

**Cách theo hàng.** Ghi $\mathbf{r}_i$ là hàng thứ $i$ của $A$. Ta cũng có thể lấy từng hàng của $A$ nhân với $B$ để được hàng tương ứng của $AB$:

$$
AB=\left[\begin{array}{c}
\mathbf{r}_1 B\\
\mathbf{r}_2 B\\
\vdots\\
\mathbf{r}_m B
\end{array}\right].
$$

Muốn nhân một vector hàng với ma trận, ta ghép hàng ấy với từng cột của $B$ rồi tính như trước. Phần tử thứ $j$ của $\mathbf{r}_i B$ là tích của hàng $i$ của $A$ với cột thứ $j$ của $B$, tức $\sum_{k=1}^{r}a_{ik}b_{kj}$, chính là $(AB)_{ij}$.

Dù lấy theo cột hay theo hàng, ô $(i,j)$ vẫn là

$$
\sum_{k=1}^{r}a_{ik}b_{kj}.
$$

**Khai triển cột và hàng.** Viết $A$ thành $r$ vector cột $\mathbf{c}_1,\ldots,\mathbf{c}_r$, và $B$ thành $r$ vector hàng $\mathbf{d}_1,\ldots,\mathbf{d}_r$ (chữ $\mathbf{c}$ là cột, chữ $\mathbf{d}$ là dòng). Khi đó

$$
AB=\mathbf{c}_1\mathbf{d}_1+\mathbf{c}_2\mathbf{d}_2+\cdots+\mathbf{c}_r\mathbf{d}_r. \tag{5}
$$

Vế phải của (5) nhân một vector cột với một vector hàng. Vì một vector cột $m$ phần tử chính là ma trận cỡ $m\times 1$, còn một vector hàng $n$ phần tử là ma trận cỡ $1\times n$, Định nghĩa 4 (với $r=1$) đã xác định sẵn tích ấy: đó là một ma trận cỡ $m\times n$ mà ô ở hàng $i$, cột $j$ bằng tích của phần tử thứ $i$ trong cột với phần tử thứ $j$ trong hàng:

$$
\left(\begin{array}{r}u\\v\end{array}\right)(p,q,s)
=\left[\begin{array}{rrr}up&uq&us\\vp&vq&vs\end{array}\right].
$$

Tích này gọi là **tích ngoài** (*outer product*). Đọc theo hàng thì số $u$ nhân với cả hàng $(p,q,s)$ cho hàng thứ nhất, còn số $v$ nhân với cả hàng ấy cho hàng thứ hai. Cũng có thể đọc theo ô: ô ở hàng $i$, cột $j$ là tích của số thứ $i$ trong cột với số thứ $j$ trong hàng — chẳng hạn ô hàng hai, cột một là $vp$.

Bây giờ áp vào $\mathbf{c}_k\mathbf{d}_k$. Ma trận $A$ cỡ $m\times r$, nên cột $\mathbf{c}_k$ có $m$ thành phần. Ma trận $B$ cỡ $r\times n$, nên hàng $\mathbf{d}_k$ có $n$ thành phần. Nhân một cột $m$ thành phần với một hàng $n$ thành phần cho một ma trận cỡ $m\times n$, và ô ở hàng $i$, cột $j$ của nó là tích của thành phần thứ $i$ trong $\mathbf{c}_k$ với thành phần thứ $j$ trong $\mathbf{d}_k$:

$$
(\mathbf{c}_k\mathbf{d}_k)_{ij}=(\mathbf{c}_k)_i\,(\mathbf{d}_k)_j.
$$

Vế phải của (5) là tổng của $r$ ma trận như thế. Ô ở hàng $i$, cột $j$ của một tổng là tổng các ô cùng vị trí của các số hạng, nên

$$
\left(\sum_{k=1}^{r}\mathbf{c}_k\mathbf{d}_k\right)_{ij}
=\sum_{k=1}^{r}(\mathbf{c}_k)_i\,(\mathbf{d}_k)_j.
$$

Bây giờ thay hai thừa số bằng các phần tử của $A$ và $B$. Vector $\mathbf{c}_k$ là cột thứ $k$ của $A$, mà cột thứ $k$ gồm $a_{1k},a_{2k},\ldots,a_{mk}$, nên thành phần thứ $i$ của nó là $(\mathbf{c}_k)_i=a_{ik}$. Vector $\mathbf{d}_k$ là hàng thứ $k$ của $B$, mà hàng thứ $k$ gồm $b_{k1},b_{k2},\ldots,b_{kn}$, nên thành phần thứ $j$ của nó là $(\mathbf{d}_k)_j=b_{kj}$. Thay vào,

$$
(\mathbf{c}_k)_i\,(\mathbf{d}_k)_j=a_{ik}b_{kj}.
$$

Vậy ô ở hàng $i$, cột $j$ của vế phải bằng

$$
\sum_{k=1}^{r}a_{ik}b_{kj},
$$

chính là $(AB)_{ij}$ theo (2). Hai ma trận cùng cỡ $m\times n$ và có mọi ô tương ứng bằng nhau, nên

$$
AB=\mathbf{c}_1\mathbf{d}_1+\mathbf{c}_2\mathbf{d}_2+\cdots+\mathbf{c}_r\mathbf{d}_r.
$$

Với

$$
A=\left[ \begin{array}{rr} 1 & 3\\ 2 & -1 \end{array} \right],\qquad
B=\left[ \begin{array}{rrr} 2 & 0 & 4\\ -3 & 5 & 1 \end{array} \right],
$$

ta có

$$
\begin{aligned}
AB
&= \left( \begin{array}{c} 1\\ 2 \end{array} \right)(2,0,4)
+ \left( \begin{array}{c} 3\\ -1 \end{array} \right)(-3,5,1) \\
&= \left[ \begin{array}{rrr} 2 & 0 & 4\\ 4 & 0 & 8 \end{array} \right]
+ \left[ \begin{array}{rrr} -9 & 15 & 3\\ 3 & -5 & -1 \end{array} \right]
= \left[ \begin{array}{rrr} -7 & 15 & 7\\ 7 & -5 & 7 \end{array} \right].
\end{aligned}
$$

Hình dưới vẽ một số hạng của tổng ấy. Cột $k$ của $A$ và hàng $k$ của $B$ nhân với nhau thành một ma trận cỡ $m\times n$, và ô $(i,j)$ của nó là tích $a_{ik}b_{kj}$. Cộng $r$ ma trận như vậy, theo $k$ từ $1$ đến $r$, ta được $AB$.

![Khai triển cột và hàng](/images/ma-tran-va-phep-toan/khai-trien-cot-hang.svg)

> **Ghi chú lịch sử.** Nhiều sách giáo trình ghi công cho nhà toán học Đức Gotthold Eisenstein, cho rằng ông nghĩ ra cách kí hiệu kiểu ma trận khoảng năm 1844 để biểu diễn gọn phép thế tuyến tính. Dù trang tiểu sử của Eisenstein trên MacTutor tập trung vào những đóng góp khác — như lý thuyết các dạng hai và ba biến (*binary and ternary forms*), các định luật tương hỗ bậc cao hơn và hàm elliptic — nên không nhắc tới ma trận, bài chuyên đề *Matrices and determinants* trên chính MacTutor ghi nhận rõ Eisenstein (1844) đã kí hiệu một phép thế tuyến tính bằng một chữ cái duy nhất và chỉ ra cách cộng, nhân chúng như số (kèm lưu ý phép nhân không giao hoán). Sau nhiều năm sức khỏe suy kiệt, Eisenstein qua đời vì lao phổi vào tháng 10 năm 1852 khi mới 29 tuổi.
>
> ![Chân dung Gotthold Eisenstein](/images/ma-tran-va-phep-toan/eisenstein.jpg)
>
> *Bản in Gotthold Eisenstein khoảng năm 1850, tác giả không rõ, ảnh từ Wikimedia Commons.*
>
> Công trình đặt nền móng có tài liệu đầy đủ là của Cayley. Bài giới thiệu đầu tiên của ông về ma trận ra năm 1855, viết bằng tiếng Pháp và đăng trên một tạp chí Đức, trong đó ông phác thảo ngắn gọn cả ý tưởng ma trận nghịch đảo lẫn phép nhân (mà ông gọi là "compounding", tức hợp thành). Đến công trình nổi tiếng năm 1858, *A Memoir on the Theory of Matrices*, ông trình bày đầy đủ hơn nhiều các tính chất đại số cơ bản và bàn sâu về ma trận nghịch đảo (ông gọi là ma trận *reciprocal*), bao gồm cách xây dựng qua định thức.
>
> Theo J. J. O'Connor và E. F. Robertson, "Arthur Cayley", "Gotthold Eisenstein", và "Matrices and determinants", *MacTutor History of Mathematics Archive*, Đại học St Andrews; R. W. Feldmann Jr., "Arthur Cayley, founder of matrix theory", *The Mathematics Teacher* 55(6), 1962.

## Mỗi cột của tích được ghép từ các cột của ma trận đầu

Ở công thức (4), ta đã thấy cột thứ $j$ của $AB$ bằng $A\mathbf{b}_j$. Bây giờ ta nhìn sâu hơn vào bên trong $A\mathbf{b}_j$ để xem $A$ tác động lên một vector cột $\mathbf{w}$ như thế nào — một góc nhìn sẽ còn dùng nhiều ở các kì sau.

Muốn nhìn theo cột, trước hết cần một quan sát về phép nhân ma trận với vector. Viết các cột của $A$ là $\mathbf{a}_1,\ldots,\mathbf{a}_r$, và lấy một vector bất kì $\mathbf{w}=(w_1,\ldots,w_r)^T$. Khi đó

$$
A\mathbf{w}=w_1\mathbf{a}_1+w_2\mathbf{a}_2+\cdots+w_r\mathbf{a}_r. \tag{6}
$$

Ta chứng minh đẳng thức này bằng cách so phần tử thứ $i$ của hai vế. Theo (1), vế trái có phần tử thứ $i$ là

$$
\sum_{k=1}^{r}a_{ik}w_k.
$$

Cột $\mathbf{a}_k$ có phần tử thứ $i$ là $a_{ik}$, nên vế phải có phần tử thứ $i$ là

$$
\sum_{k=1}^{r}w_k a_{ik}.
$$

Hai tổng chỉ khác thứ tự hai thừa số trong mỗi số hạng, nên bằng nhau. Vậy hai vế bằng nhau ở mọi vị trí, tức hai vector bằng nhau.

Bây giờ lấy $\mathbf{w}$ là cột thứ $j$ của $B$. Cột ấy có $r$ phần tử,

$$
\mathbf{b}_j=
\left( \begin{array}{c} b_{1j}\\ b_{2j}\\ \vdots\\ b_{rj} \end{array} \right),
$$

nên $w_1=b_{1j},w_2=b_{2j},\ldots,w_r=b_{rj}$. Thay vào (6),

$$
A\mathbf{b}_j=b_{1j}\mathbf{a}_1+b_{2j}\mathbf{a}_2+\cdots+b_{rj}\mathbf{a}_r.
$$

Cho các vector $\mathbf{a}_1,\ldots,\mathbf{a}_r$ cùng cỡ và các số $c_1,\ldots,c_r$; khi đó vector

$$
c_1\mathbf{a}_1+c_2\mathbf{a}_2+\cdots+c_r\mathbf{a}_r
$$

gọi là một **tổ hợp tuyến tính** (*linear combination*) của $\mathbf{a}_1,\ldots,\mathbf{a}_r$, còn $c_1,\ldots,c_r$ là các **hệ số** của tổ hợp.

**Định lý 1.** Cho $A$ cỡ $m\times r$ và $B$ cỡ $r\times n$. Cột thứ $j$ của $AB$ là một tổ hợp tuyến tính của các cột của $A$, với hệ số là các phần tử trong cột thứ $j$ của $B$.

*Chứng minh.* Theo (4), cột thứ $j$ của $AB$ là $A\mathbf{b}_j$. Thay $\mathbf{w}=\mathbf{b}_j$ vào (6), ta được $A\mathbf{b}_j=b_{1j}\mathbf{a}_1+b_{2j}\mathbf{a}_2+\cdots+b_{rj}\mathbf{a}_r$, tức một tổ hợp tuyến tính của các cột của $A$ với hệ số $b_{1j},b_{2j},\ldots,b_{rj}$ lấy từ cột thứ $j$ của $B$. $\square$

Kiểm lại bằng ví dụ ở mục nhân ma trận, trong đó $A=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]$. Ba cột của $A$ là $(1,2)^T$, $(2,6)^T$, $(4,0)^T$, và cột thứ ba của $B$ là $(4,3,5)^T$. Theo Định lý 1, cột thứ ba của $AB$ phải là

$$
4\left(\begin{array}{r}1\\2\end{array}\right)
+3\left(\begin{array}{r}2\\6\end{array}\right)
+5\left(\begin{array}{r}4\\0\end{array}\right)
=\left(\begin{array}{r}4+6+20\\8+18+0\end{array}\right)
=\left(\begin{array}{r}30\\26\end{array}\right),
$$

trùng khớp với cột thứ ba của $AB$ đã tính trước đó.

Nếu cột thứ $j$ của $B$ toàn số $0$, mọi hệ số dùng để nhân các cột của $A$ trong (6) đều bằng $0$. Cột thứ $j$ của $AB$ vì thế cũng toàn số $0$.

Nhận xét thêm. Tổ hợp tuyến tính có thể cho ra **vector không** $\mathbf{0}$ (vector có mọi thành phần đều bằng $0$) dù các hệ số không toàn bằng $0$. Chẳng hạn, $1\cdot(1,2)^T-2\cdot(\tfrac12,1)^T=\mathbf{0}$. Khi đó ta nói các vector ấy **phụ thuộc tuyến tính** (*linearly dependent*). Cụ thể, $\mathbf{b}_1,\ldots,\mathbf{b}_n$ phụ thuộc tuyến tính nếu có các số $\lambda_1,\ldots,\lambda_n$, không toàn bằng $0$, sao cho

$$
\lambda_1\mathbf{b}_1+\cdots+\lambda_n\mathbf{b}_n=\mathbf{0}.
$$

Nếu các cột của $B$ phụ thuộc tuyến tính, thì các cột của $AB$ cũng phụ thuộc tuyến tính. Thật vậy, lấy những số $\lambda_1,\ldots,\lambda_n$ ấy rồi nhân cả hai vế với $A$:

$$
A(\lambda_1\mathbf{b}_1+\cdots+\lambda_n\mathbf{b}_n)=A\mathbf{0}.
$$

Muốn đưa các hệ số ra ngoài ở vế trái, ta cần hai tính chất của phép nhân với $A$ — chính là phiên bản ma trận của hai tính chất $L(\vec{u}+\vec{v})=L(\vec{u})+L(\vec{v})$ và $L(k\vec{u})=kL(\vec{u})$ cho hàm tuyến tính ở kì 1.

Tính chất thứ nhất là $A(\mathbf{u}+\mathbf{v})=A\mathbf{u}+A\mathbf{v}$, với $\mathbf{u}$ và $\mathbf{v}$ là hai vector cùng cỡ $r$. Trước hết, $\mathbf{u}+\mathbf{v}$ là vector có thành phần thứ $k$ bằng $u_k+v_k$, vì cộng hai vector là cộng từng thành phần. Bây giờ áp công thức (1) cho vector $\mathbf{x}=\mathbf{u}+\mathbf{v}$. Phần tử thứ $i$ của $A\mathbf{x}$ là $\sum_{k=1}^{r} a_{ik}x_k$, mà ở đây $x_k=u_k+v_k$, nên phần tử thứ $i$ của $A(\mathbf{u}+\mathbf{v})$ là

$$
\sum_{k=1}^{r}a_{ik}(u_k+v_k).
$$

Phá ngoặc trong từng số hạng rồi tách tổng làm hai:

$$
\sum_{k=1}^{r}a_{ik}u_k+\sum_{k=1}^{r}a_{ik}v_k.
$$

Theo (1), tổng thứ nhất là phần tử thứ $i$ của $A\mathbf{u}$, tổng thứ hai là phần tử thứ $i$ của $A\mathbf{v}$. Vậy phần tử thứ $i$ của $A(\mathbf{u}+\mathbf{v})$ bằng phần tử thứ $i$ của $A\mathbf{u}+A\mathbf{v}$ với mọi $i$, nên hai vector bằng nhau.

Tính chất thứ hai là $A(c\mathbf{u})=cA\mathbf{u}$, với $c$ là một số vô hướng. Cũng theo (1), phần tử thứ $i$ của $A(c\mathbf{u})$ là

$$
\sum_{k=1}^{r}a_{ik}(cu_k)=c\sum_{k=1}^{r}a_{ik}u_k,
$$

vì $c$ giống nhau ở mọi số hạng nên đưa ra ngoài được. Đó là $c$ lần phần tử thứ $i$ của $A\mathbf{u}$.

Áp dụng tính chất thứ nhất liên tiếp cho $n$ số hạng để tách $A$ qua phép cộng, rồi áp dụng tính chất thứ hai cho từng số hạng để đưa $\lambda_1,\ldots,\lambda_n$ ra ngoài:

$$
\begin{aligned}
A(\lambda_1\mathbf{b}_1+\cdots+\lambda_n\mathbf{b}_n)
&= A(\lambda_1\mathbf{b}_1)+\cdots+A(\lambda_n\mathbf{b}_n) \\
&= \lambda_1A\mathbf{b}_1+\cdots+\lambda_nA\mathbf{b}_n.
\end{aligned}
$$

Còn $A\mathbf{0}$ bằng $\mathbf{0}$, vì thành phần thứ $i$ của nó là $\sum_{k=1}^{r} a_{ik}\cdot 0=0$. Ghép hai vế lại,

$$
\lambda_1A\mathbf{b}_1+\cdots+\lambda_nA\mathbf{b}_n=\mathbf{0}.
$$

Vì $A\mathbf{b}_j$ là cột thứ $j$ của $AB$ theo (4), các cột của $AB$ phụ thuộc tuyến tính.

Nói gọn lại, một quan hệ phụ thuộc tuyến tính giữa các cột của $B$ vẫn còn nguyên khi ta nhân $B$ với $A$ ở bên trái.

## Hệ phương trình dưới dạng ma trận

Áp dụng cách viết vừa học cho bài toán bó lúa ở kì 1:

$$
\begin{cases}
3x+2y+z=39,\\
2x+3y+z=34,\\
x+2y+3z=26.
\end{cases}
$$

Ta gọi bảng hệ số là $A$, xếp các ẩn thành vector $\mathbf{x}$ và các số ở vế phải thành vector $\mathbf{b}$:

$$
\underbrace{\left[ \begin{array}{rrr} 3 & 2 & 1\\ 2 & 3 & 1\\ 1 & 2 & 3 \end{array} \right]}_{A}
\underbrace{\left( \begin{array}{c} x\\ y\\ z \end{array} \right)}_{\mathbf{x}}
=
\underbrace{\left( \begin{array}{c} 39\\ 34\\ 26 \end{array} \right)}_{\mathbf{b}}.
$$

Vế trái khai triển thành

$$
\left[ \begin{array}{rrr} 3 & 2 & 1\\ 2 & 3 & 1\\ 1 & 2 & 3 \end{array} \right]
\left( \begin{array}{c} x\\ y\\ z \end{array} \right)
=
\left( \begin{array}{c}
3x+2y+z\\ 2x+3y+z\\ x+2y+3z
\end{array} \right).
$$

Thay $\mathbf{x}=(1,2,3)^T$, ta được ba vế trái là $10$, $11$, và $14$. Vì kết quả này khác $(39,34,26)^T$, vector $(1,2,3)^T$ không phải nghiệm của hệ.

Ở kì 1, phép khử đã cho $x=\frac{37}{4}$, $y=\frac{17}{4}$, $z=\frac{11}{4}$. Ta dùng phép nhân ma trận để kiểm tra lại đáp số ấy:

$$
\left[ \begin{array}{rrr} 3 & 2 & 1\\ 2 & 3 & 1\\ 1 & 2 & 3 \end{array} \right]
\left( \begin{array}{c} 37/4\\ 17/4\\ 11/4 \end{array} \right)
=
\left( \begin{array}{c} 39\\ 34\\ 26 \end{array} \right).
$$

Ba hàng của $A$ cho ra $39$, $34$, và $26$, khớp với ba vế phải của hệ.

Cả ba phương trình viết gọn thành

$$
A\mathbf{x}=\mathbf{b}. \tag{7}
$$

Ta gọi $A$ là **ma trận hệ số**, $\mathbf{x}$ là vector ẩn và $\mathbf{b}$ là vector các vế phải.

Ghép $\mathbf{b}$ vào bên phải $A$, ta được ma trận bổ sung đã dùng ở kì trước:

$$
[A\mid \mathbf{b}]=\left[ \begin{array}{ccc|c} 3 & 2 & 1 & 39\\ 2 & 3 & 1 & 34\\ 1 & 2 & 3 & 26 \end{array} \right].
$$

Vạch đứng tách phần hệ số và cột vế phải. Khi khử, ta phải biến đổi cả hai phần theo cùng một phép biến đổi hàng.

Ở kì 2, ta đã khử trực tiếp trên $[A\mid\mathbf{b}]$. Hàng thứ $i$ ghi các hệ số để tính phần tử thứ $i$ của $A\mathbf{x}$, kèm theo vế phải $b_i$.

## Ma trận chuyển vị

Ở kì 1 và kì 2, ta đổi, nhân và cộng các hàng. Nếu muốn chuyển một ma trận từ cách viết theo cột sang cách viết theo hàng, ta có thể đổi hàng thành cột. Phép đổi ấy gọi là chuyển vị. Với vector, ta đã dùng nó từ đầu bài để viết $(1,2)^T$ cho gọn.

**Định nghĩa 5.** Nếu $A$ là ma trận cỡ $m\times n$, **chuyển vị** của $A$, kí hiệu $A^T$, là ma trận cỡ $n\times m$ thu được bằng cách đổi hàng thành cột.

Hình dưới vẽ phép đổi ấy trên một ma trận cỡ $m\times n$ viết bằng kí hiệu. Ô $a_{ij}$ ở hàng $i$, cột $j$ của $A$ chuyển sang hàng $j$, cột $i$ của $A^T$. Cụ thể, $a_{12}$ và $a_{21}$ đổi chỗ cho nhau, còn các ô có chỉ số hàng bằng chỉ số cột (như $a_{11}, a_{22}$) giữ nguyên vị trí.

![Ma trận chuyển vị](/images/ma-tran-va-phep-toan/chuyen-vi.svg)

Phần tử ở hàng $i$, cột $j$ của $A^T$ là phần tử ở hàng $j$, cột $i$ của $A$:

$$
(A^T)_{ij}=a_{ji}. \tag{8}
$$

Hai chỉ số đổi vị trí.

Với ma trận vuông, ta có thể hình dung chuyển vị như lấy đối xứng qua đường chéo chính: những phần tử trên đường chéo chính giữ nguyên vị trí, còn mỗi cặp phần tử đối xứng qua đường chéo đổi chỗ cho nhau.

**Ví dụ.** Với ma trận $A$ cỡ $3\times 3$ dưới đây, lấy đối xứng qua đường chéo chính ta được $A^T$:

$$
A=\left[ \begin{array}{rrr} 2 & -3 & 1\\ 7 & 0 & 4\\ 5 & 6 & -1 \end{array} \right],\qquad
A^T=\left[ \begin{array}{rrr} 2 & 7 & 5\\ -3 & 0 & 6\\ 1 & 4 & -1 \end{array} \right].
$$

Từ (8) suy ra ngay với hai ma trận $A$ và $B$ cùng kích thước và mọi số $k$,

$$
(A+B)^T=A^T+B^T,\qquad (kA)^T=kA^T,\qquad (A^T)^T=A.
$$

Đẳng thức cuối diễn đạt việc đổi hàng thành cột hai lần sẽ trả lại ma trận ban đầu.

Với phép nhân, thứ tự đổi ngược khi chuyển vị.

**Định lý 2.** Nếu $A$ cỡ $m\times r$ và $B$ cỡ $r\times n$, thì

$$
(AB)^T=B^TA^T. \tag{9}
$$

*Chứng minh.* Quy tắc (8) nói rằng phần tử ở hàng $i$, cột $j$ của ma trận chuyển vị là phần tử ở hàng $j$, cột $i$ của ma trận gốc. Ta dùng quy tắc ấy ở cả hai vế.

Tính phần tử ở hàng $i$, cột $j$ của $(AB)^T$ trước. Theo (8), nó bằng phần tử ở hàng $j$, cột $i$ của $AB$, tức hàng thứ $j$ của $A$ nhân với cột thứ $i$ của $B$:

$$
((AB)^T)_{ij}=(AB)_{ji}=\sum_{k=1}^{r}a_{jk}b_{ki}.
$$

Bây giờ tính phần tử ở hàng $i$, cột $j$ của $B^TA^T$. Theo định nghĩa tích, đó là hàng thứ $i$ của $B^T$ nhân với cột thứ $j$ của $A^T$:

$$
(B^TA^T)_{ij}=\sum_{k=1}^{r}(B^T)_{ik}(A^T)_{kj}.
$$

Hai thừa số trong tổng này còn mang kí hiệu chuyển vị. Ta thay chúng bằng phần tử gốc, cũng theo (8).

Hàng thứ $i$ của $B^T$ là cột thứ $i$ của $B$, nên phần tử thứ $k$ của nó là $b_{ki}$. Cột thứ $j$ của $A^T$ là hàng thứ $j$ của $A$, nên phần tử thứ $k$ của nó là $a_{jk}$. Thay vào tổng,

$$
(B^TA^T)_{ij}=\sum_{k=1}^{r}b_{ki}a_{jk}.
$$

Số hạng thứ $k$ bây giờ là $b_{ki}a_{jk}$, còn số hạng thứ $k$ của $((AB)^T)_{ij}$ là $a_{jk}b_{ki}$. Hai số hạng ấy chỉ khác thứ tự hai thừa số. Vì $a_{jk}$ và $b_{ki}$ là những số thực, áp dụng tính chất giao hoán:

$$
a_{jk}b_{ki}=b_{ki}a_{jk}.
$$

Vậy hai tổng bằng nhau ở từng số hạng, nên $(B^TA^T)_{ij}=((AB)^T)_{ij}$ với mọi $i,j$. Vì ma trận $(AB)^T$ và $B^TA^T$ đều có cỡ $n\times m$ và có mọi phần tử tương ứng bằng nhau, ta kết luận $(AB)^T=B^TA^T$. $\square$

Xem một vector cột $\mathbf{x}$ gồm $n$ thành phần như một ma trận cỡ $n\times 1$, thứ tự cũng đổi ngược y như vậy khi $A$ có cỡ $m\times n$:

$$
(A\mathbf{x})^T=\mathbf{x}^TA^T.
$$

## Vết

Các phép cộng, nhân và chuyển vị vừa xét đều cho kết quả là ma trận. Với ma trận vuông, ta còn có thể cộng các phần tử trên đường chéo chính để nhận được một số.

**Định nghĩa 6.** Nếu $A$ là ma trận vuông cấp $n$, **vết** của $A$, kí hiệu $\mathrm{tr}(A)$, là tổng các phần tử trên đường chéo chính:

$$
\mathrm{tr}(A)=a_{11}+a_{22}+\cdots+a_{nn}.
$$

Vết chỉ được định nghĩa cho ma trận vuông.

**Ví dụ.** Nếu

$$
A=\left[ \begin{array}{rrr} 2 & -3 & 1\\ 7 & 0 & 4\\ 5 & 6 & -1 \end{array} \right],
$$

thì

$$
\mathrm{tr}(A)=2+0+(-1)=1.
$$

Chuyển vị giữ nguyên các ô trên đường chéo chính, nên

$$
\mathrm{tr}(A^T)=\mathrm{tr}(A).
$$

**Định lý 3.** Cho $A$ có cỡ $m\times n$ và $B$ có cỡ $n\times m$. Khi đó cả $AB$ lẫn $BA$ đều là ma trận vuông nên đều có vết, và

$$
\mathrm{tr}(AB)=\mathrm{tr}(BA). \tag{10}
$$

*Chứng minh.* Trước hết khai triển $\mathrm{tr}(AB)$. Ma trận $AB$ cỡ $m\times m$, nên đường chéo chính của nó gồm $m$ ô, là $(AB)_{11},(AB)_{22},\ldots,(AB)_{mm}$. Vết là tổng của chúng:

$$
\mathrm{tr}(AB)=\sum_{i=1}^{m}(AB)_{ii}.
$$

Mỗi ô trên đường chéo là một ô của tích, lấy theo công thức (2) với $j=i$. Ở tích $AB$, ma trận thứ nhất là $A$ cỡ $m\times n$, nên tổng bên trong chạy theo $k$ từ $1$ đến $n$:

$$
(AB)_{ii}=\sum_{k=1}^{n}a_{ik}b_{ki}.
$$

Thay vào,

$$
\mathrm{tr}(AB)=\sum_{i=1}^{m}\sum_{k=1}^{n}a_{ik}b_{ki}.
$$

Tiếp theo, ta khai triển $\mathrm{tr}(BA)$ theo cách tương tự. Ma trận $BA$ cỡ $n\times n$, nên đường chéo chính của nó gồm $n$ ô, và ta đánh số chúng bằng $k$:

$$
\mathrm{tr}(BA)=\sum_{k=1}^{n}(BA)_{kk}.
$$

Ô $(BA)_{kk}$ cũng lấy theo (2), nhưng lần này ma trận thứ nhất là $B$ cỡ $n\times m$, nên tổng bên trong chạy theo $i$ từ $1$ đến $m$:

$$
(BA)_{kk}=\sum_{i=1}^{m}b_{ki}a_{ik}.
$$

Thay vào,

$$
\mathrm{tr}(BA)=\sum_{k=1}^{n}\sum_{i=1}^{m}b_{ki}a_{ik}.
$$

Bây giờ so hai tổng kép vừa được. Cả hai cộng trên cùng một bộ số hạng: mỗi cặp chỉ số $(i,k)$, với $i$ chạy từ $1$ đến $m$ và $k$ chạy từ $1$ đến $n$, đóng góp đúng một số hạng. Hai tổng chỉ khác nhau ở hai chỗ.

Chỗ thứ nhất là thứ tự hai thừa số trong từng số hạng: một bên viết $a_{ik}b_{ki}$, bên kia viết $b_{ki}a_{ik}$. Vì $a_{ik}$ và $b_{ki}$ là số thực, $a_{ik}b_{ki}=b_{ki}a_{ik}$.

Chỗ thứ hai là thứ tự cộng. Tổng thứ nhất cộng theo $k$ trước (ứng với từng $i$ cố định) rồi mới cộng theo $i$, còn tổng thứ hai cộng theo $i$ trước (ứng với từng $k$ cố định) rồi mới cộng theo $k$. Vì cả hai đều cộng hết mọi cặp $(i,k)$ đúng một lần, chúng cho cùng một tổng.

Vậy $\mathrm{tr}(AB)=\mathrm{tr}(BA)$. $\square$

Với ma trận $2\times2$, ta còn xét một số khác gọi là định thức. Nếu

$$
A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right],
$$

thì vết là $a+d$, còn định thức là $ad-bc$. Vết được tính bằng cách cộng hai phần tử trên đường chéo. Ở kì sau, ta sẽ xét vì sao định thức dùng $ad-bc$ và khi nào nó bằng $0$.

## Chia cho ma trận nghĩa là gì

Kì này ta đã cộng ma trận, nhân với số, nhân với vector và nhân hai ma trận. Quay lại bài toán bó lúa, giờ đã viết được thành $A\mathbf{x}=\mathbf{b}$, ta thử xem còn thiếu gì.

Với số thực, phương trình $ax=b$ giải rất nhanh: khi $a\neq0$, nhân hai vế với $1/a$ là xong.

$$
ax=b\quad\Longrightarrow\quad x=\frac1a\,b.
$$

Còn với $A\mathbf{x}=\mathbf{b}$, ở kì 1 ta phải thực hiện cả một dãy phép biến đổi hàng mới tìm được $\mathbf{x}$. Nếu chia được cho ma trận, ta chỉ cần chia hai vế cho $A$.

Nhưng chia cho ma trận nghĩa là gì thì ta vẫn chưa có. Phép nhân ma trận không giao hoán: như ví dụ ở trên có $AB\neq BA$, nên nhân bên trái và nhân bên phải cho hai kết quả khác nhau, và ta chưa biết "chia cho $A$" là theo bên nào. Ta cũng chưa biết ma trận nào đóng vai số $1$, chứ chưa nói đến ma trận nào đóng vai $1/a$, hay liệu mọi ma trận khác $0$ có một cái như thế hay không.

Kì sau bắt đầu từ những câu hỏi ấy.
