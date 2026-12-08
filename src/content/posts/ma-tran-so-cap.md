---
title: "Gửi Tôi Của Năm Mười Sáu Tuổi: Giá Như Khi Ấy Đại Số Tuyến Tính Được Viết Thế Này. Kì 5 - Ma trận sơ cấp và cách tìm nghịch đảo"
description: "Kì 5 chuỗi đại số tuyến tính cho THPT: một phép biến đổi hàng là một phép nhân ở bên trái, cả dãy biến đổi gộp thành một phép nhân, bốn điều kiện tương đương quyết định khả nghịch, và thuật toán tìm nghịch đảo bằng cách ghép ma trận đơn vị vào bên phải."
date: 2026-09-29
category: "Đại số tuyến tính"
tags: ["Linear Algebra"]
draft: false
lang: vi
translationKey: ma-tran-so-cap
tldrEn: "Each elementary row operation equals left-multiplication by an elementary matrix, so a whole elimination sequence collapses into one matrix product — and augmenting with the identity turns the same process into an algorithm for inverses."
tldrVi: "Mỗi phép biến đổi hàng sơ cấp bằng một phép nhân ma trận sơ cấp ở bên trái, nên cả dãy phép khử gộp lại thành một phép nhân ma trận — và việc ghép ma trận đơn vị biến quá trình đó thành thuật toán tìm ma trận nghịch đảo."
vocab:
  - { en: "elementary matrix", vi: "ma trận sơ cấp" }
  - { en: "elementary row operation", vi: "phép biến đổi hàng sơ cấp" }
  - { en: "augmented matrix", vi: "ma trận bổ sung" }
  - { en: "equivalent conditions", vi: "điều kiện tương đương" }
  - { en: "left multiplication", vi: "phép nhân bên trái" }
  - { en: "invertibility", vi: "tính khả nghịch" }
---

Kì trước ta đã làm quen với ma trận nghịch đảo, cùng định nghĩa và công thức cho ma trận cỡ $2\times 2$. Còn lại một chỗ chưa giải được. Với một ma trận lớn hơn, làm sao biết nó có khả nghịch hay không, và nếu có thì tính nghịch đảo bằng cách nào?

Câu trả lời nằm ở thuật toán khử mà ta đã xây dựng trong kì 1 và kì 2 (trước khi chuyển sang đại số ma trận và ma trận nghịch đảo ở kì 3 và kì 4). Để nối phép khử với ma trận nghịch đảo, trước hết ta cần biết một điều các kì trước chưa nói tới: mỗi phép biến đổi hàng cũng là một phép nhân ma trận.

## Một phép biến đổi hàng là một phép nhân

Nhắc lại ba phép biến đổi hàng sơ cấp đã dùng từ kì 1.

1.  nhân một hàng với một số $c$ khác $0$;

2.  đổi chỗ hai hàng;

3.  cộng một bội của hàng này vào hàng khác.

Xét phép thứ ba, cộng $3$ lần hàng thứ nhất vào hàng thứ ba của một ma trận $A$ bất kì cỡ $3\times n$. Hàng thứ ba mới bằng ba lần hàng thứ nhất cộng với hàng thứ ba cũ. Nói cách khác, nó là một tổ hợp tuyến tính của các hàng của $A$ với bộ hệ số cố định $(3,0,1)$, và bộ hệ số ấy không phụ thuộc vào $A$ là gì.

Giờ dùng quy tắc hàng–cột của kì 3 cho tích $EA$, với

$$
E=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 3 & 0 & 1 \end{array} \right].
$$

Theo quy tắc hàng–cột, phần tử ở hàng $3$, cột $j$ của $EA$ là $(EA)_{3j}=3a_{1j}+0a_{2j}+1a_{3j}=3a_{1j}+a_{3j}$ với mọi cột $j$. Vậy hàng thứ ba của $EA$ đúng là $3$ lần hàng thứ nhất cộng hàng thứ ba của $A$. Trong khi đó, hai hàng đầu của $EA$ giữ nguyên như của $A$, vì hàng $1$ của $E$ chỉ có số $1$ ở vị trí thứ nhất còn các phần tử còn lại đều bằng $0$ (nên $(EA)_{1j}=a_{1j}$), và hàng $2$ của $E$ chỉ có số $1$ ở vị trí thứ hai còn các phần tử còn lại đều bằng $0$ (nên $(EA)_{2j}=a_{2j}$).

