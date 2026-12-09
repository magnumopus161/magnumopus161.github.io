---
title: "A Letter to My Sixteen-Year-Old Self: If Only Linear Algebra Had Been Taught This Way — Part 1: Systems of Linear Equations"
description: "Why linear equations behave like lines and planes, why solutions come in 0, 1, or infinitely many, and how row operations preserve them."
date: 2026-09-18
category: "Linear Algebra"
tags: ["Linear Algebra"]
draft: false
tldr: "A system of linear equations collects several linear equations sharing the same unknowns; geometrically, two lines in the plane either meet once, are parallel, or coincide."
---

Most of us first encountered systems of two equations in two unknowns in middle school:

$$
\begin{cases} x+y=5\\ 2x-y=1. \end{cases}
$$

We already know how to solve systems like this using substitution or elimination. In the elimination method, we multiply the equations by suitable numbers and then add or subtract them to eliminate one unknown.

When a system has two or three unknowns, we can still solve it by hand. But with dozens, hundreds, or thousands of unknowns and equations, writing out the equations and eliminating unknowns one by one becomes unwieldy and time-consuming. Therefore, linear algebra starts with two basic questions:

> How can we tell whether any given system of linear equations has a solution—that is, whether it is **consistent** rather than **inconsistent** (having no solution)—and is there a systematic procedure for solving every linear system?

A systematic method for solving such systems was already described nearly two thousand years ago. The Chinese book *The Nine Chapters on the Mathematical Art* posed the following problem: three bundles of top-grade grain, two bundles of medium-grade grain, and one bundle of low-grade grain yield $39$ *dou*; two bundles of top-grade, three of medium-grade, and one of low-grade grain yield $34$ *dou*; and one bundle of top-grade, two of medium-grade, and three of low-grade grain yield $26$ *dou*. How many *dou* of grain does one bundle of each grade yield?

Let the numbers of *dou* yielded by one bundle of top-grade, medium-grade, and low-grade grain be $x,y,z$, respectively. The problem becomes the system

$$
\begin{cases} 3x+2y+z=39\\ 2x+3y+z=34\\ x+2y+3z=26. \end{cases}
$$

With three unknowns and three equations, substitution is still possible, but the calculations quickly become cumbersome. Moreover, mathematicians of that era did not use algebraic symbols such as $x$, $y$, and $z$. They arranged the numbers with counting rods on a counting board and performed elimination directly on those numbers. At the end of this post, we will solve this very problem using their method.

To build a general procedure for solving every such system, we first need to understand each equation in the system.

## What is a linear equation?

The word *linear* comes from *line* (from the Latin *linearis*). The name reflects the fact that a non-degenerate linear equation in two unknowns always represents a straight line.

Solving an equation means finding all of its solutions. If at least one coefficient is nonzero, a linear equation in two unknowns has infinitely many solutions, so we cannot list them one by one. To grasp them all, we must understand how the solutions are related to one another, so that from a few solutions we can know them all. The questions in this section all revolve around that.

### A common form

Look at the left-hand sides of the three equations in the grain-bundle problem.

$$
3x+2y+z,\qquad 2x+3y+z,\qquad x+2y+3z.
$$

Each unknown is simply multiplied by a number, and the results are then added together.

You have also seen this form in coordinate geometry. With $a_1,a_2,a_3$ not simultaneously zero, the equation

$$
a_1x+a_2y+a_3z=d
$$

represents a plane in $Oxyz$. So each equation of the grain-bundle problem is a plane, and a solution of the system is a common point of those three planes.

With one fewer unknown, for $a,b$ not simultaneously zero, the equation

$$
ax+by=c
$$

represents a line in $Oxy$. A plane is much harder to draw and to visualize than a line, so the following sections work with two unknowns first, then return to three unknowns in the "More unknowns" section.

Let's introduce notation for the left-hand side. With two unknowns, define

$$
L(x,y)=ax+by.
$$

Here $L$ is a function of two variables. The functions you are already familiar with take a single number as input, whereas $L$ takes a pair of numbers $(x,y)$ and returns a single number. The equation $ax+by=c$ is written compactly as

$$
L(x,y)=c,
$$

and solving it means finding every pair of numbers for which $L$ returns exactly $c$.

For instance, with $L(x,y)=2x+3y$ and $c=5$, try a few pairs of numbers.

$$
L(1,1)=5,\qquad L(4,-1)=5,\qquad L(-2,3)=5.
$$

These three pairs are all solutions of $2x+3y=5$, so the three corresponding points all lie on that line.

![Line in the Oxy plane](/images/systems-of-linear-equations/line-in-xy-plane.svg)

### Can new solutions be made from old ones?

The three solutions above were obtained by guessing. The line $2x+3y=5$ has infinitely many points, and guessing pair by pair never exhausts them. With a few solutions already in hand, is there a way to use them to make new solutions without continuing to guess? The left-hand side $ax+by$ is built from only two operations: multiplication by a number, and addition. So the first two operations worth trying on solutions are also those two: adding two pairs of numbers together, and multiplying a pair of numbers by a number. Let us see whether they still give solutions.

To add two solutions, we identify each pair $(x,y)$ with the position vector $\overrightarrow{OM}$ from the origin $O$ to the point $M(x,y)$. While we do not add geometric points directly, we can add two vectors and multiply a vector by a number coordinate by coordinate, just as in standard coordinate geometry.

*Notation. In this section, vectors are denoted by lowercase letters with an arrow above them, such as $\vec{u}$ and $\vec{v}$.*

Try adding the first two solutions.

$$
(1,1)+(4,-1)=(5,0),\qquad L(5,0)=2\cdot5+3\cdot0=10.
$$

![Sum of two solutions](/images/systems-of-linear-equations/sum-of-two-solutions.svg)

Since $10\neq5$, the pair $(5,0)$ is not a solution. Where does $10$ come from, then? Notice that $10=5+5$; that is,

$$
L(5,0)=L(1,1)+L(4,-1).
$$

