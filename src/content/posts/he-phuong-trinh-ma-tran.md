---
title: "Gửi Tôi Của Năm Mười Sáu Tuổi: Giá Như Khi Ấy Đại Số Tuyến Tính Được Viết Thế Này. Kì 1 - Giới thiệu hệ phương trình tuyến tính"
description: "Kì 1 chuỗi đại số tuyến tính cho THPT: hệ phương trình tuyến tính là gì, nghiệm hình học của hai phương trình hai ẩn, ba khả năng nghiệm của một hệ, và vì sao nên viết hệ dưới dạng ma trận."
date: 2026-09-18
category: "Đại số tuyến tính"
tags: ["Linear Algebra"]
draft: false
lang: vi
translationKey: he-phuong-trinh-ma-tran
tldrEn: "A system of linear equations collects several linear equations sharing the same unknowns; geometrically, two lines in the plane either meet once, are parallel, or coincide."
tldrVi: "Hệ phương trình tuyến tính gom nhiều phương trình tuyến tính chung các ẩn số; về hình học, hai đường thẳng trong mặt phẳng hoặc cắt nhau tại một điểm, song song, hoặc trùng nhau."
vocab:
  - { en: "system of linear equations", vi: "hệ phương trình tuyến tính" }
  - { en: "solution", vi: "nghiệm" }
  - { en: "geometric picture", vi: "hình ảnh hình học" }
  - { en: "parallel", vi: "song song" }
  - { en: "coincide", vi: "trùng nhau" }
  - { en: "unknown", vi: "ẩn số" }
---
Hệ hai phương trình hai ẩn là thứ ta đã quá quen thuộc từ những năm cấp hai:

$$
\begin{cases} x+y=5\\ 2x-y=1. \end{cases}
$$

Từ THCS, ta đã biết cách giải những hệ như thế này bằng phương pháp thế hoặc phương pháp cộng đại số. Trong phương pháp cộng, ta nhân các phương trình với những số thích hợp rồi cộng hoặc trừ chúng để loại bớt một ẩn.

Với hai hay ba ẩn, ta còn có thể xoay xở giải bằng tay. Nhưng với hàng chục, hàng trăm hay hàng nghìn ẩn hay phương trình, cách viết và cách khử từng phương trình trở nên cồng kềnh và rất mất thời gian. Do đó, ngay từ đầu đại số tuyến tính đặt ra hai câu hỏi cơ bản:

> Làm sao biết một hệ phương trình tuyến tính bất kỳ có nghiệm hay vô nghiệm, và có một quy trình hệ thống nào để giải mọi hệ phương trình tuyến tính như vậy không?

Một quy trình như thế đã được viết ra từ khoảng hai nghìn năm trước. Sách *Cửu Chương Toán Thuật* của Trung Hoa đã đặt ra bài toán sau. Ba bó lúa loại tốt, hai bó loại vừa và một bó loại kém cho $39$ đấu thóc. Hai bó tốt, ba bó vừa và một bó kém cho $34$ đấu. Một bó tốt, hai bó vừa và ba bó kém cho $26$ đấu. Hỏi một bó mỗi loại cho bao nhiêu đấu thóc?

Gọi số đấu thóc của một bó loại tốt, vừa, kém lần lượt là $x,y,z$. Bài toán trở thành hệ

$$
\begin{cases} 3x+2y+z=39\\ 2x+3y+z=34\\ x+2y+3z=26. \end{cases}
$$

Ba ẩn, ba phương trình. Phép thế vẫn làm được, nhưng đã bắt đầu rối, và người thời ấy không có chữ $x,y,z$ để thế. Họ xếp các con số bằng que tính lên bàn tính rồi khử thẳng trên những con số đó. Cuối bài, ta sẽ giải lại đúng bài toán này theo cách của họ.

Muốn có một quy trình giải cho mọi hệ như vậy, trước hết cần hiểu từng phương trình trong hệ.

## Phương trình tuyến tính là gì?

Chữ "tuyến tính" là từ Hán Việt, trong đó "tuyến" nghĩa là đường. Nó dịch từ chữ *linear* của tiếng Anh, vốn cũng gốc từ *line*, tức đường thẳng. Tên gọi này đến từ chỗ một phương trình tuyến tính hai ẩn không suy biến (có ít nhất một hệ số của ẩn khác $0$) luôn biểu diễn một đường thẳng.

Giải một phương trình là tìm tất cả các nghiệm của nó. Nếu có ít nhất một hệ số khác $0$, một phương trình tuyến tính hai ẩn có vô số nghiệm, nên không thể tìm từng nghiệm một. Muốn nắm được hết, ta phải hiểu các nghiệm liên hệ với nhau thế nào, để chỉ từ vài nghiệm mà biết được tất cả. Các câu hỏi trong mục này đều xoay quanh chuyện đó.

### Một dạng biểu thức chung

Nhìn vế trái của ba phương trình trong bài toán bó lúa.

$$
3x+2y+z,\qquad 2x+3y+z,\qquad x+2y+3z.
$$

Mỗi ẩn chỉ được nhân với một số, rồi các kết quả được cộng lại.

Dạng này ta còn gặp trong hình học tọa độ. Với $a_1,a_2,a_3$ không đồng thời bằng $0$, phương trình

$$
a_1x+a_2y+a_3z=d
$$

biểu diễn một mặt phẳng trong $Oxyz$. Vậy mỗi phương trình của bài bó lúa là một mặt phẳng, và nghiệm của hệ là điểm chung của ba mặt phẳng ấy.

Bớt đi một ẩn, với $a,b$ không đồng thời bằng $0$, phương trình

$$
ax+by=c
$$

biểu diễn một đường thẳng trong $Oxy$. Mặt phẳng khó vẽ và khó nhìn hơn đường thẳng nhiều, nên các mục tiếp theo làm với hai ẩn trước, rồi mới quay lại ba ẩn ở mục "Nhiều ẩn hơn".

Ta đặt tên cho vế trái. Với hai ẩn, gọi

$$
L(x,y)=ax+by.
$$

$L$ là một hàm số hai biến. Hàm số quen thuộc mà ta hay gặp nhận vào một số, còn $L$ nhận vào một cặp số $(x,y)$, rồi trả ra một số. Phương trình $ax+by=c$ viết gọn thành

$$
L(x,y)=c,
$$

và giải nó là tìm mọi cặp số mà $L$ trả ra đúng $c$.

Chẳng hạn, với $L(x,y)=2x+3y$ và $c=5$, thử vài cặp số.

$$
L(1,1)=5,\qquad L(4,-1)=5,\qquad L(-2,3)=5.
$$

Ba cặp số này đều là nghiệm của $2x+3y=5$, nên ba điểm tương ứng đều nằm trên đường thẳng đó.

![Đường thẳng trên mặt phẳng Oxy](/images/he-phuong-trinh-ma-tran/duong-thang-oxy.svg)

### Có tạo được nghiệm mới từ nghiệm cũ không?

Ba nghiệm trên có được nhờ đoán. Đường thẳng $2x+3y=5$ có vô số điểm, và đoán từng cặp số thì không bao giờ hết. Đã có vài nghiệm trong tay, có cách nào dùng chúng để làm ra nghiệm mới mà không phải đoán tiếp không? Vế trái $ax+by$ chỉ được dựng từ hai phép, nhân với một số và cộng. Vì vậy, hai phép đáng thử trước tiên trên các nghiệm cũng là hai phép ấy, cộng hai cặp số với nhau và nhân một cặp số với một số. Thử xem chúng có còn ra nghiệm không.