Vậy $EA$ đúng là ma trận thu được từ $A$ bằng phép cộng $3$ lần hàng thứ nhất vào hàng thứ ba.

Để ý rằng $E$ được viết ra mà không cần biết $A$ là gì. Cùng một ma trận $E$ ấy dùng được cho mọi $A$.

**Định nghĩa 1.** Ma trận thu được bằng cách làm một phép biến đổi hàng sơ cấp trên ma trận đơn vị được gọi là **ma trận sơ cấp** (*elementary matrix*).

Ba loại phép biến đổi cho ba dạng ma trận sơ cấp: nhân hàng $i$ của ma trận đơn vị với $c\neq 0$, đổi chỗ hai hàng $i$ và $j$ ($i\neq j$), hoặc cộng một bội của hàng $i$ vào hàng $j$ ($i\neq j$). Dưới đây là ba ví dụ—hai ma trận $3\times 3$ ở hai bên và một ma trận $4\times 4$ ở giữa—lần lượt thu được từ việc nhân hàng $2$ của $I_3$ với $-3$, đổi chỗ hàng $2$ và hàng $4$ của $I_4$, và cộng $3$ lần hàng $3$ vào hàng $1$ của $I_3$:

$$
\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & -3 & 0\\ 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{rrrr} 1 & 0 & 0 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 1 & 0\\ 0 & 1 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{rrr} 1 & 0 & 3\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right].
$$

**Định lý 1.** Nếu $E$ là ma trận sơ cấp thu được từ một phép biến đổi hàng sơ cấp trên $I_m$, và $A$ là ma trận cỡ $m\times n$ bất kì, thì $EA$ là ma trận thu được từ $A$ bằng đúng phép biến đổi hàng ấy.

*Chứng minh.* Gọi $R_1,\ldots,R_m$ là các hàng của $A$. Theo quy tắc hàng–cột từ kì 3, phần tử ở vị trí $(r,s)$ của $EA$ là $\sum_{t=1}^m e_{rt}a_{ts}$, nên hàng thứ $r$ của $EA$ là $e_{r1}R_1+\cdots+e_{rm}R_m$, tức tổ hợp tuyến tính các hàng của $A$ với hệ số lấy từ hàng thứ $r$ của $E$. Hàng nào của $E$ vẫn giống hàng tương ứng của $I_m$ thì chỉ có số $1$ ở đúng vị trí của nó và các phần tử còn lại đều bằng $0$, nên hàng tương ứng của $EA$ giữ nguyên là $R_r$. Xét ba loại phép biến đổi:

- *Nhân hàng $i$ với $c\neq 0$:* hàng $i$ của $E$ có $c$ ở vị trí $i$ và $0$ ở mọi vị trí khác, nên hàng $i$ của $EA$ thành $cR_i$, còn $m-1$ hàng kia giữ nguyên.
- *Đổi chỗ hàng $i$ và hàng $j$ ($i\neq j$):* có đúng hai hàng của $E$ khác với $I_m$—hàng $i$ có $1$ ở vị trí $j$ (còn lại bằng $0$) và hàng $j$ có $1$ ở vị trí $i$ (còn lại bằng $0$)—nên trong $EA$, hàng $i$ thành $R_j$ và hàng $j$ thành $R_i$, còn $m-2$ hàng lại giữ nguyên.
- *Cộng $c$ lần hàng $i$ vào hàng $j$ ($i\neq j$):* hàng $j$ của $E$ có $c$ ở vị trí $i$, $1$ ở vị trí $j$ và $0$ ở mọi vị trí khác, nên hàng $j$ của $EA$ thành $R_j+cR_i$, còn $m-1$ hàng kia giữ nguyên. $\square$

## Cả một dãy biến đổi gộp thành một phép nhân

