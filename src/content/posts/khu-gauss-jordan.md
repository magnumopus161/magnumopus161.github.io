---
title: "Gửi Tôi Của Năm Mười Sáu Tuổi: Giá Như Khi Ấy Đại Số Tuyến Tính Được Viết Thế Này. Kì 2 - Khử Gauss–Jordan"
description: "Kì 2 chuỗi đại số tuyến tính cho THPT: khử Gauss và Gauss–Jordan, dạng bậc thang, dạng bậc thang rút gọn, và cách đọc nghiệm của một hệ phương trình trực tiếp từ ma trận."
date: 2026-09-19
category: "Đại số tuyến tính"
tags: ["Linear Algebra"]
draft: false
lang: vi
translationKey: khu-gauss-jordan
tldrEn: "Elementary row operations systematically reduce a matrix to reduced row echelon form, from which the solution set of the system can be read off directly."
tldrVi: "Các phép biến đổi hàng sơ cấp đưa ma trận về dạng bậc thang rút gọn một cách hệ thống, từ đó đọc trực tiếp tập nghiệm của hệ."
vocab:
  - { en: "Gauss–Jordan elimination", vi: "khử Gauss–Jordan" }
  - { en: "row echelon form", vi: "dạng bậc thang" }
  - { en: "reduced row echelon form", vi: "dạng bậc thang rút gọn" }
  - { en: "pivot", vi: "phần tử chốt" }
  - { en: "leading entry", vi: "phần tử đầu hàng" }
  - { en: "free variable", vi: "ẩn tự do" }
---
Ở kì trước, chúng ta đã tìm hiểu về phương trình tuyến tính và hệ phương trình tuyến tính. Đặc biệt, ta đã biết cách biểu diễn một hệ phương trình bằng ma trận, rồi dùng ba phép biến đổi sơ cấp trên hàng để giải hệ.

Nhưng đến giờ, ta vẫn chủ yếu chọn các phép biến đổi theo trực giác. Nhìn vào ma trận, thấy hàng nào thuận tiện để khử các hàng dưới thì lấy làm **hàng chốt** (với phần tử dùng để khử gọi là **phần tử chốt**), thấy phép trừ nào giúp mất một ẩn thì làm phép trừ đó. Với một hệ chỉ có hai, ba ẩn, cách này chẳng có gì đáng ngại. Nhưng nếu ma trận có hai mươi, một trăm, hay hàng nghìn ẩn thì sao?

Ta cần một quy trình rõ ràng hơn: bắt đầu từ đâu, khử ẩn theo thứ tự nào, chọn hàng nào làm hàng chốt, và khi nào thì có thể dừng lại.

Kì này, ta sẽ sắp xếp những phép biến đổi đó thành một quy trình cố định, để dù hệ có bao nhiêu ẩn cũng biết phải bắt đầu từ đâu và làm gì tiếp theo. Và quan trọng hơn, ta sẽ đưa ma trận về một dạng mà từ đó có thể biết được hệ có nghiệm duy nhất, vô số nghiệm hay không có nghiệm.

## Chúng ta muốn đưa ma trận về dạng nào?

Ở ví dụ 6 kì trước, chúng ta đã đưa hệ phương trình ba ẩn về ma trận

$$
\left[ \begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array} \right].
$$

Tới đây chúng ta không cần biến đổi tiếp mà có thể thấy ngay:

$$
x=1,\qquad y=2,\qquad z=3.
$$

Các ẩn đã được tách khỏi nhau hoàn toàn. Đọc theo cột, cột của $x$ gồm các số $1,0,0$, cột của $y$ là $0,1,0$, còn cột của $z$ là $0,0,1$. Ta muốn đưa ma trận về một dạng có tính chất như vậy.

Dạng đó gọi là **dạng bậc thang rút gọn** (*reduced row echelon form*). Một ma trận ở dạng này khi có đủ bốn tính chất:

1.  Hàng nào không toàn số $0$ thì số khác $0$ đầu tiên tính từ trái sang (**phần tử đầu hàng**) là $1$. Số $1$ này gọi là **số 1 đầu** (*leading 1*).

2.  Mọi hàng toàn số $0$ (nếu có) đều dồn xuống đáy ma trận.