Để cộng được hai nghiệm, ta coi mỗi cặp số $(x,y)$ là vector $\overrightarrow{OM}$ đi từ gốc $O$ tới điểm $M(x,y)$. Hai điểm thì không cộng được với nhau, còn hai vector thì cộng được và nhân được với một số trên từng tọa độ, theo đúng quy tắc trong hình học tọa độ.

*Ký hiệu. Trong bài, vector được viết bằng chữ cái thường có mũi tên bên trên, như $\vec{u}$, $\vec{v}$.*

Thử cộng hai nghiệm đầu.

$$
(1,1)+(4,-1)=(5,0),\qquad L(5,0)=2\cdot5+3\cdot0=10.
$$

![Tổng hai nghiệm](/images/he-phuong-trinh-ma-tran/tong-hai-nghiem.svg)

$10\neq5$, nên $(5,0)$ không phải nghiệm. Vậy $10$ ở đâu ra? Để ý $10=5+5$, tức là

$$
L(5,0)=L(1,1)+L(4,-1).
$$

Giá trị của $L$ tại tổng hai nghiệm bằng tổng hai giá trị của $L$ tại từng nghiệm. Nhưng hai nghiệm cùng cho $5$, nên $10$ cũng có thể chỉ tình cờ bằng $2\cdot5$. Để chắc, thử với hai cặp số cho hai kết quả khác nhau.

$$
L(1,1)=5,\qquad L(2,0)=4.
$$

Cộng hai cặp số, $(1,1)+(2,0)=(3,1)$, thì

$$
L(3,1)=9=5+4=L(1,1)+L(2,0).
$$

Lần này $9$ không phải gấp đôi $5$ hay gấp đôi $4$. Nó đúng là tổng $5+4$. Vậy $10$ ở trên là $5+5$, và nếu quy luật này luôn đúng thì cộng hai nghiệm của $2x+3y=5$ sẽ luôn cho $5+5=10$, không bao giờ cho $5$.

![Cộng hai vector](/images/he-phuong-trinh-ma-tran/cong-hai-vector.svg)

Hình trên cho thấy tính chất này trông như thế nào. Mỗi đường nét đứt gom những điểm cho cùng một giá trị của $L$, và các đường $L=4$, $L=5$, $L=9$ song song với nhau. Đầu mút của $\vec{u}$ nằm trên đường $L=5$, đầu mút của $\vec{v}$ nằm trên đường $L=4$. Cộng hai vector theo quy tắc hình bình hành, đỉnh thứ tư của hình bình hành là đầu mút của $\vec{u}+\vec{v}$, và đỉnh ấy rơi đúng lên đường $L=9$, tức đường có giá trị $5+4$.

Thử thêm phép nhân với một số. Gấp đôi nghiệm $(1,1)$ thành $(2,2)$ thì

$$
L(2,2)=10=2\cdot L(1,1).
$$

![Gấp đôi nghiệm](/images/he-phuong-trinh-ma-tran/gap-doi.svg)

Gấp đôi vector thì đầu mút đi xa gốc gấp đôi, và rơi lên đường $L=10$, gấp đôi đường $L=5$.

Hai đẳng thức $L(3,1)=L(1,1)+L(2,0)$ và $L(2,2)=2L(1,1)$ có đúng với mọi cặp số và mọi $a,b$ không, hay chỉ tình cờ đúng với mấy con số vừa chọn? Nếu chúng luôn đúng, ta sẽ biết trước $L$ cho ra số nào khi cộng hai nghiệm hay nhân một nghiệm với một số, mà không cần thử từng trường hợp.

### Hai tính chất của $L$

Kiểm tra phép cộng trước. Lấy hai vector bất kỳ

$$
\vec{u}=(x_1,y_1),\qquad \vec{v}=(x_2,y_2),
$$

thì

$$
\vec{u}+\vec{v}=(x_1+x_2,\;y_1+y_2).
$$

Đưa vector này vào $L$, tức thay $x=x_1+x_2$ và $y=y_1+y_2$ vào $ax+by$, rồi phá ngoặc và gom lại.

$$
\begin{aligned}
L(\vec{u}+\vec{v}) &= a(x_1+x_2)+b(y_1+y_2) \\
        &= (ax_1+by_1)+(ax_2+by_2) \\
        &= L(\vec{u})+L(\vec{v}).
\end{aligned}
$$

Cộng hai vector trước rồi đưa vào $L$, hay đưa từng vector vào $L$ rồi cộng hai kết quả, đều ra cùng một số.

Với phép nhân, lấy $\vec{u}=(x,y)$ bất kỳ và số $k$ bất kỳ.

$$
L(k\vec{u})=a(kx)+b(ky)=k(ax+by)=kL(\vec{u}).
$$

Nhân vector với $k$ thì kết quả của $L$ cũng bị nhân với $k$.

Cả hai phép tính chỉ dùng phá ngoặc, nên chúng đúng với mọi $a,b$ và mọi vector, không riêng mấy con số lúc nãy.

$$
L(\vec{u}+\vec{v})=L(\vec{u})+L(\vec{v}),\qquad L(k\vec{u})=kL(\vec{u}).
$$

Hình dưới vẽ lại hai tính chất cho vector bất kỳ. Cộng hai vector thì đỉnh thứ tư của hình bình hành rơi lên đường có giá trị $L(\vec{u})+L(\vec{v})$. Nhân vector với $2$, với $3$ thì đầu mút rơi lên các đường có giá trị gấp $2$, gấp $3$ lần.

![Hai tính chất của nghiệm](/images/he-phuong-trinh-ma-tran/hai-tinh-chat.svg)

Một hàm có hai tính chất này được gọi là **ánh xạ tuyến tính**, khái niệm trung tâm của cả môn học.

> **Ghi chú lịch sử.** Hai đẳng thức trên được dùng rất lâu trước khi trở thành một định nghĩa. Năm 1844, Hermann Grassmann viết cuốn *Ausdehnungslehre*, trong đó ông cộng các đại lượng có hướng và nhân chúng với số theo đúng những quy tắc ta vừa dùng. Cuốn sách khó đọc và gần như không ai để ý. Năm 1888, Giuseppe Peano đọc lại Grassmann và viết cuốn *Calcolo geometrico*. Ở chương IX, ông liệt kê các tiên đề cho một tập hợp có phép cộng và phép nhân với số, gần giống định nghĩa không gian vector ngày nay, rồi định nghĩa một phép biến đổi tuyến tính (ông gọi là *phép biến đổi phân phối*) bằng cả hai điều kiện giữ nguyên phép cộng vector và phép nhân với số. Peano không phát minh ra hai tính chất $L(\vec{u}+\vec{v})=L(\vec{u})+L(\vec{v})$ và $L(k\vec{u})=kL(\vec{u})$. Ông nhận ra rằng đó là điểm chung của các phép tính cũ, và lấy chúng làm định nghĩa.

### Khi nào tổng hai nghiệm vẫn là nghiệm?

Giả sử $\vec{u},\vec{v}$ đều là nghiệm của $L(x,y)=c$, tức

$$
L(\vec{u})=L(\vec{v})=c.
$$

Theo tính chất cộng,

$$
L(\vec{u}+\vec{v})=L(\vec{u})+L(\vec{v})=2c.
$$

Muốn $\vec{u}+\vec{v}$ vẫn là nghiệm của chính $L(x,y)=c$, ta cần $2c=c$, nên

$$
c=0.
$$

