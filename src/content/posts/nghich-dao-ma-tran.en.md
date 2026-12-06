---
title: "A Letter to My Sixteen-Year-Old Self: If Only Linear Algebra Had Been Taught This Way — Part 4: The Inverse Matrix"
description: "Part 4 of a linear algebra series for high school: what the inverse matrix is, when a matrix is invertible, the formula for 2x2 matrices, and the properties of inverses."
date: 2026-09-28
category: "Linear Algebra"
tags: ["Linear Algebra", "Math"]
draft: false
lang: en
translationKey: nghich-dao-ma-tran
tldrEn: "The inverse undoes matrix multiplication: A-inverse times A equals the identity. A square matrix has an inverse exactly when its determinant is non-zero."
tldrVi: "Ma trận nghịch đảo đảo ngược phép nhân ma trận: A nghịch đảo nhân A bằng ma trận đơn vị. Ma trận vuông có ma trận nghịch đảo khi và chỉ khi định thức khác không."
vocab:
  - { en: "inverse matrix", vi: "ma trận nghịch đảo" }
  - { en: "invertible", vi: "khả nghịch" }
  - { en: "determinant", vi: "định thức" }
  - { en: "identity matrix", vi: "ma trận đơn vị" }
  - { en: "undo", vi: "đảo ngược" }
---

Last time stopped at a question. With matrices, we already had addition, subtraction and multiplication, but division was still missing.

For real numbers there is nothing to discuss, because every $a\neq0$ has a reciprocal.

For two square matrices of the same size it is harder. Last time we already saw that $AB$ and $BA$ both exist but may differ, so the question "divide $A$ by $B$" has no clear meaning.

So this time we ask in a different direction. Instead of asking how to divide, we look for something that can **undo** multiplication.

## The identity matrix

To have a matrix that can be multiplied without changing anything, we try putting the number $1$ on the main diagonal and the number $0$ everywhere else. An $n\times n$ matrix like this is called the **identity matrix**, denoted $I_n$.

$$
I_2=\left[ \begin{array}{cc} 1 & 0\\ 0 & 1 \end{array} \right],\qquad
I_3=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right].
$$

Multiply it on the left or on the right of a matrix, and we get back exactly that matrix. For instance with $A=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]$.

$$
I_2A=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=A,
$$



$$
AI_3=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=A.
$$

The reason lies right in the row--column rule from last time. The entry in row $i$, column $j$ of $I_nA$ is row $i$ of $I_n$ times column $j$ of $A$, that is, the sum

$$
(I_nA)_{ij}=\sum_{k=1}^{n}(I_n)_{ik}\,a_{kj}.
$$

In row $i$ of $I_n$, only $(I_n)_{ii}=1$ is non-zero, while $(I_n)_{ik}=0$ for every $k\neq i$. So in the sum, only the term with $k=i$ is non-zero, and it equals $1\cdot a_{ij}=a_{ij}$. Hence $(I_nA)_{ij}=a_{ij}$ for all $i,j$, that is, $I_nA=A$. Do exactly the same for $AI_n$, since column $j$ of $I_n$ also contains a single $1$, at position $j$.

The identity matrix is also unique. Suppose $J$ is an $n\times n$ matrix that also leaves every matrix unchanged when multiplied on the left, that is, $JA=A$ for every $n\times n$ matrix $A$. We determine each entry of $J$.

First the diagonal entries. Let $A$ be the matrix with the number $1$ at position $(i,i)$ and $0$ everywhere else. Entry $(i,i)$ of $JA$ is

$$
(JA)_{ii}=\sum_{k=1}^{n}j_{ik}a_{ki}=j_{ii}\cdot 1=j_{ii},
$$

because in $A$, only $a_{ii}=1$ while every $a_{ki}$ with $k\neq i$ equals $0$. And since $JA=A$, that entry must equal $1$. So $j_{ii}=1$.

Then the off-diagonal entries. Let $A$ be the matrix with the number $1$ at position $(j,j)$, $0$ everywhere else, and consider entry $(i,j)$ with $i\neq j$. That entry of $JA$ is

$$
(JA)_{ij}=\sum_{k=1}^{n}j_{ik}a_{kj}=j_{ij}\cdot 1=j_{ij},
$$