3.  Xét hai hàng liên tiếp đều không toàn số $0$: số $1$ đầu của hàng dưới nằm về phía bên phải số $1$ đầu của hàng trên.

4.  Mỗi cột chứa một số $1$ đầu thì các vị trí còn lại của cột đó đều là $0$.

Nếu ma trận chỉ có ba tính chất đầu, ta nói ma trận đó có **dạng bậc thang** (*row echelon form*). Vì thế dạng bậc thang rút gọn chỉ là dạng bậc thang có thêm điều kiện thứ tư. (Một số tài liệu định nghĩa dạng bậc thang mà không bắt buộc chuẩn hóa phần tử đầu hàng thành $1$; ở đây ta gộp luôn điều kiện số $1$ đầu để dạng bậc thang được thống nhất và tiện chuyển sang dạng rút gọn.)

**Ví dụ 1.** Ta xét ma trận hệ số trước, chưa ghép cột vế phải. Ba ma trận sau đều ở dạng bậc thang rút gọn:

$$
\left[ \begin{array}{ccc} 1 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 0 & 1 & -2 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right].
$$

Ba ma trận hệ số sau cũng chưa ghép cột vế phải, nhưng chỉ ở dạng bậc thang, chưa rút gọn (mỗi ma trận đều có ít nhất một cột chứa số $1$ đầu mà vẫn còn số khác $0$ ở phía trên nó):

$$
\left[ \begin{array}{ccc} 1 & 4 & -3 \\ 0 & 1 & 6 \\ 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{ccc} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 0 & 1 & 2 & 6 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 1 \end{array} \right].
$$

**Ví dụ 2.** Ở dạng bậc thang, các số $0$ dần lấp đầy phần dưới của ma trận, tạo thành hình giống những bậc thang. Các dấu $\ast$ dưới đây có thể là bất kỳ số thực nào:

$$
\left[ \begin{array}{cccc} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & \ast \\ 0 & 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & \ast \\ 0 & 0 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right],
$$

$$
\left[ \begin{array}{cccccccccc} 0 & 1 & \ast & \ast & \ast & \ast & \ast & \ast & \ast & \ast \\ 0 & 0 & 0 & 1 & \ast & \ast & \ast & \ast & \ast & \ast \\ 0 & 0 & 0 & 0 & 1 & \ast & \ast & \ast & \ast & \ast \\ 0 & 0 & 0 & 0 & 0 & 1 & \ast & \ast & \ast & \ast \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 & \ast \end{array} \right].
$$

Còn ở dạng rút gọn, số $0$ xuất hiện cả trên lẫn dưới mỗi số $1$ đầu:

$$
\left[ \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 1 & 0 & 0 & \ast \\ 0 & 1 & 0 & \ast \\ 0 & 0 & 1 & \ast \\ 0 & 0 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 1 & 0 & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right],
$$

$$
\left[ \begin{array}{cccccccccc} 0 & 1 & \ast & 0 & 0 & 0 & \ast & \ast & 0 & \ast \\ 0 & 0 & 0 & 1 & 0 & 0 & \ast & \ast & 0 & \ast \\ 0 & 0 & 0 & 0 & 1 & 0 & \ast & \ast & 0 & \ast \\ 0 & 0 & 0 & 0 & 0 & 1 & \ast & \ast & 0 & \ast \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 & \ast \end{array} \right].
$$

## Tìm ra nghiệm từ dạng rút gọn

**Ví dụ 3.** Ma trận bổ sung của một hệ bốn ẩn $x_1,x_2,x_3,x_4$ đã được đưa về

$$
\left[ \begin{array}{cccc|c} 1 & 0 & 0 & 0 & 3 \\ 0 & 1 & 0 & 0 & -1 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 5 \end{array} \right].
$$

Chúng ta có thể thấy ngay nghiệm của hệ:

$$
x_1=3,\qquad x_2=-1,\qquad x_3=0,\qquad x_4=5.
$$

Vậy hệ có nghiệm duy nhất $(3,-1,0,5)$.

**Ví dụ 4.** Nhưng dạng rút gọn không phải lúc nào cũng đẹp như ví dụ trên. Ba ma trận sau sẽ cho ba trường hợp khác nhau.

