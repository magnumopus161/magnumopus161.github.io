---
title: "A Letter to My Sixteen-Year-Old Self: If Only Linear Algebra Had Been Taught This Way — Part 2: Gauss and Gauss–Jordan Elimination"
description: "Part 2 of a linear algebra series for high school: Gauss and Gauss–Jordan elimination, row echelon form, reduced row echelon form, and how to read a system's solutions directly from the matrix."
date: 2026-09-19
category: "Linear Algebra"
tags: ["Linear Algebra"]
draft: false
tldr: "Elementary row operations systematically reduce a matrix to reduced row echelon form, from which the solution set of the system can be read off directly."
---

In the [previous part](/posts/systems-of-linear-equations/), we looked at linear equations and systems of linear equations. In particular, we learned how to represent a system of equations by a [matrix](/posts/matrices-and-matrix-operations/#what-is-a-matrix), and then use the [three elementary row operations](/posts/systems-of-linear-equations/#the-augmented-matrix-and-row-operations) to solve the system.

But so far, we have mostly chosen operations by intuition. Looking at the matrix, we picked whichever row seemed convenient to eliminate an unknown below (calling it the **pivot row** for that step, and its active entry the **pivot**) and performed whichever subtraction worked. With a system of only two or three unknowns, this approach is perfectly manageable. But what if the matrix has twenty, a hundred, or thousands of unknowns?

We need a clearer procedure: where to start, in what order to eliminate unknowns, which row to choose as the pivot row, and when we may stop.

In this part, we will organize those operations into a fixed procedure, so that no matter how many unknowns the system has, we know where to start and what to do next. And more importantly, we will bring the matrix to a form from which we can tell whether the system has a unique solution, infinitely many solutions, or no solution.

## What matrix form are we aiming for?

In [Example 6 of the previous part](/posts/systems-of-linear-equations/#the-augmented-matrix-and-row-operations), we brought a three-unknown system to the matrix

$$
\left[ \begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array} \right].
$$

At this point we need no further operations and can see immediately:

$$
x=1,\qquad y=2,\qquad z=3.
$$

The unknowns have been completely separated from each other. Reading downward, the column of $x$ has entries $1,0,0$, the column of $y$ has entries $0,1,0$, and the column of $z$ has entries $0,0,1$. We want to bring the matrix to a form with such a property.

That form is called **reduced row echelon form**. A matrix is in this form when it has all four properties:

1.  In any row that is not all zeros, its leftmost nonzero entry (its **leading entry**) is $1$. This $1$ is called a **leading $1$**.

2.  Any all-zero rows (if there are any) are grouped at the bottom of the matrix.

3.  For any two consecutive nonzero rows, the leading $1$ of the lower row lies to the right of the leading $1$ of the upper row.

4.  In each column containing a leading $1$, all the remaining entries of that column are $0$.

If a matrix has only the first three properties, we say the matrix is in **row echelon form**. So reduced row echelon form is just row echelon form with the fourth condition added. (Some texts define row echelon form without requiring every leading entry to be scaled to $1$; here we include the leading-$1$ normalization so that the staircase form is uniform and ready for further reduction.)

**Example 1.** We consider only the coefficient matrix, without the right-hand side column. The following three matrices are all in reduced row echelon form:

$$
\left[ \begin{array}{ccc} 1 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 0 & 1 & -2 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right].
$$

The following three coefficient matrices (also shown without the right-hand side column) are in row echelon form, but not reduced row echelon form—in each matrix, at least one column containing a leading $1$ still has a nonzero entry above it:

$$
\left[ \begin{array}{ccc} 1 & 4 & -3 \\ 0 & 1 & 6 \\ 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{ccc} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 0 & 1 & 2 & 6 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 1 \end{array} \right].
$$

**Example 2.** In row echelon form, the zeros gradually fill the lower part of the matrix, forming a shape like steps. The symbols $\ast$ below may be any real numbers:

$$
\left[ \begin{array}{cccc} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & \ast \\ 0 & 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & \ast \\ 0 & 0 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right],
$$

$$
\left[ \begin{array}{cccccccccc} 0 & 1 & \ast & \ast & \ast & \ast & \ast & \ast & \ast & \ast \\ 0 & 0 & 0 & 1 & \ast & \ast & \ast & \ast & \ast & \ast \\ 0 & 0 & 0 & 0 & 1 & \ast & \ast & \ast & \ast & \ast \\ 0 & 0 & 0 & 0 & 0 & 1 & \ast & \ast & \ast & \ast \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 & \ast \end{array} \right].
$$

In reduced form, zeros appear both above and below each leading $1$:

$$
\left[ \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 1 & 0 & 0 & \ast \\ 0 & 1 & 0 & \ast \\ 0 & 0 & 1 & \ast \\ 0 & 0 & 0 & 0 \end{array} \right],\qquad
\left[ \begin{array}{cccc} 1 & 0 & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right],
$$

$$
\left[ \begin{array}{cccccccccc} 0 & 1 & \ast & 0 & 0 & 0 & \ast & \ast & 0 & \ast \\ 0 & 0 & 0 & 1 & 0 & 0 & \ast & \ast & 0 & \ast \\ 0 & 0 & 0 & 0 & 1 & 0 & \ast & \ast & 0 & \ast \\ 0 & 0 & 0 & 0 & 0 & 1 & \ast & \ast & 0 & \ast \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 & \ast \end{array} \right].
$$

## Reading solutions from the reduced form

**Example 3.** The augmented matrix of a four-unknown system $x_1,x_2,x_3,x_4$ has been brought to

$$
\left[ \begin{array}{cccc|c} 1 & 0 & 0 & 0 & 3 \\ 0 & 1 & 0 & 0 & -1 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 5 \end{array} \right].
$$

We can immediately see the solution of the system:

$$
x_1=3,\qquad x_2=-1,\qquad x_3=0,\qquad x_4=5.
$$

So the system is consistent and has the unique solution $(3,-1,0,5)$.

**Example 4.** However, the reduced form is not always as neat as in the example above. The following three matrices will give three different cases.

\(a\)

$$
\left[ \begin{array}{ccc|c} 1 & 0 & 0 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right]
$$

The last row corresponds to the equation $0x+0y+0z=1$. No $x,y,z$ can satisfy this equality, so the system has no solution (it is inconsistent).

\(b\)

$$
\left[ \begin{array}{ccc|c} 1 & 0 & 3 & -1 \\ 0 & 1 & -4 & 2 \\ 0 & 0 & 0 & 0 \end{array} \right]
$$

The last row corresponds to the equation $0=0$, so it can be dropped. The remaining two rows are

$$
x+3z=-1,\qquad y-4z=2.
$$

The two leading $1$'s lie in the columns of $x$ and $y$, so these two unknowns are the ones determined by the equations. We call them **leading variables**.

But $z$ has no leading $1$ in its column. No equation determines the value of $z$, so we may choose $z$ arbitrarily. Hence $z$ is called a **free variable**. Solving for $x,y$ in terms of $z$:

$$
x=-1-3z,\qquad y=2+4z.
$$

Setting $z=t$ arbitrarily, we write the solution set as

$$
x=-1-3t,\quad y=2+4t,\quad z=t.
$$

Each value of $t$ gives a different solution. For instance, $t=0$ gives $(-1,2,0)$, while $t=1$ gives $(-4,6,1)$.

\(c\)

$$
\left[ \begin{array}{ccc|c} 1 & -5 & 1 & 4 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right]
$$

The whole system is left with a single equation $x-5y+z=4$, meaning the solution set is a plane. The leading variable is $x$; the free variables are $y,z$. Solving for $x$ in terms of $y,z$:

$$
x=4+5y-z.
$$

Setting $y=s$, $z=t$ arbitrarily:

$$
x=4+5s-t,\quad y=s,\quad z=t.
$$

People often use the letters $r,s,t,\dots$ (or $t_1,t_2,\dots$ when there are many free variables) for parameters, as long as they do not collide with the names of the unknowns.

When a system has infinitely many solutions, we usually describe the entire solution set using parameters such as $s$ and $t$ above. This parametric representation is called the **general solution**.

**Definition 1.** If a linear system has infinitely many solutions, then a set of parametric formulas is called the **general solution** of the system if (1) every assignment of real values to the parameters yields a solution of the system, and (2) every solution of the system is generated by some assignment of values to the parameters.

## The ordered elimination procedure

We already know what form to bring the matrix to. But how do we eliminate without looking at the matrix and guessing the next step?

We will proceed from left to right and from top to bottom.

Consider the matrix

$$
\left[ \begin{array}{ccccc|c} 0 & 0 & -2 & 0 & 7 & 12 \\ 2 & 4 & -10 & 6 & 12 & 28 \\ 2 & 4 & -5 & 6 & -5 & -1 \end{array} \right].
$$

**Step 1.** Find the leftmost column that is not all zeros. (If the matrix, or the remaining submatrix in Step 5, is all zeros, stop the forward phase and go to Step 6.) In this matrix, the leftmost nonzero column is the first column.

**Step 2.** If the top entry of the column just found (within the current submatrix) equals $0$, swap that top row with a lower row in the current submatrix to bring a nonzero entry to that position. Here we may swap row one with row two.

$$
\left[ \begin{array}{ccccc|c} 2 & 4 & -10 & 6 & 12 & 28 \\ 0 & 0 & -2 & 0 & 7 & 12 \\ 2 & 4 & -5 & 6 & -5 & -1 \end{array} \right].
$$

**Step 3.** If the nonzero entry now at the top of that column is $a$ (becoming the leading entry of the top row), multiply the top row by $1/a$ to get a leading $1$. Multiply row one by $1/2$:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & -2 & 0 & 7 & 12 \\ 2 & 4 & -5 & 6 & -5 & -1 \end{array} \right].
$$

