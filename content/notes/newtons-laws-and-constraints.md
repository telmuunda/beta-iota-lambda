---
topic: mechanics
order: 10
summary_en: Solve any system of blocks, strings, pulleys and wedges by combining Newton's second law with constraint equations, and know when a non-inertial frame makes the problem easier.
summary_mn: Ньютоны хоёрдугаар хуулийг холбоосын тэгшитгэлтэй хослуулан бие, утас, блок, шаантагтай дурын системийг бодож, инерциал бус тооллын системд хэзээ шилжихийг мэддэг болно.
---

<!-- en -->
# Newton's laws, free-body diagrams and constraints

Three short laws and one careful drawing habit solve a very large share of olympiad mechanics. The difficulty is rarely the law itself. It is deciding which body to look at, which forces really act on it, and how the motions of different bodies are tied together. This note builds a method that works for any system of blocks, strings, pulleys and wedges, and shows when it pays to jump into an accelerating frame.

## Inertial frames and the three laws

### What is an inertial frame?

Acceleration depends on who measures it. A book on the seat of a braking car slides forward as seen by the passenger, although nothing pushes it forward. A person on the pavement sees something simpler: the book keeps its velocity while the car slows down under it. The laws of mechanics take their simple form only for the second kind of observer.

An **inertial frame** is a reference frame in which a body with zero net force has zero acceleration. To test a frame, take a body on which no net force acts. Release it at rest, then launch it in several directions. If it always stays at rest or moves in a straight line at constant speed, the frame passes the test. If it ever speeds up, slows down or curves, the frame is not inertial.

Any frame that moves with constant velocity relative to an inertial frame is also inertial. Velocities differ between the two frames by a constant, so accelerations are identical. No mechanical experiment can tell which of the two is "really" at rest.

The ground is not exactly inertial, because the Earth rotates. A point on the equator accelerates towards the axis with

$$
\omega^2 R = (7.29\times10^{-5}\ \text{s}^{-1})^2 (6.37\times10^{6}\ \text{m}) \approx 0.034\ \text{m/s}^2 .
$$

This is only 0.35 % of $g$. In most problems we treat the ground as inertial. The approximation fails for long-range or long-duration motion, such as ocean currents or a Foucault pendulum.

### The three laws

**First law.** There exist frames in which a body with zero net force moves with constant velocity. This is not just the special case $\vec F = 0$ of the second law. It tells us in which frames we are allowed to use the second law.

**Second law.** In an inertial frame,

$$
\sum \vec F = m\vec a. \tag{1}
$$

