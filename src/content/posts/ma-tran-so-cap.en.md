---
title: "A Letter to My Sixteen-Year-Old Self: If Only Linear Algebra Had Been Taught This Way — Part 5: Elementary Matrices and Finding an Inverse"
description: "Part 5 of a linear algebra series for high school: every elementary row operation is a left multiplication by an elementary matrix, sequences of operations become one product, four equivalent conditions for invertibility, and the augmented-matrix algorithm for finding inverses."
date: 2026-09-29
category: "Linear Algebra"
tags: ["Linear Algebra", "High School", "Matrix", "Inverse", "Gaussian Elimination"]
draft: false
lang: en
translationKey: ma-tran-so-cap
tldrEn: "Each elementary row operation equals left-multiplication by an elementary matrix, so solving a system is one matrix product — and augmenting with the identity turns the same process into an algorithm for inverses."
tldrVi: "Mỗi phép biến đổi hàng sơ cấp bằng một phép nhân ma trận sơ cấp ở bên trái, nên cả quá trình giải hệ là một phép nhân ma trận — và việc ghép ma trận đơn vị biến quá trình đó thành thuật toán tìm ma trận nghịch đảo."
vocab:
  - { en: "elementary matrix", vi: "ma trận sơ cấp" }
  - { en: "elementary row operation", vi: "phép biến đổi hàng sơ cấp" }
  - { en: "augmented matrix", vi: "ma trận mở rộng (ghép)" }
  - { en: "equivalent conditions", vi: "điều kiện tương đương" }
  - { en: "left multiplication", vi: "phép nhân bên trái" }
  - { en: "invertibility", vi: "tính khả nghịch" }
---

Last time we had the inverse matrix, with its definition and a formula for $2\times 2$ matrices. One gap remains. For a larger matrix, how do we know whether it is invertible, and if it is, how do we compute the inverse?

The answer lies in the elimination algorithm we have used throughout the last three parts. But to use it for this, we first need a fact the earlier parts never mentioned. Every row operation is also a matrix multiplication.

## A row operation is a multiplication

Recall the three elementary row operations used since Part 1.

1.  multiply a row by a non-zero number $c$;

2.  swap two rows;

3.  add a multiple of one row to another row.

Consider the third kind: add $3$ times the first row to the third row of an arbitrary $3\times n$ matrix $A$. The new third row equals three times the first row plus the old third row. In other words, it is a linear combination of the rows of $A$ with the fixed coefficient triple $(3,0,1)$, and that triple does not depend on what $A$ is.

Now use the row--column rule from Part 3 for the product $EA$, with

$$
E=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 3 & 0 & 1 \end{array} \right].
$$

The third row of $EA$ is the linear combination of the rows of $A$ with coefficients taken from the third row of $E$, that is, $3$ times the first row plus the third row. The first two rows of $EA$ stay unchanged from $A$, because each of the first two rows of $E$ contains a single $1$, sitting exactly in its own position.

So $EA$ is exactly the matrix obtained from $A$ by adding $3$ times the first row to the third row.

Notice that $E$ can be written down without knowing $A$. The same matrix $E$ works for every $A$.

**Definition 1.** The matrix obtained by performing one elementary row operation on the identity matrix is called an **elementary matrix**.

The three kinds of operation give three forms of elementary matrix, corresponding to the three ways of modifying row $i$ of the identity matrix.

$$
\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & -3 & 0\\ 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{rrrr} 1 & 0 & 0 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 1 & 0\\ 0 & 1 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{rrr} 1 & 0 & 3\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right].
$$



**Theorem 1.** If $E$ is the elementary matrix obtained from one row operation on $I_m$, and $A$ is an arbitrary $m\times n$ matrix, then $EA$ is the matrix obtained from $A$ by exactly that row operation.