Khi $c=0$, nếu $L(\vec{u})=0$ và $L(\vec{v})=0$, thì với mọi số $\alpha,\beta$, vector $\alpha\vec{u}+\beta\vec{v}$ cũng là nghiệm. Chỉ cần dùng lần lượt hai tính chất của $L$. Tính chất cộng tách $L$ của một tổng thành tổng hai giá trị, tính chất nhân đưa $\alpha$ và $\beta$ ra ngoài, rồi thay $L(\vec{u})=L(\vec{v})=0$.

$$
\begin{aligned}
L(\alpha\vec{u}+\beta\vec{v}) &= L(\alpha\vec{u})+L(\beta\vec{v}) \\
        &= \alpha L(\vec{u})+\beta L(\vec{v}) \\
        &= \alpha\cdot0+\beta\cdot0=0.
\end{aligned}
$$

Mọi biểu thức dạng $\alpha\vec{u}+\beta\vec{v}$ lập từ hai nghiệm—được gọi là một **tổ hợp tuyến tính** (*linear combination*) của $\vec{u}$ và $\vec{v}$—cũng là nghiệm (và điều tương tự đúng cho mọi tổ hợp tuyến tính hữu hạn $\sum_{i=1}^{k}\alpha_i\vec{u}_i$). Đây là nguyên lý chồng chất (*superposition*). Trên hình, $2x+3y=0$ là đường thẳng qua gốc tọa độ. Cộng hai vector nằm trên nó, hay kéo một vector dài gấp ba, ta vẫn ở trên đường thẳng ấy.

![Hệ thuần nhất qua gốc tọa độ](/images/he-phuong-trinh-ma-tran/thuan-nhat-qua-goc.svg)

Phương trình có vế phải khác $0$ không có tính chất này. Vì vậy, ở mục Định nghĩa, trường hợp vế phải bằng $0$ sẽ có tên riêng.

> **Ghi chú lịch sử.** Tính chất "cộng hai nghiệm vẫn ra nghiệm" được chú ý từ vật lý trước. Giữa thế kỷ 18, nhiều nhà toán học tranh cãi xem một sợi dây đàn rung như thế nào. Năm 1753, Daniel Bernoulli cho rằng mọi chuyển động của dây đều là tổng của những dao động hình sin đơn giản, mỗi dao động với một biên độ thích hợp. Lập luận ấy đứng được vì phương trình của dây rung cũng có vế phải bằng $0$, giống $L=0$ ở trên. Mỗi dao động đơn giản là một nghiệm, và tổng các nghiệm vẫn là nghiệm. Tranh luận quanh ý tưởng của Bernoulli kéo dài hàng chục năm, và câu hỏi nó để lại về sau dẫn tới chuỗi Fourier.

### Từ hai nghiệm ra mọi nghiệm

Giờ quay lại câu hỏi ở đầu mục, tạo nghiệm mới từ những nghiệm đã có.

Với $2x+3y=0$, việc này dễ, vì cộng hai nghiệm hay nhân một nghiệm với một số vẫn ra nghiệm. Với $2x+3y=5$ thì hỏng, và thủ phạm là số $5$ ở vế phải. Mỗi nghiệm mang theo một số $5$, cộng hai nghiệm thì thành $10$. Vậy thử đưa bài toán về trường hợp đã làm được, tức là khử số $5$ đi để quay về vế phải bằng $0$.

Cộng hai nghiệm thì hai số $5$ dồn lại thành $10$. Trừ thì hai số $5$ triệt tiêu nhau. Lấy hai nghiệm đã đoán được $\vec{p}=(1,1)$ và $\vec{q}=(4,-1)$, rồi đặt

$$
\vec{a}=\vec{q}-\vec{p}=(3,-2).
$$

Theo hai tính chất của $L$,

$$
L(\vec{a})=L(\vec{q}-\vec{p})=L(\vec{q})-L(\vec{p})=5-5=0,
$$

nên $\vec{a}$ là một nghiệm của $2x+3y=0$. Hiệu hai nghiệm của phương trình vế phải bằng $5$ là nghiệm của phương trình vế phải bằng $0$.

Có $\vec{a}$ trong tay, giờ dùng nó để tạo nghiệm mới cho $2x+3y=5$. Cộng vào $\vec{p}$ một nghiệm của $2x+3y=0$ thì giá trị của $L$ chỉ tăng thêm $0$, nên vẫn bằng $5$. Mà nghiệm của $2x+3y=0$ thì có bao nhiêu cũng được. Theo tính chất nhân với một số, $L(t\vec{a})=tL(\vec{a})=t\cdot0=0$, nên mọi bội $t\vec{a}$ đều là nghiệm. Với mọi số $t$,

$$
L(\vec{p}+t\vec{a})=L(\vec{p})+tL(\vec{a})=5+0=5,
$$

nên $\vec{p}+t\vec{a}=(1+3t,\;1-2t)$ luôn là nghiệm của $2x+3y=5$.

Đến đây mới được một nửa. Ta đã biết mọi điểm dạng $\vec{p}+t\vec{a}$ đều là nghiệm, nhưng chưa biết có nghiệm nào nằm ngoài dạng đó hay không. Muốn nói tập nghiệm của $2x+3y=5$ đúng bằng tập các điểm $\vec{p}+t\vec{a}$, phải chứng minh cả hai chiều.

1.  Mọi điểm dạng $\vec{p}+t\vec{a}$ đều là nghiệm. Chiều này vừa làm xong. Nó bảo đảm công thức không sinh ra điểm nào sai.

2.  Mọi nghiệm đều viết được dưới dạng $\vec{p}+t\vec{a}$ với một số $t$ nào đó. Chiều này bảo đảm công thức không bỏ sót nghiệm nào.

Đây cũng là cách chứng minh hai tập hợp bằng nhau, phải chỉ ra mỗi tập nằm trong tập kia. Thiếu chiều thứ hai thì công thức $\vec{p}+t\vec{a}$ có thể chỉ cho một phần của tập nghiệm.

Giờ làm chiều thứ hai. Lấy một nghiệm $\vec{w}$ bất kỳ của $2x+3y=5$. Cần chứng tỏ $\vec{w}$ cũng có dạng $\vec{p}+t\vec{a}$. Xét hiệu $\vec{w}-\vec{p}$. Theo hai tính chất của $L$,

$$
L(\vec{w}-\vec{p})=L(\vec{w})-L(\vec{p})=5-5=0.
$$

Gọi tọa độ của hiệu này là $(m,n)$. Đẳng thức trên nói rằng $2m+3n=0$, tức là

$$
n=-\frac{2}{3}m.
$$

Thay $n=-\frac{2}{3}m$ vào $\vec{w}-\vec{p}=(m,n)$,

$$
\vec{w}-\vec{p}=\left(m,\;-\frac{2}{3}m\right)=\frac{m}{3}\,(3,-2)=\frac{m}{3}\,\vec{a}.
$$

Đặt $t=\frac{m}{3}$, ta được $\vec{w}=\vec{p}+t\vec{a}$. Vậy mọi nghiệm đều có dạng này. Từ hai nghiệm đoán được lúc đầu, ta viết ra được mọi nghiệm.

$$
(x,y)=(1+3t,\;1-2t),\qquad t\in\mathbb{R}.
$$

![Từ hai nghiệm ra mọi nghiệm](/images/he-phuong-trinh-ma-tran/tu-hai-nghiem.svg)

Trên hình, $\vec{a}$ nằm trên đường $2x+3y=0$ đi qua gốc tọa độ. Đặt $\vec{a}$ nối tiếp vào đầu mút của $\vec{p}$ thì ta đi dọc theo đường $2x+3y=5$. Cho $t$ chạy qua mọi số thực, điểm $\vec{p}+t\vec{a}$ chạy khắp đường thẳng ấy.