\(a\)

$$
\left[ \begin{array}{ccc|c} 1 & 0 & 0 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right]
$$

Hàng cuối tương ứng với phương trình $0x+0y+0z=1$. Không có $x,y,z$ nào thỏa đẳng thức này, nên hệ vô nghiệm.

\(b\)

$$
\left[ \begin{array}{ccc|c} 1 & 0 & 3 & -1 \\ 0 & 1 & -4 & 2 \\ 0 & 0 & 0 & 0 \end{array} \right]
$$

Hàng cuối tương ứng với phương trình $0=0$ nên có thể lược bỏ. Hai hàng còn lại là

$$
x+3z=-1,\qquad y-4z=2.
$$

Hai số $1$ đầu nằm ở cột của $x$ và $y$, nên hai ẩn này là những ẩn được xác định bởi các phương trình. Ta gọi chúng là **ẩn chính** (*leading variables*).

Còn $z$ thì không có số $1$ đầu nào ở cột của nó. Không phương trình nào xác định giá trị của $z$, nên ta có thể chọn $z$ tùy ý. Vì thế $z$ được gọi là **ẩn tự do** (*free variable*). Giải $x,y$ theo $z$:

$$
x=-1-3z,\qquad y=2+4z.
$$

Đặt $z=t$ tùy ý, tập nghiệm viết thành

$$
x=-1-3t,\quad y=2+4t,\quad z=t.
$$

Mỗi giá trị của $t$ cho một nghiệm khác nhau. Chẳng hạn $t=0$ cho $(-1,2,0)$, còn $t=1$ cho $(-4,6,1)$.

\(c\)

$$
\left[ \begin{array}{ccc|c} 1 & -5 & 1 & 4 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right]
$$

Cả hệ chỉ còn một phương trình $x-5y+z=4$, nghĩa là tập nghiệm là một mặt phẳng. Ẩn chính là $x$, ẩn tự do là $y,z$. Giải $x$ theo $y,z$:

$$
x=4+5y-z.
$$

Đặt $y=s$, $z=t$ tùy ý:

$$
x=4+5s-t,\quad y=s,\quad z=t.
$$

Người ta thường dùng các chữ $r,s,t,\dots$ (hoặc $t_1,t_2,\dots$ khi có nhiều ẩn tự do) cho tham số, miễn là không trùng tên với các ẩn.

Khi một hệ có vô số nghiệm, ta thường mô tả toàn bộ tập nghiệm bằng các tham số như $s,t$ ở trên. Cách viết đó gọi là **nghiệm tổng quát** (*general solution*).

**Định nghĩa 1.** Nếu một hệ tuyến tính có vô số nghiệm thì một bộ công thức tham số được gọi là **nghiệm tổng quát** (*general solution*) của hệ nếu: (1) với mọi cách gán giá trị thực cho các tham số, bộ công thức đều cho ra một nghiệm của hệ, và (2) mọi nghiệm của hệ đều thu được từ một cách gán giá trị nào đó cho các tham số.

## Quy trình khử có thứ tự

Ta đã biết cần đưa ma trận về dạng nào. Nhưng khử thế nào để không phải nhìn ma trận rồi đoán bước tiếp theo?

Ta sẽ làm lần lượt từ trái sang phải và từ trên xuống dưới.

Xét ma trận

$$
\left[ \begin{array}{ccccc|c} 0 & 0 & -2 & 0 & 7 & 12 \\ 2 & 4 & -10 & 6 & 12 & 28 \\ 2 & 4 & -5 & 6 & -5 & -1 \end{array} \right].
$$

**Bước 1.** Tìm cột trái nhất không toàn số $0$. (Nếu cả ma trận, hoặc phần ma trận còn lại ở Bước 5, toàn số $0$ thì dừng pha xuôi và chuyển sang Bước 6.) Trong ma trận này, đó là cột thứ nhất.

**Bước 2.** Nếu phần tử trên cùng của cột vừa tìm (trong phần ma trận đang xét) bằng $0$, đổi hàng trên cùng đó với một hàng bên dưới nó trong phần ma trận đang xét để đưa một phần tử khác $0$ lên vị trí đó. Ở đây ta có thể đổi hàng một với hàng hai.