because in $A$, only $a_{jj}=1$. While entry $(i,j)$ of $A$ itself equals $0$, since $A$ is non-zero only at entry $(j,j)$ and $i\neq j$. And since $JA=A$, we get $j_{ij}=0$.

So $j_{ii}=1$ for every $i$, and $j_{ij}=0$ for every $i\neq j$. Those are exactly the entries of $I_n$, so $J=I_n$.

Hence for every square matrix we may put $A^0=I$, just as with real numbers.

## The inverse matrix

**Definition 1.** If $A$ is a square matrix and there exists a matrix $B$ of the same size such that

$$
AB=BA=I, \tag{1}
$$

then $A$ is called an **invertible matrix** (*invertible*), and $B$ is an **inverse** of $A$.

Swap the roles of the two matrices and condition (1) stays the same, that is, $BA=AB=I$. So $A$ is also an inverse of $B$, and we call them inverses of each other.

If $A$ is invertible then its inverse is unique, and we denote it by $A^{-1}$.

**Theorem 1.** If $B$ and $C$ are both inverses of $A$ then $B=C$.

*Proof.* Since $BA=I$, multiply both sides on the right by $C$.

$$
(BA)C=IC.
$$

Regroup using the associative law (to be discussed in a later section), the left side becomes $B(AC)=BI=B$, while the right side is $C$. So $B=C$. $\square$

Because the inverse is unique, we do not have to worry about which inverse we are using, and we write concisely

$$
AA^{-1}=A^{-1}A=I. \tag{2}
$$



> Warning. The notation $A^{-1}$ does not mean $\frac1A$. Dividing by a matrix is not a defined operation in this part. The notation is invented to denote exactly what (2) describes, and nothing more.

**Example 1.** With

$$
A=\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right],
$$

we compute

$$
AB=\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right]\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right]=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]=I,
$$



$$
BA=\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right]\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right]=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]=I.
$$

So these two matrices are inverses of each other.

## Which matrices have no inverse

Not every square matrix has a matrix $B$ satisfying (1). Consider

$$
A=\left[ \begin{array}{rrr} 1 & 4 & 0\\ 2 & 5 & 0\\ 3 & 6 & 0 \end{array} \right].
$$

The third column of $A$ is all zeros. Call $\mathbf{c}_1,\mathbf{c}_2,\mathbf{0}$ the three columns of $A$. For every $3\times3$ matrix $B$, formula (3) from the previous part gives

$$
BA=B[\,\mathbf{c}_1\ \mathbf{c}_2\ \mathbf{0}\,]=[\,B\mathbf{c}_1\ B\mathbf{c}_2\ \mathbf{0}\,].
$$

The third column of $BA$ is the zero vector, so $BA\neq I$. There is no $B$ satisfying (1).

Such a matrix is called a **singular matrix** (*singular*).

The argument above used only the columnwise product formula from the previous part, nothing new. A square matrix with a row or a column of all zeros is always singular.

## $2\times2$ matrices and the determinant

Consider

$$
A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right].
$$

Instead of accepting a ready-made formula, we derive it ourselves. By (1), we need a matrix $X$ such that $AX=I$, that is,

$$
\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]\left[ \begin{array}{cc} x_{11} & x_{12}\\ x_{21} & x_{22} \end{array} \right]=\left[ \begin{array}{cc} 1 & 0\\ 0 & 1 \end{array} \right].
$$

Multiplying out, we get four equations. They split into two systems of two unknowns, each system giving one column of $X$.

The first system corresponds to the first column.

$$
\begin{cases} ax_{11}+bx_{21}=1\\ cx_{11}+dx_{21}=0. \end{cases}
$$

Multiply the first equation by $d$, the second by $b$, then subtract.

$$
(ad-bc)x_{11}=d.
$$

Similarly, multiply the first equation by $c$, the second by $a$, then subtract in the reverse direction.

$$
(ad-bc)x_{21}=-c.
$$



For the second system, corresponding to the second column, doing exactly the same gives

$$
(ad-bc)x_{12}=-b,\qquad (ad-bc)x_{22}=a.
$$



So if $ad-bc\neq0$ then