Ai đã học phương trình tham số của đường thẳng sẽ nhận ra đây chính là nó, với $\vec{a}$ là vector chỉ phương. Ở đây, vector chỉ phương hiện ra từ hiệu của hai nghiệm, không cần biết trước.

### Nhiều ẩn hơn

Với ba ẩn,

$$
L(x,y,z)=a_1x+a_2y+a_3z,
$$

và (khi $a_1,a_2,a_3$ không đồng thời bằng $0$) phương trình $L(x,y,z)=d$ là một mặt phẳng trong không gian, giống ba phương trình của bài bó lúa. Hình dưới vẽ phần mặt phẳng $x+y+z=3$ nằm trong góc phần tám thứ nhất, là tam giác giới hạn bởi ba giao điểm với các trục tọa độ.

![Phần mặt phẳng x + y + z = 3 trong góc phần tám thứ nhất](/images/he-phuong-trinh-ma-tran/mat-phang-oxyz.svg)

Chẳng hạn, với $L(x,y,z)=2x-y+3z$ thì

$$
L(1,2,4)=2\cdot1-2+3\cdot4=12.
$$

Với $n$ ẩn, vector có $n$ tọa độ. Không vẽ được mũi tên nữa, nên ta viết vector bằng chữ in đậm dưới dạng bộ $n$ số, $\mathbf{x}=(x_1,\ldots,x_n)$ (sang Kì 3 ta cũng sẽ viết vector như một ma trận một cột). Cộng vector và nhân vector với số vẫn làm trên từng tọa độ.

$$
L(\mathbf{x})=a_1x_1+\cdots+a_nx_n.
$$

Kiểm tra lại hai tính chất của $L$ với $n$ tọa độ. Lấy

$$
\mathbf{u}=(u_1,\ldots,u_n),\qquad \mathbf{v}=(v_1,\ldots,v_n).
$$

Cộng từng tọa độ, ta được $\mathbf{u}+\mathbf{v}=(u_1+v_1,\ldots,u_n+v_n)$, nên

$$
\begin{aligned}
L(\mathbf{u}+\mathbf{v}) &= a_1(u_1+v_1)+\cdots+a_n(u_n+v_n) \\
        &= (a_1u_1+\cdots+a_nu_n)+(a_1v_1+\cdots+a_nv_n) \\
        &= L(\mathbf{u})+L(\mathbf{v}).
\end{aligned}
$$

Với số $k$ bất kỳ, $k\mathbf{u}=(ku_1,\ldots,ku_n)$, nên

$$
L(k\mathbf{u})=a_1(ku_1)+\cdots+a_n(ku_n)=k(a_1u_1+\cdots+a_nu_n)=kL(\mathbf{u}).
$$

Vẫn chỉ là phá ngoặc rồi gom lại, giống hệt trường hợp hai ẩn, chỉ dài hơn.

Có hai tính chất này thì nguyên lý chồng chất cũng còn đúng. Nếu $L(\mathbf{u})=0$ và $L(\mathbf{v})=0$, thì với mọi số $\alpha,\beta$,

$$
L(\alpha \mathbf{u}+\beta \mathbf{v})=L(\alpha \mathbf{u})+L(\beta \mathbf{v})=\alpha L(\mathbf{u})+\beta L(\mathbf{v})=0.
$$

### Định nghĩa

Những biểu thức ta gặp từ đầu mục đều có cùng một dạng

$$
a_1x_1+\cdots+a_nx_n.
$$

Mỗi ẩn chỉ được nhân với một hằng số, rồi các kết quả được cộng lại. Không có $x^2$, không có $xy$, cũng không có $\sin x$ hay $\sqrt{x}$.

Ta gọi phương trình

$$
a_1x_1+\cdots+a_nx_n=b \tag{1}
$$

là **phương trình tuyến tính** (*linear equation*) theo $n$ ẩn $x_1, x_2, \dots, x_n$. Các số $a_1,\ldots,a_n,b$ là hằng số.

Nếu phương trình dùng để biểu diễn đường thẳng hoặc mặt phẳng, các hệ số $a_i$ không được đồng thời bằng $0$:

$$
a_1x + a_2y = b \tag{2}
$$

với $a_1, a_2$ không đồng thời bằng $0$, và

$$
a_1x + a_2y + a_3z = b \tag{3}
$$

với $a_1, a_2, a_3$ không đồng thời bằng $0$.

Trường hợp riêng khi $b = 0$, phương trình (1) trở thành

$$
a_1x_1 + a_2x_2 + \cdots + a_nx_n = 0 \tag{4}
$$

và được gọi là **phương trình tuyến tính thuần nhất** (*homogeneous linear equation*) theo các ẩn $x_1, x_2, \dots, x_n$. Thay $x_1=\cdots=x_n=0$ vào vế trái, ta được

$$
a_1\cdot0+\cdots+a_n\cdot0=0.
$$

Vế trái luôn bằng $0$ nên $(0,\ldots,0)$ luôn là nghiệm. Nghiệm này được gọi là nghiệm tầm thường.

**Ví dụ 1 (Nhận diện phương trình tuyến tính).** Nhìn vào một phương trình, chỉ cần hỏi mỗi ẩn có được nhân với hằng số rồi các kết quả được cộng lại không. $x^2$, $xy$, $\sqrt{x}$, $\sin x$ đều trả lời "không". Các phương trình sau là tuyến tính.

$$
x + 3y = 7, \quad x_1 - 2x_2 - 3x_3 + x_4 = 0,
$$

$$
\frac{1}{2}x - y + 3z = -1, \quad x_1 + x_2 + \cdots + x_n = 1.
$$

Còn các phương trình sau thì không tuyến tính.

$$
x + 3y^2 = 4, \quad 3x + 2y - xy = 5,
$$

$$
\sin x + y = 0, \quad \sqrt{x_1} + 2x_2 + x_3 = 1.
$$

Lấy $f(x,y)=x+3y^2$ để thấy vì sao.

$$
f(0,2)=12,\qquad 2f(0,1)=2\cdot 3=6.
$$

Nếu $f$ tuyến tính thì $f(0,2)$ phải bằng $2f(0,1)$. Thực tế $12\neq 6$, nên $f$ không thể tuyến tính.

## Hệ phương trình và nghiệm

$$
\begin{cases} 5x + y = 3 \\ 2x - y = 4 \end{cases} \tag{5}
$$

$$
\begin{cases}
4x_1 - x_2 + 3x_3 = -1 \\
3x_1 + x_2 + 9x_3 = -4
\end{cases} \tag{6}
$$

Với hai hoặc ba phương trình, ta còn có thể đặt tên riêng cho từng hệ số. Nhưng khi số phương trình và số ẩn tăng lên, cách đó nhanh chóng trở nên rối. Ta cần một ký hiệu cho câu rất đơn giản: hệ số của ẩn thứ $j$ trong phương trình thứ $i$. Ta gọi nó là $a_{ij}$: chỉ số $i$ cho biết phương trình thứ mấy, còn $j$ cho biết ẩn thứ mấy. Chẳng hạn trong (6), $a_{12}=-1$, vì $-1$ là hệ số của $x_2$ trong phương trình thứ nhất. Xếp các hệ số của (6) thành bảng nhỏ:

$$
\begin{array}{c|ccc} & x_1 & x_2 & x_3\\ \hline \text{PT 1} & 4 & -1 & 3\\ \text{PT 2} & 3 & 1 & 9 \end{array}
$$