The argument above works for all three kinds. Row $i$ of $E$ differs from row $i$ of $I_m$ exactly where the operation acts, so in the product $EA$ the operation lands precisely on row $i$ and does exactly its job, while the other rows stay unchanged.

## A whole sequence collapses into one multiplication

Each row operation is a left multiplication. Performing $k$ row operations in succession is also $k$ successive multiplications, and those multiplications collapse into one.

$$
E_k\left(\cdots\left(E_2\left(E_1A\right)\right)\cdots\right)=E_k\cdots E_2E_1A.
$$



If $A$ can be reduced to $I_n$ by the sequence of operations $E_1,E_2,\ldots,E_k$ in that order, then

$$
E_k\cdots E_2E_1A=I_n.
$$

Using the theorem $(AB)^{-1}=B^{-1}A^{-1}$ from last time, we get

$$
A=\left(E_k\cdots E_2E_1\right)^{-1}=E_1^{-1}E_2^{-1}\cdots E_k^{-1}. \tag{1}
$$



The right-hand side of (1) is a product of elementary matrices, because each $E_i$ is an elementary matrix, and an elementary matrix is invertible with an inverse that is also an elementary matrix. Checking this is not hard. Whichever row operation produced $E$ from $I_m$, the reverse operation brings $E$ back to $I_m$. The table below records each case in detail.

**Definition 2.** Two matrices $A$ and $B$ are called **row equivalent** if one can be taken to the other by a sequence of elementary row operations.

Every elementary row operation has a reverse operation, so if we can go from $A$ to $B$ we can also go from $B$ back to $A$.

The table below lists each operation together with its reverse.

| Operation on $I$                   | Operation that brings that matrix back to $I$ |
|:-----------------------------------|:------------------------------------|
| Multiply row $i$ by $c\neq0$      | Multiply row $i$ by $1/c$             |
| Swap rows $i$ and $j$              | Swap rows $i$ and $j$                 |
| Add $c$ times row $i$ to row $j$  | Add $-c$ times row $i$ to row $j$    |

Looking at the right column shows that every elementary matrix is invertible, and its inverse is the elementary matrix produced by the operation in the right column.

## Reading the inverse off the operation sequence

From (1), take the inverse of both sides.

$$
A^{-1}=E_k\cdots E_2E_1. \tag{2}
$$



Reading (2) from right to left, we see that $A^{-1}$ is obtained by performing on the identity matrix $I_n$ **exactly that sequence of operations, in exactly that order**.

In other words, whichever sequence of row operations took $A$ to $I_n$, running the identical sequence on $I_n$ produces $A^{-1}$. There is no need to find the operation sequence a second time, and no need to write down any elementary matrix.

## Four equivalent conditions

Now back to the opening question. How do we know whether a square matrix is invertible?

**Theorem 2.** For $A$ an $n\times n$ square matrix, the following four statements are equivalent, that is, they are all true or all false together.

**(a)** $A$ is invertible.

**(b)** The system $A\mathbf{x}=0$ has only the trivial solution.

**(c)** The reduced row echelon form of $A$ is $I_n$.

**(d)** $A$ is a product of elementary matrices.

We prove this in a circle. Each arrow in the diagram below is one implication, and the last arrow brings us back to the starting condition.

![Diagram of the four equivalent conditions](/images/nghich-dao-ma-tran/dong-tuong-duong.en.svg)

*(a) implies (b).* Suppose $A$ is invertible and $\mathbf{x}_0$ is a solution of $A\mathbf{x}=0$. Multiply both sides by $A^{-1}$.

$$
A^{-1}(A\mathbf{x}_0)=A^{-1}\mathbf{0},
$$

that is, $(A^{-1}A)\mathbf{x}_0=\mathbf{0}$, or $I_n\mathbf{x}_0=\mathbf{0}$, so $\mathbf{x}_0=0$.