Mỗi phép biến đổi hàng là một phép nhân bên trái. Làm liên tiếp $k$ phép biến đổi thì ứng với nhân liên tiếp $k$ lần ở bên trái, và nhờ tính kết hợp của phép nhân ma trận (kì 4), các phép nhân ấy dồn lại được thành một tích:

$$
E_k\left(\cdots\left(E_2\left(E_1A\right)\right)\cdots\right)=E_k\cdots E_2E_1A.
$$

Trước khi dùng tích này để khử ma trận, hãy kiểm tra một tính chất then chốt của ma trận sơ cấp: mọi ma trận sơ cấp đều khả nghịch, và nghịch đảo của nó cũng là một ma trận sơ cấp. $E$ sinh ra từ $I_m$ bởi phép biến đổi hàng nào thì có một phép biến đổi hàng ngược lại đưa $E$ về $I_m$. Bảng dưới liệt kê từng phép biến đổi trên $I_m$ cùng phép biến đổi ngược của nó.

| Phép biến đổi trên $I_m$                           | Phép biến đổi ngược đưa $E$ về $I_m$ |
|:---------------------------------------------------|:-------------------------------------|
| Nhân hàng $i$ với $c\neq0$                         | Nhân hàng $i$ với $1/c$              |
| Đổi chỗ hàng $i$ và hàng $j$ ($i\neq j$)           | Đổi chỗ hàng $i$ và hàng $j$         |
| Cộng $c$ lần hàng $i$ vào hàng $j$ ($i\neq j$)     | Cộng $-c$ lần hàng $i$ vào hàng $j$  |

Nếu $E$ là ma trận sơ cấp sinh ra từ phép biến đổi ở cột trái và $F$ là ma trận sơ cấp sinh ra từ phép biến đổi ngược ở cột phải, thì theo Định lý 1 ta có $FE=I_m$. Hơn nữa, mỗi mục ở cột phải bản thân nó cũng là một phép biến đổi hàng sơ cấp có phép ngược lại chính là mục ở cột trái, nên theo đúng lập luận ấy chiều ngược lại cũng cho $EF=I_m$ một cách đối xứng. Vậy mọi ma trận sơ cấp $E$ đều khả nghịch, và nghịch đảo $E^{-1}=F$ của nó cũng là một ma trận sơ cấp.

Vì mọi phép biến đổi hàng sơ cấp đều có phép biến đổi ngược, nếu đi được từ $A$ sang $B$ bằng một dãy phép biến đổi hàng sơ cấp thì ta cũng đi ngược từ $B$ về $A$ được.

**Định nghĩa 2.** Hai ma trận $A$ và $B$ cùng cỡ $m\times n$ được gọi là **tương đương hàng** (*row equivalent*) nếu đi được từ ma trận này sang ma trận kia bằng một dãy phép biến đổi hàng sơ cấp.

Giờ xét riêng trường hợp $A$ là ma trận vuông cỡ $n\times n$. Giả sử $A$ tương đương hàng với $I_n$—cụ thể hơn, dãy phép biến đổi hàng sơ cấp ứng với các ma trận sơ cấp $E_1,E_2,\ldots,E_k$ ($k\ge 1$) theo thứ tự ấy đưa $A$ về $I_n$:

$$
E_k\cdots E_2E_1A=I_n.
$$

Đặt $P=E_k\cdots E_2E_1$. Vì mỗi ma trận sơ cấp $E_i$ đều khả nghịch, áp dụng liên tiếp Định lý 2 của kì trước, $(XY)^{-1}=Y^{-1}X^{-1}$ (với $k=1$ là hiển nhiên), ta thấy $P$ khả nghịch và

$$
P^{-1}=\left(E_k\cdots E_2E_1\right)^{-1}=E_1^{-1}E_2^{-1}\cdots E_k^{-1}.
$$

Nhân cả hai vế của $PA=I_n$ với $P^{-1}$ ở bên trái, ta được $(P^{-1}P)A=P^{-1}I_n$, nên

$$
A=P^{-1}=E_1^{-1}E_2^{-1}\cdots E_k^{-1}. \tag{1}
$$