Trong bảng ấy, $i$ trở thành số hàng và $j$ trở thành số cột: $a_{12}=-1$ nằm ở hàng 1 cột 2, $a_{23}=9$ nằm ở hàng 2 cột 3. Với ký hiệu ấy, một hệ $m$ phương trình, $n$ ẩn được viết:

$$
\begin{cases}
a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n = b_1 \\
a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n = b_2 \\
\vdots \\
a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n = b_m
\end{cases} \tag{7}
$$

Hệ (7) được gọi là một **hệ phương trình tuyến tính** (*system of linear equations*) gồm $m$ phương trình, $n$ ẩn. Đó là một số hữu hạn phương trình tuyến tính của cùng các ẩn $x_1,\ldots,x_n$, xét chung với nhau. Giải hệ là tìm những giá trị của các ẩn làm cho mọi phương trình trong hệ cùng đúng.

Với hệ (5), $(1,-2)$ là một **nghiệm** vì thay $x=1,y=-2$ vào thì cả hai phương trình đều đúng. Tổng quát, một nghiệm của hệ $n$ ẩn là một bộ

$$
(s_1,\ldots,s_n)
$$

sao cho thay $x_i=s_i$ vào thì mọi phương trình đều đúng.

## Hệ hai ẩn nhìn theo hình học

Với hai ẩn, mỗi phương trình là một đường thẳng. Một nghiệm $(x,y)$ của hệ phải thỏa cả hai phương trình.

Thỏa phương trình thứ nhất nghĩa là điểm $(x,y)$ nằm trên đường thứ nhất.

Thỏa phương trình thứ hai nghĩa là nó nằm trên đường thứ hai.

Vậy nghiệm của hệ chính là điểm nằm trên cả hai đường—tức giao điểm.

Hai đường có thể:

1.  không gặp nhau;

2.  gặp tại một điểm;

3.  trùng nhau.

Tương ứng, hệ vô nghiệm, có một nghiệm, hoặc có vô số nghiệm.

![Ba kịch bản nghiệm của một hệ](/images/he-phuong-trinh-ma-tran/ba-kich-ban.svg)

Hai đường thẳng phân biệt có thể có đúng hai điểm chung không?

Vậy hệ hai phương trình hai ẩn có thể có đúng hai nghiệm không?

Không. Nếu hệ có hai nghiệm khác nhau, hai đường phải đi qua hai điểm chung ấy. Hai đường thẳng đi qua cùng hai điểm phân biệt thì chính là cùng một đường, nên chúng có vô số điểm chung.

## Hệ ba ẩn nhìn theo hình học

Với ba ẩn, mỗi phương trình là một mặt phẳng trong $Oxyz$, và nghiệm của hệ là điểm chung của các mặt phẳng ấy. Bài toán bó lúa chính là ba mặt phẳng như vậy.

Ba mặt phẳng có nhiều cách nằm hơn hai đường thẳng.

1.  Cắt nhau tại đúng một điểm. Hệ có một nghiệm. Bài toán bó lúa thuộc trường hợp này, và điểm chung là $\left(\frac{37}{4},\frac{17}{4},\frac{11}{4}\right)$.

2.  Cùng đi qua một đường thẳng, như các trang của một cuốn sách mở quanh gáy. Hệ có vô số nghiệm, nằm trên đường thẳng đó.

3.  Trùng nhau. Mọi điểm trên mặt phẳng đều là nghiệm. Ví dụ 5 ở mục sau thuộc trường hợp này.

4.  Không có điểm chung nào. Có thể vì ít nhất hai mặt phẳng song song và phân biệt với nhau. Nhưng cũng có thể không cặp nào song song mà hệ vẫn vô nghiệm, khi ba mặt phẳng cắt nhau từng đôi theo ba đường thẳng song song phân biệt, tạo thành một hình lăng trụ.

![Ba mặt phẳng](/images/he-phuong-trinh-ma-tran/ba-mat-phang.svg)

Trường hợp lăng trụ không có ở hai chiều. Hai đường thẳng không song song thì chắc chắn cắt nhau, còn ba mặt phẳng không song song với nhau vẫn có thể không có điểm chung nào. Vì vậy với ba ẩn, xét riêng từng cặp phương trình không đủ để biết hệ có nghiệm hay không.

Dù vậy, số nghiệm vẫn chỉ có thể là $0$, $1$ hoặc vô số, với cùng lý do như ở hai chiều. Nếu hệ có hai nghiệm khác nhau thì cả ba mặt phẳng đều chứa hai điểm ấy. Một mặt phẳng chứa hai điểm thì chứa luôn đường thẳng đi qua chúng. Vậy cả ba mặt phẳng có chung một đường thẳng, và hệ có vô số nghiệm.

## Bốn ví dụ mẫu

**Ví dụ 2.** Một nghiệm

$$
\begin{cases} x - y = 1 \\ 2x + y = 6 \end{cases}
$$

Lấy phương trình thứ hai trừ hai lần phương trình thứ nhất:

$$
(2x+y)-2(x-y)=6-2,
$$

nên

$$
3y=4.
$$

Sau khi khử, hệ trở thành:

$$
\begin{cases} x - y = 1 \\ 3y = 4 \end{cases}
$$

Ta được $y = \frac{4}{3}$ và $x = \frac{7}{3}$, nên hai đường thẳng cắt nhau tại đúng một điểm $\left(\frac{7}{3}, \frac{4}{3}\right)$.

![Ví dụ 2: hai đường thẳng cắt nhau](/images/he-phuong-trinh-ma-tran/vd2-cat-nhau.svg)

**Ví dụ 3.** Vô nghiệm

$$
\begin{cases} x + y = 4 \\ 3x + 3y = 6 \end{cases}
$$

Từ phương trình đầu,

$$
x+y=4.
$$

Nhân cả hai vế với $3$:

$$
3x+3y=12.
$$

Nhưng phương trình thứ hai lại yêu cầu

$$
3x+3y=6.
$$

Cùng một biểu thức $3x+3y$ không thể vừa bằng $12$ vừa bằng $6$. Vì vậy không có cặp $(x,y)$ nào thỏa đồng thời cả hai phương trình: hệ vô nghiệm.

Về hình học, chia phương trình thứ hai cho $3$:

$$
x+y=2.
$$

Hai đường là $y=-x+4$ và $y=-x+2$.

Chúng có cùng hệ số góc $-1$ nhưng tung độ gốc khác nhau, nên song song và không có giao điểm.

![Ví dụ 3: hai đường thẳng song song](/images/he-phuong-trinh-ma-tran/vd3-song-song.svg)

Khi dùng phép khử, chính sự mâu thuẫn này xuất hiện dưới dạng

$$
(3x+3y)-3(x+y)=6-12,
$$

suy ra

$$
0=-6.
$$

**Ví dụ 4.** Vô số nghiệm

$$
\begin{cases} 4x - 2y = 1 \\ 16x - 8y = 4 \end{cases}
$$

Ở đây điều đáng thấy không phải thao tác khử, mà là phương trình thứ hai vốn đã bằng $4$ lần phương trình thứ nhất: nhân $4x-2y=1$ với $4$ ta được đúng $16x-8y=4$. Vậy hai phương trình thực chất là cùng một điều kiện được viết hai lần. Bất kỳ điểm nào thỏa phương trình đầu cũng tự động thỏa phương trình sau, nên hai đường trùng nhau và hệ chỉ còn một phương trình với hai ẩn. Giải theo $x$: $x = \frac{1}{4} + \frac{1}{2}y$. Ở đây $y$ chưa bị chốt giá trị: chọn $y = t$ tùy ý thì $x = \frac{1}{4} + \frac{1}{2}t$. Nghiệm là $x = \frac{1}{4} + \frac{1}{2}t,\ y = t$ với $t\in\mathbb{R}$.