$$
\left[ \begin{array}{ccccc|c} 2 & 4 & -10 & 6 & 12 & 28 \\ 0 & 0 & -2 & 0 & 7 & 12 \\ 2 & 4 & -5 & 6 & -5 & -1 \end{array} \right].
$$

**Bước 3.** Nếu phần tử khác $0$ hiện nằm trên cùng của phần cột vừa chọn là $a$ (đây trở thành phần tử đầu hàng của hàng trên cùng), nhân hàng trên cùng với $1/a$ để được số $1$ đầu. Nhân hàng một với $1/2$:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & -2 & 0 & 7 & 12 \\ 2 & 4 & -5 & 6 & -5 & -1 \end{array} \right].
$$

**Bước 4.** Cộng bội thích hợp của hàng trên cùng vào các hàng dưới để mọi số dưới số $1$ đầu thành $0$. Lấy hàng ba trừ hai lần hàng một:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & -2 & 0 & 7 & 12 \\ 0 & 0 & 5 & 0 & -17 & -29 \end{array} \right].
$$

**Bước 5.** Che hàng trên cùng lại, quay về Bước 1 với phần ma trận còn lại phía dưới. Lặp lại cho đến khi không còn hàng nào hoặc phần ma trận còn lại toàn số $0$; vì mỗi vòng lặp che thêm một hàng của ma trận hữu hạn hàng nên quá trình luôn dừng sau hữu hạn bước, đưa cả ma trận về dạng bậc thang. Với hai hàng còn lại, cột trái nhất không toàn số $0$ là cột thứ ba: nhân hàng hai với $-1/2$ được số $1$ đầu, rồi lấy hàng ba trừ $5$ lần hàng hai mới:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & -\frac72 & -6 \\ 0 & 0 & 5 & 0 & -17 & -29 \end{array} \right],\qquad
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & -\frac72 & -6 \\ 0 & 0 & 0 & 0 & \frac12 & 1 \end{array} \right].
$$

Che tiếp hàng hai, còn hàng ba $[0\;0\;0\;0\;\frac12 \mid 1]$: nhân với $2$ được số $1$ đầu:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & -\frac72 & -6 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right].
$$

Ma trận đã ở dạng bậc thang.

**Bước 6.** Nếu ma trận có ít nhất một hàng khác $0$, bắt đầu từ hàng khác $0$ cuối cùng rồi đi ngược lên trên, cộng bội thích hợp của mỗi hàng vào các hàng phía trên để tạo số $0$ *phía trên* các số $1$ đầu. (Nếu cả ma trận toàn số $0$ thì nó đã ở dạng bậc thang rút gọn.) Lấy hàng hai cộng $7/2$ lần hàng ba, hàng một trừ $6$ lần hàng ba, rồi hàng một cộng $5$ lần hàng hai mới:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right],\qquad
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 0 & 2 \\ 0 & 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right],\qquad
\left[ \begin{array}{ccccc|c} 1 & 2 & 0 & 3 & 0 & 7 \\ 0 & 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right].
$$

Ma trận cuối ở dạng bậc thang rút gọn.

Toàn bộ quá trình vừa làm chính là **phép khử Gauss–Jordan** (*Gauss–Jordan elimination*). Nó chia thành hai pha: **pha xuôi** (đi từ trên xuống dưới ở các Bước 1–5 để khử các số phía dưới mỗi số $1$ đầu) và **pha ngược** (đi từ dưới lên trên ở Bước 6 để khử nốt các số phía trên).[^1]

Nếu dừng lại sau pha xuôi, khi ma trận vừa đạt dạng bậc thang, ta có **phép khử Gauss** (*Gaussian elimination*).

**Ví dụ 5.** Giải bằng khử Gauss–Jordan hệ

$$
\begin{cases}
x_1+3x_2-2x_3+2x_5=0 \\
2x_1+6x_2-5x_3-2x_4+4x_5-3x_6=-1 \\
5x_3+10x_4+15x_6=5 \\
2x_1+6x_2+8x_4+4x_5+18x_6=6.
\end{cases}
$$