**Step 4.** Add a suitable multiple of the top row to the rows below so that every entry below the leading $1$ becomes $0$. Subtract twice row one from row three:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & -2 & 0 & 7 & 12 \\ 0 & 0 & 5 & 0 & -17 & -29 \end{array} \right].
$$

**Step 5.** Cover the top row and return to Step 1 with the remaining submatrix below it. Repeat until either no uncovered rows remain or the remaining submatrix is all zeros; because each pass covers one row of a finite matrix, the loop terminates in finitely many steps, leaving the whole matrix in row echelon form. With the two remaining rows, the leftmost nonzero column is the third column: multiply row two by $-1/2$ to get a leading $1$, then subtract $5$ times the new row two from row three:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & -\frac72 & -6 \\ 0 & 0 & 5 & 0 & -17 & -29 \end{array} \right],\qquad
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & -\frac72 & -6 \\ 0 & 0 & 0 & 0 & \frac12 & 1 \end{array} \right].
$$

Cover row two next, leaving row three $[0\;0\;0\;0\;\frac12 \mid 1]$: multiply by $2$ to get a leading $1$:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & -\frac72 & -6 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right].
$$

The matrix is now in row echelon form.

**Step 6.** If there are nonzero rows, start from the last nonzero row and go upward, adding a suitable multiple of each row to the rows above to create zeros *above* the leading $1$'s. (If the whole matrix is all zeros, it is already in reduced row echelon form.) Add $7/2$ times row three to row two, subtract $6$ times row three from row one, then add $5$ times the new row two to row one:

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right],\qquad
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 0 & 2 \\ 0 & 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right],\qquad
\left[ \begin{array}{ccccc|c} 1 & 2 & 0 & 3 & 0 & 7 \\ 0 & 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right].
$$