![Ví dụ 4: hai đường thẳng trùng nhau](/images/he-phuong-trinh-ma-tran/vd4-trung-nhau.svg)

Nếu vẫn lấy phương trình thứ hai trừ bốn lần phương trình thứ nhất, ta nhận được

$$
0=0.
$$

Khác với $0=-6$, đây không phải mâu thuẫn. Nó chỉ nói rằng sau khi bỏ đi phần thông tin trùng lặp, phương trình thứ hai không còn cung cấp điều kiện nào mới.

Phương trình $0=0$ không còn đặt ra điều kiện nào: mọi cặp số đều thỏa nó.

Phương trình $0=-6$ thì ngược lại: không cặp số nào thỏa được.

Cả hai vẫn là những phương trình tuyến tính suy biến, với mọi hệ số của ẩn bằng $0$.

Hệ sau có thể kết luận ngay mà không cần khử:

$$
\begin{cases} x+y=4\\ 2x+2y=9 \end{cases}
$$

Nếu phương trình dưới thật sự là hai lần phương trình trên thì vế phải phải là $8$, không phải $9$. Hai điều kiện đang đòi hỏi hai chuyện mâu thuẫn nhau. Hệ vô nghiệm trước khi ta kịp đặt bút khử.

**Ví dụ 5.** Vô số nghiệm, hai tham số

$$
\begin{cases} x - y + 2z = 5 \\ 2x - 2y + 4z = 10 \\ 3x - 3y + 6z = 15 \end{cases}
$$

Phương trình hai và ba đều là bội của phương trình đầu: ba mặt phẳng trùng nhau. Sau khi nhận ra ba phương trình thực chất chỉ là một điều kiện, ta chỉ còn

$$
x-y+2z=5.
$$

Một phương trình nhưng có ba ẩn nên chưa thể xác định riêng cả ba số. Ta có thể chọn $y$ và $z$ tùy ý; khi hai số ấy đã chọn, $x$ bị phương trình quyết định:

$$
x=5+y-2z.
$$

Để ghi lại mọi cách chọn, đặt

$$
y=r,\qquad z=s.
$$

Thay vào $x=5+y-2z$:

$$
(x,y,z)=(5+r-2s,\ r,\ s),\qquad r,s\in\mathbb{R}.
$$

Vì $r$ và $s$ được chọn độc lập, ta nói nghiệm có hai tham số tự do.

## Ma trận bổ sung và phép biến đổi hàng

Phần mở đầu có để lại một câu hỏi: hệ nhiều ẩn thì khử thế nào, và ghi các phép khử ấy ra sao để không phải chép lại cả phương trình? Xét hệ ba ẩn

$$
\begin{cases} x+y+2z=9\\ 2x+4y-3z=1\\ 3x+6y-5z=0. \end{cases}
$$

Tạm chỉ nhìn hai phương trình đầu. Lấy phương trình hai trừ hai lần phương trình một:

$$
(2x+4y-3z)-2(x+y+2z)=1-18.
$$

Khai triển:

$$
2x+4y-3z-2x-2y-4z=-17,
$$

nên

$$
2y-7z=-17.
$$

Viết phép khử vừa rồi ra đầy đủ, ta thấy $x,y,z$ luôn giữ nguyên vị trí; thứ thay đổi chỉ là các hệ số đứng trước chúng và số ở vế phải. Phần hệ số của phép tính trên là:

$$
(2,4,-3\mid1)-2(1,1,2\mid9) =(0,2,-7\mid-17).
$$

Dấu $|$ chỉ dùng để ngăn các hệ số của $x,y,z$ với số ở vế phải. Nó không phải một phép tính.

Nếu đặt các hàng số ấy chồng lên nhau, ta được

$$
\left[ \begin{array}{ccc|c} 1&1&2&9\\ 2&4&-3&1\\ 3&6&-5&0 \end{array} \right].
$$

Đây là **ma trận bổ sung** (*augmented matrix*) của hệ.

Mỗi hàng của ma trận bổ sung vẫn chỉ là một phương trình của hệ; ta chỉ bỏ tên các ẩn vì vị trí của cột đã ghi nhớ chúng thay ta. Cột thứ nhất luôn chứa hệ số của $x$, cột thứ hai của $y$, cột thứ ba của $z$, và cột cuối chứa vế phải:

$$
\begin{array}{cccc} x & y & z & \text{vế phải}\\ 1 & 1 & 2 & 9\\ 2 & 4 & -3 & 1\\ 3 & 6 & -5 & 0 \end{array}
$$

Vì vị trí đã cho biết con số thuộc về ẩn nào, ta không cần chép $x,y,z$ nữa.

$$
\left[ \begin{array}{cccc|c}
a_{11} & a_{12} & \cdots & a_{1n} & b_1 \\
a_{21} & a_{22} & \cdots & a_{2n} & b_2 \\
\vdots & \vdots & & \vdots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn} & b_m
\end{array} \right]
$$

> **Ghi chú lịch sử.** *Cửu Chương Toán Thuật* là sách toán Trung Hoa được biên soạn khoảng hai nghìn năm trước. Chương thứ tám của sách giải hệ phương trình tuyến tính, và tên chương đọc theo âm Hán Việt là "phương trình". Chữ ta dùng hôm nay cũng mượn từ đó. Người ta biểu diễn số bằng que tính, đặt các que vào những ô vuông xếp thành hình chữ nhật trên bàn tính. Mỗi phương trình chiếm một cột, các hệ số và vế phải nằm theo thứ tự cố định, và phép khử được làm trực tiếp trên bảng số ấy. Đó gần như chính là ma trận bổ sung, chỉ khác là hàng của ta là cột của họ. Khi ấy chưa có khái niệm ma trận theo nghĩa hiện đại.

Trước khi làm tiếp, có một câu hỏi mà THCS ít khi trả lời. Vì sao phép cộng đại số không làm thay đổi nghiệm của hệ? Học sinh biết dùng nó, nhưng ít khi được hỏi vì sao nó không làm mất nghiệm, cũng không sinh thêm nghiệm lạ.

Câu hỏi này không thừa, vì có những phép biến đổi trông vô hại nhưng làm hỏng tập nghiệm. Phương trình $x=1$ chỉ có một nghiệm. Bình phương hai vế, ta được $x^2=1$, có thêm nghiệm lạ $x=-1$. Nhân hai vế của một phương trình với $0$ thì còn tệ hơn, phương trình biến thành $0=0$ và mọi số đều thỏa.

Muốn chắc một phép biến đổi không làm hỏng tập nghiệm, phải kiểm tra cả hai chiều, giống như khi chứng minh tập nghiệm của $2x+3y=5$ đúng bằng tập các điểm $\vec{p}+t\vec{a}$. Thử trước với một hệ cụ thể.

$$
\begin{cases} x+y=5\\ 2x-y=1 \end{cases}
$$

Thay phương trình hai bằng phương trình hai trừ hai lần phương trình một. Vế trái thành $(2x-y)-2(x+y)=-3y$, vế phải thành $1-2\cdot5=-9$, nên hệ mới là

$$
\begin{cases} x+y=5\\ -3y=-9 \end{cases}
$$