$$
X=\frac{1}{ad-bc}\left[ \begin{array}{rr} d & -b\\ -c & a \end{array} \right]. \tag{3}
$$

The four equations just solved say that all four entries of $AX-I$ equal $0$, so the matrix $X$ above satisfies $AX=I$. We have not yet checked $XA=I$, but Theorem 1 says the inverse is unique, so when $AX=I$ then $X$ is the inverse of $A$.

Conversely, if $ad-bc=0$ then the four equations above cannot be solved. The next section will show that in that case the matrix crushes the whole plane down to a line.

The expression $ad-bc$ appears in all four equations, so we give it a name.

**Definition 2.** For $A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]$, we call

$$
\det(A)=ad-bc \tag{4}
$$

the **determinant** of $A$. For an $n\times n$ square matrix, the determinant will be defined in general later; for size two, (4) is everything.

The derivation above gives the conclusion immediately. An $2\times2$ matrix $A$ is invertible if and only if $\det(A)\neq0$, and in that case (3) is the inverse formula.

**Example 2.** (a) With $A=\left[ \begin{array}{rr} 6 & 1\\ 5 & 2 \end{array} \right]$ we have $\det(A)=6\cdot2-1\cdot5=7\neq0$, so

$$
A^{-1}=\frac17\left[ \begin{array}{rr} 2 & -1\\ -5 & 6 \end{array} \right]
=\left[ \begin{array}{rr} \frac27 & -\frac17\\ -\frac57 & \frac67 \end{array} \right].
$$

(b) With $A=\left[ \begin{array}{rr} -1 & 2\\ 3 & -6 \end{array} \right]$ we have $\det(A)=(-1)(-6)-2\cdot3=0$, so $A$ is singular.

## The determinant measures area

The derivation above gave us a formula, but not yet what $ad-bc$ means. Last time a much more natural question was left open. By what factor does the transformation described by the matrix $A$ change area?

With $A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]$, the two columns of $A$ are $(a,c)$ and $(b,d)$. By the column picture from the previous part, this matrix sends the vector $(x,y)$ to $(ax+by,\;cx+dy)$, that is, to the sum

$$
x(a,c)+y(b,d).
$$

So the unit square in the first quadrant is stretched into the parallelogram with sides $(a,c)$ and $(b,d)$.

That parallelogram has area $|ad-bc|$. Taking $(a,c)$ as the base, the height is the upward component along the $Oy$ axis of the side $(b,d)$, and base times height gives exactly $|ad-bc|$.

![The determinant measures area](/images/nghich-dao-ma-tran/dien-tich-dinh-thuc.en.svg)

With $A=\left[ \begin{array}{rr} 2 & 1\\ 0 & 1 \end{array} \right]$ we have $\det(A)=2$. The parallelogram has sides $(2,0)$ and $(1,1)$, with area twice that of the unit square.

With $A=\left[ \begin{array}{rr} 1 & 1\\ 1 & 1 \end{array} \right]$ we have $\det(A)=0$, because the two columns are equal. The two sides point in the same direction, so the parallelogram flattens into a line segment, with area $0$.

Thus $\det(A)=0$ has a very concrete meaning, not just a computational shortcut. That matrix does not preserve the plane but compresses it down to a line. Every distinct point of the plane is sent to the same place, and positional information is lost.

It also explains why $\det(A)\neq0$ goes together with $A$ being invertible. A matrix that does not flatten the plane still carries enough information to rebuild it, so a matrix undoing it can be found.

## Solving systems using the inverse

With the two-unknown system

$$
\begin{cases} ax+by=u\\ cx+dy=v, \end{cases}
$$

rewrite it as $A\mathbf{x}=\mathbf{b}$ with $\mathbf{x}=\left( \begin{array}{c} x\\ y \end{array} \right)$ and $\mathbf{b}=\left( \begin{array}{c} u\\ v \end{array} \right)$. Multiply both sides on the left by $A^{-1}$.

$$
A^{-1}A\mathbf{x}=A^{-1}\mathbf{b}
$$

so $I\mathbf{x}=A^{-1}\mathbf{b}$, that is, $\mathbf{x}=A^{-1}\mathbf{b}$. Substitute (3) in.