The final matrix is in reduced row echelon form.

The whole process just performed is **Gauss–Jordan elimination**. It splits into two phases: a **forward phase** (working from top to bottom in Steps 1–5 to eliminate the entries below each leading $1$) and a **backward phase** (working from bottom to top in Step 6 to eliminate the entries above them).[^1]

If we stop after the forward phase, when the matrix has just reached row echelon form, we have **Gaussian elimination**.

<div data-gaussian-stepper>
Try the elimination on a system of your own with the interactive stepper (needs JavaScript). Example 5 below works through the same procedure by hand.
</div>

**Example 5.** Solve the following system by Gauss–Jordan elimination:

$$
\begin{cases}
x_1+3x_2-2x_3+2x_5=0 \\
2x_1+6x_2-5x_3-2x_4+4x_5-3x_6=-1 \\
5x_3+10x_4+15x_6=5 \\
2x_1+6x_2+8x_4+4x_5+18x_6=6.
\end{cases}
$$

The augmented matrix is

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 2 & 6 & -5 & -2 & 4 & -3 & -1 \\ 0 & 0 & 5 & 10 & 0 & 15 & 5 \\ 2 & 6 & 0 & 8 & 4 & 18 & 6 \end{array} \right].
$$

Begin the forward phase: subtract twice row one from rows two and four:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 0 & 0 & -1 & -2 & 0 & -3 & -1 \\ 0 & 0 & 5 & 10 & 0 & 15 & 5 \\ 0 & 0 & 4 & 8 & 0 & 18 & 6 \end{array} \right].
$$