*(b) implies (c).* Suppose the system $A\mathbf{x}=0$ has only the trivial solution. Reduce this homogeneous system by the Gauss--Jordan algorithm. The right-hand side column is all zeros from the start, so row operations do not change it, and we do not need to carry that column along. The reduced system has exactly the trivial solution, so it must have the form

$$
x_1=0,\quad x_2=0,\quad\ldots,\quad x_n=0,
$$

that is, the reduced form of $A$ is $I_n$.

*(c) implies (d).* Suppose $A$ reduces to $I_n$ by the sequence of operations $E_1,\ldots,E_k$. By (1), $A=E_1^{-1}E_2^{-1}\cdots E_k^{-1}$, and this is a product of elementary matrices.

*(d) implies (a).* Suppose $A$ is a product of elementary matrices. Every elementary matrix is invertible, and by Theorem 2 of the previous part, a product of invertible matrices is invertible.

Thus (a) implies (b), (b) implies (c), (c) implies (d), and (d) implies (a) again. The four conditions are equivalent, meaning that if any one holds then the other three hold too.

When we need to test a specific matrix for invertibility, condition (c) is the most convenient, because the reduction algorithm is already ours from Part 2. Condition (b) adds one more piece of information. When $A$ is not invertible, the system $A\mathbf{x}=0$ has a non-trivial solution, and those solutions form an infinite family.

## The algorithm for finding the inverse

Formula (2) gives us the method. To find $A^{-1}$, find a sequence of row operations taking $A$ to $I_n$, then run the identical sequence on $I_n$.

The two tasks can be done at the same time. Attach the identity matrix $I_n$ to the right of $A$, then perform row operations on both halves.

$$
[\,A\mid I_n\,]\;\longrightarrow\;[\,I_n\mid A^{-1}\,].
$$

Each row operation acts on both halves at once, so at every step the right half is the result of the operations performed so far, applied to $I_n$.

**Example 1.** Find the inverse of

$$
A=\left[ \begin{array}{rrr} 1 & 2 & 3\\ 2 & 5 & 3\\ 1 & 0 & 8 \end{array} \right].
$$

Start from $[\,A\mid I_3\,]$. Subtract twice the first row from the second row, and subtract the first row from the third row.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & 1 & -3 & -2 & 1 & 0\\ 0 & -2 & 5 & -1 & 0 & 1 \end{array} \right].
$$

Add twice the second row to the third row, then multiply the third row by $-1$.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & 1 & -3 & -2 & 1 & 0\\ 0 & 0 & 1 & 5 & -2 & -1 \end{array} \right].
$$

Eliminate the entries above the leading $1$ in column three. Add three times the third row to the second row, and subtract three times the third row from the first row.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 0 & -14 & 6 & 3\\ 0 & 1 & 0 & 13 & -5 & -3\\ 0 & 0 & 1 & 5 & -2 & -1 \end{array} \right].
$$

Finally subtract twice the second row from the first row.

$$
\left[ \begin{array}{rrr|rrr} 1 & 0 & 0 & -40 & 16 & 9\\ 0 & 1 & 0 & 13 & -5 & -3\\ 0 & 0 & 1 & 5 & -2 & -1 \end{array} \right].
$$

The left half is now $I_3$, so

$$
A^{-1}=\left[ \begin{array}{rrr} -40 & 16 & 9\\ 13 & -5 & -3\\ 5 & -2 & -1 \end{array} \right].
$$

Check by multiplying.

$$
AA^{-1}=\left[ \begin{array}{rrr} 1 & 2 & 3\\ 2 & 5 & 3\\ 1 & 0 & 8 \end{array} \right]\left[ \begin{array}{rrr} -40 & 16 & 9\\ 13 & -5 & -3\\ 5 & -2 & -1 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right]=I.
$$



## When it cannot be found

The algorithm above does not always run to the end. If $A$ is singular then there is no way to bring it to $I_n$, and the sign is a row of all zeros appearing in the left half.

**Example 2.** Consider