$$
\left( \begin{array}{c} x\\ y \end{array} \right)
=\frac{1}{ad-bc}\left[ \begin{array}{rr} d & -b\\ -c & a \end{array} \right]\left( \begin{array}{c} u\\ v \end{array} \right),
$$

that is,

$$
x=\frac{du-bv}{ad-bc},\qquad y=\frac{av-cu}{ad-bc}. \tag{5}
$$



We already have Gauss--Jordan elimination from two parts ago; do we need to add this method?

For a two-unknown system with concrete numerical coefficients, no. Elimination is faster, and involves no division at all. The inverse pays off when the coefficients are letters, as in (5). Running elimination on letters means carrying four letters $a,b,c,d$ with a common denominator at every step, which is very error-prone. Whereas (5) is already there.

The greater advantage lies elsewhere. For an $n$-unknown square system, solving the system is no longer running an algorithm but a single multiplication. The solution is $A^{-1}\mathbf{b}$. The same matrix $A^{-1}$ turns every right-hand side into a solution. Later parts will use that, when we have to handle hundreds of equations at once.

## Inverse of a product

Suppose $A$ and $B$ are both invertible. Then the product $AB$ is also invertible, and its inverse is $B^{-1}A^{-1}$.

**Theorem 2.** If $A$ and $B$ are two invertible square matrices of the same size then $AB$ is invertible and

$$
(AB)^{-1}=B^{-1}A^{-1}. \tag{6}
$$



*Proof.* Just multiply and check in both directions.

$$
(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I.
$$

The other direction, $(B^{-1}A^{-1})(AB)=B^{-1}(A^{-1}A)B=B^{-1}IB=B^{-1}B=I$. So (6) holds. $\square$

The order has been reversed, just like the transpose formula from the previous part. Two invertible matrices in general do not commute, so the order in (6) cannot be swapped.

**Example 3.** With

$$
A=\left[ \begin{array}{rr} 1 & 2\\ 1 & 3 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 3 & 2\\ 2 & 2 \end{array} \right],
$$

we have

$$
AB=\left[ \begin{array}{rr} 7 & 6\\ 9 & 8 \end{array} \right],\qquad
(AB)^{-1}=\frac12\left[ \begin{array}{rr} 8 & -6\\ -9 & 7 \end{array} \right]=\left[ \begin{array}{rr} 4 & -3\\ -\frac92 & \frac72 \end{array} \right].
$$

On the other hand, $\det(A)=1$ and $\det(B)=2$, so

$$
A^{-1}=\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right],\qquad
B^{-1}=\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right].
$$

Multiply in the exact order of (6).

$$
B^{-1}A^{-1}
=\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right]\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right]
=\left[ \begin{array}{rr} 4 & -3\\ -\frac92 & \frac72 \end{array} \right],
$$

exactly $(AB)^{-1}$.

Multiplying in the reverse order gives a different matrix.

$$
A^{-1}B^{-1}
=\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right]\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right]
=\left[ \begin{array}{rr} 5 & -6\\ -2 & \frac52 \end{array} \right]\neq (AB)^{-1}.
$$



**Theorem 3.** If $AB$ is a singular matrix then $A$ or $B$ is a singular matrix.

*Proof.* By contradiction. If both $A$ and $B$ were invertible then by Theorem 2, $AB$ would be invertible, contradicting the hypothesis that $AB$ is singular. $\square$

In other words, multiplying two invertible matrices never yields a singular matrix. If the product is singular then at least one factor must be singular.

## The laws that survive, and four that do not

In the previous part, addition of two matrices and multiplication of a matrix by a number were done entry by entry, while each entry of a product of two matrices is a sum of products. That is, any law that holds for real numbers using only addition and multiplication still holds for matrices.

Textbooks list more than two dozen such laws. All of them hold by the same mechanism, so examining that mechanism once suffices. With three matrices $A,B,C$ of the same size and numbers $a,b$, we have

$$
\begin{aligned}
A(B+C)_{ij} &= \sum_{k}a_{ik}(b_{kj}+c_{kj})\\
            &= \sum_{k}\bigl(a_{ik}b_{kj}+a_{ik}c_{kj}\bigr)\\
            &= (AB)_{ij}+(AC)_{ij}
\end{aligned}
$$