Multiply row two by $-1$, then subtract $5$ times the new row two from row three and $4$ times the new row two from row four:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 6 & 2 \end{array} \right].
$$

Swap rows three and four, then multiply the new row three by $1/6$:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 & \frac13 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right].
$$

The forward phase is done because everything below the leading $1$'s is now zero.

Begin the backward phase: subtract $3$ times row three from row two, and then add twice the new row two to row one:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & 0 & 4 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 & \frac13 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right].
$$

The all-zero row is the equation $0=0$, so it can be dropped. The remaining system is

$$
x_1+3x_2+4x_4+2x_5=0,\qquad x_3+2x_4=0,\qquad x_6=\frac13. \tag{1}
$$

The leading variables are $x_1,x_3,x_6$; the free variables are $x_2,x_4,x_5$. Solve for the leading variables in terms of the free ones, then set $x_2=r$, $x_4=s$, $x_5=t$:

$$
x_1=-3r-4s-2t,\quad x_2=r,\quad x_3=-2s,\quad x_4=s,\quad x_5=t,\quad x_6=\frac13.
$$

## Homogeneous systems

Extending the definition of a [homogeneous linear equation](/posts/systems-of-linear-equations/#definitions) from Part 1, a linear system is called **homogeneous** if every right-hand side equals $0$.

The special feature of a homogeneous system is that we always know one solution in advance: all unknowns equal to $0$. This solution is called the **trivial solution**; the remaining solutions (if any) are called **nontrivial solutions**.

So for a homogeneous system we no longer ask "does the system have a solution?" It certainly does. The real question is whether, besides the trivial solution, the system has any nontrivial solutions.

If there is no other solution, the trivial solution is the unique solution. If there is at least one free variable, we can assign it any real value and generate infinitely many solutions. With two non-degenerate equations in two unknowns

$$
a_1x+b_1y=0,\qquad a_2x+b_2y=0,
$$

the graphs are two lines both passing through the origin, so either they meet only at the origin (the trivial solution), or they coincide and give infinitely many solutions.

**Example 6.** The following homogeneous system has the same coefficients as Example 5, differing only in that every right-hand side is $0$:

$$
\begin{cases}
x_1+3x_2-2x_3+2x_5=0 \\
2x_1+6x_2-5x_3-2x_4+4x_5-3x_6=0 \\
5x_3+10x_4+15x_6=0 \\
2x_1+6x_2+8x_4+4x_5+18x_6=0.
\end{cases} \tag{2}
$$

The augmented matrix of (2) is identical to that of Example 5, except that the last column is all zeros. Therefore, its reduced form is also the same as that of Example 5, except for the last column:

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & 0 & 4 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right].
$$

The remaining system is $x_1+3x_2+4x_4+2x_5=0$, $x_3+2x_4=0$, $x_6=0$. Setting $x_2=r$, $x_4=s$, $x_5=t$:

$$
x_1=-3r-4s-2t,\quad x_2=r,\quad x_3=-2s,\quad x_4=s,\quad x_5=t,\quad x_6=0. \tag{3}
$$

Setting $r=s=t=0$ recovers the trivial solution.

There is a noteworthy detail here. The last column was initially all zeros, so row operations cannot change it. Therefore, for a homogeneous system, we do not need to carry the right-hand side column along throughout the elimination.

All-zero rows also add no condition on solutions, since they correspond only to the equation $0=0$.

Consider an $n$-unknown homogeneous system whose augmented matrix in reduced form has $r$ nonzero rows (with $r\le n$). Each nonzero row has a leading $1$, and each leading $1$ corresponds to a leading variable. So the system has $r$ leading variables and $n-r$ free variables:

$$
x_{k_1}+(\text{linear combination of free variables})=0,\quad x_{k_2}+(\text{linear combination of free variables})=0,\quad\ldots \tag{4}
$$