Vì mỗi $E_i^{-1}$ là một ma trận sơ cấp, (1) viết $A$ dưới dạng tích các ma trận sơ cấp. (Ngay cả khi $A=I_n$, phép nhân hàng $1$ với $1$ cũng là một phép biến đổi hàng sơ cấp với $c=1\neq 0$, nên $E_1=I_n$ và (1) vẫn đúng với $k=1$.)

## Nghịch đảo đọc ra từ dãy phép biến đổi

Từ (1), ta có $A=P^{-1}$ và $P$ khả nghịch, nên $A$ và $P$ là nghịch đảo của nhau (kì 4). Lấy nghịch đảo hai vế của (1) được

$$
A^{-1}=\left(P^{-1}\right)^{-1}=P=E_k\cdots E_2E_1=E_k\cdots E_2E_1I_n. \tag{2}
$$

Đọc (2) từ phải sang trái bắt đầu từ $I_n$, ta thấy $A^{-1}$ thu được bằng cách làm trên ma trận đơn vị $I_n$ **đúng dãy phép biến đổi ấy, theo đúng thứ tự ấy**.

Nói cách khác, dãy phép biến đổi hàng nào đã đưa $A$ về $I_n$ thì áp dụng y hệt dãy đó lên $I_n$ sẽ ra $A^{-1}$. Không phải tìm dãy phép biến đổi lần thứ hai, và cũng không cần viết ra ma trận sơ cấp nào.

## Bốn điều kiện tương đương

Giờ quay lại câu hỏi đầu bài. Làm sao biết một ma trận vuông có khả nghịch hay không?

**Định lý 2.** Với $A$ là ma trận vuông cỡ $n\times n$, bốn điều sau tương đương nhau, tức cùng đúng hoặc cùng sai.

**(a)** $A$ khả nghịch.

**(b)** Hệ $A\mathbf{x}=\mathbf{0}$ chỉ có nghiệm tầm thường.

**(c)** Dạng bậc thang rút gọn của $A$ là $I_n$.

**(d)** $A$ là tích của các ma trận sơ cấp.

Ta chứng minh theo một vòng. Mỗi mũi tên trong hình dưới là một bước suy ra, và mũi tên cuối cùng đưa ta về lại điều kiện xuất phát.

![Sơ đồ bốn điều kiện tương đương](/images/ma-tran-so-cap/dong-tuong-duong.svg)

*(a) kéo theo (b).* Giả sử $A$ khả nghịch và $\mathbf{x}_0$ là một nghiệm của $A\mathbf{x}=\mathbf{0}$. Nhân hai vế của $A\mathbf{x}_0=\mathbf{0}$ với $A^{-1}$ ở bên trái:

$$
A^{-1}(A\mathbf{x}_0)=A^{-1}\mathbf{0},
$$

tức là $(A^{-1}A)\mathbf{x}_0=\mathbf{0}$, hay $I_n\mathbf{x}_0=\mathbf{0}$, nên $\mathbf{x}_0=\mathbf{0}$.

*(b) kéo theo (c).* Giả sử hệ $A\mathbf{x}=\mathbf{0}$ chỉ có nghiệm tầm thường. Khử ma trận bổ sung $[A\mid\mathbf{0}]$ về dạng bậc thang rút gọn bằng thuật toán Gauss–Jordan. Cột vế phải toàn số $0$ ngay từ đầu, nên các phép biến đổi hàng không làm nó thay đổi. Gọi $r$ là số hàng khác $0$ trong ma trận đã rút gọn ($r\le n$, vì $A$ có $n$ hàng). Theo Định lý 1 của kì 2, hệ có $n-r$ ẩn tự do. Vì hệ chỉ có đúng nghiệm tầm thường, không thể có ẩn tự do nào, nên $n-r=0$ và do đó $r=n$. Theo các tính chất 1, 3 và 4 của dạng bậc thang rút gọn, $n$ hàng khác $0$ tạo ra $n$ số $1$ đầu hàng nằm ở $n$ cột phân biệt của phần ma trận hệ số cỡ $n\times n$, với mọi phần tử khác trong các cột đó đều bằng $0$. Vậy dạng bậc thang rút gọn của $A$ là $I_n$ (ứng với hệ đã rút gọn $x_1=0,\; x_2=0,\; \ldots,\; x_n=0$).