so $A(B+C)=AB+AC$. We just remove the brackets and regroup, exactly as with real numbers. The following laws are checked in exactly that way.

$$
\begin{gathered}
A+B=B+A,\qquad A+(B+C)=(A+B)+C,\\
A(BC)=(AB)C,\qquad (B+C)A=BA+CA,\\
a(B+C)=aB+aC,\qquad (a+b)C=aC+bC,\\
a(bC)=(ab)C,\qquad a(BC)=(aB)C=B(aC).
\end{gathered}
$$



There are four laws that no longer hold, each failing in its own way.

**Multiplication does not commute.** The previous part already showed this with two concrete matrices.

**The cancellation rule fails.** For real numbers, $ab=ac$ and $a\neq0$ imply $b=c$. For matrices it does not.

$$
A=\left[ \begin{array}{rr} 0 & 1\\ 0 & 2 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 1 & 0\\ 3 & 4 \end{array} \right],\qquad
C=\left[ \begin{array}{rr} 2 & 0\\ 3 & 4 \end{array} \right].
$$

We have

$$
AB=\left[ \begin{array}{rr} 3 & 4\\ 6 & 8 \end{array} \right],\qquad
AC=\left[ \begin{array}{rr} 3 & 4\\ 6 & 8 \end{array} \right],
$$

while $B\neq C$. If we cancelled $A$ on both sides, we would reach a false conclusion.

> The failure lies elsewhere. For real numbers, the condition $a\neq0$ suffices for cancellation, because $a$ is a single number. Multiplying both sides by the same non-zero number cannot turn two different sides into equal ones. For matrices, $A\neq0$ does not suffice. The matrix $A$ above is non-zero, but it sends two different matrices to the same matrix.
>
> So for a cancellation law to hold for matrices, we must demand something much stronger than "non-zero". That something is invertibility.

**Product zero with both factors non-zero.** For real numbers, $ab=0$ implies $a=0$ or $b=0$. For matrices, the two factors below are both non-zero yet the product equals zero.

$$
\left[ \begin{array}{rr} 0 & 1\\ 0 & 2 \end{array} \right]\left[ \begin{array}{rr} 3 & 7\\ 0 & 0 \end{array} \right]=\left[ \begin{array}{rr} 0 & 0\\ 0 & 0 \end{array} \right].
$$

Both columns of the right-hand matrix are multiples of $(1,0)$, so the product is a matrix whose every row is a multiple of the other row. Theorem 3 tells us this cannot be avoided. A singular product must have a singular factor, and here the right-hand matrix is singular because its second row is all zeros.

**Square of a sum.** For real numbers, $(a+b)^2=a^2+2ab+b^2$, because $ab=ba$. For matrices we can only write

$$
(A+B)^2=A^2+AB+BA+B^2,
$$

and it reduces to $A^2+2AB+B^2$ only when $AB=BA$.

With the two matrices in Example 3.

$$
A^2=\left[ \begin{array}{rr} 3 & 8\\ 4 & 11 \end{array} \right],\qquad
B^2=\left[ \begin{array}{rr} 13 & 10\\ 10 & 8 \end{array} \right],\qquad
AB=\left[ \begin{array}{rr} 7 & 6\\ 9 & 8 \end{array} \right],\qquad
BA=\left[ \begin{array}{rr} 5 & 12\\ 4 & 10 \end{array} \right].
$$

Hence

$$
(A+B)^2=\left[ \begin{array}{rr} 28 & 36\\ 27 & 37 \end{array} \right],\qquad
A^2+2AB+B^2=\left[ \begin{array}{rr} 30 & 30\\ 32 & 35 \end{array} \right].
$$

These two matrices are not equal.

## Powers and matrix polynomials

For a square matrix, we define the non-negative powers in the familiar way

$$
A^0=I,\qquad A^1=A,\qquad A^2=AA,\qquad A^n=\underbrace{AA\cdots A}_{n\text{ matrices}}.
$$

And if $A$ is invertible then the negative powers are

$$
A^{-1}=A^{-1},\qquad A^{-2}=A^{-1}A^{-1},\qquad A^{-n}=\left(A^{-1}\right)^n.
$$

The familiar power laws still hold, and the reason this time is simpler than usual.