The left side is a list of real interactions with other objects. The right side is the result: mass times acceleration. We assume speeds much smaller than the speed of light and a body of constant mass. If mass enters or leaves the body, (1) must be applied with care; see [Momentum and collisions](#/notes/momentum-and-collisions).

**Third law.** If body A pushes on body B, then B pushes on A with a force of equal size and opposite direction:

$$
\vec F_{A\to B} = -\vec F_{B\to A}. \tag{2}
$$

A force is therefore one half of an interaction between two bodies. The two forces of a third-law pair act on **different** bodies, so they never appear together on the free-body diagram of one body and never cancel each other there. They are also of the same physical type: gravity pairs with gravity, contact with contact.

Take a book resting on a table. The Earth pulls the book down with $mg$. The table pushes the book up with $N$. These are equal, but they are **not** a third-law pair: both act on the book. They are equal only because the book does not accelerate (second law). The partner of $mg$ is the gravitational pull of the book on the Earth. The partner of $N$ is the push of the book down on the table.

### Mass as inertia

Mass measures how strongly a body resists a change of velocity. The third law gives a way to compare masses without using weight.

:::derivation Comparing masses by their accelerations
Assume two bodies interact only with each other, for example two carts on a frictionless track with a compressed spring between them. All other forces cancel.

The second law for each cart reads

$$
m_1 \vec a_1 = \vec F_{2\to1}, \qquad m_2 \vec a_2 = \vec F_{1\to2}.
$$

The third law says the right sides are opposite. Adding the two equations gives

$$
m_1\vec a_1 + m_2 \vec a_2 = 0 \quad\Rightarrow\quad \frac{m_2}{m_1} = \frac{|\vec a_1|}{|\vec a_2|}.
$$

The heavier cart accelerates less. Integrating the left equation over time also shows that $m_1\vec v_1 + m_2\vec v_2$ stays constant. This is conservation of momentum.
:::

For example, if the spring gives one cart $6.0\ \text{m/s}^2$ and a 1.0 kg standard cart $2.0\ \text{m/s}^2$, the first cart has mass 0.33 kg. Note the difference between mass (kg, the same everywhere) and weight $mg$ (newtons, depends on where you are).

:::check
A horse pulls a cart. By the third law the cart pulls back on the horse with an equal force. Why can they start moving at all?
:::
:::answer
The two equal forces act on different bodies. For the **cart**, the forward pull of the harness competes only with resistance on the cart, so the cart accelerates if the pull is larger. For the **horse**, the ground pushes forward on its hooves (static friction, the partner of the horse pushing the ground backwards). The horse accelerates if this ground force exceeds the backward pull of the harness. For horse plus cart together, the harness forces are internal and cancel; the external forward force from the ground does the job.
:::

## Free-body diagrams done properly

### The recipe

1. **Isolate** one body (or one group of bodies that you treat as one). Draw it alone.
2. **List the contacts.** Every surface, string, spring, hinge or fluid touching the body may exert a force. Then add the long-range forces, usually only gravity.
3. **Draw every force** acting **on** the body, and name the object that exerts it. If you cannot name that object, the force does not exist.
4. **Choose axes.** Put one axis along the acceleration, or along the direction in which the acceleration is known to be zero. This removes unknowns from one of the equations.
5. **Write (1) for each axis**, with signs that match the chosen directions.

Forces that the body exerts on other things do not go on its diagram. The quantity $m\vec a$ does not go on the diagram either. It is not a force; it is what the forces add up to.

### Normal force and tension are unknowns

A table does not know a formula for $N$. It deforms very slightly and pushes as hard as needed to stop the book from sinking into it. A string stretches very slightly and pulls as hard as needed to keep its length. These are **constraint forces**. Their size is found by solving the equations, together with the geometric condition they enforce.

So $N = mg$ is not a law. It holds for a body on a horizontal surface with no other vertical forces and no vertical acceleration. On an incline $N = mg\cos\theta$. In an elevator accelerating upwards $N = m(g+a)$. A constraint force also has a limit of validity: a surface can push but not pull, so we need $N \ge 0$; a string can pull but not push, so we need $T \ge 0$. When the solution gives a negative value, contact is lost or the string is slack. The body may then fly freely; see [Projectiles](#/notes/projectile-motion).

:::derivation Why an ideal string has the same tension everywhere
Assume the string is massless, does not stretch, and nothing touches the piece we look at. Cut out any segment of mass $\Delta m$. Its two ends are pulled with tensions $T_1$ and $T_2$ in opposite directions, so

$$
T_2 - T_1 = \Delta m\, a.
$$

For a massless string $\Delta m = 0$, hence $T_1 = T_2$, even when the string accelerates.

Around a pulley the same tension continues if the pulley is also massless and frictionless. This step uses rotational dynamics, so we take it from there without derivation: a pulley with no rotational inertia and no axle friction needs zero net torque, which requires equal tensions on both sides.
:::

If the string or chain has mass, the tension changes along it. Then you must choose which piece to isolate. Try this on the chain in [problem №3](#/problems/p03-chain).

### Static and kinetic friction

Split the contact force into the normal part $N$ and the part along the surface, friction $f$. A simple empirical model (good for dry, hard surfaces, not an exact law) says:

| Situation | Size of friction | Direction |
| --- | --- | --- |
| Surfaces do not slide (static) | $f \le \mu_s N$, found from the equations | opposes the **tendency** to slide |
| Surfaces slide (kinetic) | $f = \mu_k N$ | opposes the **relative** velocity |

Usually $\mu_k < \mu_s$. The model ignores any dependence on contact area and sliding speed.

To decide whether something slips, follow three steps. First, **assume** it does not slip. Second, solve for the friction $f$ that this requires. Third, **check** $|f| \le \mu_s N$. If the check fails, the assumption was wrong: redo the problem with $f = \mu_k N$.

:::derivation A block on an incline: stick or slide?
A block of mass $m$ rests on a fixed incline of angle $\theta$. Neglect air resistance. Take one axis down the slope and one perpendicular to it. Gravity has components $mg\sin\theta$ along the slope and $mg\cos\theta$ into it.

Perpendicular to the slope there is no acceleration:

$$
N = mg\cos\theta.
$$

Assume the block stays at rest. Along the slope $mg\sin\theta - f = 0$, so $f = mg\sin\theta$. The assumption is allowed only if $f \le \mu_s N$:

$$
mg\sin\theta \le \mu_s mg\cos\theta \quad\Rightarrow\quad \tan\theta \le \mu_s. \tag{3}
$$

If (3) fails, the block slides. Then $f = \mu_k N$ points up the slope and $ma = mg\sin\theta - \mu_k mg\cos\theta$, so

$$
a = g(\sin\theta - \mu_k\cos\theta). \tag{4}
$$
:::

Check the limits of (4). With $\mu_k \to 0$ we get $a = g\sin\theta$. With $\theta = 90^\circ$ we get free fall, $a = g$, because the surface no longer presses on the block. The mass cancels, since both gravity and friction are proportional to it.

Now put in numbers: $m = 2.0$ kg, $\mu_s = 0.50$, $\mu_k = 0.40$. At $\theta = 25^\circ$ equilibrium needs $f = 8.3$ N while the maximum available is $\mu_s N = 8.9$ N. The block stays, and friction is 8.3 N, **not** 8.9 N. At $\theta = 30^\circ$ equilibrium needs 9.8 N but only 8.5 N is available. The block slides with $a = 1.5\ \text{m/s}^2$.

:::pitfall Writing f = μN when nothing slides
The equality $f = \mu_s N$ holds only at the point of slipping. Otherwise static friction is an unknown that takes whatever value (up to the maximum) the other equations demand. Write $f$ as an unknown first and test the inequality afterwards. Also remember that $N$ need not equal $mg$.
:::

:::pitfall Drawing ma as a force
A diagram with $N$, $mg$, friction and an extra arrow $ma$ counts the result as one of the causes. In an inertial frame only interactions go on the diagram. Write $m\vec a$ on the other side of the equation. The only exception is a non-inertial frame, where an inertial force appears; there you must say clearly which frame you use.
:::

:::check
A cyclist speeds up on a level road. In which direction does friction from the road act on the rear wheel? And on the front wheel?
:::
:::answer
On the driven rear wheel friction points **forward**. The chain turns the wheel so that its lowest point tries to move backwards relative to the road, and static friction opposes this. It is the external force that accelerates bicycle and rider. On the front wheel friction points **backward** and is small: the road must spin that wheel up, and the backward force at the bottom provides the torque. Friction opposes relative sliding, not the motion of the bicycle.
:::

## Constraint equations

Newton's law alone usually gives fewer equations than unknowns. The missing equations come from geometry: a string has fixed length, a block stays on a surface. Such conditions are called **constraints**. The method is always the same. Write the condition for the **positions**, then differentiate twice with respect to time.

### Strings and pulleys

Measure every position from a point fixed in an inertial frame, with one positive direction. Here we take **downwards** as positive, so $x$ is depth below the ceiling.

:::derivation Pulley constraints from the constant length of a string
Assume the strings do not stretch, stay taut, and their free parts are vertical.

**Fixed pulley.** Two bodies hang on one string over a pulley at depth $d$. The length is

$$
L = (x_1 - d) + (x_2 - d) + \pi R = \text{const}.
$$

Differentiating once gives $\dot x_1 + \dot x_2 = 0$, and twice gives

$$
a_1 + a_2 = 0. \tag{5}
$$

**Movable pulley.** A load 1 hangs from a movable pulley at depth $x_1$ (plus a constant). A string is tied to the ceiling, runs down around the movable pulley, up over a fixed pulley, and down to body 2 at depth $x_2$. Two segments of string reach down to the movable pulley and one reaches down to body 2, so

$$
L = 2x_1 + x_2 + \text{const}.
$$

All constants (radii, pulley height, half-circles) vanish on differentiation:

$$
2a_1 + a_2 = 0. \tag{6}
$$

In general, for each string $\sum (\text{segment lengths}) = \text{const}$ gives one linear relation between the accelerations.
:::

Equation (6) says that if body 2 goes down by 2 cm, the load rises by 1 cm. The extra string is shared between two segments. Always check the sign this way: imagine a small displacement and see whether it makes sense.

The tensions follow from the third law. A massless movable pulley pulled up by two segments with tension $T$ must pull down on its load with $2T$, because the net force on a massless object is zero. So the pulley gives a force advantage of 2 and a displacement ratio of one half.

:::example Atwood machine with a movable pulley
**Problem.** A string passes over a fixed pulley. One end carries $m_1 = 4.0$ kg. The other end carries a light movable pulley P. A second string over P carries $m_2 = 3.0$ kg and $m_3 = 1.0$ kg. All strings and pulleys are ideal. Find the accelerations and tensions.

**Constraints.** Take downwards as positive and let $x_P$ be the depth of P. The first string gives $x_1 + x_P = \text{const}$. The second gives $(x_2 - x_P) + (x_3 - x_P) = \text{const}$. Eliminating $x_P$ and differentiating twice:

$$
2a_1 + a_2 + a_3 = 0. \tag{7}
$$

**Forces.** Let $T$ be the tension of the second string. P is massless, so the first string has tension $2T$. Then

$$
m_1 a_1 = m_1 g - 2T, \quad m_2 a_2 = m_2 g - T, \quad m_3 a_3 = m_3 g - T.
$$

**Count.** Unknowns are $a_1, a_2, a_3, T$. We have three force equations and one constraint.

**Solve.** Express each acceleration through $T$ and put them into (7):

$$
T = \frac{4g}{\dfrac{4}{m_1} + \dfrac{1}{m_2} + \dfrac{1}{m_3}}.
$$

With the numbers, $T = 16.8$ N and $2T = 33.6$ N. Then

$$
a_1 = +1.4\ \text{m/s}^2, \quad a_2 = +4.2\ \text{m/s}^2, \quad a_3 = -7.0\ \text{m/s}^2.
$$

Body 1 and body 2 accelerate down, body 3 accelerates up. Check (7): $2.8 + 4.2 - 7.0 = 0$.

**Surprise.** $m_1 = m_2 + m_3$, yet the system does not balance. While $m_2$ and $m_3$ accelerate relative to each other, the second string carries less than their total weight requires: $2T = 33.6$ N is smaller than $4.0g = 39.2$ N.

**Limit.** If $m_2 = m_3 = m$ and $m_1 = 2m$, the formula gives $T = mg$ and all accelerations vanish, as they should.
:::

### The wedge constraint

A block slides on a wedge that can itself move. The block does not move parallel to the slope as seen from the ground, because the slope is running away from under it. The condition is that the block stays **on the surface**.

Let the wedge have angle $\theta$, with its slope descending to the right. The block has coordinates $(x, y)$ with $y$ upwards, and $X$ is the horizontal position of the top edge of the slope, which stays at height $h$. The block stays on the line

$$
y = h - (x - X)\tan\theta.
$$

Differentiate twice. Let $a_x$ be the block's acceleration to the right, $b_y$ its acceleration downwards ($b_y = -\ddot y$) and $A$ the wedge's acceleration to the left ($A = -\ddot X$). Then

$$
b_y = (a_x + A)\tan\theta. \tag{8}
$$

If the wedge is held fixed, $A = 0$ and $b_y/a_x = \tan\theta$: the block moves along the slope. If $A > 0$, the block's path is **steeper** than the slope.

:::derivation Block on a free frictionless wedge
Neglect all friction, both between block and wedge and between wedge and floor. Assume the block stays in contact and the wedge does not tip. The block has mass $m$, the wedge mass $M$.

The contact force $N$ on the block is perpendicular to the slope, pointing up and to the right. By the third law the block pushes the wedge with $N$ down and to the left.

The unknowns are $a_x$, $b_y$, $A$ and $N$. The equations are the block horizontally and vertically, the wedge horizontally, and the constraint (8):

$$
\begin{aligned}
m a_x &= N\sin\theta,\\
m b_y &= mg - N\cos\theta,\\
M A &= N\sin\theta,\\
b_y &= (a_x + A)\tan\theta.
\end{aligned}
$$

Substitute $a_x = N\sin\theta/m$, $A = N\sin\theta/M$ and $b_y = g - N\cos\theta/m$ into the last line:

$$
g - \frac{N\cos\theta}{m} = N\sin\theta\left(\frac1m + \frac1M\right)\tan\theta.
$$

Multiply by $m\cos\theta$ and use $\sin^2\theta + \cos^2\theta = 1$:

$$
N = \frac{mMg\cos\theta}{M + m\sin^2\theta}. \tag{9}
$$

Then

$$
A = \frac{mg\sin\theta\cos\theta}{M + m\sin^2\theta}, \qquad a_x = \frac{Mg\sin\theta\cos\theta}{M + m\sin^2\theta}, \qquad b_y = \frac{(M+m)g\sin^2\theta}{M + m\sin^2\theta}. \tag{10}
$$

The acceleration of the block relative to the wedge, along the slope, is

$$
a_{rel} = \frac{a_x + A}{\cos\theta} = \frac{(M+m)g\sin\theta}{M + m\sin^2\theta}. \tag{11}
$$

**Limit $M \to \infty$.** $A \to 0$, $N \to mg\cos\theta$ and $a_{rel} \to g\sin\theta$: the fixed incline.

**Limit $M \to 0$.** $N \to 0$, $a_x \to 0$ and $b_y \to g$: the block falls freely. The wedge still has $A \to g\cot\theta$, just fast enough to get out of the way. Although $N$ vanishes, so does $M$, and their ratio stays finite.
:::

The units are right: each fraction in (10) is $g$ times a ratio of masses. Note also that $N$ is **smaller** than $mg\cos\theta$ for a movable wedge, because the surface retreats from the block.

:::example Block on a wedge on a frictionless floor
**Problem.** A block of $m = 1.0$ kg is released on a wedge of $M = 3.0$ kg and angle $30^\circ$. There is no friction anywhere. Find both accelerations, the normal force between them and the force of the floor on the wedge.

**Solve.** Here $M + m\sin^2\theta = 3.25$ kg. From (9) and (10):

$$
N = 7.8\ \text{N}, \quad A = 1.3\ \text{m/s}^2, \quad a_x = 3.9\ \text{m/s}^2, \quad b_y = 3.0\ \text{m/s}^2.
$$

The block's acceleration has size $\sqrt{a_x^2 + b_y^2} = 4.9\ \text{m/s}^2$ and points $38^\circ$ below the horizontal, steeper than the $30^\circ$ slope. Relative to the wedge, (11) gives $6.0\ \text{m/s}^2$.

**Floor.** The wedge has no vertical acceleration, so $N_f = Mg + N\cos\theta = 36$ N.

**Checks.** Horizontally $ma_x = 3.9$ N equals $MA = 3.9$ N. The floor force is less than the total weight 39.2 N by 3.0 N, which equals $mb_y$: the centre of mass is accelerating downwards.
:::

### Counting unknowns and equations

Before doing algebra, count. Every body gives one equation per direction in which it can move or is held. Every string or contact adds an unknown force. Every string or contact also adds a constraint. If there are fewer equations than unknowns, you have forgotten a constraint or a third-law relation. If there are more, you have probably written a dependent equation twice, or the assumed motion (such as "no slipping") is impossible.

## Non-inertial frames

Sometimes the motion is simple only as seen from an accelerating object. We can work there if we correct the second law.

:::derivation The inertial force from the transformation of accelerations
Let frame S be inertial. Frame S' moves without rotating, and its origin has position $\vec R(t)$ in S. Assume non-relativistic speeds, so that time and distances are the same in both frames. For a particle

$$
\vec r = \vec r^{\,\prime} + \vec R.
$$

Since the axes of S' do not rotate, we differentiate component by component, twice:

$$
\vec a = \vec a^{\,\prime} + \vec a_0, \tag{12}
$$

where $\vec a_0 = \ddot{\vec R}$ is the acceleration of S'. In S the law $\sum\vec F = m\vec a$ holds. Insert (12) and move the $\vec a_0$ term to the left:

$$
\sum \vec F - m\vec a_0 = m\vec a^{\,\prime}. \tag{13}
$$

The observer in S' may use the second law if he adds the **inertial force** (pseudo-force) $-m\vec a_0$ to every body.
:::

The inertial force is not an interaction. No object exerts it, it has no third-law partner, and it disappears in an inertial frame. It points opposite to the acceleration of the frame and is proportional to mass, exactly like gravity.

### Pendulum in an accelerating car

:::derivation Equilibrium angle of a hanging bob
A bob of mass $m$ hangs from the roof of a car with constant horizontal acceleration $a$. Neglect air motion and assume the oscillations have died out. In the car frame the bob is at rest under three forces: tension $T$ along the string, gravity $mg$ down, and the inertial force $ma$ backwards. With $\theta$ measured from the vertical:

$$
T\cos\theta = mg, \qquad T\sin\theta = ma.
$$

Dividing,

$$
\tan\theta = \frac{a}{g}, \qquad T = m\sqrt{g^2 + a^2}. \tag{14}
$$

The bob hangs displaced **backwards**.
:::

As $a \to 0$ the string is vertical. As $a \gg g$ it approaches the horizontal but never reaches it, since something must still support the weight. For $a = 3.0\ \text{m/s}^2$ the angle is $17^\circ$. A passenger can use this as an accelerometer. The ground observer gets the same equations, but reads $T\sin\theta = ma$ as the force that accelerates the bob.

### Effective gravity

Gravity and the inertial force are both proportional to $m$, so we can combine them:

$$
\vec g_{eff} = \vec g - \vec a_0. \tag{15}
$$

Inside the accelerating frame everything behaves as if gravity were $\vec g_{eff}$. In the car, "down" is tilted by $\theta$ and its strength is $\sqrt{g^2 + a^2} = 10.2\ \text{m/s}^2$. A water surface sets itself perpendicular to $\vec g_{eff}$. The small-oscillation period of the pendulum becomes $2\pi\sqrt{L/g_{eff}}$ (taken from the usual pendulum formula, with $g$ replaced). In an elevator accelerating up, $g_{eff} = g + a$; in free fall, $g_{eff} = 0$.

The wedge problem is a good test. In the wedge frame the block feels $mA$ to the right. Perpendicular to the slope it does not accelerate, so $N = m(g\cos\theta - A\sin\theta)$. Combined with $MA = N\sin\theta$ this gives the same $A$ as (10) in two lines.

:::check
A helium balloon is tied to the floor of a closed car by a string. The car accelerates forward. Which way does the balloon lean?
:::
:::answer
**Forward.** In the car frame the effective gravity points down and backward. The air in the car piles up slightly towards the rear, creating a pressure that is higher at the back and lower at the front. Buoyancy acts opposite to $\vec g_{eff}$, that is up and forward. The balloon is lighter than the air it displaces, so buoyancy wins and the string aligns up and forward, at $\tan\theta = a/g$ from the vertical.
:::

### Rotating frames

A frame rotating with constant angular velocity $\omega$ is also non-inertial. Take a ball on a string moving in a circle of radius $r$. In the inertial frame the tension provides the centripetal acceleration, $T = m\omega^2 r$. In the rotating frame the ball is at rest, yet the tension still pulls inward. To balance it we must add a **centrifugal force** $m\omega^2 r$ directed outward from the axis.

Use it for bodies **at rest** in the rotating frame, such as a bead in equilibrium on a spinning hoop. A body that moves in the rotating frame also feels the **Coriolis force** $-2m\,\vec\omega \times \vec v^{\,\prime}$. We name it here and do not develop it. Never draw a centrifugal force in an inertial-frame diagram.

## Olympiad techniques

### Choose the system cleverly

You are free to decide what "the body" is.

:::derivation Internal forces cancel
For particles in a system, each obeys

$$
m_i \vec a_i = \vec F_i^{\,ext} + \sum_{j\ne i} \vec F_{j\to i}.
$$

Sum over all $i$. The internal forces occur in pairs $\vec F_{j\to i} + \vec F_{i\to j}$, and each pair vanishes by (2). Therefore

$$
\sum_i m_i \vec a_i = \sum_i \vec F_i^{\,ext}. \tag{16}
$$
:::

The bodies need not move together. In the wedge problem, block plus wedge has no horizontal external force, so $ma_x = MA$ at once. Vertically, $(M+m)g - N_f = m b_y$ gives the floor force without finding $N$. For bodies that **do** share one acceleration, such as two touching blocks pushed by a force $F$, first take the whole system, $a = F/(m_1+m_2)$, then isolate one block to find the contact force $m_2 a$.

### Energy and virtual work

Ideal constraint forces (inextensible strings, frictionless contacts) do zero **total** work on a system. Each may do work on one body, but the amounts cancel. So we can often skip them completely.

:::derivation The movable pulley by energy
Take the system of (6): load $m_1$ on the movable pulley and body $m_2$ on the free end, pulleys massless, no friction. Let $v$ be the downward velocity of the load. The constraint gives velocity $-2v$ for body 2. The total energy is

$$
E = \tfrac12 m_1 v^2 + \tfrac12 m_2 (2v)^2 - m_1 g x_1 - m_2 g x_2,
$$

with $x$ measured downwards and $x_2 = -2x_1 + \text{const}$. Energy is constant, so $dE/dt = 0$:

$$
(m_1 + 4m_2)\, v\, a_1 - (m_1 - 2m_2)\, g\, v = 0.
$$

Cancel $v$:

$$
a_1 = \frac{(m_1 - 2m_2)\,g}{m_1 + 4m_2}. \tag{17}
$$

The tension then follows from body 2 alone, $T = m_2(g - a_2) = m_2(g + 2a_1)$:

$$
T = \frac{3 m_1 m_2\, g}{m_1 + 4m_2}. \tag{18}
$$
:::

One equation replaced three. Note the "effective mass" $m_1 + 4m_2$: body 2 moves twice as fast, so it counts four times.

For **equilibrium** the idea is even shorter. Imagine a tiny displacement allowed by the constraints, a **virtual displacement** $\delta x$. In equilibrium the total work of the applied forces is zero. Here $m_1 g\,\delta x_1 + m_2 g\,\delta x_2 = 0$ with $\delta x_2 = -2\delta x_1$, so $m_1 = 2m_2$. No tension was needed. Do not use this shortcut with sliding friction unless you include the work done by friction.

### Check with limiting cases

Always test the final formula before trusting it.

| Limit | What to expect | Test on |
| --- | --- | --- |
| $M \to \infty$ | the heavy body does not move | (9)–(11) give the fixed incline |
| $\mu \to 0$ | the frictionless result | (4) gives $g\sin\theta$ |
| $\theta \to 0$ | nothing happens | $A = a_x = b_y = 0$, $N = mg$ |
| $m_1 \to 0$ in (17) | body 2 falls freely | $a_1 = -g/2$, so $a_2 = g$, and $T = 0$ |
| $m_2 \to 0$ in (17) | load falls freely | $a_1 = g$ |

Also check dimensions, signs and symmetry: swapping the labels of two identical sides must swap the answers. A formula that fails any of these tests is wrong, however neat it looks.

:::summary
- Second law in an inertial frame: $\boxed{\sum\vec F = m\vec a}$; third-law pairs act on different bodies.
- Static friction $\boxed{f \le \mu_s N}$, kinetic friction $\boxed{f = \mu_k N}$.
- Strings: constant length, differentiated twice. Movable pulley: $\boxed{2a_1 + a_2 = 0}$.
- Free wedge: $\boxed{N = \dfrac{mMg\cos\theta}{M + m\sin^2\theta}}$, $\boxed{A = \dfrac{mg\sin\theta\cos\theta}{M + m\sin^2\theta}}$.
- Accelerating frame: add $\boxed{-m\vec a_0}$, or use $\vec g_{eff} = \vec g - \vec a_0$.
- Method: isolate, draw, write forces, write constraints, count, solve, test limits.
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 3 (Newton's laws, mass, first applications).
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, section 4-6 (relative motion).
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 5, sections 5-2 to 5-4 and 5-6 (tension, normal force, friction, circular motion, pseudo-forces).

<!-- mn -->
# Ньютоны хуулиуд, хүчний диаграм ба холбоосууд

Гуравхан богино хууль, диаграмыг нямбай зурах нэг дадал хоёрт олимпиадын механикийн маш олон бодлого захирагддаг. Хүндрэл нь хуульдаа биш. Аль биеийг авч үзэх, түүнд үнэхээр ямар хүч үйлчлэх, өөр өөр биеийн хөдөлгөөн хоорондоо яаж холбогдсоныг тогтооход л хүндрэл гардаг. Энэ тэмдэглэлээр бие, утас, блок, шаантагтай дурын системд тохирох аргыг бүтээж, хурдатгалтай тооллын системд хэзээ шилжих нь ашигтайг үзнэ.

## Инерциал тооллын систем ба гурван хууль

### Инерциал тооллын систем гэж юу вэ?

Хурдатгал нь хэн хэмжиж байгаагаас хамаарна. Тоормослож буй машины суудал дээрх ном, зорчигчид харагдахаар, юу ч түлхээгүй байхад урагш гулсдаг. Харин явган хүний замд зогсож буй хүнд илүү энгийн зүйл харагдана: ном хурдаа хадгалж, машин доогуур нь удааширна. Механикийн хуулиуд зөвхөн энэ хоёр дахь ажиглагчийн хувьд энгийн хэлбэртэй байдаг.

**Инерциал тооллын систем (inertial reference frame)** гэдэг нь тэнцүү үйлчлэгч хүч нь тэг бие хурдатгалгүй байдаг тооллын систем юм. Системийг шалгахын тулд тэнцүү үйлчлэгч хүчгүй бие авна. Түүнийг эхлээд тайван тавьж, дараа нь янз бүрийн чиглэлд хөдөлгөнө. Бие үргэлж тайван байх эсвэл тогтмол хурдтай шулуунаар явбал систем шалгалтыг давна. Хэрэв хэзээ нэгэн цагт хурдсах, удаашрах, эсвэл муруйвал тэр систем инерциал биш.

Инерциал системтэй харьцангуй тогтмол хурдтай хөдөлж буй систем мөн инерциал байна. Хоёр системд хэмжсэн хурд тогтмол хэмжигдэхүүнээр ялгаатай тул хурдатгал нь яг ижил. Ямар ч механик туршилтаар хоёрын аль нь «үнэхээр» тайван байгааг ялгаж чадахгүй.

Дэлхий эргэдэг тул газрын гадаргуу яг нарийндаа инерциал биш. Экватор дээрх цэг эргэлтийн тэнхлэг рүү дараах хурдатгалтай байна:

$$
\omega^2 R = (7.29\times10^{-5}\ \text{s}^{-1})^2 (6.37\times10^{6}\ \text{m}) \approx 0.034\ \text{m/s}^2 .
$$

Энэ нь $g$-ийн дөнгөж 0.35 % юм. Ихэнх бодлогод газрыг инерциал гэж үзнэ. Далайн урсгал, Фуко дүүжин гэх мэт хол зайн буюу урт хугацааны хөдөлгөөнд энэ ойролцоолол хүчингүй болно.

### Гурван хууль

**Нэгдүгээр хууль.** Тэнцүү үйлчлэгч хүч нь тэг бие тогтмол хурдтай хөдөлдөг тооллын системүүд оршин байдаг. Энэ нь хоёрдугаар хуулийн $\vec F = 0$ үеийн тухайн тохиолдол төдий биш. Хоёрдугаар хуулийг ямар системд хэрэглэж болохыг энэ хууль зааж өгдөг.

**Хоёрдугаар хууль.** Инерциал тооллын системд

$$
\sum \vec F = m\vec a. \tag{1}
$$

Зүүн талд бусад биетэй харилцах бодит харилцан үйлчлэлүүд жагсана. Баруун талд үр дүн нь: масс үржих хурдатгал. Бид хурдыг гэрлийн хурдаас хамаагүй бага, биеийн массыг тогтмол гэж үзнэ. Хэрэв биед масс нэмэгдэх эсвэл хасагдах бол (1)-ийг болгоомжтой хэрэглэнэ; [Импульс ба мөргөлдөөн](#/notes/momentum-and-collisions) тэмдэглэлийг үзээрэй.

**Гуравдугаар хууль.** А бие В биеийг түлхвэл В бие А биеийг хэмжээгээрээ тэнцүү, эсрэг чиглэсэн хүчээр түлхэнэ:

$$
\vec F_{A\to B} = -\vec F_{B\to A}. \tag{2}
$$

Тиймээс хүч бол хоёр биеийн харилцан үйлчлэлийн нэг тал юм. Гуравдугаар хуулийн хос хүчнүүд **өөр өөр** биед үйлчилдэг. Иймд нэг биеийн хүчний диаграм дээр хамт гарч ирэхгүй, бие биенээ хэзээ ч устгахгүй. Мөн тэд ижил төрлийн хүч байна: таталцал таталцалтай, шүргэлцлийн хүч шүргэлцлийн хүчтэй хос үүсгэнэ.

Ширээн дээр тайван байгаа номыг авч үзье. Дэлхий номыг $mg$ хүчээр доош татна. Ширээ номыг $N$ хүчээр дээш түлхэнэ. Эдгээр нь тэнцүү боловч гуравдугаар хуулийн хос **биш**: хоёулаа номд үйлчилж байна. Ном хурдатгалгүй учраас л (хоёрдугаар хууль) тэнцүү байгаа юм. $mg$-ийн хос нь ном Дэлхийг татах таталцлын хүч. $N$-ийн хос нь ном ширээг доош дарах хүч.

### Масс бол инерцийн хэмжүүр

Масс нь бие хурдаа өөрчлөхийг хэр хүчтэй эсэргүүцдэгийг хэмждэг. Гуравдугаар хууль жин ашиглалгүйгээр массыг харьцуулах арга өгнө.

:::derivation Хурдатгалаар нь массыг харьцуулах
Хоёр бие зөвхөн бие биетэйгээ харилцан үйлчилнэ гэж үзье. Жишээ нь үрэлтгүй зам дээрх, хооронд нь шахсан пүрш бүхий хоёр тэргэнцэр. Бусад бүх хүч бие биенээ тэнцвэржүүлнэ.

Тэргэнцэр тус бүрийн хоёрдугаар хууль:

$$
m_1 \vec a_1 = \vec F_{2\to1}, \qquad m_2 \vec a_2 = \vec F_{1\to2}.
$$

Гуравдугаар хуулиар баруун талууд эсрэг тэмдэгтэй. Хоёр тэгшитгэлийг нэмбэл

$$
m_1\vec a_1 + m_2 \vec a_2 = 0 \quad\Rightarrow\quad \frac{m_2}{m_1} = \frac{|\vec a_1|}{|\vec a_2|}.
$$

Хүнд тэргэнцэр бага хурдатгана. Зүүн талын тэгшитгэлийг хугацаагаар интегралчилбал $m_1\vec v_1 + m_2\vec v_2$ тогтмол үлдэхийг харуулна. Энэ бол импульс (momentum) хадгалагдах хууль.
:::

Жишээ нь пүрш нэг тэргэнцэрт $6.0\ \text{m/s}^2$, харин 1.0 kg-ийн жишиг тэргэнцэрт $2.0\ \text{m/s}^2$ хурдатгал өгвөл эхний тэргэнцрийн масс 0.33 kg. Масс (kg, хаа ч ижил) ба хүндийн хүч $mg$ (ньютон, байрлалаас хамаарна) хоёрыг бүү хольж хутга.

:::check
Морь тэрэг чирнэ. Гуравдугаар хуулиар тэрэг морийг мөн тэнцүү хүчээр хойш татна. Тэгвэл тэд яагаад хөдөлж чаддаг вэ?
:::
:::answer
Тэнцүү хоёр хүч өөр өөр биед үйлчилнэ. **Тэрэгний** хувьд хөллөгөөний урагш татах хүч зөвхөн тэргэнд үйлчлэх эсэргүүцэлтэй өрсөлдөнө, тиймээс татах хүч их бол тэрэг хурдатгана. **Морины** хувьд газар туурайг нь урагш түлхэнэ (тайвны үрэлт; морь газрыг хойш түлхэх хүчний хос). Газраас үйлчлэх энэ хүч хөллөгөөний хойш татах хүчнээс их бол морь хурдатгана. Морь, тэрэг хоёрыг хамтад нь авбал хөллөгөөний хүчнүүд дотоод хүч тул устана; ажлыг газраас урагш үйлчлэх гадаад хүч хийнэ.
:::

## Хүчний диаграмыг зөв зурах

### Дараалал

1. Нэг биеийг (эсвэл нэг бие гэж үзэх хэсэг биесийг) **тусгаарла**. Түүнийг дангаар нь зурахыг хүчний диаграм (free-body diagram) гэнэ.
2. **Шүргэлцлүүдийг жагсаа.** Биед хүрч байгаа гадаргуу, утас, пүрш, нугас, шингэн бүр хүч үйлчилж болно. Дараа нь алсаас үйлчлэх хүчийг нэм; ихэвчлэн зөвхөн хүндийн хүч байна.
3. **Биед** үйлчлэх **хүч бүрийг зурж**, ямар биет үйлчилж байгааг нэрлэ. Тэр биетийг нэрлэж чадахгүй бол ийм хүч байхгүй.
4. **Тэнхлэг сонго.** Нэг тэнхлэгийг хурдатгалын дагуу, эсвэл хурдатгал тэг гэдэг нь мэдэгдэж буй чиглэлд авна. Ингэвэл нэг тэгшитгэлээс үл мэдэгдэгч цөөрнө.
5. **Тэнхлэг бүр дээр (1)-ийг бич**; тэмдэг нь сонгосон чиглэлтэй тохирох ёстой.

Биеэс бусад зүйлд үйлчлэх хүч түүний диаграмд орохгүй. $m\vec a$ хэмжигдэхүүн ч диаграмд орохгүй. Энэ бол хүч биш, хүчнүүдийн нийлбэрийн үр дүн юм.

### Тулгуурын хүч ба татах хүч бол үл мэдэгдэгч

Ширээ $N$-ийн томьёог мэдэхгүй. Тэр маш бага хэмжээгээр хэв гажиж, номыг өөрийн дотор шигдүүлэхгүй байхад шаардагдах хэмжээгээр түлхдэг. Утас маш бага сунаж, уртаа хадгалахад хэрэгтэй хэмжээгээр татдаг. Эдгээрийг **холбоосын хүч (constraint force)** гэнэ. Тэдний хэмжээг хөдөлгөөний тэгшитгэл болон тэдний барьж буй геометр нөхцөлийг хамтад нь бодож олно.

Иймээс $N = mg$ бол хууль биш. Энэ нь хэвтээ гадаргуу дээрх, өөр босоо хүчгүй, босоо хурдатгалгүй биед л биелнэ. Налуу хавтгай дээр $N = mg\cos\theta$. Дээш хурдатгалтай лифтэд $N = m(g+a)$. Холбоосын хүч хүчинтэй байх хязгаартай: гадаргуу түлхэж чадна, татаж чадахгүй тул $N \ge 0$; утас татаж чадна, түлхэж чадахгүй тул $T \ge 0$ байх ёстой. Бодолтоос сөрөг утга гарвал шүргэлцэл тасарсан эсвэл утас суларсан гэсэн үг. Тэгэхэд бие чөлөөтэй нисэж болно; [Шидэгдсэн биеийн хөдөлгөөн](#/notes/projectile-motion) тэмдэглэлийг үз.

:::derivation Идеал утасны татах хүч яагаад хаа ч ижил байдаг вэ
Утас массгүй, сунадаггүй, авч үзэж буй хэсэгт юу ч хүрэхгүй гэж үзье. $\Delta m$ масстай дурын хэрчмийг тасдан авъя. Түүний хоёр үзүүрийг $T_1$, $T_2$ татах хүчнүүд эсрэг чиглэлд татна, иймд

$$
T_2 - T_1 = \Delta m\, a.
$$

Массгүй утсанд $\Delta m = 0$ тул утас хурдатгалтай байсан ч $T_1 = T_2$.

Блок нь мөн массгүй, үрэлтгүй бол түүнийг ороосон хэсэгт татах хүч хэвээр үргэлжилнэ. Энэ алхам эргэлтийн динамик ашигладаг тул тэндээс гаргалгаагүйгээр авна: инерцийн моментгүй, тэнхлэгийн үрэлтгүй блокт хүчний нийлбэр момент тэг байх ёстой бөгөөд үүний тулд хоёр талын татах хүч тэнцүү байна.
:::

Утас эсвэл гинж масстай бол татах хүч уртын дагуу өөрчлөгдөнө. Тэгвэл аль хэсгийг тусгаарлахаа сонгох хэрэгтэй. Үүнийг [№3 бодлогын](#/problems/p03-chain) гинж дээр туршаарай.

### Тайвны ба гулсалтын үрэлт

Шүргэлцлийн хүчийг перпендикуляр хэсэг $N$ ба гадаргуугийн дагуух хэсэг буюу үрэлтийн хүч $f$ гэж задална. Энгийн эмпирик загвар (хуурай, хатуу гадаргууд тохиромжтой; яг нарийн хууль биш):

| Нөхцөл | Үрэлтийн хүчний хэмжээ | Чиглэл |
| --- | --- | --- |
| Гадаргууд гулсахгүй (тайвны үрэлт) | $f \le \mu_s N$, тэгшитгэлээс олно | гулсах **хандлагын** эсрэг |
| Гадаргууд гулсана (гулсалтын үрэлт) | $f = \mu_k N$ | **харьцангуй** хурдны эсрэг |

Ихэвчлэн $\mu_k < \mu_s$. Энэ загвар шүргэлцлийн талбай, гулсах хурдаас хамаарахыг тооцдоггүй.

Бие гулсах эсэхийг гурван алхмаар шийднэ. Нэгдүгээрт, гулсахгүй гэж **таамагла**. Хоёрдугаарт, үүнд шаардагдах $f$ үрэлтийн хүчийг ол. Гуравдугаарт, $|f| \le \mu_s N$ эсэхийг **шалга**. Нөхцөл биелэхгүй бол таамаг буруу: бодлогыг $f = \mu_k N$ авч дахин бод.

:::derivation Налуу хавтгай дээрх бие: тогтох уу, гулсах уу?
$m$ масстай бие $\theta$ өнцөгтэй хөдөлгөөнгүй налуу хавтгай дээр байна. Агаарын эсэргүүцлийг тооцохгүй. Нэг тэнхлэгийг налууг уруудан, нөгөөг гадаргууд перпендикуляр авна. Хүндийн хүчний налуугийн дагуух байгуулагч $mg\sin\theta$, гадаргуу руу чиглэсэн байгуулагч $mg\cos\theta$.

Налууд перпендикуляр чиглэлд хурдатгалгүй:

$$
N = mg\cos\theta.
$$

Бие тайван үлдэнэ гэж таамаглая. Налуугийн дагуу $mg\sin\theta - f = 0$ тул $f = mg\sin\theta$. Таамаг зөвхөн $f \le \mu_s N$ үед зөвшөөрөгдөнө:

$$
mg\sin\theta \le \mu_s mg\cos\theta \quad\Rightarrow\quad \tan\theta \le \mu_s. \tag{3}
$$

(3) биелэхгүй бол бие гулсана. Тэгвэл $f = \mu_k N$ нь налууг өгсөж чиглэх ба $ma = mg\sin\theta - \mu_k mg\cos\theta$, эндээс

$$
a = g(\sin\theta - \mu_k\cos\theta). \tag{4}
$$
:::

(4)-ийн хязгаарыг шалгая. $\mu_k \to 0$ үед $a = g\sin\theta$. $\theta = 90^\circ$ үед чөлөөт уналт $a = g$ гарна, учир нь гадаргуу биеийг дарахаа больсон. Хүндийн хүч, үрэлт хоёулаа массд пропорционал тул масс хураагдана.

Одоо тоо орлуулъя: $m = 2.0$ kg, $\mu_s = 0.50$, $\mu_k = 0.40$. $\theta = 25^\circ$ үед тэнцвэрт $f = 8.3$ N хэрэгтэй, боломжит дээд утга нь $\mu_s N = 8.9$ N. Бие хөдлөхгүй, үрэлтийн хүч 8.9 N **биш**, 8.3 N байна. $\theta = 30^\circ$ үед тэнцвэрт 9.8 N хэрэгтэй боловч ердөө 8.5 N л боломжтой. Бие $a = 1.5\ \text{m/s}^2$ хурдатгалтай гулсана.

:::pitfall Гулсаагүй байхад f = μN гэж бичих
$f = \mu_s N$ тэнцэл зөвхөн гулсаж эхлэхийн ирмэг дээр биелнэ. Бусад үед тайвны үрэлт нь бусад тэгшитгэлийн шаардсан утгыг (дээд хязгаар хүртэл) авдаг үл мэдэгдэгч юм. Эхлээд $f$-ийг үл мэдэгдэгчээр бичиж, дараа нь тэнцэтгэл бишийг шалга. Мөн $N$ заавал $mg$-тэй тэнцүү байх албагүйг сана.
:::

:::pitfall ma-г хүч мэт зурах
$N$, $mg$, үрэлт дээр нэмээд $ma$ гэсэн сум зурсан диаграм үр дүнг шалтгааны нэг мэт тоолж байна. Инерциал системд диаграм дээр зөвхөн харилцан үйлчлэлийн хүч орно. $m\vec a$-г тэгшитгэлийн нөгөө талд бич. Цорын ганц онцгой тохиолдол нь инерциал бус систем бөгөөд тэнд инерцийн хүч гарч ирнэ; тэр үед аль системийг ашиглаж буйгаа тодорхой хэлэх ёстой.
:::

:::check
Дугуйчин тэгш замд хурдаа нэмж байна. Замаас хойд дугуйд үйлчлэх үрэлтийн хүч аль зүгт чиглэх вэ? Урд дугуйд?
:::
:::answer
Хөтлөгч хойд дугуйд үрэлт **урагш** чиглэнэ. Гинж дугуйг эргүүлэхэд хамгийн доод цэг нь замтай харьцангуй хойш хөдлөхийг оролдох ба тайвны үрэлт үүнийг эсэргүүцнэ. Энэ бол дугуй, унаач хоёрыг хурдатгадаг гадаад хүч. Урд дугуйд үрэлт **хойш** чиглэх ба бага байна: зам тэр дугуйн эргэлтийг хурдасгах ёстой бөгөөд доод цэгт хойш үйлчлэх хүч шаардлагатай моментыг өгнө. Үрэлт нь дугуйн хөдөлгөөнийг биш, харьцангуй гулсалтыг эсэргүүцдэг.
:::

## Холбоосын тэгшитгэл

Ньютоны хууль дангаараа ихэвчлэн үл мэдэгдэгчээс цөөн тэгшитгэл өгдөг. Дутуу тэгшитгэлүүд геометрээс гарна: утас тогтмол урттай, бие гадаргуу дээрээ үлдэнэ. Ийм нөхцөлүүдийг **холбоос (constraint)** гэнэ. Арга нь үргэлж адил. **Байрлалын** нөхцөлийг бичээд хугацаагаар хоёр удаа уламжлал авна.

### Утас ба блок

Бүх байрлалыг инерциал системд бэхлэгдсэн цэгээс, нэг эерэг чиглэлтэйгээр хэмжинэ. Энд **доош** чиглэлийг эерэгээр авъя, өөрөөр хэлбэл $x$ нь таазнаас доошхи гүн.

:::derivation Утасны урт тогтмол байхаас блокийн холбоос гаргах
Утас сунадаггүй, чанга татагдсан, чөлөөт хэсгүүд нь босоо гэж үзнэ.

**Хөдөлгөөнгүй блок.** $d$ гүнд байрлах блокоор давсан нэг утсанд хоёр бие өлгөөтэй. Утасны урт

$$
L = (x_1 - d) + (x_2 - d) + \pi R = \text{const}.
$$

Нэг удаа уламжлал авбал $\dot x_1 + \dot x_2 = 0$, хоёр удаа авбал

$$
a_1 + a_2 = 0. \tag{5}
$$

**Хөдөлгөөнт блок.** 1-р ачаа $x_1$ гүнд (тогтмолын нарийвчлалтай) байрлах хөдөлгөөнт блокоос өлгөөтэй. Утасны нэг үзүүрийг таазанд бэхэлж, хөдөлгөөнт блокийг доогуур нь ороож, дээшлүүлэн хөдөлгөөнгүй блокоор давуулаад $x_2$ гүнд байгаа 2-р биед холбожээ. Утасны хоёр хэсэг хөдөлгөөнт блок руу, нэг хэсэг 2-р бие рүү унжих тул

$$
L = 2x_1 + x_2 + \text{const}.
$$

Уламжлал авахад бүх тогтмол (радиус, блокийн өндөр, хагас тойрог) алга болно:

$$
2a_1 + a_2 = 0. \tag{6}
$$

Ерөнхийдөө утас бүрийн хувьд $\sum (\text{segment lengths}) = \text{const}$ нөхцөл хурдатгалуудын хооронд нэг шугаман холбоо өгнө.
:::

(6) тэгшитгэл 2-р бие 2 cm доошлоход ачаа 1 cm дээшилнэ гэж хэлж байна. Илүү гарсан утас хоёр хэсэгт хуваагдана. Тэмдгээ үргэлж ингэж шалга: бага шилжилт төсөөлөөд утга учиртай эсэхийг хар.

Татах хүчнүүд гуравдугаар хуулиас гарна. $T$ татах хүчтэй хоёр хэсэг дээш татаж буй массгүй хөдөлгөөнт блок ачаагаа $2T$ хүчээр татах ёстой, учир нь массгүй биед үйлчлэх тэнцүү үйлчлэгч хүч тэг. Иймээс блок хүчээр 2 дахин хожиж, шилжилтээр 2 дахин алдана.

:::example Хөдөлгөөнт блоктой Атвудын машин
**Бодлого.** Хөдөлгөөнгүй блокоор утас давжээ. Нэг үзүүрт нь $m_1 = 4.0$ kg ачаа, нөгөө үзүүрт нь хөнгөн хөдөлгөөнт P блок бий. P-ээр давсан хоёр дахь утсанд $m_2 = 3.0$ kg ба $m_3 = 1.0$ kg ачаа өлгөжээ. Бүх утас, блок идеал. Хурдатгалууд ба татах хүчнүүдийг ол.

**Холбоос.** Доош чиглэлийг эерэг, P-ийн гүнийг $x_P$ гэе. Эхний утас $x_1 + x_P = \text{const}$, хоёр дахь нь $(x_2 - x_P) + (x_3 - x_P) = \text{const}$ өгнө. $x_P$-г зайлуулж, хоёр удаа уламжлал авбал:

$$
2a_1 + a_2 + a_3 = 0. \tag{7}
$$

**Хүчнүүд.** Хоёр дахь утасны татах хүчийг $T$ гэе. P массгүй тул эхний утасны татах хүч $2T$. Тэгвэл

$$
m_1 a_1 = m_1 g - 2T, \quad m_2 a_2 = m_2 g - T, \quad m_3 a_3 = m_3 g - T.
$$

**Тоолох.** Үл мэдэгдэгч нь $a_1, a_2, a_3, T$. Хүчний гурван тэгшитгэл, нэг холбоос байна.

**Бодох.** Хурдатгал бүрийг $T$-ээр илэрхийлж (7)-д орлуулбал:

$$
T = \frac{4g}{\dfrac{4}{m_1} + \dfrac{1}{m_2} + \dfrac{1}{m_3}}.
$$

Тоо орлуулбал $T = 16.8$ N, $2T = 33.6$ N. Тэгээд

$$
a_1 = +1.4\ \text{m/s}^2, \quad a_2 = +4.2\ \text{m/s}^2, \quad a_3 = -7.0\ \text{m/s}^2.
$$

1 ба 2-р бие доошоо, 3-р бие дээшээ хурдатгана. (7)-г шалгавал: $2.8 + 4.2 - 7.0 = 0$.

**Гэнэтийн үр дүн.** $m_1 = m_2 + m_3$ атал систем тэнцвэрт байдаггүй. $m_2$, $m_3$ бие биетэйгээ харьцангуй хурдатгаж байхад хоёр дахь утас тэдний нийт хүндийн хүчнээс бага хүчийг дамжуулна: $2T = 33.6$ N нь $4.0g = 39.2$ N-оос бага.

**Хязгаар.** $m_2 = m_3 = m$, $m_1 = 2m$ бол томьёо $T = mg$ өгч, бүх хурдатгал тэг болно. Ийм байх ёстой.
:::

### Шаантагны холбоос

Бие өөрөө хөдөлж чадах шаантаг (wedge) дээгүүр гулсана. Налуу нь доороос нь зугтаж байгаа тул газраас харахад бие налуутай параллель хөдлөхгүй. Нөхцөл нь бие **гадаргуу дээрээ** үлдэх явдал.

Шаантагны өнцөг $\theta$, налуу нь баруун тийш уруудсан гэе. Биеийн координат $(x, y)$, $y$ дээшээ; $X$ нь $h$ өндөрт хэвээр байх налуугийн дээд ирмэгийн хэвтээ байрлал. Бие дараах шулуун дээр үлдэнэ:

$$
y = h - (x - X)\tan\theta.
$$

Хоёр удаа уламжлал авна. $a_x$ нь биеийн баруун тийшхи хурдатгал, $b_y$ нь доошхи хурдатгал ($b_y = -\ddot y$), $A$ нь шаантагны зүүн тийшхи хурдатгал ($A = -\ddot X$) байг. Тэгвэл

$$
b_y = (a_x + A)\tan\theta. \tag{8}
$$

Шаантагийг бэхэлбэл $A = 0$, $b_y/a_x = \tan\theta$: бие налуугийн дагуу хөдөлнө. $A > 0$ бол биеийн зам налуугаас **эгц** байна.

:::derivation Чөлөөт, үрэлтгүй шаантаг дээрх бие
Бие ба шаантагны хооронд, шаантаг ба шалны хооронд үрэлтгүй. Бие шүргэлцсэн хэвээр, шаантаг хөмрөхгүй гэж үзнэ. Биеийн масс $m$, шаантагных $M$.

Биед үйлчлэх шүргэлцлийн $N$ хүч налууд перпендикуляр, дээш ба баруун тийш чиглэнэ. Гуравдугаар хуулиар бие шаантагийг $N$ хүчээр доош ба зүүн тийш түлхэнэ.

Үл мэдэгдэгч: $a_x$, $b_y$, $A$, $N$. Тэгшитгэл: биеийн хэвтээ ба босоо, шаантагны хэвтээ тэгшитгэл, холбоос (8):

$$
\begin{aligned}
m a_x &= N\sin\theta,\\
m b_y &= mg - N\cos\theta,\\
M A &= N\sin\theta,\\
b_y &= (a_x + A)\tan\theta.
\end{aligned}
$$

$a_x = N\sin\theta/m$, $A = N\sin\theta/M$, $b_y = g - N\cos\theta/m$ утгуудыг сүүлийн мөрөнд орлуулна:

$$
g - \frac{N\cos\theta}{m} = N\sin\theta\left(\frac1m + \frac1M\right)\tan\theta.
$$

$m\cos\theta$-гаар үржүүлж, $\sin^2\theta + \cos^2\theta = 1$ ашиглавал:

$$
N = \frac{mMg\cos\theta}{M + m\sin^2\theta}. \tag{9}
$$

Эндээс

$$
A = \frac{mg\sin\theta\cos\theta}{M + m\sin^2\theta}, \qquad a_x = \frac{Mg\sin\theta\cos\theta}{M + m\sin^2\theta}, \qquad b_y = \frac{(M+m)g\sin^2\theta}{M + m\sin^2\theta}. \tag{10}
$$

Биеийн шаантагтай харьцангуй, налуугийн дагуух хурдатгал:

$$
a_{rel} = \frac{a_x + A}{\cos\theta} = \frac{(M+m)g\sin\theta}{M + m\sin^2\theta}. \tag{11}
$$

**Хязгаар $M \to \infty$.** $A \to 0$, $N \to mg\cos\theta$, $a_{rel} \to g\sin\theta$: хөдөлгөөнгүй налуу хавтгай.

**Хязгаар $M \to 0$.** $N \to 0$, $a_x \to 0$, $b_y \to g$: бие чөлөөтэй унана. Шаантаг $A \to g\cot\theta$ хурдатгалтай хэвээр, яг замаас зайлж амжих хэмжээгээр хөдөлнө. $N$ тэг рүү тэмүүлэвч $M$ ч мөн тэмүүлэх тул тэдний харьцаа төгсгөлөг үлдэнэ.
:::

Нэгж зөв: (10)-ийн бутархай бүр $g$ үржих нь массын харьцаа. Хөдөлдөг шаантагны хувьд $N$ нь $mg\cos\theta$-аас **бага** болохыг анзаар, учир нь гадаргуу биеэс ухарч байна.

:::example Үрэлтгүй шалан дээрх шаантаг ба бие
**Бодлого.** $M = 3.0$ kg масстай, $30^\circ$ өнцөгтэй шаантаг дээр $m = 1.0$ kg биеийг тавьж сулласан. Хаана ч үрэлтгүй. Хоёр хурдатгал, тэдний хоорондох тулгуурын хүч, шалнаас шаантагт үйлчлэх хүчийг ол.

**Бодолт.** Энд $M + m\sin^2\theta = 3.25$ kg. (9), (10)-аас:

$$
N = 7.8\ \text{N}, \quad A = 1.3\ \text{m/s}^2, \quad a_x = 3.9\ \text{m/s}^2, \quad b_y = 3.0\ \text{m/s}^2.
$$

Биеийн хурдатгалын хэмжээ $\sqrt{a_x^2 + b_y^2} = 4.9\ \text{m/s}^2$, чиглэл нь хэвтээгээс доош $38^\circ$, өөрөөр хэлбэл $30^\circ$ налуугаас эгц. Шаантагтай харьцангуй хурдатгал (11)-ээр $6.0\ \text{m/s}^2$.

**Шал.** Шаантаг босоо хурдатгалгүй тул $N_f = Mg + N\cos\theta = 36$ N.

**Шалгалт.** Хэвтээ чиглэлд $ma_x = 3.9$ N нь $MA = 3.9$ N-тэй тэнцэнэ. Шалны хүч нийт хүндийн хүч 39.2 N-оос 3.0 N-оор бага бөгөөд энэ нь $mb_y$-тэй тэнцүү: массын төв доошоо хурдатгаж байна.
:::

### Үл мэдэгдэгч ба тэгшитгэлийг тоолох

Алгебр эхлэхээс өмнө тоол. Бие бүр хөдөлж чадах эсвэл баригдсан чиглэл тус бүрд нэг тэгшитгэл өгнө. Утас, шүргэлцэл бүр үл мэдэгдэх хүч нэмнэ. Мөн утас, шүргэлцэл бүр холбоос нэмнэ. Тэгшитгэл үл мэдэгдэгчээс цөөн бол холбоос эсвэл гуравдугаар хуулийн харьцаа мартсан байна. Илүү байвал нэг тэгшитгэлийг өөр хэлбэрээр давхар бичсэн, эсвэл таамагласан хөдөлгөөн («гулсахгүй» гэх мэт) боломжгүй байж таарна.

## Инерциал бус тооллын систем

Заримдаа хөдөлгөөн зөвхөн хурдатгалтай биетээс харахад л энгийн байдаг. Хоёрдугаар хуульд залруулга хийвэл тэр системд ажиллаж болно.

:::derivation Хурдатгалын хувиргалтаас инерцийн хүч гаргах
S систем инерциал байг. S' систем эргэлгүйгээр хөдөлж, эх нь S системд $\vec R(t)$ байрлалтай. Хурд гэрлийнхээс хамаагүй бага тул хоёр системд хугацаа ба зай ижил гэж үзнэ. Бөөмийн хувьд

$$
\vec r = \vec r^{\,\prime} + \vec R.
$$

S' системийн тэнхлэгүүд эргэдэггүй тул байгуулагч тус бүрээр хоёр удаа уламжлал авна:

$$
\vec a = \vec a^{\,\prime} + \vec a_0, \tag{12}
$$

энд $\vec a_0 = \ddot{\vec R}$ нь S' системийн хурдатгал. S системд $\sum\vec F = m\vec a$ биелнэ. (12)-ыг орлуулаад $\vec a_0$-тай гишүүнийг зүүн тийш шилжүүлбэл:

$$
\sum \vec F - m\vec a_0 = m\vec a^{\,\prime}. \tag{13}
$$

S' дэх ажиглагч бие бүрд $-m\vec a_0$ **инерцийн хүч (pseudo-force)** нэмбэл хоёрдугаар хуулийг хэрэглэж болно.
:::

Инерцийн хүч бол харилцан үйлчлэл биш. Түүнийг ямар ч биет үйлчлээгүй, гуравдугаар хуулийн хосгүй, инерциал системд алга болдог. Тэр системийн хурдатгалын эсрэг чиглэж, яг хүндийн хүч шиг массд пропорционал байна.

### Хурдатгалтай машин дахь дүүжин

:::derivation Өлгөөтэй ачааны тэнцвэрийн өнцөг
$m$ масстай ачаа хэвтээ чиглэлд тогтмол $a$ хурдатгалтай машины таазнаас өлгөөтэй. Агаарын хөдөлгөөнийг тооцохгүй, хэлбэлзэл намжсан гэе. Машины системд ачаа гурван хүчний үйлчлэлээр тайван байна: утасны дагуух $T$ татах хүч, доош $mg$, хойш $ma$ инерцийн хүч. $\theta$ өнцгийг босоогоос хэмжвэл:

$$
T\cos\theta = mg, \qquad T\sin\theta = ma.
$$

Хуваавал

$$
\tan\theta = \frac{a}{g}, \qquad T = m\sqrt{g^2 + a^2}. \tag{14}
$$

Ачаа **хойшоо** хазайж өлгөгдөнө.
:::

$a \to 0$ үед утас босоо. $a \gg g$ үед хэвтээ рүү дөхнө, гэхдээ хэзээ ч хүрэхгүй, учир нь хүндийн хүчийг ямар нэг зүйл тэнцвэржүүлсээр байх ёстой. $a = 3.0\ \text{m/s}^2$ үед өнцөг $17^\circ$. Зорчигч үүнийг хурдатгал хэмжигч болгон ашиглаж болно. Газар дээрх ажиглагч мөн л ижил тэгшитгэл бичих боловч $T\sin\theta = ma$-г ачааг хурдатгаж буй хүч гэж уншина.

### Үр дүнгийн чөлөөт уналтын хурдатгал

Хүндийн хүч, инерцийн хүч хоёулаа $m$-д пропорционал тул нэгтгэж болно:

$$
\vec g_{eff} = \vec g - \vec a_0. \tag{15}
$$

Хурдатгалтай системийн дотор бүх зүйл хүндийн хурдатгал $\vec g_{eff}$ болсон мэт аашилна. Машинд «доош» чиглэл $\theta$ өнцгөөр хазайж, хэмжээ нь $\sqrt{g^2 + a^2} = 10.2\ \text{m/s}^2$ болно. Усны гадаргуу $\vec g_{eff}$-д перпендикуляр тогтоно. Дүүжингийн бага хэлбэлзлийн үе $2\pi\sqrt{L/g_{eff}}$ болно (дүүжингийн ердийн томьёонд $g$-г сольж авав). Дээш хурдатгалтай лифтэд $g_{eff} = g + a$; чөлөөт уналтад $g_{eff} = 0$.

Шаантагны бодлого сайн шалгуур болно. Шаантагны системд биед баруун тийш $mA$ хүч үйлчилнэ. Налууд перпендикуляр чиглэлд хурдатгалгүй тул $N = m(g\cos\theta - A\sin\theta)$. Үүнийг $MA = N\sin\theta$-тай хослуулбал (10)-ийн $A$ хоёр мөрөөр гарна.

:::check
Гелийтэй бөмбөлгийг хаалттай машины шалнаас утсаар уяжээ. Машин урагш хурдатгана. Бөмбөлөг аль зүгт хазайх вэ?
:::
:::answer
**Урагшаа.** Машины системд үр дүнгийн хүндийн хурдатгал доош ба хойш чиглэнэ. Машин доторх агаар арагшаа бага зэрэг шахагдаж, даралт ар талд их, урд талд бага болно. Архимедын хүч $\vec g_{eff}$-ийн эсрэг, өөрөөр хэлбэл дээш ба урагш үйлчилнэ. Бөмбөлөг шахан гаргасан агаараасаа хөнгөн тул Архимедын хүч давамгайлж, утас босоогоос $\tan\theta = a/g$ өнцгөөр урагш хазайна.
:::

### Эргэх тооллын систем

Тогтмол $\omega$ өнцөг хурдтай эргэх систем мөн инерциал бус. Утсанд уясан бөмбөг $r$ радиустай тойргоор эргэнэ гэе. Инерциал системд татах хүч төвд тэмүүлэх хурдатгал өгнө: $T = m\omega^2 r$. Эргэх системд бөмбөг тайван боловч татах хүч дотогш татсаар байна. Үүнийг тэнцвэржүүлэхийн тулд тэнхлэгээс гадагш чиглэсэн $m\omega^2 r$ **төвөөс зугтах хүч (centrifugal force)** нэмэх ёстой.

Үүнийг эргэх системд **тайван** байгаа биед хэрэглэ, жишээ нь эргэж буй цагираг дээр тэнцвэрт байгаа сувсанд. Эргэх системд хөдөлж буй биед бас **Кориолисын хүч (Coriolis force)** $-2m\,\vec\omega \times \vec v^{\,\prime}$ үйлчилнэ. Бид энд нэрийг нь дурдаад цааш дэлгэрүүлэхгүй. Инерциал системийн диаграмд төвөөс зугтах хүчийг хэзээ ч бүү зур.

## Олимпиадын арга техник

### Системээ ухаалгаар сонгох

«Бие» гэж юуг авахаа та өөрөө шийднэ.

:::derivation Дотоод хүчнүүд устдаг
Системийн бөөм бүрийн хувьд

$$
m_i \vec a_i = \vec F_i^{\,ext} + \sum_{j\ne i} \vec F_{j\to i}.
$$

Бүх $i$-ээр нийлбэрчилнэ. Дотоод хүчнүүд $\vec F_{j\to i} + \vec F_{i\to j}$ хосоороо орох бөгөөд (2)-оор хос бүр тэг. Иймд

$$
\sum_i m_i \vec a_i = \sum_i \vec F_i^{\,ext}. \tag{16}
$$
:::

Биес хамт хөдлөх албагүй. Шаантагны бодлогод бие ба шаантагны системд хэвтээ гадаад хүч байхгүй тул шууд $ma_x = MA$. Босоо чиглэлд $(M+m)g - N_f = m b_y$ тэгшитгэл $N$-г олохгүйгээр шалны хүчийг өгнө. Нэг хурдатгалтай **байдаг** биесийн хувьд, жишээ нь $F$ хүчээр түлхсэн, шүргэлцсэн хоёр биед, эхлээд бүхэл системийг авч $a = F/(m_1+m_2)$, дараа нь нэг биеийг тусгаарлаж шүргэлцлийн хүч $m_2 a$-г ол.

### Энерги ба боломжит ажил

Идеал холбоосын хүчнүүд (сунадаггүй утас, үрэлтгүй шүргэлцэл) системд **нийтдээ** тэг ажил хийнэ. Тус бүр нь нэг биед ажил хийж болох ч хэмжээнүүд нь харилцан устана. Тиймээс тэдгээрийг ихэвчлэн бүрмөсөн алгасаж болно.

:::derivation Хөдөлгөөнт блокийг энергиэр бодох
(6)-ийн системийг авъя: хөдөлгөөнт блок дээрх $m_1$ ачаа, чөлөөт үзүүрийн $m_2$ бие, блокууд массгүй, үрэлтгүй. $v$ нь ачааны доошхи хурд. Холбоосоор 2-р биеийн хурд $-2v$. Нийт энерги

$$
E = \tfrac12 m_1 v^2 + \tfrac12 m_2 (2v)^2 - m_1 g x_1 - m_2 g x_2,
$$

энд $x$-г доош хэмжсэн ба $x_2 = -2x_1 + \text{const}$. Энерги тогтмол тул $dE/dt = 0$:

$$
(m_1 + 4m_2)\, v\, a_1 - (m_1 - 2m_2)\, g\, v = 0.
$$

$v$-г хураавал:

$$
a_1 = \frac{(m_1 - 2m_2)\,g}{m_1 + 4m_2}. \tag{17}
$$

Татах хүчийг дан 2-р биеэс олно, $T = m_2(g - a_2) = m_2(g + 2a_1)$:

$$
T = \frac{3 m_1 m_2\, g}{m_1 + 4m_2}. \tag{18}
$$
:::

Нэг тэгшитгэл гурвыг орлолоо. $m_1 + 4m_2$ «эквивалент масс»-ыг анзаар: 2-р бие хоёр дахин хурдан хөдөлдөг тул дөрөв дахин тоологдоно.

**Тэнцвэрийн** бодлогод энэ санаа бүр богино. Холбоос зөвшөөрөх өчүүхэн шилжилт буюу **боломжит (виртуал) шилжилт** $\delta x$-г төсөөл. Тэнцвэрт үед гаднаас өгсөн хүчнүүдийн нийт ажил тэг. Энд $\delta x_2 = -2\delta x_1$ үед $m_1 g\,\delta x_1 + m_2 g\,\delta x_2 = 0$ тул $m_1 = 2m_2$. Татах хүч огт хэрэг болсонгүй. Гулсалтын үрэлттэй үед үрэлтийн ажлыг оруулаагүй бол энэ товч замыг бүү хэрэглэ.

### Хязгаарын тохиолдлоор шалгах

Эцсийн томьёонд итгэхээсээ өмнө үргэлж шалга.

| Хязгаар | Юу хүлээх вэ | Шалгалт |
| --- | --- | --- |
| $M \to \infty$ | хүнд бие хөдлөхгүй | (9)–(11) хөдөлгөөнгүй налууг өгнө |
| $\mu \to 0$ | үрэлтгүй үеийн үр дүн | (4) нь $g\sin\theta$ өгнө |
| $\theta \to 0$ | юу ч болохгүй | $A = a_x = b_y = 0$, $N = mg$ |
| (17)-д $m_1 \to 0$ | 2-р бие чөлөөтэй унана | $a_1 = -g/2$, иймд $a_2 = g$ ба $T = 0$ |
| (17)-д $m_2 \to 0$ | ачаа чөлөөтэй унана | $a_1 = g$ |

Мөн нэгж, тэмдэг, тэгш хэмийг шалга: ижил хоёр талын дугаарыг солиход хариу ч мөн солигдох ёстой. Эдгээр шалгалтын аль нэгэнд тэнцээгүй томьёо хичнээн цэгцтэй харагдсан ч буруу.

:::summary
- Инерциал системд хоёрдугаар хууль: $\boxed{\sum\vec F = m\vec a}$; гуравдугаар хуулийн хос хүч өөр өөр биед үйлчилнэ.
- Тайвны үрэлт $\boxed{f \le \mu_s N}$, гулсалтын үрэлт $\boxed{f = \mu_k N}$.
- Утас: тогтмол уртаас хоёр удаа уламжлал авна. Хөдөлгөөнт блок: $\boxed{2a_1 + a_2 = 0}$.
- Чөлөөт шаантаг: $\boxed{N = \dfrac{mMg\cos\theta}{M + m\sin^2\theta}}$, $\boxed{A = \dfrac{mg\sin\theta\cos\theta}{M + m\sin^2\theta}}$.
- Хурдатгалтай систем: $\boxed{-m\vec a_0}$ хүч нэм, эсвэл $\vec g_{eff} = \vec g - \vec a_0$ ашигла.
- Арга: тусгаарла, зур, хүчний тэгшитгэл бич, холбоосоо бич, тоол, бод, хязгаарыг шалга.
:::

## Нэмж унших
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 3 (Ньютоны хуулиуд, масс, анхны хэрэглээ).
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, section 4-6 (харьцангуй хөдөлгөөн).
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 5, sections 5-2 to 5-4 and 5-6 (татах хүч, тулгуурын хүч, үрэлт, тойргоор хөдлөх хөдөлгөөн, инерцийн хүч).

<!-- figures: 1) book on a table showing the forces on the book and both third-law partners; 2) free-body diagram of a block on an incline with N, mg and friction; 3) bicycle with the friction directions on both wheels; 4) fixed-plus-movable pulley system with x1 and x2 marked; 5) Atwood machine with movable pulley P and masses m1, m2, m3; 6) wedge and block with theta, h, X, N and the accelerations a_x, b_y, A, plus the steeper path of the block; 7) pendulum and helium balloon side by side in an accelerating car with g_eff -->
<!-- omitted: development of the Coriolis force (named only, as the brief asks); rotational dynamics of massive pulleys; rolling friction. A separate note on rotating frames is suggested. -->