*(c) kéo theo (d).* Giả sử dạng bậc thang rút gọn của $A$ là $I_n$, nên $A$ tương đương hàng với $I_n$ qua các ma trận sơ cấp $E_1,\ldots,E_k$ ($k\ge 1$; khi $A=I_n$, lấy $k=1$ và $E_1=I_n$ bằng cách nhân hàng $1$ với $1$). Theo (1), $A=E_1^{-1}E_2^{-1}\cdots E_k^{-1}$, và đây là một tích các ma trận sơ cấp.

*(d) kéo theo (a).* Giả sử $A$ là tích của các ma trận sơ cấp. Mỗi ma trận sơ cấp đều khả nghịch, mà áp dụng liên tiếp Định lý 2 của kì trước (với $k=1$ là hiển nhiên), tích của các ma trận khả nghịch thì khả nghịch.

Như vậy (a) suy ra (b), (b) suy ra (c), (c) suy ra (d), và (d) lại suy ra (a). Bốn điều kiện tương đương nhau, nghĩa là chỉ cần một điều đúng thì ba điều kia cũng đúng.

Khi cần kiểm tra một ma trận cụ thể có khả nghịch không, điều kiện (c) tiện nhất, vì thuật toán khử ta đã có từ kì 2. Điều kiện (b) cho biết thêm một chuyện. Khi $A$ không khả nghịch thì hệ $A\mathbf{x}=\mathbf{0}$ có các nghiệm không tầm thường, và chúng lập thành một họ vô số nghiệm.

## Thuật toán tìm nghịch đảo

Công thức (2) cho ta cách làm. Muốn tìm $A^{-1}$, tìm một dãy phép biến đổi hàng đưa $A$ về $I_n$, rồi áp dụng y hệt dãy đó lên $I_n$.

Hai việc này làm cùng lúc được. Ghép ma trận đơn vị $I_n$ vào bên phải $A$ để lập ma trận bổ sung $[\,A\mid I_n\,]$, rồi biến đổi hàng trên cả hai nửa cùng lúc:

$$
[\,A\mid I_n\,]\;\longrightarrow\;[\,I_n\mid A^{-1}\,].
$$

Mỗi phép biến đổi hàng tác động lên cả hai nửa cùng lúc, nên ở bất kì bước nào, nửa phải cũng là kết quả của những phép biến đổi đã làm, áp lên $I_n$.

**Ví dụ 1.** Tìm nghịch đảo của

$$
A=\left[ \begin{array}{rrr} 1 & 2 & 3\\ 2 & 5 & 3\\ 1 & 0 & 8 \end{array} \right].
$$

Bắt đầu từ $[\,A\mid I_3\,]$. Lấy hàng hai trừ hai lần hàng một, và hàng ba trừ hàng một.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & 1 & -3 & -2 & 1 & 0\\ 0 & -2 & 5 & -1 & 0 & 1 \end{array} \right].
$$

Lấy hàng ba cộng hai lần hàng hai, rồi nhân hàng ba với $-1$.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & 1 & -3 & -2 & 1 & 0\\ 0 & 0 & 1 & 5 & -2 & -1 \end{array} \right].
$$

Khử các số phía trên số $1$ đầu ở cột ba. Lấy hàng hai cộng ba lần hàng ba, và hàng một trừ ba lần hàng ba.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 0 & -14 & 6 & 3\\ 0 & 1 & 0 & 13 & -5 & -3\\ 0 & 0 & 1 & 5 & -2 & -1 \end{array} \right].
$$

Cuối cùng lấy hàng một trừ hai lần hàng hai.

$$
\left[ \begin{array}{rrr|rrr} 1 & 0 & 0 & -40 & 16 & 9\\ 0 & 1 & 0 & 13 & -5 & -3\\ 0 & 0 & 1 & 5 & -2 & -1 \end{array} \right].
$$

Nửa trái đã là $I_3$, nên

$$
A^{-1}=\left[ \begin{array}{rrr} -40 & 16 & 9\\ 13 & -5 & -3\\ 5 & -2 & -1 \end{array} \right].
$$

Kiểm lại bằng cách nhân.