$$
A^{r}A^{s}=A^{r+s},\qquad (A^{r})^{s}=A^{rs}. \tag{7}
$$

Every power of a matrix is a product of itself with itself, in the same order. For instance $A^rA^s=AA\cdots A\,AA\cdots A$, merging into a sequence of $r+s$ factors $A$.

For every polynomials $p,q$, we have $p(A)q(A)=q(A)p(A)$. To understand why, we first need the definition of a matrix polynomial.

With $A$ square and

$$
p(x)=a_0+a_1x+a_2x^2+\cdots+a_mx^m,
$$

we set

$$
p(A)=a_0I+a_1A+a_2A^2+\cdots+a_mA^m. \tag{8}
$$

The constant $a_0$ is replaced by the matrix $a_0I$, because adding a number to a matrix has not been defined. This writing also matches the convention $A^0=I$ for the degree-zero term.

The powers of $A$ commute with each other, so the polynomials in $A$ also commute with each other. Among polynomials in the same matrix, we regain what two arbitrary matrices do not have.

**Example 4.** With $p(x)=x^2-2x-3$ and

$$
A=\left[ \begin{array}{rr} -1 & 2\\ 0 & 3 \end{array} \right],
$$

we have

$$
A^2=\left[ \begin{array}{rr} 1 & 4\\ 0 & 9 \end{array} \right],\qquad
A^2-2A-3I
=\left[ \begin{array}{rr} 1 & 4\\ 0 & 9 \end{array} \right]-\left[ \begin{array}{rr} -2 & 4\\ 0 & 6 \end{array} \right]-\left[ \begin{array}{rr} 3 & 0\\ 0 & 3 \end{array} \right]
=\left[ \begin{array}{rr} 0 & 0\\ 0 & 0 \end{array} \right].
$$

So $p(A)$ equals the zero matrix, even though $p(x)=x^2-2x-3=(x-3)(x+1)$ equals zero at no number. That does not mean $p$ is wrong. Here we subtract matrices, and subtraction acts entry by entry; the entries of $A^2$, of $2A$ and of $3I$ are all in their correct places.

## Transpose and inverse

In the transpose section of the previous part, we had $(AB)^T=B^TA^T$. Combining with (2) gives one more identity.

**Theorem 4.** If $A$ is invertible then $A^{T}$ is also invertible, and

$$
\left(A^{-1}\right)^{T}=\left(A^{T}\right)^{-1}. \tag{9}
$$



*Proof.* Transpose both sides of $A^{-1}A=I$, then use $(AB)^T=B^TA^T$.

$$
A^{T}\left(A^{-1}\right)^{T}=\left(A^{-1}A\right)^{T}=I^{T}=I.
$$

Similarly, $\left(A^{-1}\right)^{T}A^{T}=\left(AA^{-1}\right)^{T}=I^{T}=I$. So $\left(A^{T}\right)^{-1}=\left(A^{-1}\right)^{T}$. $\square$

For a $2\times2$ matrix, this can be checked by eye. We have

$$
\left(\left[ \begin{array}{rr} a & b\\ c & d \end{array} \right]\right)^{T}
=\left[ \begin{array}{rr} a & c\\ b & d \end{array} \right],
$$

the two matrices have the same determinant, while the inverse computed by (3) also merely swaps the two numbers $-b$ and $-c$.

## Is a large matrix invertible

We already have the definition of the inverse, the uniqueness theorem, and an explicit formula for $2\times2$ matrices.

But that formula works only for size two. What about a $10\times10$ matrix? At size two, we just rearrange four numbers around the main diagonal to decide everything. For a large matrix, another way is needed to know whether it is invertible.

That way is actually already in our hands, unused so far. In the previous part, we saw that row $i$ of $A\mathbf{x}$ is exactly equation $i$ of the system. So reducing a system by row operations, in the literal sense of the words, transforms the coefficient matrix $A$ itself.

When we reduce $A$ to reduced row echelon form to read off solutions, are we reducing $A$ to the identity matrix? If so, a single row operation would turn $A$ into $I$, and that operation would be exactly the inverse of $A$.

Proving that needs one more step: gathering a whole sequence of row operations into a single multiplication placed on the left. That step is reserved for the next part.