**Theorem 1.** If a homogeneous system has $n$ unknowns and the reduced form of its augmented matrix has $r$ nonzero rows, then the system has $n-r$ free variables.

*Proof.* By properties 1 and 3 of row echelon form, each nonzero row has a leading $1$, and these leading $1$'s lie in distinct columns. Since the right-hand side column of a homogeneous system is all zeros, all $r$ leading $1$'s correspond to $r$ distinct leading variables. The remaining $n-r$ unknowns are undetermined, that is, free. $\square$

Now consider the case where the number of unknowns exceeds the number of equations.

A system with $m$ equations cannot have more than $m$ nonzero rows after reduction, so $r\le m$. If $m<n$, we have $n-r\ge 1$.

The system has at least one free variable, so it has infinitely many solutions. Hence the following theorem:

**Theorem 2.** A homogeneous system in which the number of unknowns exceeds the number of equations has infinitely many solutions.

This theorem holds only for homogeneous systems. A non-homogeneous system can still have no solution when its equations contradict each other. The two equations $x+y=4$ and $2x+2y=9$ [from the previous part](/posts/systems-of-linear-equations/#four-worked-examples) are an example. If we add an unknown $z$ that does not appear in them, we have three unknowns in two equations, yet the system remains inconsistent.

Look back at Example 6: it has four equations in six unknowns. Without even eliminating, we already know it has infinitely many solutions.

## Eliminate downward only, then substitute back

Do we really need to go all the way to reduced row echelon form?

Not necessarily. If the goal is only to find solutions, we can stop right after the forward phase, when the matrix has just reached row echelon form. From the last row, we solve for one unknown and then substitute upward into the rows above. This method is called **back-substitution**.

**Example 7.** The row echelon form (not reduced) of the system in Example 5 is

$$
\left[ \begin{array}{cccccc|c} 1 & 3 & -2 & 0 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 & \frac13 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right],
$$

that is,

$$
x_1+3x_2-2x_3+2x_5=0,\qquad x_3+2x_4+3x_6=1,\qquad x_6=\frac13.
$$

*Step 1.* Solve each equation for its leading variable:

$$
x_1=-3x_2+2x_3-2x_5,\qquad x_3=1-2x_4-3x_6,\qquad x_6=\frac13.
$$

*Step 2.* Substitute upward from the last equation. Substitute $x_6=\frac13$ into the middle equation:

$$
x_3=-2x_4,\qquad x_6=\frac13.
$$

Substitute $x_3=-2x_4$ into the first equation:

$$
x_1=-3x_2-4x_4-2x_5.
$$

*Step 3.* Set the free variables $x_2=r$, $x_4=s$, $x_5=t$:

$$
x_1=-3r-4s-2t,\quad x_2=r,\quad x_3=-2s,\quad x_4=s,\quad x_5=t,\quad x_6=\frac13,
$$

exactly the answer of Example 5.

**Example 8.** The following three matrices are all in row echelon form but not reduced. Determine directly whether each system has no solution, a unique solution, or infinitely many solutions:

\(a\)

$$
\left[ \begin{array}{cccc|c} 1 & -3 & 7 & 2 & 5 \\ 0 & 1 & 2 & -4 & 1 \\ 0 & 0 & 1 & 6 & 9 \\ 0 & 0 & 0 & 0 & 1 \end{array} \right]
$$

The last row is $0=1$: the system has no solution.

\(b\)

$$
\left[ \begin{array}{cccc|c} 1 & -3 & 7 & 2 & 5 \\ 0 & 1 & 2 & -4 & 1 \\ 0 & 0 & 1 & 6 & 9 \\ 0 & 0 & 0 & 0 & 0 \end{array} \right]
$$

The last row is $0=0$ and can be dropped. The three unknowns $x_1,x_2,x_3$ corresponding to leading $1$'s are leading variables, and $x_4$ is free, so the system has infinitely many solutions.

\(c\)

$$
\left[ \begin{array}{cccc|c} 1 & -3 & 7 & 2 & 5 \\ 0 & 1 & 2 & -4 & 1 \\ 0 & 0 & 1 & 6 & 9 \\ 0 & 0 & 0 & 1 & 0 \end{array} \right]
$$

The last row gives $x_4=0$. Substituting into row three gives $x_3=9$; substituting into row two gives $x_2=-17$; and substituting into row one gives $x_1=-109$. The system has a unique solution.

## A few facts about row echelon form

When reducing a matrix, we may choose different rows and a different order of operations, so the resulting row echelon form need not be the same. But if we continue reducing to reduced row echelon form, then the final result is always the same: each matrix has a unique reduced row echelon form.

Although row echelon forms may differ, the positions of the leading $1$'s do not change. These positions are called **pivot positions**, the columns containing them are called **pivot columns**, and the leading $1$ at each pivot position is its **pivot**. The number of nonzero rows therefore does not change either.

**Example 9.** The row echelon form of the matrix in the algorithm section is

$$
\left[ \begin{array}{ccccc|c} 1 & 2 & -5 & 3 & 6 & 14 \\ 0 & 0 & 1 & 0 & -\frac72 & -6 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array} \right].
$$