Ma trận bổ sung là

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 2 & 6 & -5 & -2 & 4 & -3 & -1 \\ 0 & 0 & 5 & 10 & 0 & 15 & 5 \\ 2 & 6 & 0 & 8 & 4 & 18 & 6 \end{array} \right].
$$

Bắt đầu pha xuôi: lấy hàng hai và hàng bốn trừ hai lần hàng một:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 0 & 0 & -1 & -2 & 0 & -3 & -1 \\ 0 & 0 & 5 & 10 & 0 & 15 & 5 \\ 0 & 0 & 4 & 8 & 0 & 18 & 6 \end{array} \right].
$$

Nhân hàng hai với $-1$, rồi lấy hàng ba trừ $5$ lần hàng hai mới và hàng bốn trừ $4$ lần hàng hai mới:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 6 & 2 \end{array} \right].
$$

Đổi hàng ba và hàng bốn rồi nhân hàng ba mới với $1/6$:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 & \frac13 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right].
$$

Pha xuôi xong vì dưới các số $1$ đầu đã toàn số $0$.

Pha ngược: lấy hàng hai trừ $3$ lần hàng ba, rồi lấy hàng một cộng hai lần hàng hai mới:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & 0 & 4 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 & \frac13 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right].
$$

Hàng toàn số $0$ là phương trình $0=0$ nên bỏ được. Hệ còn lại là

$$
x_1+3x_2+4x_4+2x_5=0,\qquad x_3+2x_4=0,\qquad x_6=\frac13. \tag{1}
$$

Ẩn chính là $x_1,x_3,x_6$; ẩn tự do là $x_2,x_4,x_5$. Giải ẩn chính theo ẩn tự do rồi đặt $x_2=r$, $x_4=s$, $x_5=t$:

$$
x_1=-3r-4s-2t,\quad x_2=r,\quad x_3=-2s,\quad x_4=s,\quad x_5=t,\quad x_6=\frac13.
$$

## Hệ thuần nhất

Một hệ tuyến tính gọi là **thuần nhất** (*homogeneous*) nếu mọi vế phải đều bằng $0$.

Điểm đặc biệt của hệ thuần nhất là ta luôn biết trước một nghiệm, đó là nghiệm với tất cả các ẩn bằng $0$. Nghiệm này gọi là **nghiệm tầm thường** (*trivial solution*), các nghiệm còn lại (nếu có) gọi là **nghiệm không tầm thường** (*nontrivial solutions*).

Vì vậy, với hệ thuần nhất ta không còn hỏi "hệ có nghiệm hay không?". Nó chắc chắn có. Điều ta cần quan tâm là: ngoài nghiệm tầm thường ra, hệ có còn nghiệm nào khác không?

Nếu không có nghiệm nào khác, nghiệm tầm thường là nghiệm duy nhất. Nếu có ít nhất một ẩn tự do, ta có thể gán cho nó giá trị thực bất kỳ và sinh ra vô số nghiệm. Với hai phương trình không suy biến (mỗi phương trình có ít nhất một hệ số khác $0$) gồm hai ẩn

$$
a_1x+b_1y=0,\qquad a_2x+b_2y=0,
$$

đồ thị là hai đường thẳng cùng đi qua gốc tọa độ, do đó hoặc chúng chỉ gặp nhau tại gốc tọa độ (nghiệm tầm thường), hoặc trùng nhau và cho vô số nghiệm.

**Ví dụ 6.** Hệ thuần nhất sau có cùng các hệ số với Ví dụ 5, chỉ khác vế phải toàn số $0$:

$$
\begin{cases}
x_1+3x_2-2x_3+2x_5=0 \\
2x_1+6x_2-5x_3-2x_4+4x_5-3x_6=0 \\
5x_3+10x_4+15x_6=0 \\
2x_1+6x_2+8x_4+4x_5+18x_6=0.
\end{cases} \tag{2}
$$

Ma trận bổ sung của (2) giống hệt Ví dụ 5, trừ cột cuối toàn số $0$. Vì thế dạng rút gọn của nó cũng giống Ví dụ 5, trừ cột cuối:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & 0 & 4 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right].
$$