The value of $L$ at the sum of two solutions equals the sum of the values of $L$ at each solution. But both solutions give $5$, so $10$ might coincidentally equal $2\cdot5$. To be sure, try two pairs that give different outputs.

$$
L(1,1)=5,\qquad L(2,0)=4.
$$

Adding the two pairs, $(1,1)+(2,0)=(3,1)$, gives

$$
L(3,1)=9=5+4=L(1,1)+L(2,0).
$$

This time $9$ is neither twice $5$ nor twice $4$. It is exactly the sum $5+4$. So the $10$ above is $5+5$, and if this rule always holds, then adding two solutions of $2x+3y=5$ will always give $5+5=10$, never $5$.

![Adding two vectors](/images/systems-of-linear-equations/adding-two-vectors.svg)

The figure above shows what this property looks like. Each dashed line groups together the points giving the same value of $L$, and the lines $L=4$, $L=5$, $L=9$ are parallel to one another. The tip of $\vec{u}$ lies on the line $L=5$, and the tip of $\vec{v}$ lies on the line $L=4$. When we add the two vectors by the parallelogram rule, the fourth vertex of the parallelogram is the tip of $\vec{u}+\vec{v}$, and it lies exactly on the line $L=9$—the line with value $5+4$.

Now try multiplying a solution by a number. Doubling the solution $(1,1)$ to $(2,2)$ gives

$$
L(2,2)=10=2\cdot L(1,1).
$$

![Doubling a solution](/images/systems-of-linear-equations/doubling-a-solution.svg)

Doubling a vector doubles its distance from the origin, placing its tip on the line $L=10$, which lies twice as far from the origin as $L=5$.

Do the two equalities $L(3,1)=L(1,1)+L(2,0)$ and $L(2,2)=2L(1,1)$ hold for every pair of numbers and all $a,b$, or were they coincidences of the numbers we just chose? If they always hold, we will know in advance what number $L$ produces when two solutions are added or a solution is multiplied by a number, without having to try each case.

### The two properties of $L$

Check addition first. Take any two vectors

$$
\vec{u}=(x_1,y_1),\qquad \vec{v}=(x_2,y_2).
$$

Then

$$
\vec{u}+\vec{v}=(x_1+x_2,\;y_1+y_2).
$$

Apply $L$ to this vector—that is, substitute $x=x_1+x_2$ and $y=y_1+y_2$ into $ax+by$, then distribute and regroup.

$$
\begin{aligned}
L(\vec{u}+\vec{v}) &= a(x_1+x_2)+b(y_1+y_2) \\
        &= (ax_1+by_1)+(ax_2+by_2) \\
        &= L(\vec{u})+L(\vec{v}).
\end{aligned}
$$

Whether you add the two vectors first and then feed them into $L$, or feed each vector into $L$ first and then add the two results, you get the same number.

For multiplication, take any $\vec{u}=(x,y)$ and any number $k$.

$$
L(k\vec{u})=a(kx)+b(ky)=k(ax+by)=kL(\vec{u}).
$$

Multiplying the vector by $k$ multiplies the output of $L$ by $k$ as well.

Both computations rely only on distributing and regrouping, so they hold for all $a,b$ and all vectors, not just the specific numbers we chose earlier.

$$
L(\vec{u}+\vec{v})=L(\vec{u})+L(\vec{v}),\qquad L(k\vec{u})=kL(\vec{u}).
$$

The figure below illustrates these two properties for arbitrary vectors. When we add two vectors, the fourth vertex of the parallelogram lies on the line with value $L(\vec{u})+L(\vec{v})$. When we multiply a vector by $2$ or $3$, its tip lies on the line with value $2$ or $3$ times as large.

![The two properties of solutions](/images/systems-of-linear-equations/two-properties-of-linearity.svg)

More generally, a function between vector spaces that preserves vector addition and scalar multiplication is called a **linear map**, one of the central concepts of linear algebra.

> **Historical note.** The two equalities above were used long before they became a definition. In 1844, Hermann Grassmann wrote the book *Ausdehnungslehre*, in which he added directed quantities and multiplied them by numbers following exactly the rules we just used. The book was hard to read and almost nobody noticed it. In 1888, Giuseppe Peano revisited Grassmann's work and wrote *Calcolo geometrico*. In Chapter IX, he listed axioms for a set with addition and multiplication by numbers, very close to today's definition of a vector space, and then defined a linear transformation (which he called *distributive*) by requiring it to preserve both vector addition and scalar multiplication. Peano did not invent the two properties $L(\vec{u}+\vec{v})=L(\vec{u})+L(\vec{v})$ and $L(k\vec{u})=kL(\vec{u})$. He recognized that they were what the old operations had in common, and took them as the definition.

### When is the sum of two solutions still a solution?

Suppose $\vec{u},\vec{v}$ are both solutions of $L(x,y)=c$; that is,

$$
L(\vec{u})=L(\vec{v})=c.
$$

By the addition property,

$$
L(\vec{u}+\vec{v})=L(\vec{u})+L(\vec{v})=2c.
$$

For $\vec{u}+\vec{v}$ to still be a solution of $L(x,y)=c$, we need $2c=c$, so

$$
c=0.
$$

When $c=0$, if $L(\vec{u})=0$ and $L(\vec{v})=0$, then for any numbers $\alpha,\beta$, the vector $\alpha\vec{u}+\beta\vec{v}$ is also a solution. Just apply the two properties of $L$ in turn. The addition property splits $L$ of a sum into the sum of two values, and the scalar multiplication property factors out $\alpha$ and $\beta$; finally, we substitute $L(\vec{u})=L(\vec{v})=0$.

$$
\begin{aligned}
L(\alpha\vec{u}+\beta\vec{v}) &= L(\alpha\vec{u})+L(\beta\vec{v}) \\
        &= \alpha L(\vec{u})+\beta L(\vec{v}) \\
        &= \alpha\cdot0+\beta\cdot0=0.
\end{aligned}
$$