Hai hệ này có cùng tập nghiệm không? Phép tính vừa rồi mới chỉ là biến đổi ký hiệu để lập ra hệ mới, nó chưa nói gì về nghiệm. Muốn biết về nghiệm, phải lấy một cặp số cụ thể, thay vào, rồi xem các đẳng thức số có đúng không. Phương trình một của hai hệ giống hệt nhau, nên chỉ phải lo phương trình hai.

**Chiều thứ nhất.** Lấy một cặp số $(x_0,y_0)$ thỏa hệ cũ. Khi đó

$$
x_0+y_0=5,\qquad 2x_0-y_0=1
$$

là hai đẳng thức số đúng. Nhân đẳng thức thứ nhất với $2$, ta được $2x_0+2y_0=10$, cũng là một đẳng thức số đúng. Trừ vế theo vế hai đẳng thức đúng thì được một đẳng thức đúng, nên

$$
(2x_0-y_0)-(2x_0+2y_0)=1-10,
$$

tức $-3y_0=-9$. Vậy $(x_0,y_0)$ thỏa phương trình hai của hệ mới, và cũng thỏa phương trình một vì phương trình ấy không đổi.

**Chiều thứ hai.** Lấy một cặp số $(x_0,y_0)$ thỏa hệ mới. Khi đó $x_0+y_0=5$ và $-3y_0=-9$ đều đúng. Cộng vào đẳng thức thứ hai hai lần đẳng thức thứ nhất,

$$
(-3y_0)+2(x_0+y_0)=-9+10,
$$

tức $2x_0-y_0=1$. Vậy $(x_0,y_0)$ thỏa hệ cũ.

Hai chiều cho thấy hệ cũ và hệ mới có cùng tập nghiệm.

Khi ta bỏ tên $x,y,z$, một phương trình chỉ còn được ghi lại bằng một hàng số. Vì vậy, những phép trước đây ta làm trên phương trình giờ trở thành những phép làm trên hàng. Ba phép quen thuộc trở thành ba **phép biến đổi hàng sơ cấp** (*elementary row operations*):

1.  đổi hai hàng;

2.  nhân một hàng với số khác $0$;

3.  cộng một bội của hàng này vào hàng khác.

Phần trên mới kiểm tra một phép biến đổi trên một hệ. Giờ phát biểu và chứng minh cho mọi hệ.

Viết hệ $m$ phương trình, $n$ ẩn dưới dạng

$$
(S)\qquad E_1=0,\quad\ldots,\quad E_m=0,
$$

trong đó $E_i$ là vế trái trừ vế phải của phương trình thứ $i$, còn $E_i(\mathbf{x})$ là giá trị của biểu thức ấy tại bộ số $\mathbf{x}=(x_1,\ldots,x_n)$. Cách viết này không làm đổi nghiệm, vì $A=B$ và $A-B=0$ có cùng nghiệm, trừ $B$ vào hai vế được cái sau và cộng $B$ vào hai vế thì quay lại cái trước. Chẳng hạn $2x-y=1$ viết thành $2x-y-1=0$. Tập nghiệm của hệ là

$$
S=\{\mathbf{x}\in\mathbb{R}^n \mid E_1(\mathbf{x})=\cdots=E_m(\mathbf{x})=0\}.
$$

**Mệnh đề.** Nếu hệ $(S')$ nhận được từ hệ $(S)$ bằng một phép biến đổi sơ cấp thì hai hệ có cùng tập nghiệm, $S'=S$.

**Chứng minh.** Xét lần lượt ba phép. Gọi $S'$ là tập nghiệm của hệ mới.

*Phép 1, đổi chỗ hai phương trình.* Hệ mới gồm đúng các biểu thức $E_1,\ldots,E_m$, chỉ khác thứ tự liệt kê. Điều kiện "$E_i(\mathbf{x})=0$ với mọi $i$" không phụ thuộc vào thứ tự liệt kê, nên $S'=S$.

*Phép 2, nhân phương trình thứ $i$ với $k\neq0$.* Hệ mới thay $E_i$ bằng $kE_i$ và giữ nguyên các phương trình khác. Với mọi $\mathbf{x}$,

$$
E_i(\mathbf{x})=0 \iff kE_i(\mathbf{x})=0.
$$

Chiều thuận do nhân hai vế với $k$, chiều nghịch do chia hai vế cho $k$, và chia được vì $k\neq0$. Các điều kiện còn lại giống hệ cũ, nên $S'=S$.

Nếu $k=0$ thì chiều nghịch hỏng, vì $0\cdot E_i(\mathbf{x})=0$ đúng với mọi $\mathbf{x}$. Phương trình thứ $i$ thành $0=0$, không còn ràng buộc gì, và hệ mới có thể có thêm nghiệm. Đó là lý do phép 2 đòi $k\neq0$.

*Phép 3, cộng $k$ lần phương trình thứ $j$ vào phương trình thứ $i$, với $j\neq i$.* Hệ mới thay $E_i$ bằng $E_i+kE_j$ và giữ nguyên các phương trình khác, trong đó có $E_j$.

Lấy $\mathbf{x}\in S$. Khi đó $E_i(\mathbf{x})=0$ và $E_j(\mathbf{x})=0$, nên

$$
(E_i+kE_j)(\mathbf{x})=E_i(\mathbf{x})+kE_j(\mathbf{x})=0+k\cdot0=0.
$$

Các phương trình khác của hệ mới trùng với hệ cũ nên $\mathbf{x}$ vẫn thỏa. Vậy $\mathbf{x}\in S'$, tức $S\subseteq S'$.

Lấy $\mathbf{x}\in S'$. Khi đó $(E_i+kE_j)(\mathbf{x})=0$ và $E_j(\mathbf{x})=0$, nên

$$
E_i(\mathbf{x})=(E_i+kE_j)(\mathbf{x})-kE_j(\mathbf{x})=0-k\cdot0=0.
$$

Các phương trình khác cũng trùng với hệ cũ. Vậy $\mathbf{x}\in S$, tức $S'\subseteq S$.

Hai bao hàm cho $S'=S$. $\blacksquare$

**Ví dụ 6 (Giải bằng biến đổi hàng).** Xét hệ $\begin{cases} x + y + 2z = 9 \\ 2x + 4y - 3z = 1 \\ 3x + 6y - 5z = 0 \end{cases}$ với ma trận bổ sung $\left[ \begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 2 & 4 & -3 & 1 \\ 3 & 6 & -5 & 0 \end{array} \right]$.

Mục tiêu đầu tiên là làm các số dưới $1$ ở cột đầu thành $0$. Khi đó hai hàng dưới sẽ không còn chứa $x$; ta đã loại được một ẩn khỏi chúng. Công việc này gọi là khử $x$. Từ đây ghi $R_i$ là hàng thứ $i$ của ma trận, và mũi tên $\leftarrow$ nghĩa là hàng bên trái bị thay bởi biểu thức bên phải.

Khử cột thứ nhất:

$$
R_2\leftarrow R_2-2R_1,\qquad R_3\leftarrow R_3-3R_1
$$

$$
\left[ \begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 0 & 2 & -7 & -17 \\ 0 & 3 & -11 & -27 \end{array} \right]
$$

Bây giờ hàng hai và ba chỉ còn $y,z$. Ta làm hệ số của $y$ ở hàng ba thành $0$, để hàng ba chỉ còn $z$.

Khử cột thứ hai: ta chia hàng hai cho $2$ để hệ số của $y$ trở thành $1$. Trong tính tay, việc đưa về hệ số $1$ ngay lúc này là tùy chọn, nhưng sang Kì 2 ta sẽ chuẩn hóa mỗi hệ số đầu hàng khác $0$ thành $1$ để dạng bậc thang có cấu trúc thống nhất.

$$
R_2\leftarrow \frac12R_2
$$

cho

$$
\left[ \begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 0 & 1 & -\frac72 & -\frac{17}{2} \\ 0 & 3 & -11 & -27 \end{array} \right].
$$

Sau đó

$$
R_3\leftarrow R_3-3R_2
$$

cho

$$
R_3= \left(0,0,-\frac12\mid-\frac32\right).
$$

Ta nhân hàng ba với $-2$ để hệ số của $z$ trở thành $1$:

$$
R_3\leftarrow-2R_3
$$

được

$$
R_3=(0,0,1\mid3).
$$

Khi ấy phương trình cuối đọc ngay được là $z=3$.

Bây giờ ta đã biết $z$. Ta đi ngược từ hàng dưới lên để xóa các số phía trên mỗi số $1$ đầu (những phần tử mà sang Kì 2 ta sẽ gọi là *phần tử chốt*): trước hết dùng hàng chứa $z$ để xóa $z$ khỏi các hàng phía trên, sau đó dùng hàng chứa $y$ để xóa $y$ khỏi hàng đầu. Đây là pha ngược của phép khử Gauss–Jordan. Trước hết

$$
R_2\leftarrow R_2+\frac72R_3
$$

cho

$$
\left[ \begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array} \right].
$$