Hệ còn lại là $x_1+3x_2+4x_4+2x_5=0$, $x_3+2x_4=0$, $x_6=0$. Đặt $x_2=r$, $x_4=s$, $x_5=t$:

$$
x_1=-3r-4s-2t,\quad x_2=r,\quad x_3=-2s,\quad x_4=s,\quad x_5=t,\quad x_6=0. \tag{3}
$$

Cho $r=s=t=0$ ta thu lại nghiệm tầm thường.

Có một chi tiết đáng chú ý ở đây. Cột cuối ban đầu toàn số $0$, vậy nên các phép biến đổi hàng không thể làm nó thay đổi. Do đó, với hệ thuần nhất, ta không cần mang cột vế phải theo trong suốt quá trình khử.

Các hàng toàn $0$ cũng không thêm điều kiện gì cho nghiệm, vì chúng chỉ tương ứng với phương trình $0=0$.

Xét một hệ thuần nhất $n$ ẩn mà dạng rút gọn của ma trận bổ sung có $r$ hàng khác $0$ (với $r\le n$). Mỗi hàng khác $0$ có một số $1$ đầu, mỗi số $1$ đầu ứng với một ẩn chính. Vậy hệ có $r$ ẩn chính và $n-r$ ẩn tự do:

$$
x_{k_1}+(\text{tổ hợp tuyến tính các ẩn tự do})=0,\quad x_{k_2}+(\text{tổ hợp tuyến tính các ẩn tự do})=0,\quad\ldots \tag{4}
$$

**Định lý 1.** Nếu một hệ thuần nhất có $n$ ẩn và dạng rút gọn của ma trận bổ sung có $r$ hàng khác $0$ thì hệ có $n-r$ ẩn tự do.

*Chứng minh.* Theo tính chất 1 và 3 của dạng bậc thang, mỗi hàng khác $0$ có đúng một số $1$ đầu và các số $1$ đầu này nằm ở các cột phân biệt. Vì cột vế phải của hệ thuần nhất toàn $0$, toàn bộ $r$ số $1$ đầu đều ứng với $r$ ẩn chính phân biệt. Còn lại $n-r$ ẩn không bị ràng buộc, tức là ẩn tự do. $\square$

Bây giờ thử xét trường hợp số ẩn còn nhiều hơn số phương trình.

Một hệ có $m$ phương trình thì sau khi khử không thể có quá $m$ hàng khác $0$, nên $r\le m$. Nếu $m<n$, ta có $n-r\ge 1$.

Hệ có ít nhất một ẩn tự do, nên có vô số nghiệm. Từ đó ta có định lý sau:

**Định lý 2.** Một hệ thuần nhất mà số ẩn nhiều hơn số phương trình thì có vô số nghiệm.

Định lý này chỉ đúng cho hệ thuần nhất. Hệ không thuần nhất vẫn có thể vô nghiệm khi các phương trình mâu thuẫn. Hai phương trình $x+y=4$ và $2x+2y=9$ ở kì trước là một ví dụ. Nếu thêm ẩn $z$ không xuất hiện trong chúng, ta vẫn có ba ẩn trên hai phương trình, nhưng hệ vẫn vô nghiệm.

Nhìn lại Ví dụ 6: bốn phương trình, sáu ẩn. Chưa cần khử cũng biết trước nó có vô số nghiệm.

## Chỉ khử xuôi rồi tính ngược

Ta có thực sự cần đi hết đến dạng bậc thang rút gọn không?

Không nhất thiết. Nếu mục tiêu chỉ là tìm nghiệm, ta có thể dừng ngay sau pha xuôi, khi ma trận vừa đạt dạng bậc thang. Từ hàng cuối, ta tìm một ẩn rồi thế ngược lên các hàng phía trên. Cách làm này gọi là **thế ngược** (*back-substitution*).

**Ví dụ 7.** Dạng bậc thang (chưa rút gọn) của hệ ở Ví dụ 5 là

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 & \frac13 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right],
$$

tức là

$$
x_1+3x_2-2x_3+2x_5=0,\qquad x_3+2x_4+3x_6=1,\qquad x_6=\frac13.
$$

*Bước 1.* Giải mỗi phương trình theo ẩn chính của nó:

