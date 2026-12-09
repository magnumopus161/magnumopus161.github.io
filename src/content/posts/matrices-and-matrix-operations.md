---
title: "A Letter to My Sixteen-Year-Old Self: If Only Linear Algebra Had Been Taught This Way — Part 3: Matrices and Matrix Operations"
description: "Beyond coefficient tables: why matrix multiplication pairs rows with columns (and breaks commutativity), plus outer products, transposes, and trace."
date: 2026-09-27
category: "Linear Algebra"
tags: ["Linear Algebra"]
draft: false
tldr: "Matrices store rectangular data; they can be added entry-wise, scaled, and multiplied row-by-column (non-commutatively), alongside transposition and the trace."
---

In [Part 1](/posts/systems-of-linear-equations/#the-augmented-matrix-and-row-operations) and [Part 2](/posts/gauss-jordan-elimination/), we used matrices to solve systems of equations. Matrices also have many other applications in recording and processing data. For example, we record a student's self-study hours by subject and by day of the week in the table below.

| | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|:---|---:|---:|---:|---:|---:|---:|---:|
| Math | 2 | 3 | 2 | 4 | 1 | 4 | 2 |
| History | 0 | 3 | 1 | 4 | 3 | 2 | 2 |
| Foreign language | 4 | 1 | 3 | 1 | 0 | 0 | 2 |

Removing the subject names and day names, we get the following rectangular table of numbers.

$$
\left[ \begin{array}{ccccccc}
2 & 3 & 2 & 4 & 1 & 4 & 2\\
0 & 3 & 1 & 4 & 3 & 2 & 2\\
4 & 1 & 3 & 1 & 0 & 0 & 2
\end{array} \right].
$$

If we also have the table for the following week, we add the corresponding entries to find the total study hours over the two weeks. If we measure time in half-hour units, we multiply each entry by $2$. In both computations, we only need to keep the numbers in the right positions; there is no need to rewrite the subject names or day names.

We can also assign a weight to each day so that some days count more than others. For each row, we multiply the hours by each day's weight, then add the products together. This computation will lead us to matrix multiplication.

## What is a matrix

**Definition 1.** A **matrix** is a rectangular array of numbers. Each number in the array is called an **entry** of the matrix.

The study-hours table has three rows and seven columns, so we say it has **size** $3\times7$ (or dimensions $3\times7$). When writing the size of a matrix, the number of rows comes before the number of columns.

If the array has only one row, we call it a **row vector**. If it has only one column, we call it a **column vector**. The Math row in the study-hours table is a row vector of seven numbers.

A $1\times1$ matrix has both one row and one column, so it can also be viewed as a row vector or a column vector. Since the array has only a single entry, people often drop the brackets and write $[4]$ as $4$. Context tells whether $4$ denotes a number or a matrix.

In this part, we use capital letters to denote matrices and lowercase letters to denote numbers. Vectors are written in bold lowercase, such as $\mathbf{x}$.

A column vector takes up many lines. To write it compactly in one line of text, we list the entries horizontally and add the superscript $T$ at the upper right. For example, $(1,2)^T$ is the column vector $\left(\begin{array}{r}1\\2\end{array}\right)$. The letter $T$ here means turning rows into columns. In the section [*The transpose matrix*](#the-transpose-matrix), we will use this very swap for matrices.

In contrast to matrices and vectors, ordinary numbers are called **scalars**. Unless otherwise stated, all scalars and matrix entries here are real numbers.

We denote the entry in row $i$, column $j$ of the matrix $A$ by $a_{ij}$. In [the first part](/posts/systems-of-linear-equations/#systems-of-equations-and-solutions), this notation meant the coefficient of the $j$-th unknown in the $i$-th equation. The numbering is the same, but now we use it to indicate the position of an entry in the array.

If the array has $m$ rows and $n$ columns, we write

$$
A=\left[ \begin{array}{cccc}
a_{11} & a_{12} & \cdots & a_{1n}\\
a_{21} & a_{22} & \cdots & a_{2n}\\
\vdots & \vdots & & \vdots\\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{array} \right].
$$

If we do not need to copy out all the entries, we write concisely $A=[a_{ij}]$. The notation $(A)_{ij}=a_{ij}$ also denotes the entry in that position.

A matrix with $n$ rows and $n$ columns—whose number of rows equals its number of columns—is called a **square matrix** of **order** $n$, with size $n\times n$. The entries $a_{11},a_{22},\ldots,a_{nn}$ lie on the **main diagonal**, running from the upper left corner to the lower right corner.

> **Historical note.** The word "matrix" was coined by the English mathematician James Joseph Sylvester in 1850, in the paper *On a New Class of Theorems*. Before that, arrays of numbers like these were usually regarded merely as coefficient tables for computation, not yet as objects of study in their own right.
>
> ![Portrait of James Joseph Sylvester](/images/matrices-and-matrix-operations/sylvester.jpg)
>
> *19th-century photograph of James Joseph Sylvester, image from Wikimedia Commons.*
>
> Sylvester was Jewish. In 19th-century England, a student wishing to receive a university degree at Oxford or Cambridge had to sign the Church of England's Thirty-Nine Articles. Sylvester refused to sign. He passed the Tripos examination at Cambridge in 1837 but received no degree. Four years later, in 1841, he obtained B.A. and M.A. degrees at Trinity College Dublin, thanks to legislation originally intended for Catholics that also opened university degrees to Jews.
>
> Sylvester studied law and was called to the bar at the Inner Temple in 1850. During that period, he and Arthur Cayley began studying matrices; the two met at Lincoln's Inn in London and often discussed mathematics outside working hours.
>
> Cayley was admitted to the bar in 1849. He practiced law for fourteen years while simultaneously publishing around 250 mathematical works.
>
> ![Portrait of Arthur Cayley](/images/matrices-and-matrix-operations/cayley.jpg)
>
> *Portrait of Arthur Cayley, before 1883, by Herbert Rose Barraud, image from Wikimedia Commons.*
>
> According to J. J. O'Connor and E. F. Robertson, "James Joseph Sylvester" and "Arthur Cayley", *MacTutor History of Mathematics Archive*, University of St Andrews.

## Adding and subtracting matrices, and multiplying a matrix by a number

**Definition 2.** Two matrices are called **equal** if they have the same size and the entries in the same positions are equal.

Consider

$$
A=\left[ \begin{array}{cc} 2 & 1\\ 3 & x \end{array} \right],\qquad
B=\left[ \begin{array}{cc} 2 & 1\\ 3 & 5 \end{array} \right],\qquad
C=\left[ \begin{array}{ccc} 2 & 1 & 0\\ 3 & 4 & 0 \end{array} \right].
$$

When $x=5$, we have $A=B$. If $x\neq5$, the entries in row two, column two of the two matrices differ. As for $A$ and $C$, they cannot be equal, because one matrix has size $2\times2$ and the other has size $2\times3$.

In the study-hours table, to combine two weeks of data, we add the hours for the same subject on the same day. For example, the second entry in this week's Math row must be added to the second entry in next week's Math row. Matrix addition does the exact same thing.

**Definition 3.** If $A$ and $B$ have the same size, then $A+B$ is the matrix obtained by adding corresponding entries, so $(A+B)_{ij}=a_{ij}+b_{ij}$. Similarly, $A-B$ is the matrix obtained by subtracting each entry of $B$ from the corresponding entry of $A$, so $(A-B)_{ij}=a_{ij}-b_{ij}$. Two matrices of different sizes cannot be added or subtracted.

With

$$
A=\left[ \begin{array}{rrr} 2 & 1 & 3\\ -1 & 2 & 4 \end{array} \right],\qquad
B=\left[ \begin{array}{rrr} 1 & 2 & 0\\ 3 & -1 & 5 \end{array} \right],
$$

we get

$$
A+B=\left[ \begin{array}{rrr} 3 & 3 & 3\\ 2 & 1 & 9 \end{array} \right],\qquad
A-B=\left[ \begin{array}{rrr} 1 & -1 & 3\\ -4 & 3 & -1 \end{array} \right].
$$

Notice that having the same number of entries is not enough: two matrices must have the exact same number of rows and the exact same number of columns so that every entry in position $(i,j)$ of $A$ pairs with an entry in the same position $(i,j)$ of $B$. For instance, a $2\times3$ table and a $2\times2$ table cannot be added because the third column of the first table has no partner. Even a $2\times3$ table and a $3\times2$ table—both with six entries—cannot be added, because position $(1,3)$ exists only in the first table while $(3,1)$ exists only in the second.

Multiplying a matrix by a number—an operation called **scalar multiplication**—also acts entry by entry. Given a scalar $c$, we multiply each entry of $A$ by $c$ to obtain $cA$, called a **scalar multiple** of $A$. The numbers of rows and columns stay the same. In the study-hours table, converting units from hours to half-hours means multiplying the entire table by $2$.

We often write $-A$ in place of $(-1)A$. For example, with $A$ as above,

$$
-A=\left[ \begin{array}{rrr} -2 & -1 & -3\\ 1 & -2 & -4 \end{array} \right],\qquad
-2A=\left[ \begin{array}{rrr} -4 & -2 & -6\\ 2 & -4 & -8 \end{array} \right].
$$

## Matrix multiplication

Because addition acts entry by entry, it is tempting to assume multiplication does the same. Multiplying corresponding entries is indeed a distinct operation, called the Hadamard product, which requires two matrices of the same size. Now consider the following two matrices:

$$
A=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right],\qquad
B=\left[ \begin{array}{rrrr} 4 & 1 & 4 & 3\\ 0 & -1 & 3 & 1\\ 2 & 7 & 5 & 2 \end{array} \right].
$$

Here $A$ has size $2\times3$, while $B$ has size $3\times4$: their row counts differ ($2$ versus $3$) and their column counts differ ($3$ versus $4$). We cannot pair up corresponding entries to multiply these two tables in the entry-wise way just described.

In the study-hours table, however, we also formed weighted sums: we multiply each number in a row by the corresponding weight, then add the products up. When substituting values of the unknowns into the left-hand side of an equation, we perform those exact computations. We can use what we learned about systems of equations to understand matrix multiplication.

In [Part 1](/posts/systems-of-linear-equations/#systems-of-equations-and-solutions), we wrote the general linear system as

$$
\begin{cases}
a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1,\\
a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=b_2,\\
\vdots\\
a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n=b_m.
\end{cases}
$$

Each row has left-hand side

$$
L_i(\mathbf{x})=a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n.
$$

[Part 1](/posts/systems-of-linear-equations/#what-is-a-linear-equation) used the function $L$ to write the equation $ax+by=c$ as $L(x,y)=c$. Here we do the same with $n$ unknowns. The index $i$ tells which equation in the system that left-hand side belongs to.

Given a vector $\mathbf{x}=(x_1,\ldots,x_n)^T$, we need to substitute the same set of numbers into all the equations to compute the $m$ values

$$
L_1(\mathbf{x}),\ L_2(\mathbf{x}),\ \ldots,\ L_m(\mathbf{x}).
$$

Take the first row of the coefficient table, multiply by the corresponding unknowns, then add them up, and we get $L_1(\mathbf{x})$. Do the same with the second row and we get $L_2(\mathbf{x})$. For row $i$, the computation is

$$
\begin{aligned}
L_i(\mathbf{x}) &= a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n\\
                &= \sum_{j=1}^{n}a_{ij}x_j.
\end{aligned} \tag{1}
$$

Here the symbol $\sum_{j=1}^{n}$ (capital Greek sigma) is shorthand for adding the terms as the index $j$ runs from $1$ to $n$.

We arrange the $n$ unknowns into a column vector and the $m$ left-hand-side values $L_i(\mathbf{x})$ into a column vector. Computing that vector of $m$ values is written as the product of the coefficient matrix with the unknown vector:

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

Calling the coefficient matrix $A$ and the vector of right-hand sides $\mathbf{b}$, we write the whole system as $A\mathbf{x}=\mathbf{b}$. Each row of $A$ is used to compute the left-hand side of one equation.

**Definition 4.** Let $A$ have size $m\times r$ and $B$ have size $r\times n$. The product $AB$ is the $m\times n$ matrix whose entry in row $i$, column $j$ is

$$
\begin{aligned}
(AB)_{ij} &= a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{ir}b_{rj}\\
          &= \sum_{k=1}^{r}a_{ik}b_{kj}.
\end{aligned} \tag{2}
$$

To compute one entry of the product, we pair row $i$ of $A$ with column $j$ of $B$. Multiply the corresponding pairs of entries, then add the products together.

The figure below illustrates that pairing. Row $i$ of $A$ and column $j$ of $B$ are highlighted, and their entries are paired by index $k$. Entry $(i,j)$ of $AB$ is the sum of the products obtained.

![Row times column](/images/matrices-and-matrix-operations/row-by-column.svg)

With the two matrices just considered,

$$
(AB)_{23}=(2)(4)+(6)(3)+(0)(5)=26,
$$

because here row two of $A$ is $(2,6,0)$, while column three of $B$ is $(4,3,5)^T$.

Computing all eight entries gives

$$
\begin{aligned}
(AB)_{11} &= (1)(4)+(2)(0)+(4)(2)=12,\\
(AB)_{12} &= (1)(1)+(2)(-1)+(4)(7)=27,\\
(AB)_{13} &= (1)(4)+(2)(3)+(4)(5)=30,\\
(AB)_{14} &= (1)(3)+(2)(1)+(4)(2)=13,\\
(AB)_{21} &= (2)(4)+(6)(0)+(0)(2)=8,\\
(AB)_{22} &= (2)(1)+(6)(-1)+(0)(7)=-4,\\
(AB)_{23} &= 26,\\
(AB)_{24} &= (2)(3)+(6)(1)+(0)(2)=12.
\end{aligned}
$$

So

$$
AB=\left[ \begin{array}{rrrr} 12 & 27 & 30 & 13\\ 8 & -4 & 26 & 12 \end{array} \right].
$$

In the example above, each row of $A$ has three numbers and each column of $B$ also has three numbers, so they pair up into three pairs. Formula (2) requires such matching pairs. Therefore, the number of columns of $A$ must equal the number of rows of $B$:

$$
(m\times r)\cdot(r\times n)=(m\times n). \tag{3}
$$

The result $AB$ has one row for each row of $A$, and one column for each column of $B$.

Let $A$, $B$, and $C$ have sizes $3\times4$, $4\times7$, and $7\times3$, respectively. Then $AB$ has size $3\times7$, $BC$ has size $4\times3$, and $CA$ has size $7\times4$, whereas $AC$, $CB$, and $BA$ are not defined at all.

Even when both $AB$ and $BA$ are defined, they need not be equal. For example,

$$
A=\left[ \begin{array}{rr} -1 & 0\\ 2 & 3 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 1 & 2\\ 3 & 0 \end{array} \right],
$$

$$
AB=\left[ \begin{array}{rr} -1 & -2\\ 11 & 4 \end{array} \right],\qquad
BA=\left[ \begin{array}{rr} 3 & 6\\ -3 & 0 \end{array} \right].
$$

Both products have size $2\times2$, but $AB\neq BA$. Matrix multiplication is not commutative. With real numbers, we can swap the two factors while keeping the product unchanged. With matrices, the order of multiplication matters.

## Three views of the same product

Formula (2) gives the computation of each entry of the product. We can also compute by whole rows or by whole columns. In [Part 2](/posts/gauss-jordan-elimination/#a-few-facts-about-row-echelon-form), pivot columns helped identify the leading variables. When analyzing a new matrix, looking at whole columns is just as useful.

**Column-wise view.** Write $\mathbf{b}_j$ for column $j$ of $B$. Then

$$
\begin{aligned}
AB &= A[\,\mathbf{b}_1\ \mathbf{b}_2\ \cdots\ \mathbf{b}_n\,]\\
   &= [\,A\mathbf{b}_1\ A\mathbf{b}_2\ \cdots\ A\mathbf{b}_n\,].
\end{aligned} \tag{4}
$$

We prove this equality by comparing column by column. By (2), entry $i$ of column $j$ in $AB$ is

$$
(AB)_{ij}=\sum_{k=1}^{r}a_{ik}b_{kj}.
$$

Recall formula (1), for an $m\times r$ matrix $A$ and a vector $\mathbf{x}=(x_1,\ldots,x_r)^T$. Entry $i$ of $A\mathbf{x}$ is

$$
(A\mathbf{x})_i=a_{i1}x_1+a_{i2}x_2+\cdots+a_{ir}x_r=\sum_{k=1}^{r}a_{ik}x_k.
$$

In [Part 1](/posts/systems-of-linear-equations/#systems-of-equations-and-solutions), that formula was written for an $m$-equation, $n$-unknown system, so the sum ran to $n$ and the summation index was named $j$. Here the vector $\mathbf{b}_j$ has $r$ components, so the sum runs to $r$; and since we have already used $j$ for the column under consideration, the summation index is renamed $k$.

Now take $\mathbf{x}=\mathbf{b}_j$. Column $j$ of $B$ has $k$-th component $b_{kj}$, so $x_k=(\mathbf{b}_j)_k=b_{kj}$. Substituting into the formula above gives

$$
(A\mathbf{b}_j)_i=\sum_{k=1}^{r}a_{ik}(\mathbf{b}_j)_k=\sum_{k=1}^{r}a_{ik}b_{kj}.
$$

So entry $i$ of $A\mathbf{b}_j$ equals entry $i$ of column $j$ in $AB$. Because the two values agree for every $i$, column $j$ of $AB$ is $A\mathbf{b}_j$. Since this holds for each $j$, the columns of $AB$ are precisely $A\mathbf{b}_1,\ldots,A\mathbf{b}_n$.

**Row-wise view.** Write $\mathbf{r}_i$ for row $i$ of $A$. We can also multiply each row of $A$ by $B$ to obtain the corresponding row of $AB$:

$$
AB=\left[\begin{array}{c}
\mathbf{r}_1 B\\
\mathbf{r}_2 B\\
\vdots\\
\mathbf{r}_m B
\end{array}\right].
$$

To multiply a row vector by a matrix, we pair that row with each column of $B$ and compute as before. Entry $j$ of $\mathbf{r}_i B$ is the product of row $i$ of $A$ with column $j$ of $B$, namely $\sum_{k=1}^{r}a_{ik}b_{kj}$, which is $(AB)_{ij}$.

Whether taken column-wise or row-wise, entry $(i,j)$ is still

$$
\sum_{k=1}^{r}a_{ik}b_{kj}.
$$

**Column and row expansion.** Write $A$ as $r$ column vectors $\mathbf{c}_1,\ldots,\mathbf{c}_r$, and $B$ as $r$ row vectors $\mathbf{d}_1,\ldots,\mathbf{d}_r$ (here $\mathbf{c}$ stands for column, and $\mathbf{d}$ follows it in the alphabet—from the Vietnamese *dòng*, meaning row). Then

$$
AB=\mathbf{c}_1\mathbf{d}_1+\mathbf{c}_2\mathbf{d}_2+\cdots+\mathbf{c}_r\mathbf{d}_r. \tag{5}
$$

The right side of (5) multiplies a column vector by a row vector. Since an $m$-entry column vector is an $m\times 1$ matrix and an $n$-entry row vector is a $1\times n$ matrix, Definition 4 (with $r=1$) already tells us what this product must be: it is an $m\times n$ matrix whose entry in row $i$, column $j$ is the single product of entry $i$ in the column and entry $j$ in the row:

$$
\left(\begin{array}{r}u\\v\end{array}\right)(p,q,s)
=\left[\begin{array}{rrr}up&uq&us\\vp&vq&vs\end{array}\right].
$$

This product of a column vector and a row vector is called the **outer product**. Read by rows, the number $u$ times the whole row $(p,q,s)$ gives the first row, while the number $v$ times that same row gives the second row. It can also be read entry by entry: the entry in row $i$, column $j$ is the product of entry $i$ in the column with entry $j$ in the row—for instance, the entry in row two, column one is $vp$.

Now apply this to $\mathbf{c}_k\mathbf{d}_k$. The matrix $A$ has size $m\times r$, so column $\mathbf{c}_k$ has $m$ components. The matrix $B$ has size $r\times n$, so row $\mathbf{d}_k$ has $n$ components. Multiplying an $m$-component column by an $n$-component row gives an $m\times n$ matrix, and its entry in row $i$, column $j$ is the product of component $i$ in $\mathbf{c}_k$ with component $j$ in $\mathbf{d}_k$:

$$
(\mathbf{c}_k\mathbf{d}_k)_{ij}=(\mathbf{c}_k)_i\,(\mathbf{d}_k)_j.
$$

The right side of (5) is the sum of $r$ such matrices. The entry in row $i$, column $j$ of a sum is the sum of the entries in the same positions of the summands, so

$$
\left(\sum_{k=1}^{r}\mathbf{c}_k\mathbf{d}_k\right)_{ij}
=\sum_{k=1}^{r}(\mathbf{c}_k)_i\,(\mathbf{d}_k)_j.
$$

Now replace the two factors by entries of $A$ and $B$. The vector $\mathbf{c}_k$ is column $k$ of $A$, and column $k$ consists of $a_{1k},a_{2k},\ldots,a_{mk}$, so its $i$-th component is $(\mathbf{c}_k)_i=a_{ik}$. The vector $\mathbf{d}_k$ is row $k$ of $B$, and row $k$ consists of $b_{k1},b_{k2},\ldots,b_{kn}$, so its $j$-th component is $(\mathbf{d}_k)_j=b_{kj}$. Substituting gives

$$
(\mathbf{c}_k)_i\,(\mathbf{d}_k)_j=a_{ik}b_{kj}.
$$

So the entry in row $i$, column $j$ of the right side equals

$$
\sum_{k=1}^{r}a_{ik}b_{kj},
$$

which is $(AB)_{ij}$ by (2). The two matrices have the same size $m\times n$ and all corresponding entries equal, so

$$
AB=\mathbf{c}_1\mathbf{d}_1+\mathbf{c}_2\mathbf{d}_2+\cdots+\mathbf{c}_r\mathbf{d}_r.
$$

With

$$
A=\left[ \begin{array}{rr} 1 & 3\\ 2 & -1 \end{array} \right],\qquad
B=\left[ \begin{array}{rrr} 2 & 0 & 4\\ -3 & 5 & 1 \end{array} \right],
$$

we have

$$
\begin{aligned}
AB
&= \left( \begin{array}{c} 1\\ 2 \end{array} \right)(2,0,4)
+ \left( \begin{array}{c} 3\\ -1 \end{array} \right)(-3,5,1) \\[0.5em]
&= \left[ \begin{array}{rrr} 2 & 0 & 4\\ 4 & 0 & 8 \end{array} \right]
+ \left[ \begin{array}{rrr} -9 & 15 & 3\\ 3 & -5 & -1 \end{array} \right] \\[0.5em]
&= \left[ \begin{array}{rrr} -7 & 15 & 7\\ 7 & -5 & 7 \end{array} \right].
\end{aligned}
$$

The figure below draws one term of that sum. Column $k$ of $A$ and row $k$ of $B$ multiplied together form an $m\times n$ matrix, whose entry $(i,j)$ is the product $a_{ik}b_{kj}$. Adding $r$ such matrices, for $k$ from $1$ to $r$, gives $AB$.

![Column and row expansion](/images/matrices-and-matrix-operations/column-row-expansion.svg)

> **Historical note.** Many textbooks credit the German mathematician Gotthold Eisenstein with introducing matrix-like notation around 1844 to express linear substitutions compactly. While Eisenstein's MacTutor biography page focuses on other achievements—such as the theory of binary and ternary forms, higher reciprocity laws, and elliptic functions—and does not mention matrices, MacTutor's *Matrices and determinants* topic essay explicitly credits Eisenstein (1844) with denoting a linear substitution by a single letter and showing that such substitutions can be added and multiplied like numbers, while noting that multiplication is non-commutative. After years of chronic ill health, Eisenstein died of pulmonary tuberculosis in October 1852 at the age of 29.
>
> ![Portrait of Gotthold Eisenstein](/images/matrices-and-matrix-operations/eisenstein.jpg)
>
> *Print of Gotthold Eisenstein, circa 1850, author unknown, image from Wikimedia Commons.*
>
> The systematic foundation with full documentation belongs to Cayley. His first introduction to matrices appeared in 1855, written in French and published in a German journal, where he sketched briefly both the idea of the inverse matrix and matrix multiplication (which he called "compounding"). His landmark 1858 paper, *A Memoir on the Theory of Matrices*, develops the basic algebra much more fully and treats the inverse (which he called the "reciprocal" matrix) in substantial detail, including its construction via determinants.
>
> According to J. J. O'Connor and E. F. Robertson, "Arthur Cayley", "Gotthold Eisenstein", and "Matrices and determinants", *MacTutor History of Mathematics Archive*, University of St Andrews; R. W. Feldmann Jr., "Arthur Cayley, founder of matrix theory", *The Mathematics Teacher* 55(6), 1962.

## Each column of the product is assembled from the columns of the first matrix

In formula (4), we saw that column $j$ of $AB$ equals $A\mathbf{b}_j$. Now let us look inside $A\mathbf{b}_j$ to see how $A$ acts on an individual column vector $\mathbf{w}$—a viewpoint we will use repeatedly in later parts.

To look column-wise, we first need an observation about matrix-times-vector multiplication. Write the columns of $A$ as $\mathbf{a}_1,\ldots,\mathbf{a}_r$, and take an arbitrary vector $\mathbf{w}=(w_1,\ldots,w_r)^T$. Then

$$
A\mathbf{w}=w_1\mathbf{a}_1+w_2\mathbf{a}_2+\cdots+w_r\mathbf{a}_r. \tag{6}
$$

We prove this equality by comparing entry $i$ of the two sides. By (1), the left side has entry $i$ equal to

$$
\sum_{k=1}^{r}a_{ik}w_k.
$$

Column $\mathbf{a}_k$ has entry $i$ equal to $a_{ik}$, so the right side has entry $i$ equal to

$$
\sum_{k=1}^{r}w_k a_{ik}.
$$

The two sums differ only in the order of the two factors in each term, so they are equal. Hence the two sides are equal at every position; that is, the two vectors are equal.

Now take $\mathbf{w}$ to be column $j$ of $B$. That column has $r$ entries,

$$
\mathbf{b}_j=
\left( \begin{array}{c} b_{1j}\\ b_{2j}\\ \vdots\\ b_{rj} \end{array} \right),
$$

so $w_1=b_{1j},w_2=b_{2j},\ldots,w_r=b_{rj}$. Substituting into (6),

$$
A\mathbf{b}_j=b_{1j}\mathbf{a}_1+b_{2j}\mathbf{a}_2+\cdots+b_{rj}\mathbf{a}_r.
$$

Given vectors $\mathbf{a}_1,\ldots,\mathbf{a}_r$ of the same size and scalars $c_1,\ldots,c_r$, the vector

$$
c_1\mathbf{a}_1+c_2\mathbf{a}_2+\cdots+c_r\mathbf{a}_r
$$

is called a **linear combination** of $\mathbf{a}_1,\ldots,\mathbf{a}_r$, and $c_1,\ldots,c_r$ are the **coefficients** of the combination.

**Theorem 1.** Let $A$ have size $m\times r$ and $B$ have size $r\times n$. Column $j$ of $AB$ is a linear combination of the columns of $A$, whose coefficients are the entries in column $j$ of $B$.

*Proof.* By (4), column $j$ of $AB$ is $A\mathbf{b}_j$. Setting $\mathbf{w}=\mathbf{b}_j$ in (6) gives $A\mathbf{b}_j=b_{1j}\mathbf{a}_1+b_{2j}\mathbf{a}_2+\cdots+b_{rj}\mathbf{a}_r$, which is a linear combination of the columns of $A$ with coefficients $b_{1j},b_{2j},\ldots,b_{rj}$ from column $j$ of $B$. $\square$

Let us check this against the example in [the matrix multiplication section](#matrix-multiplication), where $A=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]$. Its three columns are $(1,2)^T$, $(2,6)^T$, and $(4,0)^T$, and column three of $B$ is $(4,3,5)^T$. By Theorem 1, column three of $AB$ must be

$$
4\left(\begin{array}{r}1\\2\end{array}\right)
+3\left(\begin{array}{r}2\\6\end{array}\right)
+5\left(\begin{array}{r}4\\0\end{array}\right)
=\left(\begin{array}{r}4+6+20\\8+18+0\end{array}\right)
=\left(\begin{array}{r}30\\26\end{array}\right),
$$

which matches column three of $AB$ computed earlier.

If column $j$ of $B$ is all zeros, every coefficient used to multiply the columns of $A$ in (6) equals $0$. Column $j$ of $AB$ is therefore also all zeros.

One more remark. A linear combination can yield the **zero vector** $\mathbf{0}$ (the vector whose entries are all $0$) even though the coefficients are not all zero. For instance, $1\cdot(1,2)^T-2\cdot(\tfrac12,1)^T=\mathbf{0}$. In that case we say those vectors are **linearly dependent**. Specifically, $\mathbf{b}_1,\ldots,\mathbf{b}_n$ are linearly dependent if there exist numbers $\lambda_1,\ldots,\lambda_n$, not all zero, such that

$$
\lambda_1\mathbf{b}_1+\cdots+\lambda_n\mathbf{b}_n=\mathbf{0}.
$$

If the columns of $B$ are linearly dependent, then the columns of $AB$ are also linearly dependent. Indeed, take those same numbers $\lambda_1,\ldots,\lambda_n$ and multiply both sides by $A$:

$$
A(\lambda_1\mathbf{b}_1+\cdots+\lambda_n\mathbf{b}_n)=A\mathbf{0}.
$$

To pull the coefficients out on the left side, we need two properties of multiplication by $A$—the matrix counterparts of the additivity and scaling properties $L(\vec{u}+\vec{v})=L(\vec{u})+L(\vec{v})$ and $L(k\vec{u})=kL(\vec{u})$ we saw for linear functions in [Part 1](/posts/systems-of-linear-equations/#what-is-a-linear-equation).

The first property is $A(\mathbf{u}+\mathbf{v})=A\mathbf{u}+A\mathbf{v}$, where $\mathbf{u}$ and $\mathbf{v}$ are two vectors of the same size $r$. First, $\mathbf{u}+\mathbf{v}$ is the vector whose $k$-th component equals $u_k+v_k$, because adding two vectors means adding component by component. Now apply formula (1) to the vector $\mathbf{x}=\mathbf{u}+\mathbf{v}$. Entry $i$ of $A\mathbf{x}$ is $\sum_{k=1}^{r} a_{ik}x_k$, and here $x_k=u_k+v_k$, so entry $i$ of $A(\mathbf{u}+\mathbf{v})$ is

$$
\sum_{k=1}^{r}a_{ik}(u_k+v_k).
$$

Remove the brackets within each term, then split the sum in two:

$$
\sum_{k=1}^{r}a_{ik}u_k+\sum_{k=1}^{r}a_{ik}v_k.
$$

By (1), the first sum is entry $i$ of $A\mathbf{u}$, and the second sum is entry $i$ of $A\mathbf{v}$. So entry $i$ of $A(\mathbf{u}+\mathbf{v})$ equals entry $i$ of $A\mathbf{u}+A\mathbf{v}$ for every $i$; hence the two vectors are equal.

The second property is $A(c\mathbf{u})=cA\mathbf{u}$, where $c$ is a scalar. Also by (1), entry $i$ of $A(c\mathbf{u})$ is

$$
\sum_{k=1}^{r}a_{ik}(cu_k)=c\sum_{k=1}^{r}a_{ik}u_k,
$$

because $c$ is the same in every term and can be factored out. That is $c$ times entry $i$ of $A\mathbf{u}$.

Applying the additivity property repeatedly to $n$ terms lets us distribute $A$ across the sum, and applying the scaling property to each term pulls out the scalars $\lambda_1,\ldots,\lambda_n$:

$$
\begin{aligned}
A(\lambda_1\mathbf{b}_1+\cdots+\lambda_n\mathbf{b}_n)
&= A(\lambda_1\mathbf{b}_1)+\cdots+A(\lambda_n\mathbf{b}_n) \\
&= \lambda_1A\mathbf{b}_1+\cdots+\lambda_nA\mathbf{b}_n.
\end{aligned}
$$

And $A\mathbf{0}$ equals $\mathbf{0}$, because its $i$-th component is $\sum_{k=1}^{r} a_{ik}\cdot 0=0$. Putting the two sides together,

$$
\lambda_1A\mathbf{b}_1+\cdots+\lambda_nA\mathbf{b}_n=\mathbf{0}.
$$

Since $A\mathbf{b}_j$ is column $j$ of $AB$ by (4), the columns of $AB$ are linearly dependent.

In short, a linear dependence relation among the columns of $B$ remains intact when we multiply $B$ by $A$ on the left.

## Systems of equations in matrix form

Let us apply the notation just learned to [the grain-bundle problem from Part 1](/posts/systems-of-linear-equations/#back-to-the-grain-bundle-problem):

$$
\begin{cases}
3x+2y+z=39,\\
2x+3y+z=34,\\
x+2y+3z=26.
\end{cases}
$$

Call the coefficient table $A$, arrange the unknowns into the vector $\mathbf{x}$, and place the right-hand-side numbers into the vector $\mathbf{b}$:

$$
\underbrace{\left[ \begin{array}{rrr} 3 & 2 & 1\\ 2 & 3 & 1\\ 1 & 2 & 3 \end{array} \right]}_{A}
\underbrace{\left( \begin{array}{c} x\\ y\\ z \end{array} \right)}_{\mathbf{x}}
=
\underbrace{\left( \begin{array}{c} 39\\ 34\\ 26 \end{array} \right)}_{\mathbf{b}}.
$$

The left side expands to

$$
\left[ \begin{array}{rrr} 3 & 2 & 1\\ 2 & 3 & 1\\ 1 & 2 & 3 \end{array} \right]
\left( \begin{array}{c} x\\ y\\ z \end{array} \right)
=
\left( \begin{array}{c}
3x+2y+z\\ 2x+3y+z\\ x+2y+3z
\end{array} \right).
$$

Substituting $\mathbf{x}=(1,2,3)^T$ gives the three left-hand sides $10$, $11$, and $14$. Because this differs from $(39,34,26)^T$, the vector $(1,2,3)^T$ is not a solution of the system.

In [Part 1](/posts/systems-of-linear-equations/#back-to-the-grain-bundle-problem), elimination gave $x=\frac{37}{4}$, $y=\frac{17}{4}$, $z=\frac{11}{4}$. We use matrix multiplication to verify that answer:

$$
\left[ \begin{array}{rrr} 3 & 2 & 1\\ 2 & 3 & 1\\ 1 & 2 & 3 \end{array} \right]
\left( \begin{array}{c} 37/4\\ 17/4\\ 11/4 \end{array} \right)
=
\left( \begin{array}{c} 39\\ 34\\ 26 \end{array} \right).
$$

The three rows of $A$ produce $39$, $34$, and $26$, matching the three right-hand sides of the system.

All three equations compress into

$$
A\mathbf{x}=\mathbf{b}. \tag{7}
$$

We call $A$ the **coefficient matrix**, $\mathbf{x}$ the unknown vector, and $\mathbf{b}$ the vector of right-hand sides.

Appending $\mathbf{b}$ to the right of $A$, we get the [augmented matrix](/posts/systems-of-linear-equations/#the-augmented-matrix-and-row-operations) used in the [previous part](/posts/gauss-jordan-elimination/):

$$
[A\mid \mathbf{b}]=\left[ \begin{array}{ccc|c} 3 & 2 & 1 & 39\\ 2 & 3 & 1 & 34\\ 1 & 2 & 3 & 26 \end{array} \right].
$$

The vertical bar separates the coefficient part from the right-hand side column. When eliminating, we must transform both parts by the same row operation.

In [Part 2](/posts/gauss-jordan-elimination/#the-ordered-elimination-procedure), we performed elimination directly on $[A\mid\mathbf{b}]$. Row $i$ recorded the coefficients for computing entry $i$ of $A\mathbf{x}$, together with the right-hand side $b_i$.

## The transpose matrix

In [Part 1](/posts/systems-of-linear-equations/#the-augmented-matrix-and-row-operations) and [Part 2](/posts/gauss-jordan-elimination/), we swapped, multiplied, and added rows. If we want to switch between writing a matrix by columns and writing it by rows, we can turn rows into columns. That swap is called transposition. For vectors, we have used it from the very beginning of this part to write $(1,2)^T$ concisely.

**Definition 5.** If $A$ is an $m\times n$ matrix, the **transpose** of $A$, denoted $A^T$, is the $n\times m$ matrix obtained by turning rows into columns.

The figure below draws that swap on an $m\times n$ matrix written in symbolic notation. Entry $a_{ij}$ in row $i$, column $j$ of $A$ moves to row $j$, column $i$ of $A^T$. In particular, $a_{12}$ and $a_{21}$ trade places, while entries with equal row and column indices (such as $a_{11}$ and $a_{22}$) keep their positions.

![Transpose matrix](/images/matrices-and-matrix-operations/matrix-transpose.svg)

The entry in row $i$, column $j$ of $A^T$ is the entry in row $j$, column $i$ of $A$:

$$
(A^T)_{ij}=a_{ji}. \tag{8}
$$

The two indices swap positions.

For a square matrix, we can picture transposition as reflecting across the main diagonal: the entries on the main diagonal keep their positions, while each pair of entries symmetric across the diagonal trades places.

**Example.** With the $3\times 3$ matrix $A$ below, reflecting across the main diagonal gives $A^T$:

$$
A=\left[ \begin{array}{rrr} 2 & -3 & 1\\ 7 & 0 & 4\\ 5 & 6 & -1 \end{array} \right],\qquad
A^T=\left[ \begin{array}{rrr} 2 & 7 & 5\\ -3 & 0 & 6\\ 1 & 4 & -1 \end{array} \right].
$$

From (8) it follows immediately that for any two matrices $A$ and $B$ of the same size and any scalar $k$,

$$
(A+B)^T=A^T+B^T,\qquad (kA)^T=kA^T,\qquad (A^T)^T=A.
$$

The last equality expresses that turning rows into columns twice returns the original matrix.

With multiplication, the order reverses under transposition.

**Theorem 2.** If $A$ has size $m\times r$ and $B$ has size $r\times n$, then

$$
(AB)^T=B^TA^T. \tag{9}
$$

*Proof.* Rule (8) says that the entry in row $i$, column $j$ of the transposed matrix is the entry in row $j$, column $i$ of the original matrix. We use that rule on both sides.

First compute the entry in row $i$, column $j$ of $(AB)^T$. By (8), it equals the entry in row $j$, column $i$ of $AB$, which is row $j$ of $A$ times column $i$ of $B$:

$$
((AB)^T)_{ij}=(AB)_{ji}=\sum_{k=1}^{r}a_{jk}b_{ki}.
$$

Now compute the entry in row $i$, column $j$ of $B^TA^T$. By the definition of the product, that is row $i$ of $B^T$ times column $j$ of $A^T$:

$$
(B^TA^T)_{ij}=\sum_{k=1}^{r}(B^T)_{ik}(A^T)_{kj}.
$$

The two factors in this sum still carry the transpose notation. We replace them by the original entries, also by (8).

Row $i$ of $B^T$ is column $i$ of $B$, so its $k$-th entry is $b_{ki}$. Column $j$ of $A^T$ is row $j$ of $A$, so its $k$-th entry is $a_{jk}$. Substituting into the sum gives

$$
(B^TA^T)_{ij}=\sum_{k=1}^{r}b_{ki}a_{jk}.
$$

Term $k$ is now $b_{ki}a_{jk}$, while term $k$ of $((AB)^T)_{ij}$ is $a_{jk}b_{ki}$. The two terms differ only in the order of the two factors. Since $a_{jk}$ and $b_{ki}$ are real numbers, apply commutativity:

$$
a_{jk}b_{ki}=b_{ki}a_{jk}.
$$

So the two sums are equal term by term, and hence $(B^TA^T)_{ij}=((AB)^T)_{ij}$ for all $i,j$. Because $(AB)^T$ and $B^TA^T$ both have size $n\times m$ and agree in every corresponding entry, we conclude that $(AB)^T=B^TA^T$. $\square$

Viewing an $n$-component column vector $\mathbf{x}$ as an $n\times 1$ matrix, the same order reversal applies whenever $A$ has size $m\times n$:

$$
(A\mathbf{x})^T=\mathbf{x}^TA^T.
$$

## Trace

The additions, multiplications, and transpositions just considered all produce matrices as results. For a square matrix, we can also add the entries on the main diagonal to obtain a number.

**Definition 6.** If $A$ is a square matrix of order $n$, the **trace** of $A$, denoted $\mathrm{tr}(A)$, is the sum of the entries on the main diagonal:

$$
\mathrm{tr}(A)=a_{11}+a_{22}+\cdots+a_{nn}.
$$

The trace is defined only for square matrices.

**Example.** If

$$
A=\left[ \begin{array}{rrr} 2 & -3 & 1\\ 7 & 0 & 4\\ 5 & 6 & -1 \end{array} \right],
$$

then

$$
\mathrm{tr}(A)=2+0+(-1)=1.
$$

Transposition keeps the entries on the main diagonal unchanged, so

$$
\mathrm{tr}(A^T)=\mathrm{tr}(A).
$$

**Theorem 3.** Let $A$ have size $m\times n$ and $B$ have size $n\times m$. Then both $AB$ and $BA$ are square matrices, so both have traces, and

$$
\mathrm{tr}(AB)=\mathrm{tr}(BA). \tag{10}
$$

*Proof.* First expand $\mathrm{tr}(AB)$. The matrix $AB$ has size $m\times m$, so its main diagonal consists of $m$ entries, namely $(AB)_{11},(AB)_{22},\ldots,(AB)_{mm}$. The trace is their sum:

$$
\mathrm{tr}(AB)=\sum_{i=1}^{m}(AB)_{ii}.
$$

Each diagonal entry is an entry of the product, taken by formula (2) with $j=i$. In the product $AB$, the first matrix is $A$ of size $m\times n$, so the inner sum runs over $k$ from $1$ to $n$:

$$
(AB)_{ii}=\sum_{k=1}^{n}a_{ik}b_{ki}.
$$

Substituting gives

$$
\mathrm{tr}(AB)=\sum_{i=1}^{m}\sum_{k=1}^{n}a_{ik}b_{ki}.
$$

Next, we expand $\mathrm{tr}(BA)$ in the same way. The matrix $BA$ has size $n\times n$, so its diagonal consists of $n$ entries, and we index them by $k$:

$$
\mathrm{tr}(BA)=\sum_{k=1}^{n}(BA)_{kk}.
$$

Entry $(BA)_{kk}$ is also given by (2), but this time the first matrix is $B$ of size $n\times m$, so the inner sum runs over $i$ from $1$ to $m$:

$$
(BA)_{kk}=\sum_{i=1}^{m}b_{ki}a_{ik}.
$$

Substituting gives

$$
\mathrm{tr}(BA)=\sum_{k=1}^{n}\sum_{i=1}^{m}b_{ki}a_{ik}.
$$

Now compare the two double sums just obtained. Both add over the same set of terms: each pair of indices $(i,k)$, with $i$ running from $1$ to $m$ and $k$ running from $1$ to $n$, contributes one term. The two sums differ in only two respects.

The first difference is the order of the two factors in each term: one side writes $a_{ik}b_{ki}$, while the other writes $b_{ki}a_{ik}$. Since $a_{ik}$ and $b_{ki}$ are real numbers, $a_{ik}b_{ki}=b_{ki}a_{ik}$.

The second difference is the order of summation. The first sum adds over $k$ first (for each fixed $i$) and then over $i$, whereas the second sum adds over $i$ first (for each fixed $k$) and then over $k$. Because both sums include every pair $(i,k)$ once, they yield the same total.

Hence $\mathrm{tr}(AB)=\mathrm{tr}(BA)$. $\square$

For a $2\times2$ matrix, we also consider another number called the determinant. If

$$
A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right],
$$

then the trace is $a+d$, while the determinant is $ad-bc$. The trace is computed by adding the two diagonal entries. [In the next part](/posts/inverse-matrix/#the-determinant-measures-area), we will examine why the determinant uses $ad-bc$ and when it equals $0$.

## What dividing by a matrix means

In this part we have added matrices, scaled them by a number, multiplied a matrix by a vector, and multiplied two matrices. Returning to the grain-bundle problem, now written as $A\mathbf{x}=\mathbf{b}$, let us see what is still missing.

For real numbers, the equation $ax=b$ is solved very quickly: when $a\neq0$, multiply both sides by $1/a$ and we are done.

$$
ax=b\quad\Longrightarrow\quad x=\frac1a\,b.
$$

For $A\mathbf{x}=\mathbf{b}$, however, in [Part 1](/posts/systems-of-linear-equations/#back-to-the-grain-bundle-problem) we had to perform a whole sequence of row operations to find $\mathbf{x}$. If we could divide by a matrix, we would only need to divide both sides by $A$.

Yet we still do not know what dividing by a matrix even means. Matrix multiplication is not commutative: as the example earlier showed, $AB\neq BA$, so multiplying on the left and multiplying on the right can give different results, leaving unclear which side "divide by $A$" would mean. Worse still, we do not yet have a matrix that plays the role of $1$, let alone a matrix playing the role of $1/a$—or know whether every nonzero matrix has one.

[The next part](/posts/inverse-matrix/) begins from those questions.