$$
AA^{-1}=\left[ \begin{array}{rrr} 1 & 2 & 3\\ 2 & 5 & 3\\ 1 & 0 & 8 \end{array} \right]\left[ \begin{array}{rrr} -40 & 16 & 9\\ 13 & -5 & -3\\ 5 & -2 & -1 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right]=I_3.
$$

## Khi nào không tìm được

Thuật toán trên không phải lúc nào cũng chạy được tới cuối. Nếu $A$ suy biến thì không có cách nào đưa nó về $I_n$, và dấu hiệu là một hàng toàn số $0$ xuất hiện ở nửa trái.

**Ví dụ 2.** Xét

$$
A=\left[ \begin{array}{rrr} 1 & 2 & 3\\ 4 & 5 & 6\\ 2 & 3 & 4 \end{array} \right].
$$

Từ $[\,A\mid I_3\,]$, lấy hàng hai trừ bốn lần hàng một, và hàng ba trừ hai lần hàng một.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & -3 & -6 & -4 & 1 & 0\\ 0 & -1 & -2 & -2 & 0 & 1 \end{array} \right].
$$

Nhân hàng ba với $3$, rồi lấy hàng ba trừ hàng hai.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & -3 & -6 & -4 & 1 & 0\\ 0 & 0 & 0 & -2 & -1 & 3 \end{array} \right].
$$

Nửa trái có một hàng toàn số $0$ ở hàng ba, nên ta dừng lại được trước khi đưa hàng hai ($-3$) về số $1$ đầu. Thật vậy, nếu tiếp tục khử tới dạng bậc thang rút gọn (chia hàng hai cho $-3$ rồi lấy hàng một trừ hai lần hàng hai mới) thì hàng ba vẫn toàn số $0$, nên dạng bậc thang rút gọn của $A$ không thể là $I_3$. (Tương đương, nếu $P$ là tích các ma trận sơ cấp đã dùng tới bước này, thì $P$ khả nghịch còn nửa trái $PA$ đã có một hàng toàn số $0$ nên $PA$ suy biến theo kì 4; vì vậy $A$ không thể khả nghịch—nếu $A$ khả nghịch thì $PA$ cũng khả nghịch theo Định lý 2 của kì 4.) Theo điều kiện (c) của Định lý 2, $A$ suy biến.

Nửa phải của hàng ba, $(-2,-1,3)$, chỉ ngay lý do vì sao hàng $0$ ấy xuất hiện: các phép biến đổi hàng đã tạo ra tổ hợp $-2$ lần hàng một, trừ hàng hai, cộng $3$ lần hàng ba của $A$, cho kết quả

$$
-2\,(1,\ 2,\ 3)\;-\;(4,\ 5,\ 6)\;+\;3\,(2,\ 3,\ 4)\;=\;(0,\ 0,\ 0),
$$

hay viết lại thành

$$
(4,\ 5,\ 6)\;=\;3\,(2,\ 3,\ 4)\;-\;2\,(1,\ 2,\ 3).
$$

Theo ngôn ngữ của kì 3, ba hàng của $A$ **phụ thuộc tuyến tính**: giữa chúng có một hệ thức tuyến tính không tầm thường, nên hàng thứ hai là tổ hợp tuyến tính của hàng thứ nhất và hàng thứ ba và không thêm ràng buộc mới nào.

Khi hàng toàn số $0$ xuất hiện ở nửa trái thì dừng—**không** xóa hàng đó khỏi $[\,A\mid I_3\,]$. Khác với ma trận bổ sung của hệ thuần nhất $[\,A\mid\mathbf{0}\,]$ (nơi hàng $0=0$ không đặt ra điều kiện nào cho nghiệm), ở đây các số $-2,-1,3$ ở nửa phải đang ghi lại chính xác hệ thức $-2R_1-R_2+3R_3=\mathbf{0}$ giữa các hàng $R_1,R_2,R_3$ của $A$, và hàng toàn số $0$ ở nửa trái đã đủ kết luận rằng $A$ không có nghịch đảo.

## Hệ thuần nhất

Hệ thuần nhất ta đã gặp ở kì 2, và biết ngay nó luôn có nghiệm tầm thường. Câu hỏi còn lại là ngoài nghiệm ấy ra, hệ còn nghiệm nào khác không.