$$
A=\left[ \begin{array}{rrr} 1 & 2 & 3\\ 4 & 5 & 6\\ 2 & 3 & 4 \end{array} \right].
$$

From $[\,A\mid I_3\,]$, subtract four times the first row from the second row, and subtract twice the first row from the third row.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & -3 & -6 & -4 & 1 & 0\\ 0 & -1 & -2 & -2 & 0 & 1 \end{array} \right].
$$

Multiply the third row by $3$, then subtract the second row from the third row.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & -3 & -6 & -4 & 1 & 0\\ 0 & 0 & 0 & -2 & -1 & 3 \end{array} \right].
$$

The left half has a row of all zeros. So the reduced form of $A$ cannot be $I_n$, and by condition (c) of Theorem 2, $A$ is singular.

The reason lies right in the numbers of $A$. The three rows of $A$ are not independent, because

$$
(4,\ 5,\ 6)\;=\;3\,(2,\ 3,\ 4)\;-\;2\,(1,\ 2,\ 3),
$$

that is, the second row equals three times the third row minus twice the first row. Those three rows do not carry three independent pieces of information, whereas the three rows of an invertible matrix are always independent. Hence $A$ has no inverse.

When a row of all zeros appears, stop. You may delete that row on the left half and stop there, or delete the corresponding part on the right half too — either way works. At this point all that remains is to record that $A$ has no inverse.

## Homogeneous systems

We met homogeneous systems in Part 2, and we know at once that they always have the trivial solution. The remaining question is whether, besides that solution, the system has any other solutions.

For a square system, Theorem 2 answers this question. The homogeneous system has only the trivial solution if and only if the coefficient matrix is invertible.

Consider the two systems below. Both have three equations and three unknowns, and differ only in their coefficients.

$$
\begin{cases}
x_1+2x_2+3x_3=0\\
2x_1+5x_2+3x_3=0\\
x_1+8x_3=0
\end{cases}
\qquad\text{and}\qquad
\begin{cases}
x_1+2x_2+3x_3=0\\
4x_1+5x_2+6x_3=0\\
2x_1+3x_2+4x_3=0.
\end{cases}
$$

The coefficient matrix of the first system is the matrix in Example 1, and we already know it is invertible. So the first system has only the trivial solution.

The coefficient matrix of the second system is the singular matrix in Example 2, so this system has a non-trivial solution. To find one, reduce $[A\mid0]$ by exactly the operations of Example 2. The right-hand column is all zeros, so it stays zero throughout the process.

$$
\left[ \begin{array}{rrr} 1 & 2 & 3\\ 0 & -3 & -6\\ 0 & 0 & 0 \end{array} \right].
$$

The last row is the equation $0=0$ and can be dropped. The remaining system is

$$
x_1+2x_2+3x_3=0,\qquad -3x_2-6x_3=0.
$$

The second equation gives $x_2=-2x_3$; substituting into the first equation gives $x_1=x_3$. Setting $x_3=t$ we obtain

$$
x_1=t,\quad x_2=-2t,\quad x_3=t,\qquad t\in\mathbb R.
$$

For instance $t=1$ gives $(1,-2,1)$. This triple satisfies all three equations and differs from the trivial solution.

The computation here and in Example 2 is one and the same; only the question changes. The same sequence of row operations, applied to $[A\mid I_3]$ finds the inverse, applied to $[A\mid0]$ finds solutions.

## What about non-square systems

This whole part worked only with square matrices. Condition (c) of Theorem 2 requires the reduced form of a square matrix to be $I_n$, and every argument above rests on that.

But most systems of equations we meet are not square. With two equations and three unknowns there is no inverse to find, and the reduced form of the coefficient matrix cannot be an identity matrix because the shapes do not match. What about four equations and two unknowns?

For non-square systems the inverse is no longer usable, but there is still something usable for every shape, and we have been using it for four parts already. The next part will talk about it.
