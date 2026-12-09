---
title: "A Letter to My Sixteen-Year-Old Self: If Only Linear Algebra Had Been Taught This Way — Part 5: Elementary Matrices and Finding an Inverse"
description: "Part 5 of a linear algebra series for high school: every elementary row operation is a left multiplication by an elementary matrix, sequences of operations become one product, four equivalent conditions for invertibility, and the augmented-matrix algorithm for finding inverses."
date: 2026-09-29
category: "Linear Algebra"
tags: ["Linear Algebra"]
draft: false
tldr: "Each elementary row operation equals left-multiplication by an elementary matrix, so a whole elimination sequence collapses into one matrix product — and augmenting with the identity turns the same process into an algorithm for inverses."
---

[Last time](/posts/inverse-matrix/) we introduced the [inverse matrix](/posts/inverse-matrix/#the-inverse-matrix), along with its definition and a formula for $2\times 2$ matrices. One gap remains. For a larger matrix, how do we know whether it is invertible, and if it is, how do we compute the inverse?

The answer lies in the elimination algorithm we built in [Part 1](/posts/systems-of-linear-equations/) and [Part 2](/posts/gauss-jordan-elimination/) (before spending [Part 3](/posts/matrices-and-matrix-operations/) and [Part 4](/posts/inverse-matrix/) on matrix algebra and inverses). To connect elimination with inverses, we first need a fact the earlier parts never mentioned: every row operation is also a matrix multiplication.

## A row operation is a multiplication

Recall the three elementary row operations used since [Part 1](/posts/systems-of-linear-equations/#the-augmented-matrix-and-row-operations).

1.  multiply a row by a nonzero number $c$;

2.  swap two rows;

3.  add a multiple of one row to another row.

Consider the third kind: add $3$ times the first row to the third row of an arbitrary $3\times n$ matrix $A$. The new third row equals three times the first row plus the old third row. In other words, it is a linear combination of the rows of $A$ with the fixed coefficient triple $(3,0,1)$, and that triple does not depend on what $A$ is.

Now use [the row–column rule from Part 3](/posts/matrices-and-matrix-operations/#matrix-multiplication) for the product $EA$, with

$$
E=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 3 & 0 & 1 \end{array} \right].
$$

By the row–column rule, the $(3,j)$ entry of $EA$ is $(EA)_{3j}=3a_{1j}+0a_{2j}+1a_{3j}=3a_{1j}+a_{3j}$ for every column $j$. Thus the third row of $EA$ is indeed $3$ times the first row of $A$ plus the third row of $A$. Meanwhile, the first two rows of $EA$ match the first two rows of $A$, because row $1$ of $E$ has $1$ in position $1$ and $0$ in every remaining entry (so $(EA)_{1j}=a_{1j}$), and row $2$ of $E$ has $1$ in position $2$ and $0$ in every remaining entry (so $(EA)_{2j}=a_{2j}$).

So $EA$ is exactly the matrix obtained from $A$ by adding $3$ times the first row to the third row.

Notice that $E$ can be written down without knowing $A$. The same matrix $E$ works for every $A$.

**Definition 1.** The matrix obtained by performing one elementary row operation on the identity matrix is called an **elementary matrix**.

The three kinds of elementary row operation produce three types of elementary matrix: scaling row $i$ of the identity matrix, swapping two rows $i$ and $j$ ($i\neq j$), or adding a multiple of row $i$ to row $j$ ($i\neq j$). Below are three examples—two $3\times 3$ matrices on the ends and a $4\times 4$ matrix in the middle—obtained by multiplying row $2$ of $I_3$ by $-3$, swapping rows $2$ and $4$ of $I_4$, and adding $3$ times row $3$ to row $1$ of $I_3$:

$$
\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & -3 & 0\\ 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{rrrr} 1 & 0 & 0 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 1 & 0\\ 0 & 1 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{rrr} 1 & 0 & 3\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right].
$$

**Theorem 1.** If $E$ is the elementary matrix obtained from one elementary row operation on $I_m$, and $A$ is an arbitrary $m\times n$ matrix, then $EA$ is the matrix obtained from $A$ by exactly that row operation.

*Proof.* Let $R_1,\ldots,R_m$ denote the rows of $A$. By the row–column rule from [Part 3](/posts/matrices-and-matrix-operations/#matrix-multiplication), entry $(r,s)$ of $EA$ is $\sum_{t=1}^m e_{rt}a_{ts}$, so row $r$ of $EA$ is $e_{r1}R_1+\cdots+e_{rm}R_m$, the linear combination of the rows of $A$ with coefficients from row $r$ of $E$. Any row of $E$ that still equals the corresponding row of $I_m$ has $1$ in its own position and $0$ in every remaining entry, so that row of $EA$ equals $R_r$ unchanged. Now check the three types of operation:

- *Multiply row $i$ by $c\neq 0$:* row $i$ of $E$ has $c$ in position $i$ and $0$ elsewhere, so row $i$ of $EA$ becomes $cR_i$, while the other $m-1$ rows stay unchanged.
- *Swap rows $i$ and $j$ ($i\neq j$):* two rows of $E$ differ from $I_m$—row $i$ has $1$ in position $j$ (and $0$ elsewhere) and row $j$ has $1$ in position $i$ (and $0$ elsewhere)—so in $EA$, row $i$ becomes $R_j$ and row $j$ becomes $R_i$, while the remaining $m-2$ rows stay unchanged.
- *Add $c$ times row $i$ to row $j$ ($i\neq j$):* row $j$ of $E$ has $c$ in position $i$, $1$ in position $j$, and $0$ elsewhere, so row $j$ of $EA$ becomes $R_j+cR_i$, while the other $m-1$ rows stay unchanged. $\square$

## A whole sequence collapses into one multiplication

Each row operation is a left multiplication. Performing $k$ row operations in succession amounts to $k$ successive left multiplications, and by [associativity of matrix multiplication (Part 4)](/posts/inverse-matrix/#the-laws-that-survive-and-four-that-do-not) those multiplications collapse into a single product:

$$
E_k\left(\cdots\left(E_2\left(E_1A\right)\right)\cdots\right)=E_k\cdots E_2E_1A.
$$

Before reducing matrices with this product, notice a key property of elementary matrices: every elementary matrix is invertible, and its inverse is also an elementary matrix. Whichever row operation produced $E$ from $I_m$, a reverse elementary operation brings $E$ back to $I_m$. The table below lists each operation on $I_m$ together with its reverse.

| Operation on $I_m$                             | Reverse operation bringing $E$ back to $I_m$ |
|:-----------------------------------------------|:---------------------------------------------|
| Multiply row $i$ by $c\neq0$                   | Multiply row $i$ by $1/c$                    |
| Swap rows $i$ and $j$ ($i\neq j$)              | Swap rows $i$ and $j$                        |
| Add $c$ times row $i$ to row $j$ ($i\neq j$)   | Add $-c$ times row $i$ to row $j$            |

If $E$ is the elementary matrix produced by an operation in the left column and $F$ is the elementary matrix produced by the reverse operation in the right column, then Theorem 1 says that $FE=I_m$. Moreover, each entry in the right column is itself an elementary row operation whose reverse is the left column, so applying the same reasoning in the opposite direction gives $EF=I_m$ symmetrically. Hence every elementary matrix $E$ is invertible, and its inverse $E^{-1}=F$ is again an elementary matrix.

Because every elementary row operation has a reverse operation, going from $A$ to $B$ by a sequence of elementary row operations means we can also go back from $B$ to $A$.

**Definition 2.** Two $m\times n$ matrices $A$ and $B$ are called **row equivalent** if one can be obtained from the other by a sequence of elementary row operations.

Now specialize to an $n\times n$ square matrix $A$. Suppose $A$ is row equivalent to $I_n$—specifically, that a sequence of elementary row operations corresponding to the elementary matrices $E_1,E_2,\ldots,E_k$ ($k\ge 1$) reduces $A$ to $I_n$ in that order:

$$
E_k\cdots E_2E_1A=I_n.
$$

Set $P=E_k\cdots E_2E_1$. Because each elementary matrix $E_i$ is invertible, repeated application of [Theorem 2 from Part 4](/posts/inverse-matrix/#inverse-of-a-product), $(XY)^{-1}=Y^{-1}X^{-1}$ (with $k=1$ immediate), shows that $P$ is invertible and

$$
P^{-1}=\left(E_k\cdots E_2E_1\right)^{-1}=E_1^{-1}E_2^{-1}\cdots E_k^{-1}.
$$

Multiplying both sides of $PA=I_n$ on the left by $P^{-1}$ gives $(P^{-1}P)A=P^{-1}I_n$, so

$$
A=P^{-1}=E_1^{-1}E_2^{-1}\cdots E_k^{-1}. \tag{1}
$$

Since each $E_i^{-1}$ is an elementary matrix, (1) expresses $A$ as a product of elementary matrices. (Even when $A=I_n$, scaling row $1$ by $1$ is a valid elementary row operation with $c=1\neq 0$, so $E_1=I_n$ and (1) still holds with $k=1$.)

## Reading the inverse off the operation sequence

From (1), $A=P^{-1}$ and $P$ is invertible, so $A$ and $P$ are inverses of each other ([Part 4](/posts/inverse-matrix/#the-inverse-matrix)). Taking the inverse of both sides of (1) gives

$$
A^{-1}=\left(P^{-1}\right)^{-1}=P=E_k\cdots E_2E_1=E_k\cdots E_2E_1I_n. \tag{2}
$$

Reading (2) from right to left starting at $I_n$, we see that $A^{-1}$ is obtained by performing on the identity matrix $I_n$ **exactly that sequence of operations, in exactly that order**.

In other words, whichever sequence of row operations took $A$ to $I_n$, applying the same sequence to $I_n$ produces $A^{-1}$. There is no need to find the operation sequence a second time, and no need to write down any elementary matrix.

## Four equivalent conditions

Now back to the opening question. How do we know whether a square matrix is invertible?

**Theorem 2.** For an $n\times n$ matrix $A$, the following four statements are equivalent; that is, they are all true or all false together.

**(a)** $A$ is invertible.

**(b)** The system $A\mathbf{x}=\mathbf{0}$ has only the trivial solution.

**(c)** The reduced row echelon form of $A$ is $I_n$.

**(d)** $A$ is a product of elementary matrices.

We prove this in a circle. Each arrow in the diagram below is one implication, and the last arrow brings us back to the starting condition.

![Diagram of the four equivalent conditions](/images/elementary-matrices/equivalent-conditions.svg)

*(a) implies (b).* Suppose $A$ is invertible and $\mathbf{x}_0$ is a solution of $A\mathbf{x}=\mathbf{0}$. Multiply both sides of $A\mathbf{x}_0=\mathbf{0}$ on the left by $A^{-1}$:

$$
A^{-1}(A\mathbf{x}_0)=A^{-1}\mathbf{0},
$$

that is, $(A^{-1}A)\mathbf{x}_0=\mathbf{0}$, or $I_n\mathbf{x}_0=\mathbf{0}$, so $\mathbf{x}_0=\mathbf{0}$.

*(b) implies (c).* Suppose the system $A\mathbf{x}=\mathbf{0}$ has only the trivial solution. Reduce its augmented matrix $[A\mid\mathbf{0}]$ to reduced row echelon form by the [Gauss–Jordan algorithm](/posts/gauss-jordan-elimination/#the-ordered-elimination-procedure). The right-hand side column is all zeros from the start, so row operations leave it unchanged. Let $r$ be the number of nonzero rows in the reduced matrix ($r\le n$, since $A$ has $n$ rows). By [Theorem 1 of Part 2](/posts/gauss-jordan-elimination/#homogeneous-systems), the system has $n-r$ free variables. Because there is only the trivial solution, there can be no free variables, so $n-r=0$ and hence $r=n$. By properties 1, 3, and 4 of reduced row echelon form, the $n$ nonzero rows give $n$ leading $1$'s in distinct columns of the $n\times n$ coefficient part, with zeros everywhere else in those columns. Thus the reduced row echelon form of $A$ is $I_n$ (matching the reduced system $x_1=0,\; x_2=0,\; \ldots,\; x_n=0$).

*(c) implies (d).* Suppose the reduced row echelon form of $A$ is $I_n$, so $A$ is row equivalent to $I_n$ via elementary matrices $E_1,\ldots,E_k$ ($k\ge 1$; when $A=I_n$, take $k=1$ and $E_1=I_n$ by scaling row $1$ by $1$). By (1), $A=E_1^{-1}E_2^{-1}\cdots E_k^{-1}$, which is a product of elementary matrices.

*(d) implies (a).* Suppose $A$ is a product of elementary matrices. Every elementary matrix is invertible, and by repeated application of [Theorem 2 of Part 4](/posts/inverse-matrix/#inverse-of-a-product) (with $k=1$ immediate), a product of invertible matrices is invertible.

Thus (a) implies (b), (b) implies (c), (c) implies (d), and (d) implies (a) again. The four conditions are equivalent, meaning that if any one holds then the other three hold too.

When we need to test a specific matrix for invertibility, condition (c) is the most convenient, because we already have [the elimination algorithm from Part 2](/posts/gauss-jordan-elimination/#the-ordered-elimination-procedure). Condition (b) adds one more piece of information. When $A$ is not invertible, the system $A\mathbf{x}=\mathbf{0}$ has nontrivial solutions, and they form an infinite family.

## The algorithm for finding the inverse

Formula (2) gives us the method. To find $A^{-1}$, find a sequence of row operations taking $A$ to $I_n$, and apply the same sequence to $I_n$.

The two tasks can be done at the same time. Attach the identity matrix $I_n$ to the right of $A$ to form the augmented matrix $[\,A\mid I_n\,]$, and perform row operations on both halves at once:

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

Add twice the second row to the third row, and then multiply the third row by $-1$.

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
AA^{-1}=\left[ \begin{array}{rrr} 1 & 2 & 3\\ 2 & 5 & 3\\ 1 & 0 & 8 \end{array} \right]\left[ \begin{array}{rrr} -40 & 16 & 9\\ 13 & -5 & -3\\ 5 & -2 & -1 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right]=I_3.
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

Multiply the third row by $3$, and then subtract the second row from the third row.

$$
\left[ \begin{array}{rrr|rrr} 1 & 2 & 3 & 1 & 0 & 0\\ 0 & -3 & -6 & -4 & 1 & 0\\ 0 & 0 & 0 & -2 & -1 & 3 \end{array} \right].
$$

The left half has a row of all zeros in row three, so we can stop before scaling row two ($-3$) to a leading $1$. Indeed, continuing to reduced row echelon form (dividing row two by $-3$ and subtracting twice the new row two from row one) leaves row three all zeros, so the reduced row echelon form of $A$ cannot be $I_3$. (Equivalently, if $P$ is the product of the elementary matrices applied so far, then $P$ is invertible and the left half $PA$ has an all-zero row, so $PA$ is singular by [Part 4](/posts/inverse-matrix/#which-matrices-have-no-inverse); hence $A$ cannot be invertible either—if $A$ were invertible, $PA$ would be invertible by [Theorem 2 of Part 4](/posts/inverse-matrix/#inverse-of-a-product).) By condition (c) of Theorem 2, $A$ is singular.

The right half of row three, $(-2,-1,3)$, directly records why that zero row appeared: the row operations formed the combination $-2$ times row one, minus row two, plus $3$ times row three of $A$, giving

$$
-2\,(1,\ 2,\ 3)\;-\;(4,\ 5,\ 6)\;+\;3\,(2,\ 3,\ 4)\;=\;(0,\ 0,\ 0),
$$

or equivalently,

$$
(4,\ 5,\ 6)\;=\;3\,(2,\ 3,\ 4)\;-\;2\,(1,\ 2,\ 3).
$$

In the language of [Part 3](/posts/matrices-and-matrix-operations/#each-column-of-the-product-is-assembled-from-the-columns-of-the-first-matrix), the three rows of $A$ are **linearly dependent**: there is a nontrivial linear relation among them, so the second row is a linear combination of the first and third and adds no new constraint beyond them.

When a row of all zeros appears on the left half, stop—do **not** delete that row from $[\,A\mid I_3\,]$. Unlike the homogeneous augmented matrix $[\,A\mid\mathbf{0}\,]$ (where a zero row $0=0$ imposes no condition on solutions), here the right-hand side entries $-2,-1,3$ record the exact linear relation $-2R_1-R_2+3R_3=\mathbf{0}$ among the rows $R_1,R_2,R_3$ of $A$, and the zero row on the left already settles the question: $A$ has no inverse.

## Homogeneous systems

We met [homogeneous systems in Part 2](/posts/gauss-jordan-elimination/#homogeneous-systems), and we know at once that they always have the trivial solution. The remaining question is whether, besides that solution, the system has any other solutions.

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

The coefficient matrix of the second system is the singular matrix in Example 2, so this system has a nontrivial solution. To find one, apply the same row operations from Example 2 to $[A\mid\mathbf{0}]$. Because the right-hand column starts as all zeros and remains zero at every step, we can drop it (just as in Theorem 2) and write only the coefficient part:

$$
\left[ \begin{array}{rrr} 1 & 2 & 3\\ 0 & -3 & -6\\ 0 & 0 & 0 \end{array} \right].
$$

We do not need to scale the second row by $-\tfrac13$ to reach full reduced row echelon form, because here we are only solving the system (as in [back-substitution from Part 2](/posts/gauss-jordan-elimination/#eliminate-downward-only-then-substitute-back)). The last row represents the equation $0=0$ and can be dropped, leaving

$$
x_1+2x_2+3x_3=0,\qquad -3x_2-6x_3=0.
$$

The second equation gives $x_2=-2x_3$; substituting into the first equation gives $x_1=x_3$. Setting $x_3=t$ we obtain

$$
x_1=t,\quad x_2=-2t,\quad x_3=t,\qquad t\in\mathbb R.
$$

For instance $t=1$ gives $(1,-2,1)$. This triple satisfies all three equations and differs from the trivial solution.

The computation here and in Example 2 is one and the same; only the question changes. Applied to $[A\mid I_3]$, the same sequence of row operations tests whether $A$ is invertible (and produces $A^{-1}$ when it is); applied to $[A\mid\mathbf{0}]$, it solves the homogeneous system.

## What about non-square systems

Although Theorem 1, the invertibility of elementary matrices, and row equivalence (Definition 2) apply to matrices of any size $m\times n$, everything here about invertibility and the $[A\mid I_n]$ algorithm requires square matrices. Condition (c) of Theorem 2 requires the reduced row echelon form of a square matrix to be $I_n$, and the inverse algorithm rests on that.

But most systems of equations we meet are not square. With two equations and three unknowns there is no inverse to find, and the reduced row echelon form of the coefficient matrix cannot be an identity matrix because the shapes do not match. What about four equations and two unknowns?

For non-square systems the inverse no longer applies, yet another tool works for matrices of every shape—one connected to the elimination process we built in [Part 1](/posts/systems-of-linear-equations/) and [Part 2](/posts/gauss-jordan-elimination/) and have kept building toward across all four earlier parts. The next part will turn to it.