Every expression of the form $\alpha\vec{u}+\beta\vec{v}$ formed from two solutions—called a [**linear combination**](/posts/matrices-and-matrix-operations/#each-column-of-the-product-is-assembled-from-the-columns-of-the-first-matrix) of $\vec{u}$ and $\vec{v}$—is therefore also a solution (and the same holds for any finite linear combination $\sum_{i=1}^{k}\alpha_i\vec{u}_i$). This property is known as the superposition principle. In the figure, $2x+3y=0$ is the line through the origin. Add two vectors lying on it, or stretch a vector threefold, and we stay on that line.

![Homogeneous system through the origin](/images/systems-of-linear-equations/homogeneous-line-through-origin.svg)

An equation whose right-hand side is nonzero does not have this property. So, in the Definitions section, the case where the right-hand side equals $0$ will have its own name.

> **Historical note.** The property "adding two solutions still gives a solution" was noticed earlier in physics. In the mid-18th century, many mathematicians debated how a vibrating string moves. In 1753, Daniel Bernoulli argued that every motion of the string is a sum of simple sinusoidal oscillations, each with a suitable amplitude. That argument worked because the equation of the vibrating string also has right-hand side $0$, like $L=0$ above. Each simple oscillation is a solution, and the sum of solutions is still a solution. The debate around Bernoulli's idea lasted for decades, and the question it left behind later led to the Fourier series.

### From two solutions to all solutions

Now let us return to the question at the start of the section: how to generate new solutions from solutions we already have.

With $2x+3y=0$ this is easy, because adding two solutions or multiplying a solution by a number still gives a solution. With $2x+3y=5$ it breaks, and the problem comes from the nonzero constant $5$ on the right-hand side: each solution carries a $5$, so adding two solutions turns it into $10$. Therefore, we can try reducing the problem to the case already handled—that is, eliminating the $5$ to return to right-hand side $0$.

Adding two solutions doubles the right-hand side to $10$, whereas subtracting them cancels it out. Take the two guessed solutions $\vec{p}=(1,1)$ and $\vec{q}=(4,-1)$, then set

$$
\vec{a}=\vec{q}-\vec{p}=(3,-2).
$$

By the two properties of $L$,

$$
L(\vec{a})=L(\vec{q}-\vec{p})=L(\vec{q})-L(\vec{p})=5-5=0,
$$

so $\vec{a}$ is a solution of $2x+3y=0$. The difference of two solutions of the equation with right-hand side $5$ is a solution of the equation with right-hand side $0$.

With $\vec{a}$ in hand, we can now use it to generate new solutions for $2x+3y=5$. If we add a solution of $2x+3y=0$ to $\vec{p}$, the value of $L$ increases by $0$, so it remains $5$. Moreover, there are infinitely many solutions to $2x+3y=0$. By the scalar multiplication property, $L(t\vec{a})=tL(\vec{a})=t\cdot0=0$; consequently, every multiple $t\vec{a}$ is a solution. For every number $t$,

$$
L(\vec{p}+t\vec{a})=L(\vec{p})+tL(\vec{a})=5+0=5,
$$

so $\vec{p}+t\vec{a}=(1+3t,\;1-2t)$ is always a solution of $2x+3y=5$.

We have only half of it so far. We know every point of the form $\vec{p}+t\vec{a}$ is a solution, but not yet whether there is any solution outside that form. To say that the solution set of $2x+3y=5$ is exactly the set of points $\vec{p}+t\vec{a}$, both directions must be proved.

1.  Every point of the form $\vec{p}+t\vec{a}$ is a solution. This direction was just done. It ensures the formula produces no wrong points.

2.  Every solution can be written in the form $\vec{p}+t\vec{a}$ for some number $t$. This direction ensures the formula misses no solution.

This is also how equality of two sets is proved: show each set lies inside the other. Without the second direction, the formula $\vec{p}+t\vec{a}$ might give only part of the solution set.

We now prove the converse. Take an arbitrary solution $\vec{w}$ of $2x+3y=5$. We need to show $\vec{w}$ also has the form $\vec{p}+t\vec{a}$. Consider the difference $\vec{w}-\vec{p}$. By the two properties of $L$,

$$
L(\vec{w}-\vec{p})=L(\vec{w})-L(\vec{p})=5-5=0.
$$

Call the coordinates of this difference $(m,n)$. The equality above says that

$$
2m+3n=0,\qquad\text{that is,}\qquad n=-\frac{2}{3}m.
$$

Substituting $n=-\frac{2}{3}m$ into $\vec{w}-\vec{p}=(m,n)$,

$$
\vec{w}-\vec{p}=\left(m,\;-\frac{2}{3}m\right)=\frac{m}{3}\,(3,-2)=\frac{m}{3}\,\vec{a}.
$$

Setting $t=\frac{m}{3}$, we get $\vec{w}=\vec{p}+t\vec{a}$. So every solution has this form. From two solutions guessed at the start, we have written down all solutions.

$$
(x,y)=(1+3t,\;1-2t),\qquad t\in\mathbb{R}.
$$

![From two solutions to all solutions](/images/systems-of-linear-equations/from-two-solutions-to-all.svg)

In the figure, $\vec{a}$ lies on the line $2x+3y=0$ through the origin. Placing $\vec{a}$ at the tip of $\vec{p}$ moves us along the line $2x+3y=5$. Letting $t$ run over all real numbers, the point $\vec{p}+t\vec{a}$ runs over that entire line.

Anyone who has learned the parametric equation of a line will recognize this as exactly that, with $\vec{a}$ as the direction vector. Here, the direction vector appears from the difference of two solutions, without needing to be known in advance.

### More unknowns

With three unknowns,

$$
L(x,y,z)=a_1x+a_2y+a_3z,
$$

and (when $a_1,a_2,a_3$ are not simultaneously zero) the equation $L(x,y,z)=d$ is a plane in space, like the three equations of the grain-bundle problem. The figure below shows the first-octant triangular slice of the plane $x+y+z=3$, bounded by its three axis intercepts.

![First-octant triangular slice of the plane x + y + z = 3 in Oxyz](/images/systems-of-linear-equations/plane-in-xyz-space.svg)

For instance, with $L(x,y,z)=2x-y+3z$ we have

$$
L(1,2,4)=2\cdot1-2+3\cdot4=12.
$$

With $n$ unknowns, a vector has $n$ coordinates. An arrow can no longer be drawn, so we write vectors in bold as ordered $n$-tuples, $\mathbf{x}=(x_1,\ldots,x_n)$ (in [Part 3](/posts/matrices-and-matrix-operations/#what-is-a-matrix) we will also write vectors as single-column matrices). Adding vectors and multiplying a vector by a number still act coordinate by coordinate.

$$
L(\mathbf{x})=a_1x_1+\cdots+a_nx_n.
$$

Check the two properties of $L$ again with $n$ coordinates. Take

$$
\mathbf{u}=(u_1,\ldots,u_n),\qquad \mathbf{v}=(v_1,\ldots,v_n).
$$

Adding coordinate by coordinate, we get $\mathbf{u}+\mathbf{v}=(u_1+v_1,\ldots,u_n+v_n)$, so

$$
\begin{aligned}
L(\mathbf{u}+\mathbf{v}) &= a_1(u_1+v_1)+\cdots+a_n(u_n+v_n) \\
        &= (a_1u_1+\cdots+a_nu_n)+(a_1v_1+\cdots+a_nv_n) \\
        &= L(\mathbf{u})+L(\mathbf{v}).
\end{aligned}
$$

For any number $k$, $k\mathbf{u}=(ku_1,\ldots,ku_n)$, so

$$
\begin{aligned}
L(k\mathbf{u}) &= a_1(ku_1)+\cdots+a_n(ku_n) \\
               &= k(a_1u_1+\cdots+a_nu_n) \\
               &= kL(\mathbf{u}).
\end{aligned}
$$

The argument is the same as in the two-variable case; the only difference is that there are more terms to expand and regroup.

With these two properties, the superposition principle still holds. If $L(\mathbf{u})=0$ and $L(\mathbf{v})=0$, then for any numbers $\alpha,\beta$,

$$
\begin{aligned}
L(\alpha \mathbf{u}+\beta \mathbf{v}) &= L(\alpha \mathbf{u})+L(\beta \mathbf{v}) \\
        &= \alpha L(\mathbf{u})+\beta L(\mathbf{v}) = 0.
\end{aligned}
$$

### Definitions

The expressions we have met from the start of the section all have the same form

$$
a_1x_1+\cdots+a_nx_n.
$$

Each unknown is simply multiplied by a constant, and the results are then added together. There is no $x^2$, no $xy$, and also no $\sin x$ or $\sqrt{x}$.

We call the equation

$$
a_1x_1+\cdots+a_nx_n=b \tag{1}
$$

a **linear equation** in the $n$ unknowns $x_1, x_2, \dots, x_n$. The numbers $a_1,\ldots,a_n,b$ are constants.

If the equation is used to represent a line or a plane, the coefficients $a_i$ must not simultaneously equal $0$.

$$
\begin{gathered}
a_1x + a_2y = b \\
(a_1, a_2 \text{ not simultaneously } 0)
\end{gathered} \tag{2}
$$

$$
\begin{gathered}
a_1x + a_2y + a_3z = b \\
(a_1, a_2, a_3 \text{ not simultaneously } 0).
\end{gathered} \tag{3}
$$

In the special case $b = 0$, equation (1) becomes

$$
a_1x_1 + a_2x_2 + \cdots + a_nx_n = 0 \tag{4}
$$

and is called a **homogeneous linear equation** in the unknowns $x_1, x_2, \dots, x_n$. Substituting $x_1=\cdots=x_n=0$ into the left-hand side, we get

$$
a_1\cdot0+\cdots+a_n\cdot0=0.
$$

Since the left-hand side evaluates to $0$ when all variables are zero, the zero vector $(0,\ldots,0)$ is always a solution. This solution is called the trivial solution.

**Example 1 (Recognizing linear equations).** Looking at an equation, just ask whether each unknown is multiplied by a constant and the results are added together. Terms such as $x^2$, $xy$, $\sqrt{x}$, and $\sin x$ fail this test. The following equations are linear.

$$
x + 3y = 7, \quad x_1 - 2x_2 - 3x_3 + x_4 = 0,
$$

$$
\frac{1}{2}x - y + 3z = -1, \quad x_1 + x_2 + \cdots + x_n = 1.
$$

The following equations are not linear.

$$
x + 3y^2 = 4, \quad 3x + 2y - xy = 5,
$$

$$
\sin x + y = 0, \quad \sqrt{x_1} + 2x_2 + x_3 = 1.
$$

Take $f(x,y)=x+3y^2$ to see why.

$$
f(0,2)=12,\qquad 2f(0,1)=2\cdot 3=6.
$$

If $f$ were linear, then $f(0,2)$ would have to equal $2f(0,1)$. In fact $12\neq 6$, so $f$ cannot be linear.

## Systems of equations and solutions

$$
\begin{cases} 5x + y = 3 \\ 2x - y = 4 \end{cases} \tag{5}
$$

$$
\begin{cases}
4x_1 - x_2 + 3x_3 = -1 \\
3x_1 + x_2 + 9x_3 = -4
\end{cases} \tag{6}
$$

With two or three equations, we can still give each coefficient its own name. But as the numbers of equations and unknowns grow, that approach quickly becomes unwieldy. We need notation for a very simple phrase: the coefficient of the $j$-th unknown in the $i$-th equation. We denote it by $a_{ij}$: the index $i$ indicates the equation, and $j$ indicates the unknown. For instance in (6), $a_{12}=-1$, because $-1$ is the coefficient of $x_2$ in the first equation. Arrange the coefficients of (6) into a small table:

$$
\begin{array}{c|ccc} & x_1 & x_2 & x_3\\ \hline \text{Eq. 1} & 4 & -1 & 3\\ \text{Eq. 2} & 3 & 1 & 9 \end{array}
$$

In that table, $i$ becomes the row number and $j$ becomes the column number: $a_{12}=-1$ sits in row 1, column 2, and $a_{23}=9$ sits in row 2, column 3. With that notation, a system of $m$ equations in $n$ unknowns is written as:

$$
\begin{cases}
a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n = b_1 \\
a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n = b_2 \\
\vdots \\
a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n = b_m
\end{cases} \tag{7}
$$

System (7) is called a **system of linear equations** consisting of $m$ equations in $n$ unknowns. It is a finite collection of linear equations in the same unknowns $x_1,\ldots,x_n$, considered together. Solving the system means finding the values of the unknowns that make every equation in the system hold simultaneously.

With system (5), $(1,-2)$ is a **solution** because substituting $x=1,y=-2$ makes both equations true. In general, a solution of an $n$-unknown system is a tuple

$$
(s_1,\ldots,s_n)
$$

such that substituting $x_i=s_i$ makes every equation true.

## Two-unknown systems seen geometrically

With two unknowns, each equation is a line. A solution $(x,y)$ of the system must satisfy both equations.

Satisfying the first equation means the point $(x,y)$ lies on the first line.

Satisfying the second equation means it lies on the second line.

So a solution of the system is exactly a point lying on both lines—that is, an intersection point.

The two lines can:

1.  not meet at all;

2.  meet at one point;

3.  coincide.

Correspondingly, the system has no solution, one solution, or infinitely many solutions.

![Three solution cases of a system](/images/systems-of-linear-equations/three-solution-cases.svg)

Can two distinct lines have exactly two common points?

So can a system of two equations in two unknowns have exactly two solutions?

No. If the system had two different solutions, the two lines would have to pass through those two common points. Two lines passing through the same two distinct points are exactly the same line, so they have infinitely many common points.

## Three-unknown systems seen geometrically

With three unknowns, each equation is a plane in $Oxyz$, and a solution of the system is a common point of those planes. The grain-bundle problem is exactly three such planes.

Three planes can be positioned relative to one another in more ways than two lines can:

1.  They intersect at a single point. The system has one solution. The grain-bundle problem falls in this case, and the common point is $\left(\frac{37}{4},\frac{17}{4},\frac{11}{4}\right)$.

2.  They all pass through a single line, like the pages of an open book around its spine. The system has infinitely many solutions, lying on that line.

3.  They coincide. Every point of the plane is a solution. Example 5 in the next section falls in this case.

4.  They have no common point at all. For instance, at least two planes may be distinct and parallel. However, the three planes may also have no common point even when every pair intersects—for example, when their pairwise intersections form three distinct parallel lines, enclosing a prism.

![Three planes](/images/systems-of-linear-equations/three-planes.svg)

The prism case does not occur in two dimensions. Two non-parallel lines certainly intersect, while three planes, no two of which are parallel, can still have no common point. So with three unknowns, considering each pair of equations separately is not enough to know whether the system has a solution.

Even so, the number of solutions can still only be $0$, $1$ or infinitely many, for the same reason as in two dimensions. If the system had two different solutions, then all three planes would contain those two points. A plane containing two points contains the line through them. Hence all three planes contain that entire line, so the system has infinitely many solutions.

## Four worked examples

**Example 2.** One solution

$$
\begin{cases} x - y = 1 \\ 2x + y = 6 \end{cases}
$$

Subtract twice the first equation from the second equation:

$$
(2x+y)-2(x-y)=6-2,
$$

so

$$
3y=4.
$$

After elimination, the system becomes:

$$
\begin{cases} x - y = 1 \\ 3y = 4 \end{cases}
$$

This gives $y = \frac{4}{3}$ and $x = \frac{7}{3}$, so the two lines intersect at the single point $\left(\frac{7}{3}, \frac{4}{3}\right)$.

![Example 2: two lines intersecting](/images/systems-of-linear-equations/example-2-intersecting-lines.svg)

**Example 3.** No solution

$$
\begin{cases} x + y = 4 \\ 3x + 3y = 6 \end{cases}
$$

From the first equation,

$$
x+y=4.
$$

Multiply both sides by $3$:

$$
3x+3y=12.
$$

But the second equation demands

$$
3x+3y=6.
$$

The same expression $3x+3y$ cannot equal both $12$ and $6$. So no pair $(x,y)$ satisfies both equations simultaneously: the system has no solution.

Geometrically, divide the second equation by $3$:

$$
x+y=2.
$$

The two lines are

$$
y=-x+4 \quad\text{and}\quad y=-x+2.
$$

They have the same slope $-1$ but different $y$-intercepts, so they are parallel and have no intersection point.

![Example 3: two parallel lines](/images/systems-of-linear-equations/example-3-parallel-lines.svg)

When using elimination, this very contradiction appears in the form

$$
(3x+3y)-3(x+y)=6-12,
$$

giving

$$
0=-6.
$$

**Example 4.** Infinitely many solutions

$$
\begin{cases} 4x - 2y = 1 \\ 16x - 8y = 4 \end{cases}
$$

What is worth noticing here is not the elimination step itself, but the fact that the second equation is already $4$ times the first: multiplying $4x-2y=1$ by $4$ gives exactly $16x-8y=4$. So the two equations are in fact the same condition written twice. Any point satisfying the first equation automatically satisfies the second, so the two lines coincide and the system is left with a single equation in two unknowns. Solving for $x$ gives $x = \frac{1}{4} + \frac{1}{2}y$. Here $y$ is free to take any value: choose $y = t$ arbitrarily, and then $x = \frac{1}{4} + \frac{1}{2}t$. The solution is $x = \frac{1}{4} + \frac{1}{2}t,\ y = t$ with $t\in\mathbb{R}$.

![Example 4: two coincident lines](/images/systems-of-linear-equations/example-4-coincident-lines.svg)

If we go ahead and subtract four times the first equation from the second, we obtain

$$
0=0.
$$

Unlike $0=-6$, this is not a contradiction. It only says that after discarding the duplicated information, the second equation provides no new condition.

The equation $0=0$ imposes no condition at all: every pair of numbers satisfies it.

The equation $0=-6$ is the opposite: no pair of numbers can satisfy it.

Both are still degenerate linear equations, with every coefficient of the unknowns equal to $0$.

For the following system, we can draw a conclusion immediately without elimination:

$$
\begin{cases} x+y=4\\ 2x+2y=9 \end{cases}
$$

If the second equation really were twice the first, then the right-hand side would have to be $8$, not $9$. The two conditions are demanding two contradictory things. The system has no solution before we even perform elimination.

**Example 5.** Infinitely many solutions, two parameters

$$
\begin{cases} x - y + 2z = 5 \\ 2x - 2y + 4z = 10 \\ 3x - 3y + 6z = 15 \end{cases}
$$

Equations two and three are both multiples of the first equation: the three planes coincide. After recognizing that the three equations are in fact just one condition, we are left with only

$$
x-y+2z=5.
$$

With only one equation for three unknowns, we cannot determine the three variables uniquely. We may choose $y$ and $z$ arbitrarily; once those two numbers are chosen, $x$ is determined by the equation:

$$
x=5+y-2z.
$$

To record every choice, set

$$
y=r,\qquad z=s.
$$

Substituting into $x=5+y-2z$:

$$
(x,y,z)=(5+r-2s,\ r,\ s),\qquad r,s\in\mathbb{R}.
$$

Since $r$ and $s$ are chosen independently, we say the solution has two free parameters.

## The augmented matrix and row operations

The introduction left a question: how do we perform elimination in a system with many unknowns, and how are those eliminations recorded so that the equations need not be rewritten in full? Consider the three-unknown system

$$
\begin{cases} x+y+2z=9\\ 2x+4y-3z=1\\ 3x+6y-5z=0. \end{cases}
$$

For now look at only the first two equations. Subtract twice the first equation from the second equation:

$$
(2x+4y-3z)-2(x+y+2z)=1-18.
$$

Expanding:

$$
2x+4y-3z-2x-2y-4z=-17,
$$

so

$$
2y-7z=-17.
$$

Writing out the elimination just performed in full, we see $x,y,z$ always keep their positions; the only things that change are the coefficients of the variables and the constant on the right-hand side. The coefficient part of the computation above is:

$$
(2,4,-3\mid1)-2(1,1,2\mid9) =(0,2,-7\mid-17).
$$

The symbol $|$ is used only to separate the coefficients of $x,y,z$ from the number on the right-hand side. It is not an operation.

If we stack those rows of numbers on top of one another, we get

$$
\left[ \begin{array}{ccc|c} 1&1&2&9\\ 2&4&-3&1\\ 3&6&-5&0 \end{array} \right].
$$

This is the **augmented matrix** of the system. (If you are unfamiliar with matrices as mathematical objects, see [Part 3: What is a matrix](/posts/matrices-and-matrix-operations/#what-is-a-matrix).)

Each row of the augmented matrix is still just one equation of the system; we have only dropped the names of the unknowns, because the position of the column remembers them for us. The first column always contains the coefficients of $x$, the second column those of $y$, the third column those of $z$, and the last column contains the right-hand side:

$$
\begin{array}{cccc} x & y & z & \text{right-hand side}\\ 1 & 1 & 2 & 9\\ 2 & 4 & -3 & 1\\ 3 & 6 & -5 & 0 \end{array}
$$

Since position already indicates which unknown a number belongs to, we no longer need to copy $x,y,z$.

$$
\left[ \begin{array}{cccc|c}
a_{11} & a_{12} & \cdots & a_{1n} & b_1 \\
a_{21} & a_{22} & \cdots & a_{2n} & b_2 \\
\vdots & \vdots & & \vdots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn} & b_m
\end{array} \right]
$$

> **Historical note.** *The Nine Chapters on the Mathematical Art* is a Chinese mathematics book compiled about two thousand years ago. Chapter eight, titled *Fangcheng* ("Rectangular Arrays"), solves systems of linear equations; its Sino-Vietnamese reading, *phương trình*, became the modern Vietnamese word for "equation." Numbers were represented with counting rods, placed into square cells arranged in a rectangle on a counting board. Each equation occupied one column, the coefficients and right-hand side lying in a fixed order, and elimination was performed directly on that table of numbers. That is almost exactly the augmented matrix, only differing in that our rows are their columns. At that time there was as yet no concept of a [matrix](/posts/matrices-and-matrix-operations/#what-is-a-matrix) in the modern sense.

Before going further, there is a question that middle school rarely answers. Why does the elimination method not change the solutions of the system? Students know how to use it, but are rarely asked why it neither loses solutions nor creates extraneous ones.

This question is not superfluous, because there are operations that look harmless but ruin the solution set. The equation $x=1$ has only one solution. Squaring both sides, we get $x^2=1$, with the extraneous solution $x=-1$. Multiplying both sides of an equation by $0$ is even worse: the equation becomes $0=0$ and every number satisfies it.

To be sure an operation does not ruin the solution set, both directions must be checked, just as when proving that the solution set of $2x+3y=5$ is exactly the set of points $\vec{p}+t\vec{a}$. Try first with a concrete system.

$$
\begin{cases} x+y=5\\ 2x-y=1 \end{cases}
$$

Replace the second equation by the second equation minus twice the first equation. The left-hand side becomes $(2x-y)-2(x+y)=-3y$, and the right-hand side becomes $1-2\cdot5=-9$, so the new system is

$$
\begin{cases} x+y=5\\ -3y=-9 \end{cases}
$$

Do these two systems have the same solution set? So far, this calculation has only manipulated the equations algebraically to form the new system; it does not yet prove anything about their solutions. To know about solutions, take a concrete pair of numbers, substitute them in, then check whether the numerical equalities hold. The first equation of the two systems is identical, so only the second equation needs attention.

**First direction.** Take a pair of numbers $(x_0,y_0)$ satisfying the old system. Then

$$
x_0+y_0=5 \quad\text{and}\quad 2x_0-y_0=1
$$

are two true numerical equalities. Multiply the first equality by $2$ to get $2x_0+2y_0=10$, also a true numerical equality. Subtracting two true equalities term by term gives a true equality, so

$$
(2x_0-y_0)-(2x_0+2y_0)=1-10,
$$

that is, $-3y_0=-9$. So $(x_0,y_0)$ satisfies the second equation of the new system, and also satisfies the first equation since that equation is unchanged.

**Second direction.** Take a pair of numbers $(x_0,y_0)$ satisfying the new system. Then $x_0+y_0=5$ and $-3y_0=-9$ both hold. Add twice the first equality to the second equality,

$$
(-3y_0)+2(x_0+y_0)=-9+10,
$$

that is, $2x_0-y_0=1$. So $(x_0,y_0)$ satisfies the old system.

The two directions show that the old system and the new system have the same solution set.

When we drop the names $x,y,z$, an equation is recorded only by a row of numbers. So the operations we previously performed on equations now become operations performed on rows. The three familiar operations become three **elementary row operations** (in [Part 5](/posts/elementary-matrices/#a-row-operation-is-a-multiplication), we will see that each one corresponds to left multiplication by a matrix):

1.  swap two rows;

2.  multiply a row by a number other than $0$;

3.  add a multiple of one row to another row.

So far, we have checked only one operation on a single system. Now let us state and prove this result for any linear system.

Write the $m$-equation, $n$-unknown system as

$$
(S)\qquad E_1=0,\quad\ldots,\quad E_m=0,
$$

in which $E_i$ is the left-hand side minus the right-hand side of equation $i$, and $E_i(\mathbf{x})$ is the value of that expression at the tuple $\mathbf{x}=(x_1,\ldots,x_n)$. Rewriting the system this way does not change its solutions, because $A=B$ and $A-B=0$ have the same solutions: subtracting $B$ from both sides gives the latter, and adding $B$ to both sides returns the former. For instance $2x-y=1$ is written as $2x-y-1=0$. The solution set of the system is

$$
S=\{\mathbf{x}\in\mathbb{R}^n \mid E_i(\mathbf{x})=0 \text{ for all } i=1,\ldots,m\}.
$$

**Proposition.** If system $(S')$ is obtained from system $(S)$ by one elementary operation, then the two systems have the same solution set, $S'=S$.

**Proof.** Consider the three operations in turn. Let $S'$ be the solution set of the new system.

*Operation 1, swapping two equations.* The new system consists of exactly the expressions $E_1,\ldots,E_m$, differing only in listing order. The condition "$E_i(\mathbf{x})=0$ for all $i$" does not depend on listing order, so $S'=S$.

*Operation 2, multiplying equation $i$ by $k\neq0$.* The new system replaces $E_i$ by $kE_i$ and keeps the other equations unchanged. For every $\mathbf{x}$,

$$
E_i(\mathbf{x})=0 \iff kE_i(\mathbf{x})=0.
$$

The forward direction follows by multiplying both sides by $k$; the reverse follows by dividing both sides by $k$, which is valid because $k\neq0$. The remaining conditions are the same as in the old system, so $S'=S$.

If $k=0$, then the reverse direction fails, because $0\cdot E_i(\mathbf{x})=0$ holds for every $\mathbf{x}$. Equation $i$ becomes $0=0$, imposing no constraint at all, and the new system may gain extra solutions. That is why operation 2 requires $k\neq0$.

*Operation 3, adding $k$ times equation $j$ to equation $i$, with $j\neq i$.* The new system replaces $E_i$ by $E_i+kE_j$ and keeps the other equations unchanged, including $E_j$.

Take $\mathbf{x}\in S$. Then $E_i(\mathbf{x})=0$ and $E_j(\mathbf{x})=0$, so

$$
(E_i+kE_j)(\mathbf{x})=E_i(\mathbf{x})+kE_j(\mathbf{x})=0+k\cdot0=0.
$$

The other equations of the new system coincide with those of the old system, so $\mathbf{x}$ still satisfies them. Hence $\mathbf{x}\in S'$, that is, $S\subseteq S'$.

Take $\mathbf{x}\in S'$. Then $(E_i+kE_j)(\mathbf{x})=0$ and $E_j(\mathbf{x})=0$, so

$$
E_i(\mathbf{x})=(E_i+kE_j)(\mathbf{x})-kE_j(\mathbf{x})=0-k\cdot0=0.
$$

The other equations also coincide with those of the old system. Hence $\mathbf{x}\in S$, that is, $S'\subseteq S$.

The two inclusions give $S'=S$. $\blacksquare$

**Example 6 (Solving by row operations).** Consider the system $\begin{cases} x + y + 2z = 9 \\ 2x + 4y - 3z = 1 \\ 3x + 6y - 5z = 0 \end{cases}$ with augmented matrix $\left[ \begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 2 & 4 & -3 & 1 \\ 3 & 6 & -5 & 0 \end{array} \right]$.

The first goal is to make the numbers below the $1$ in the first column into $0$'s. Then the two lower rows will no longer contain $x$; we have eliminated one unknown from them. This step is called eliminating $x$. From here on, write $R_i$ for row $i$ of the matrix, and the arrow $\leftarrow$ means the row on the left is replaced by the expression on the right.

Eliminate in column one:

$$
R_2\leftarrow R_2-2R_1,\qquad R_3\leftarrow R_3-3R_1
$$

$$
\left[ \begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 0 & 2 & -7 & -17 \\ 0 & 3 & -11 & -27 \end{array} \right]
$$

Now rows two and three contain only $y,z$. We make the coefficient of $y$ in row three into $0$, so that row three contains only $z$.

Eliminate in column two: we divide row two by $2$ so that the coefficient of $y$ becomes $1$. Doing this right away is optional during hand elimination, though in [Part 2](/posts/gauss-jordan-elimination/#what-matrix-form-are-we-aiming-for) we will standardize on leading $1$'s so that every row echelon form has a uniform structure.

$$
R_2\leftarrow \frac12R_2
$$

giving

$$
\left[ \begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 0 & 1 & -\frac72 & -\frac{17}{2} \\ 0 & 3 & -11 & -27 \end{array} \right].
$$

Then

$$
R_3\leftarrow R_3-3R_2
$$

giving

$$
R_3= \left(0,0,-\frac12\mid-\frac32\right).
$$

We multiply row three by $-2$ so that the coefficient of $z$ becomes $1$:

$$
R_3\leftarrow-2R_3
$$

giving

$$
R_3=(0,0,1\mid3).
$$

Then the last equation reads immediately as $z=3$.

Now that we know $z$, we work from the bottom row upward to eliminate the entries above each row's leading $1$ (the entries we will call *pivots* in [Part 2](/posts/gauss-jordan-elimination/#a-few-facts-about-row-echelon-form)): first eliminating $z$ from the rows above, then eliminating $y$ from the first row. This is the backward phase of [Gauss–Jordan elimination](/posts/gauss-jordan-elimination/#the-ordered-elimination-procedure). First,

$$
R_2\leftarrow R_2+\frac72R_3
$$

giving

$$
\left[ \begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array} \right].
$$

Row two is now $y=2$.

The first row still contains all three unknowns. Eliminate $z$ from it first.

$$
R_1\leftarrow R_1-2R_3
$$

$$
\left[ \begin{array}{ccc|c} 1 & 1 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array} \right]
$$

Then eliminate $y$ from the first row as well.

$$
R_1\leftarrow R_1-R_2
$$

$$
\left[ \begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array} \right]
$$

At this point each row contains only one unknown: row one is $x=1$, row two is $y=2$, row three is $z=3$. The matrix has been brought to a form in which the solution can be read directly.

$$
(x,y,z)=(1,2,3).
$$

> **Historical note.** The forward elimination phase in Example 6 is today called Gaussian elimination—and continuing upward to eliminate the entries above each leading $1$ (pivot) gives Gauss–Jordan elimination—though the name was not given by Gauss himself, and elimination existed long before him, as noted above about *The Nine Chapters on the Mathematical Art*. Gauss brought systematic elimination into widespread scientific use through astronomy. In 1801, he famously recovered the orbit of the newly discovered dwarf planet Ceres from scant observations using a three-observation nonlinear method. When later refining orbits of Ceres and other bodies such as the asteroid Pallas from more observations than unknowns—each carrying measurement error—he chose the solution minimizing the sum of squared deviations (the method of least squares), which led to linear systems (normal equations) with as many equations as unknowns. In *Theoria Motus* (1809), he referred to standard elimination as *eliminatio vulgaris* ("ordinary" elimination); then in an 1810 paper on the orbit of Pallas (published in 1811, §13), he presented a systematic, symmetric elimination layout for solving those systems. The name attached to Gauss appeared only later, in the 20th century.

> **Historical note.** The term "augmented matrix" seems to have been coined by the American mathematician Maxime Bôcher (1867–1918) in his book *Introduction to Higher Algebra* in 1907.

## Back to the grain-bundle problem

Now the problem from the beginning of this post can be solved using the ancient method. The compilers of *The Nine Chapters on the Mathematical Art* placed each equation as a column of counting rods on a counting board. If we rotate that table by a quarter turn so that each equation occupies one row, we obtain the augmented matrix

$$
\left[ \begin{array}{ccc|c} 3 & 2 & 1 & 39 \\ 2 & 3 & 1 & 34 \\ 1 & 2 & 3 & 26 \end{array} \right].
$$

Row three has leading coefficient $1$; using it to eliminate will involve no fractions. Swap row one with row three.

$$
R_1\leftrightarrow R_3
$$

$$
\left[ \begin{array}{ccc|c} 1 & 2 & 3 & 26 \\ 2 & 3 & 1 & 34 \\ 3 & 2 & 1 & 39 \end{array} \right]
$$

Eliminate $x$ from the two lower rows.

$$
R_2\leftarrow R_2-2R_1,\qquad R_3\leftarrow R_3-3R_1
$$

$$
\left[ \begin{array}{ccc|c} 1 & 2 & 3 & 26 \\ 0 & -1 & -5 & -18 \\ 0 & -4 & -8 & -39 \end{array} \right]
$$

Negative numbers have just appeared. Someone working on a counting board met exactly this situation, and the "equations" chapter of *The Nine Chapters on the Mathematical Art* is where the earliest rule for adding and subtracting negative numbers known to us appears. According to Liu Hui's commentary (3rd century), red rods were used for positive numbers and black rods for negative numbers. Here, negative numbers appear precisely because elimination needs them.

Eliminate $y$ from row three.

$$
R_3\leftarrow R_3-4R_2
$$

$$
\left[ \begin{array}{ccc|c} 1 & 2 & 3 & 26 \\ 0 & -1 & -5 & -18 \\ 0 & 0 & 12 & 33 \end{array} \right]
$$

Row three gives $12z=33$, so $z=\frac{11}{4}$. Row two gives $-y-5z=-18$, so

$$
y=18-5\cdot\frac{11}{4}=\frac{17}{4}.
$$

Row one gives

$$
x=26-2\cdot\frac{17}{4}-3\cdot\frac{11}{4}=\frac{37}{4}.
$$

One top-grade bundle yields $9\frac14$ *dou* of grain, one medium-grade bundle yields $4\frac14$ *dou*, and one low-grade bundle yields $2\frac34$ *dou*. This is also the answer recorded in the book.

Looking back at the grain-bundle solution, most steps rested on the solver's intuition. We swapped row one with row three because we saw row three had leading coefficient $1$. We subtracted $2$, $3$, and $4$ times one row from another because we saw those multiples eliminated an unknown. With three unknowns, a quick glance is enough. With twenty unknowns, relying on ad-hoc choices becomes impractical.

Therefore, we need a fixed elimination order, so that anyone following it reaches the same result, and a canonical matrix form from which the solution can be read directly. In the next part, [Gauss–Jordan elimination](/posts/gauss-jordan-elimination/) will help us achieve that.