Hàng hai giờ là $y=2$.

Còn hàng một vẫn chứa cả ba ẩn. Xóa $z$ khỏi nó trước.

$$
R_1\leftarrow R_1-2R_3
$$

$$
\left[ \begin{array}{ccc|c} 1 & 1 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array} \right]
$$

Rồi xóa nốt $y$ khỏi hàng một.

$$
R_1\leftarrow R_1-R_2
$$

$$
\left[ \begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array} \right]
$$

Đến đây mỗi hàng chỉ còn một ẩn: hàng một là $x=1$, hàng hai là $y=2$, hàng ba là $z=3$. Ma trận đã được đưa về dạng mà nghiệm đọc được trực tiếp.

$$
(x,y,z)=(1,2,3).
$$

> **Ghi chú lịch sử.** Pha khử xuôi ở Ví dụ 6 ngày nay gọi là phép khử Gauss (*Gaussian elimination*)—còn nếu đi ngược lên để khử nốt các số phía trên mỗi số $1$ đầu (phần tử chốt) thì ta có phép khử Gauss–Jordan—nhưng cái tên ấy không phải do ông đặt, và phép khử thì đã có trước ông rất lâu, như ghi chú về *Cửu Chương Toán Thuật* ở trên. Gauss đưa phép khử có hệ thống vào thực hành khoa học nhờ các bài toán thiên văn. Năm 1801, ông tính lại quỹ đạo của hành tinh lùn Ceres mới được phát hiện từ những quan sát ít ỏi bằng một phương pháp phi tuyến ba quan sát. Về sau, khi hiệu chỉnh quỹ đạo của Ceres và các thiên thể khác như tiểu hành tinh Pallas từ nhiều quan sát hơn số ẩn—mỗi phép đo đều mang sai số—ông chọn nghiệm làm cho tổng bình phương các sai lệch nhỏ nhất (phương pháp bình phương tối thiểu), dẫn về những hệ tuyến tính (hệ phương trình chuẩn) có số phương trình bằng số ẩn. Trong *Theoria Motus* (1809), ông gọi phép khử quen thuộc là *eliminatio vulgaris* ("phép khử thông thường"); rồi trong bài viết năm 1810 về quỹ đạo của Pallas (xuất bản năm 1811, mục §13), ông trình bày một bố cục khử đối xứng có hệ thống để giải các hệ ấy. Cái tên gắn với Gauss chỉ xuất hiện về sau, trong thế kỷ 20.

> **Ghi chú lịch sử.** Còn thuật ngữ "ma trận bổ sung" (*augmented matrix*) dường như do nhà toán học Mỹ Maxime Bôcher (1867–1918) đặt ra trong cuốn *Introduction to Higher Algebra* năm 1907.

## Quay lại bài toán bó lúa

Bây giờ có thể giải bài toán ở đầu bài theo đúng cách người xưa đã làm. Người soạn *Cửu Chương Toán Thuật* đặt mỗi phương trình thành một cột que tính trên bàn tính. Ta xoay bảng ấy đi một góc, cho mỗi phương trình nằm trên một hàng, và được ma trận bổ sung

$$
\left[ \begin{array}{ccc|c} 3 & 2 & 1 & 39 \\ 2 & 3 & 1 & 34 \\ 1 & 2 & 3 & 26 \end{array} \right].
$$

Hàng ba có hệ số đầu bằng $1$, dùng nó để khử sẽ không phải làm việc với phân số. Đổi hàng một với hàng ba.

$$
R_1\leftrightarrow R_3
$$

$$
\left[ \begin{array}{ccc|c} 1 & 2 & 3 & 26 \\ 2 & 3 & 1 & 34 \\ 3 & 2 & 1 & 39 \end{array} \right]
$$

Khử $x$ khỏi hai hàng dưới.

$$
R_2\leftarrow R_2-2R_1,\qquad R_3\leftarrow R_3-3R_1
$$

$$
\left[ \begin{array}{ccc|c} 1 & 2 & 3 & 26 \\ 0 & -1 & -5 & -18 \\ 0 & -4 & -8 & -39 \end{array} \right]
$$

Số âm vừa xuất hiện. Người làm trên bàn tính cũng gặp đúng chuyện này, và chương "phương trình" của *Cửu Chương Toán Thuật* là nơi có quy tắc cộng trừ số âm sớm nhất mà ta còn biết. Theo lời chú giải của Lưu Huy (thế kỷ 3), người ta dùng que đỏ cho số dương và que đen cho số âm. Ở đây, số âm xuất hiện chính vì phép khử cần đến nó.

Khử $y$ khỏi hàng ba.

$$
R_3\leftarrow R_3-4R_2
$$

$$
\left[ \begin{array}{ccc|c} 1 & 2 & 3 & 26 \\ 0 & -1 & -5 & -18 \\ 0 & 0 & 12 & 33 \end{array} \right]
$$

Hàng ba cho $12z=33$, nên $z=\frac{11}{4}$. Hàng hai cho $-y-5z=-18$, nên

$$
y=18-5\cdot\frac{11}{4}=\frac{17}{4}.
$$

Hàng một cho

$$
x=26-2\cdot\frac{17}{4}-3\cdot\frac{11}{4}=\frac{37}{4}.
$$

Một bó lúa tốt cho $9\frac14$ đấu thóc, một bó vừa cho $4\frac14$ đấu, một bó kém cho $2\frac34$ đấu. Đây cũng là đáp số ghi trong sách.

Nhìn lại lời giải bó lúa, phần lớn các bước đều dựa vào trực giác của người làm. Ta đổi hàng một với hàng ba vì thấy hàng ba có hệ số đầu bằng $1$. Ta trừ đi $2$ lần, $3$ lần rồi $4$ lần một hàng khỏi hàng khác vì thấy các con số ấy làm mất một ẩn. Ba ẩn thì nhìn một lượt là ra. Hai mươi ẩn thì khó mà làm như vậy.

Vậy ta cần một thứ tự khử cố định, ai làm theo cũng ra cùng một kết quả, và một dạng ma trận cuối mà nhìn vào là đọc được nghiệm. Kì sau, phép khử Gauss–Jordan sẽ giúp chúng ta đạt được điều đó.