The leading $1$'s are at positions (row 1, column 1), (row 2, column 3), (row 3, column 5). These three positions are the pivot positions; the columns containing them are columns 1, 3, 5. When the system is consistent (so the right-hand side column is not a pivot column), the pivot columns correspond directly to the leading variables: in Example 5, the pivot columns are 1, 3, 6 and the leading variables are $x_1,x_3,x_6$. (By contrast, in an inconsistent system such as Example 4(a) or 8(a), the right-hand side column itself becomes a pivot column, giving a contradictory row $0=1$.)

Computers approximate numbers, so every arithmetic step carries rounding error, and over thousands of steps that error can swell until the answer becomes useless (such algorithms are called **unstable**, and numerical analysis studies how to control this error—for example, through careful pivot selection). Alongside accuracy, computational cost also matters: for a large $n\times n$ system, the forward phase of Gaussian elimination takes roughly two-thirds as many arithmetic operations as full Gauss–Jordan elimination—meaning Gauss–Jordan elimination requires about 50% more operations than Gaussian elimination with back-substitution. For both speed and numerical accuracy, programs solving large systems usually run the forward phase only and then use back-substitution.

The questions raised in [the previous part](/posts/systems-of-linear-equations/)—how to test whether a linear system is consistent, and what fixed elimination order and canonical matrix form can solve any system—now have answers. Yet throughout the first two parts, a matrix was merely a table for recording coefficients, and vectors were written as inline tuples. [In the next part](/posts/matrices-and-matrix-operations/), we will treat matrices as mathematical objects in their own right, define operations on them, and view vectors as single-column matrices.

[^1]: **Historical note.** Although versions of this method were known earlier, systematic elimination gained prominence in scientific computation through the work of Carl Friedrich Gauss in astronomy. On 1 January 1801, the Sicilian astronomer and Catholic priest Giuseppe Piazzi (1746–1826) discovered a faint celestial body that he believed to be a "missing planet". He named it Ceres (now classified as a dwarf planet), obtained a limited arc of observations until February, and then lost sight of it as it approached the Sun. Gauss, then only 24 years old, recovered the orbit of Ceres from scant data using a three-observation nonlinear method, causing a sensation when Ceres was relocated in the constellation Virgo at the turn of 1801–1802—almost a year after its discovery and roughly ten and a half months after it was lost—close to the position he had predicted. Later, when refining orbits of Ceres and other bodies such as the asteroid Pallas from more observations than unknowns, Gauss applied the method of least squares (published in *Theoria Motus*, 1809) and solved the resulting systems of normal equations using the systematic elimination layout (featured in his 1810 Pallas paper, published in 1811) known today as "Gaussian elimination". The extension that also eliminates entries above the pivots—**Gauss–Jordan elimination**—was later presented and popularized by the German geodesist and engineer Wilhelm Jordan in the third edition of his geodesy handbook *Handbuch der Vermessungskunde*, published in 1888. *Sources:* NASA/JPL, "Ceres: Keeping Well-Guarded Secrets for 215 Years"; MacTutor, "Carl Friedrich Gauss"; S. C. Althoen and R. McLaughlin, "Gauss-Jordan Reduction: A Brief History," *The American Mathematical Monthly* 94(2), 1987, pp. 130–142, JSTOR 2322413; Stephen M. Stigler, "Gauss and the Invention of Least Squares," *The Annals of Statistics* 9(3), 1981, pp. 465–474, doi:10.1214/aos/1176345451.