$$
x_1=-3x_2+2x_3-2x_5,\qquad x_3=1-2x_4-3x_6,\qquad x_6=\frac13.
$$

*Bước 2.* Từ phương trình cuối thế ngược lên trên. Thế $x_6=\frac13$ vào phương trình giữa:

$$
x_3=-2x_4,\qquad x_6=\frac13.
$$

Thế $x_3=-2x_4$ vào phương trình đầu:

$$
x_1=-3x_2-4x_4-2x_5.
$$

*Bước 3.* Đặt ẩn tự do $x_2=r$, $x_4=s$, $x_5=t$:

$$
x_1=-3r-4s-2t,\quad x_2=r,\quad x_3=-2s,\quad x_4=s,\quad x_5=t,\quad x_6=\frac13,
$$

đúng đáp án của Ví dụ 5.

**Ví dụ 8.** Ba ma trận sau đều ở dạng bậc thang nhưng chưa rút gọn. Hãy đọc trực tiếp xem mỗi hệ vô nghiệm, có nghiệm duy nhất hay có vô số nghiệm:

\(a\)

$$
\left[ \begin{array}{cccc|c} 1 & -3 & 7 & 2 & 5 \\ 0 & 1 & 2 & -4 & 1 \\ 0 & 0 & 1 & 6 & 9 \\ 0 & 0 & 0 & 0 & 1 \end{array} \right]
$$

Hàng cuối là $0=1$: hệ vô nghiệm.

\(b\)

$$
\left[ \begin{array}{cccc|c} 1 & -3 & 7 & 2 & 5 \\ 0 & 1 & 2 & -4 & 1 \\ 0 & 0 & 1 & 6 & 9 \\ 0 & 0 & 0 & 0 & 0 \end{array} \right]
$$

Hàng cuối là $0=0$, bỏ được. Ba ẩn $x_1,x_2,x_3$ ứng với số $1$ đầu là ẩn chính, $x_4$ tự do: hệ có vô số nghiệm.

\(c\)

$$
\left[ \begin{array}{cccc|c} 1 & -3 & 7 & 2 & 5 \\ 0 & 1 & 2 & -4 & 1 \\ 0 & 0 & 1 & 6 & 9 \\ 0 & 0 & 0 & 1 & 0 \end{array} \right]
$$

Hàng cuối cho $x_4=0$. Thế lên hàng ba được $x_3=9$, thế tiếp lên hàng hai được $x_2=-17$, thế lên hàng đầu được $x_1=-109$. Hệ có nghiệm duy nhất.

## Mấy sự thật về dạng bậc thang

Khi khử một ma trận, ta có thể chọn hàng và thứ tự biến đổi khác nhau, nên dạng bậc thang thu được không nhất thiết giống nhau. Nhưng nếu tiếp tục khử đến dạng bậc thang rút gọn thì kết quả cuối cùng luôn như nhau: mỗi ma trận chỉ có một dạng bậc thang rút gọn duy nhất.

Dù dạng bậc thang có thể khác nhau, vị trí của các số $1$ đầu thì không thay đổi. Những vị trí này gọi là **vị trí chốt** (*pivot positions*), các cột chứa chúng gọi là **cột chốt** (*pivot columns*), và số $1$ đầu tại mỗi vị trí chốt chính là **phần tử chốt** (*pivot*). Số hàng khác $0$ vì thế cũng không thay đổi.

**Ví dụ 9.** Dạng bậc thang của ma trận ở mục thuật toán là

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & -\frac72 & -6 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right].
$$

Các số $1$ đầu ở vị trí (hàng 1, cột 1), (hàng 2, cột 3), (hàng 3, cột 5). Ba vị trí này là các vị trí chốt; các cột chứa chúng là cột 1, 3, 5. Khi hệ có nghiệm (tức cột vế phải không phải cột chốt), các cột chốt ứng trực tiếp với các ẩn chính: ở Ví dụ 5, cột chốt là 1, 3, 6 và ẩn chính là $x_1,x_3,x_6$. (Ngược lại, với hệ vô nghiệm như ở Ví dụ 4(a) hay 8(a), chính cột vế phải trở thành cột chốt, ứng với hàng mâu thuẫn $0=1$.)