Với hệ vuông, Định lý 2 trả lời câu hỏi này. Hệ thuần nhất chỉ có nghiệm tầm thường khi và chỉ khi ma trận hệ số khả nghịch.

Xét hai hệ sau. Cả hai cùng có ba phương trình, ba ẩn, và chỉ khác nhau ở hệ số.

$$
\begin{cases}
x_1+2x_2+3x_3=0\\
2x_1+5x_2+3x_3=0\\
x_1+8x_3=0
\end{cases}
\qquad\text{và}\qquad
\begin{cases}
x_1+2x_2+3x_3=0\\
4x_1+5x_2+6x_3=0\\
2x_1+3x_2+4x_3=0.
\end{cases}
$$

Ma trận hệ số của hệ thứ nhất là ma trận ở Ví dụ 1, và ta đã biết nó khả nghịch. Vậy hệ thứ nhất chỉ có nghiệm tầm thường.

Ma trận hệ số của hệ thứ hai là ma trận suy biến ở Ví dụ 2, nên hệ này có nghiệm không tầm thường. Muốn tìm một nghiệm như vậy, áp dụng đúng những phép biến đổi hàng ở Ví dụ 2 lên $[A\mid\mathbf{0}]$. Vì cột vế phải ngay từ đầu toàn số $0$ và giữ nguyên là $0$ suốt quá trình, ta có thể bỏ cột ấy đi (như trong Định lý 2) và chỉ viết phần ma trận hệ số:

$$
\left[ \begin{array}{rrr} 1 & 2 & 3\\ 0 & -3 & -6\\ 0 & 0 & 0 \end{array} \right].
$$

Ta không cần chia hàng hai cho $-3$ để đưa hẳn về dạng bậc thang rút gọn, vì ở đây ta chỉ cần giải hệ (tương tự bước thế ngược ở kì 2). Hàng cuối là phương trình $0=0$ nên bỏ đi được, còn lại

$$
x_1+2x_2+3x_3=0,\qquad -3x_2-6x_3=0.
$$

Phương trình thứ hai cho $x_2=-2x_3$, thay vào phương trình đầu được $x_1=x_3$. Đặt $x_3=t$ ta được

$$
x_1=t,\quad x_2=-2t,\quad x_3=t,\qquad t\in\mathbb R.
$$

Chẳng hạn $t=1$ cho $(1,-2,1)$. Bộ số này thỏa cả ba phương trình và khác nghiệm tầm thường.

Phép tính ở đây và ở Ví dụ 2 là một, chỉ có câu hỏi đổi đi. Cùng một dãy phép biến đổi hàng ấy: áp lên $[A\mid I_3]$ để kiểm tra tính khả nghịch của $A$ (và tìm $A^{-1}$ nếu có), còn áp lên $[A\mid\mathbf{0}]$ để tìm nghiệm của hệ thuần nhất.

## Hệ không vuông thì sao

Dù Định lý 1, tính khả nghịch của ma trận sơ cấp và khái niệm tương đương hàng (Định nghĩa 2) đúng cho ma trận cỡ $m\times n$ bất kì, toàn bộ phần bàn về tính khả nghịch và thuật toán $[A\mid I_n]$ đều đòi hỏi ma trận vuông. Điều kiện (c) của Định lý 2 đòi dạng bậc thang rút gọn của ma trận vuông phải là $I_n$, và thuật toán tìm nghịch đảo đều dựa vào điều đó.

Nhưng phần lớn hệ phương trình ta gặp không vuông. Với hai phương trình ba ẩn, không có nghịch đảo nào để tìm, và dạng bậc thang rút gọn của ma trận hệ số cũng không thể là ma trận đơn vị vì hình dạng không khớp. Còn bốn phương trình hai ẩn thì sao?

Với hệ không vuông, nghịch đảo không còn dùng được, nhưng vẫn còn một công cụ khác áp dụng cho mọi hình dạng—gắn với phép khử mà ta đã dựng từ kì 1 và kì 2 rồi tiếp tục nối dài qua suốt bốn kì vừa qua. Kì sau sẽ nói về nó.