Máy tính chỉ xấp xỉ số, nên mỗi phép tính đều mang sai số làm tròn, và qua hàng nghìn bước sai số ấy có thể phình đến mức đáp án trở nên vô dụng (những thuật toán như vậy gọi là **không ổn định** (*unstable*), và ngành giải tích số nghiên cứu cách kiểm soát lỗi này—chẳng hạn qua việc chọn phần tử chốt). Bên cạnh độ chính xác, chi phí tính toán cũng rất quan trọng: với một hệ lớn cỡ $n\times n$, pha xuôi của phép khử Gauss chỉ tốn khoảng hai phần ba số phép tính của khử Gauss–Jordan—nói cách khác, khử Gauss–Jordan cần số phép tính nhiều hơn khoảng một nửa (gấp khoảng 1,5 lần) so với khử Gauss kèm thế ngược. Vì cả tốc độ lẫn độ chính xác số, các chương trình giải hệ lớn thường chỉ khử xuôi rồi thế ngược.

Những câu hỏi đặt ra ở kì trước—làm sao kiểm tra một hệ tuyến tính có nghiệm hay không, cùng một thứ tự khử cố định và dạng ma trận chuẩn để giải mọi hệ—giờ đã có lời đáp. Nhưng suốt hai kì vừa qua, ma trận mới chỉ là bảng ghi hệ số, còn vector vẫn được viết thành bộ số nằm ngang. Kì sau, ta sẽ xem ma trận như những đối tượng toán học thực thụ với các phép toán riêng, và viết vector như những ma trận một cột.

[^1]: **Ghi chú lịch sử.** Dù các phiên bản của phương pháp này đã được biết đến từ trước, phép khử có hệ thống trở nên nổi bật trong tính toán khoa học nhờ công trình thiên văn của Carl Friedrich Gauss. Ngày 1 tháng 1 năm 1801, nhà thiên văn người Sicily và linh mục Công giáo Giuseppe Piazzi (1746–1826) phát hiện một thiên thể mờ mà ông cho là một "hành tinh bị thiếu". Ông đặt tên cho nó là Ceres (ngày nay được phân loại là một hành tinh lùn), thu được một số quan sát vị trí hạn chế cho tới tháng 2, rồi mất dấu nó khi nó tiến gần Mặt Trời. Gauss, khi ấy mới 24 tuổi, đã tìm lại quỹ đạo của Ceres từ những dữ liệu ít ỏi ấy bằng một phương pháp phi tuyến ba quan sát; công trình đó gây tiếng vang khi Ceres được tìm thấy trở lại trong chòm sao Xử Nữ vào giao thừa 1801–1802—gần đúng một năm sau ngày phát hiện và khoảng mười tháng rưỡi sau khi mất dấu—rất gần vị trí Gauss đã dự báo. Về sau, khi hiệu chỉnh quỹ đạo của Ceres và các thiên thể khác như tiểu hành tinh Pallas từ nhiều quan sát hơn số ẩn, Gauss áp dụng phương pháp bình phương tối thiểu (công bố trong *Theoria Motus*, 1809) và giải các hệ phương trình chuẩn thu được bằng bố cục khử có hệ thống (trình bày trong bài viết năm 1810 về Pallas, xuất bản năm 1811) mà ngày nay gọi là "phép khử Gauss". Phần mở rộng khử tiếp các số phía trên các phần tử chốt—**phép khử Gauss–Jordan**—sau đó được kỹ sư trắc địa người Đức Wilhelm Jordan trình bày và phổ biến trong ấn bản thứ ba của cuốn cẩm nang trắc địa *Handbuch der Vermessungskunde*, xuất bản năm 1888. *Nguồn:* NASA/JPL, "Ceres: Keeping Well-Guarded Secrets for 215 Years"; MacTutor, "Carl Friedrich Gauss"; S. C. Althoen và R. McLaughlin, "Gauss-Jordan Reduction: A Brief History," *The American Mathematical Monthly* 94(2), 1987, pp. 130–142, JSTOR 2322413; Stephen M. Stigler, "Gauss and the Invention of Least Squares," *The Annals of Statistics* 9(3), 1981, pp. 465–474, doi:10.1214/aos/1176345451.
