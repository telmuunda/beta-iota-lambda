---
topic: oscillations
order: 20
sim: pendulum
summary_en: Solve simple harmonic motion completely, find the frequency of any small oscillation by the energy method, and handle damping, driving, coupled oscillators and the pendulum at large amplitude.
summary_mn: Гармоник хэлбэлзлийг бүрэн бодож, аливаа бага хэлбэлзлийн давтамжийг энергийн аргаар олж, унтрах ба албадмал хэлбэлзэл, холбоост хэлбэлзэгч, их далайцтай дүүжинг тооцож сурна.
---

<!-- en -->
# Oscillations and the pendulum beyond small angles

Almost every system that sits in stable equilibrium oscillates when you nudge it. This is why one equation, $\ddot x = -\omega^2 x$, appears in mechanics, circuits, molecules and orbits. In this note we solve it completely, learn a fast method for finding $\omega$ in any system, and then drop the idealisations one at a time: large angles, friction, an external drive and a second oscillator. Olympiad problems very often hide an oscillator inside an unfamiliar setup, so the main skill here is to recognise it.

## Simple harmonic motion

A motion is **simple harmonic** (SHM) when the acceleration is proportional to the displacement from equilibrium and points back towards it:

$$
\ddot x = -\omega^2 x . \tag{1}
$$

For a mass $m$ on a spring of stiffness $k$, Newton's second law gives $m\ddot x = -kx$, so $\omega^2 = k/m$. We assume an ideal massless spring that obeys Hooke's law, and no friction. This fails if the spring is stretched too far or if drag matters over the time we watch.

:::derivation Solution of SHM and energy
**Step 1: a first integral.** Multiply (1) by $\dot x$. Both sides become total time derivatives, because $\dot x\ddot x = \frac{d}{dt}\left(\tfrac12\dot x^2\right)$ and $x\dot x = \frac{d}{dt}\left(\tfrac12 x^2\right)$. Hence

$$
\frac{d}{dt}\left(\tfrac12\dot x^2 + \tfrac12\omega^2x^2\right) = 0 .
$$

The bracket is constant. Call its value $\tfrac12\omega^2A^2$, where $A \ge 0$. Then

$$
\dot x^2 = \omega^2\left(A^2 - x^2\right).
$$

So $|x| \le A$, and the speed vanishes at $x = \pm A$.

**Step 2: separate variables.** Between two turning points the sign of $\dot x$ is fixed. Take the stretch where $\dot x < 0$:

$$
\frac{dx}{\sqrt{A^2 - x^2}} = -\omega\, dt .
$$

The integral of the left side is $-\arccos(x/A)$. Therefore $\arccos(x/A) = \omega t + \varphi$, where $\varphi$ is a constant, and

$$
x(t) = A\cos(\omega t + \varphi). \tag{2}
$$

Differentiating (2) twice shows that it satisfies (1) at all times, including the other half of the cycle.

**Step 3: fix the constants.** Let $x(0) = x_0$ and $\dot x(0) = v_0$. From (2), $x_0 = A\cos\varphi$ and $v_0 = -A\omega\sin\varphi$. So

$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}}, \qquad \cos\varphi = \frac{x_0}{A}, \qquad \sin\varphi = -\frac{v_0}{\omega A}. \tag{3}
$$

We need both the cosine and the sine to choose the correct quadrant of $\varphi$.

**Step 4: no other solutions exist.** Suppose two solutions have the same $x_0$ and $v_0$. Their difference $y$ also satisfies (1), because (1) is linear, and starts with $y = 0$, $\dot y = 0$. By step 1, $\dot y^2 + \omega^2y^2$ stays equal to zero. So $y = 0$ for all time.

**Step 5: energy.** For the spring, $K = \tfrac12 m\dot x^2$ and $U = \tfrac12 kx^2$. Using (2) and $k = m\omega^2$:

$$
K = \tfrac12 kA^2\sin^2(\omega t + \varphi), \qquad U = \tfrac12 kA^2\cos^2(\omega t + \varphi),
$$

$$
E = K + U = \tfrac12 kA^2 . \tag{4}
$$
:::

### What the symbols mean

- The **amplitude** $A$ is the largest displacement. It is set by how you start the motion.
- The **angular frequency** $\omega$ (rad/s) is set by the system alone.
- The **phase** is $\omega t + \varphi$. The constant $\varphi$ says where in the cycle we are at $t = 0$.
- The period is $T = 2\pi/\omega$ and the frequency is $f = 1/T$.

The period does not depend on $A$. A larger swing has farther to go, but the force is proportionally larger, so it goes faster by exactly the right amount.

The maximum speed is $\omega A$ (at the centre) and the maximum acceleration is $\omega^2A$ (at the ends). Since $\sin^2$ and $\cos^2$ both average to $\tfrac12$ over a period, the average kinetic and potential energies are equal, each $E/2$.

### The reference circle

Let a point move on a circle of radius $A$ with constant angular speed $\omega$. Its polar angle is $\omega t + \varphi$, so its horizontal coordinate is $A\cos(\omega t + \varphi)$. This is exactly (2). **SHM is the shadow of uniform circular motion.** The velocity and acceleration of the shadow are the projections of the circle's velocity ($\omega A$, along the tangent) and acceleration ($\omega^2 A$, towards the centre).

This turns questions about time into questions about angles. How long does it take to go from $x = 0$ to $x = A/2$? On the circle the point turns from $90^\circ$ to $60^\circ$, that is by $30^\circ$, so the time is $T/12$. Going from $A/2$ to $A$ takes $60^\circ$, or $T/6$: twice as long, because the motion is slow near the ends.

### Mass on a vertical spring

Hang the mass from the spring and measure $x$ downward from the spring's natural length. Now

$$
m\ddot x = mg - kx .
$$

At equilibrium $\ddot x = 0$, so the static stretch is $x_{\text{eq}} = mg/k$. Define $\xi = x - x_{\text{eq}}$. Then $\ddot\xi = \ddot x$ and $mg - kx = -k\xi$, so

$$
m\ddot\xi = -k\xi . \tag{5}
$$

This is the horizontal spring again. **A constant force shifts the equilibrium but does not change the frequency.** The energy shows why:

$$
U = \tfrac12 kx^2 - mgx = \tfrac12 k\xi^2 - \tfrac12 kx_{\text{eq}}^2 .
$$

Adding a linear term to a parabola moves its minimum but keeps its curvature. The last term is a constant and has no effect on the motion.

**Numbers.** Take $m = 0.50\ \text{kg}$ and $k = 200\ \text{N/m}$. Then $\omega = 20\ \text{rad/s}$, $T = 0.31\ \text{s}$ and $x_{\text{eq}} = 2.45\ \text{cm}$. With $A = 2.0\ \text{cm}$ the maximum speed is $0.40\ \text{m/s}$ and $E = 0.040\ \text{J}$.

Two useful extensions:

- Since $k/m = g/x_{\text{eq}}$, we get $\omega^2 = g/x_{\text{eq}}$. Measuring the static stretch alone predicts the period.
- A mass resting on (not attached to) a vertically oscillating spring platform loses contact if the downward acceleration would exceed $g$, that is if $\omega^2 A > g$, or $A > x_{\text{eq}}$ when $x_{\text{eq}}$ is computed for the whole oscillating mass.

If the spring has a mass $m_s$ that is not negligible, assume it stretches uniformly. A piece at fraction $s$ of its length then moves with speed $s\dot x$, and the spring's kinetic energy is $\int_0^1 \tfrac12 m_s (s\dot x)^2\, ds = \tfrac12 (m_s/3)\dot x^2$. So replace $m$ by $m + m_s/3$. This is a good approximation when $m_s$ is small compared with $m$.

:::check
Does the period of a mass on a vertical spring depend on $g$?
:::
:::answer
No. $T = 2\pi\sqrt{m/k}$. Gravity changes only the equilibrium stretch $mg/k$. The relation $\omega^2 = g/x_{\text{eq}}$ does not contradict this: if $g$ changes, $x_{\text{eq}}$ changes in the same proportion. On the Moon the mass hangs higher but oscillates with the same period. This holds while the spring stays in its linear range and does not go slack.
:::

## Small oscillations of any system

Most oscillators are not a block and a spring. Suppose a system's position is described by one coordinate $q$ (a length or an angle) and its energy can be written as

$$
E = \tfrac12 M(q)\,\dot q^2 + U(q). \tag{6}
$$

We assume there is no dissipation and that nothing in (6) depends explicitly on time. $M(q)$ is the **effective mass**. If $q$ is an angle, $M$ has the units of a moment of inertia.

:::derivation Energy method for small oscillations
Let $q_0$ be a minimum of $U$ and write $q = q_0 + \xi$ with $\xi$ small. Expand $U$ in a Taylor series:

$$
U(q) = U(q_0) + U'(q_0)\,\xi + \tfrac12 U''(q_0)\,\xi^2 + \dots
$$

At a minimum $U'(q_0) = 0$, so the linear term vanishes. For the kinetic term,

$$
\tfrac12 M(q)\dot q^2 = \tfrac12 M(q_0)\dot\xi^2 + \tfrac12 M'(q_0)\,\xi\,\dot\xi^2 + \dots
$$

The second term is a product of three small quantities. The terms we keep contain only two, so we drop it. Therefore

$$
E \approx U(q_0) + \tfrac12 M(q_0)\,\dot\xi^2 + \tfrac12 U''(q_0)\,\xi^2 .
$$

Energy is conserved, so $dE/dt = 0$:

$$
\dot\xi\left[M(q_0)\,\ddot\xi + U''(q_0)\,\xi\right] = 0 .
$$

This holds at all times, while $\dot\xi$ is zero only at isolated instants. So the bracket is zero:

$$
\ddot\xi = -\frac{U''(q_0)}{M(q_0)}\,\xi .
$$

This is (1) with

$$
\omega^2 = \frac{U''(q_0)}{M(q_0)} . \tag{7}
$$
:::

**The recipe.** (i) Choose one coordinate. (ii) Write the potential energy and find where $U' = 0$. (iii) Write the kinetic energy of **every** moving part in terms of $\dot q$ and read off $M$. (iv) Divide $U''$ by $M$.

**When it works.** We need $U''(q_0) > 0$. If $U'' < 0$, the equation becomes $\ddot\xi = +|U''/M|\,\xi$, whose solutions grow exponentially: the equilibrium is unstable. If $U'' = 0$, the first non-zero term is of higher order and the motion is not harmonic. For example, if $U = c\,\xi^4$, dimensional analysis gives $T \propto \sqrt{m/c}/A$, so the period depends strongly on the amplitude.

**Dimensional check.** $U''$ is energy divided by $q^2$ and $M$ is energy times time squared divided by $q^2$. The ratio is $1/\text{time}^2$, whatever $q$ is.

### Physical pendulum

A rigid body of mass $m$ swings about a fixed horizontal axis at distance $d$ from its centre of mass. Let $\theta$ be the angle from the vertical. We neglect friction at the pivot and air drag. The kinetic energy is $\tfrac12 I\dot\theta^2$, where by the parallel-axis theorem $I = I_{\text{cm}} + md^2$ (taken from [Rigid-body rotation](#/notes/rigid-body-rotation), where it belongs). The potential energy is $U = -mgd\cos\theta$. So $M = I$ and $U''(0) = mgd$:

$$
\omega^2 = \frac{mgd}{I_{\text{cm}} + md^2} . \tag{8}
$$

For a point mass on a light rod of length $\ell$ (the **simple pendulum**), $I_{\text{cm}} = 0$ and $d = \ell$, so $\omega^2 = g/\ell$.

A simple pendulum with the same period has length $L_{\text{eq}} = I/(md)$. Writing $I_{\text{cm}} = m r_g^2$, where $r_g$ is the radius of gyration,

$$
L_{\text{eq}} = d + \frac{r_g^2}{d} .
$$

$L_{\text{eq}}$ is large both for $d \to 0$ (almost no restoring torque) and for large $d$. Since $d + r_g^2/d \ge 2r_g$, with equality at $d = r_g$, the shortest period occurs when the pivot is one radius of gyration from the centre.

**Numbers.** A uniform rod of length $1.0\ \text{m}$ has $r_g^2 = (1.0\ \text{m})^2/12$. Pivoted at one end ($d = 0.50\ \text{m}$), $L_{\text{eq}} = 0.67\ \text{m}$ and $T = 1.64\ \text{s}$. The fastest pivot is at $d = 0.29\ \text{m}$, giving $T = 1.52\ \text{s}$. Now try [the rod pivot problem](#/problems/p05-rod-pivot).

:::example Liquid in a U-tube
**Problem.** A U-tube of uniform cross-section $S$ holds a liquid column of total length $L = 0.60\ \text{m}$. The liquid is pushed down on one side and released. Find the period.

**Assumptions.** No viscosity or surface tension. The liquid is incompressible, so all of it moves with the same speed. Both free surfaces stay in the straight vertical arms.

**Coordinate.** Let $x$ be the rise of the level in one arm. The other level falls by $x$.

**Kinetic energy.** The whole mass $\rho S L$ moves with speed $\dot x$:

$$
K = \tfrac12 \rho S L\,\dot x^2, \qquad M = \rho S L .
$$

**Potential energy.** Compared with equilibrium, it is as if a piece of liquid of length $x$ was taken from one arm and put on top of the other. Its mass is $\rho S x$ and its centre has risen by $x$:

$$
U = \rho S g x^2, \qquad U'' = 2\rho S g .
$$

**Frequency.** From (7),

$$
\omega^2 = \frac{2g}{L}, \qquad T = 2\pi\sqrt{\frac{L}{2g}} .
$$

**Numbers.** $T = 2\pi\sqrt{0.60/19.6}\ \text{s} = 1.10\ \text{s}$.

**Check.** Density and cross-section cancel, just as mass cancels for a pendulum. The period equals that of a simple pendulum of length $L/2$.

**Variation.** If the arms make angles $\alpha$ and $\beta$ with the horizontal, a displacement $s$ along the tube raises one level by $s\sin\alpha$ and lowers the other by $s\sin\beta$. The same method gives $\omega^2 = g(\sin\alpha + \sin\beta)/L$.
:::

### Floating cylinder

An upright cylinder of mass $m$ and cross-section $S$ floats in a liquid of density $\rho$, with depth $h$ under the surface. Floating means $mg = \rho S h g$, so $m = \rho S h$. Push it down by $x$. The buoyant force grows by $\rho g S x$, which acts as a spring with $k = \rho g S$. Hence $U = \tfrac12 \rho g S x^2$ plus a constant, and

$$
\omega^2 = \frac{\rho g S}{m} = \frac{g}{h} . \tag{9}
$$

**Assumptions.** The container is wide (the water level does not change), the cylinder stays upright and partly submerged, and we ignore drag, waves and the kinetic energy of the water. The last one is the weakest: water must move out of the way, which adds effective mass, so a real period is somewhat longer.

**Numbers.** A wooden cylinder of height $0.20\ \text{m}$ and density $600\ \text{kg/m}^3$ in water floats with $h = 0.12\ \text{m}$. The ideal period is $T = 2\pi\sqrt{h/g} = 0.70\ \text{s}$.

:::example Bead on a rotating hoop: when the bottom stops being stable
**Problem.** A bead slides without friction on a circular hoop of radius $R$. The hoop rotates about its vertical diameter with constant angular speed $\Omega$. Find the equilibrium positions, their stability and the small-oscillation frequencies.

**Coordinate and forces.** Let $\theta$ be the angle of the bead from the lowest point. Work in the frame rotating with the hoop. Besides gravity and the normal force there is a centrifugal force $m\Omega^2 R\sin\theta$, directed horizontally away from the axis. The Coriolis force is perpendicular to the plane of the hoop, so it is balanced by the hoop and does not act along it. Along the hoop:

$$
mR\ddot\theta = -mg\sin\theta + m\Omega^2R\sin\theta\cos\theta .
$$

**Effective potential.** Multiply by $R$. The right side equals $-dU/d\theta$ with

$$
U(\theta) = -mgR\cos\theta - \tfrac12 m\Omega^2R^2\sin^2\theta, \qquad M = mR^2 .
$$

Note that the ordinary energy $K + mgy$ is **not** conserved here, because the motor does work. The rotating-frame energy $\tfrac12 mR^2\dot\theta^2 + U$ is conserved.

**Equilibria.** Let $\Omega_c^2 = g/R$. Then

$$
U'(\theta) = mR^2\sin\theta\left(\Omega_c^2 - \Omega^2\cos\theta\right) = 0 .
$$

So either $\sin\theta = 0$ (bottom or top), or $\cos\theta_0 = \Omega_c^2/\Omega^2$, which is possible only if $\Omega > \Omega_c$.

**Stability.** Differentiate again:

$$
U''(\theta) = mR^2\left(\Omega_c^2\cos\theta - \Omega^2\cos 2\theta\right).
$$

At the bottom, $U''(0) = mR^2(\Omega_c^2 - \Omega^2)$. So the bottom is stable for $\Omega < \Omega_c$ with

$$
\omega^2 = \Omega_c^2 - \Omega^2, \tag{10}
$$

and unstable for $\Omega > \Omega_c$. At the top, $U'' = -mR^2(\Omega_c^2 + \Omega^2) < 0$: always unstable.

At the side positions $\pm\theta_0$, use $\cos 2\theta_0 = 2\cos^2\theta_0 - 1$ and $\Omega_c^2 = \Omega^2\cos\theta_0$:

$$
U''(\theta_0) = mR^2\Omega^2\sin^2\theta_0 > 0, \qquad \omega = \Omega\sin\theta_0 . \tag{11}
$$

**The critical speed.** At $\Omega = \Omega_c$ we have $U'' = 0$. Expanding, $U = \text{const} + mgR\,\theta^4/8 + \dots$, so the bottom is still stable, but the oscillation is not harmonic.

**Numbers.** For $R = 0.10\ \text{m}$, $\Omega_c = 9.9\ \text{rad/s}$ (about $1.6$ turns per second). At $\Omega = 7.0\ \text{rad/s}$ the bead oscillates about the bottom with $\omega = 7.0\ \text{rad/s}$. At $\Omega = 14\ \text{rad/s}$ the bead settles at $\theta_0 = 60^\circ$ and oscillates there with $\omega = 12\ \text{rad/s}$.

**The idea to remember.** As $\Omega$ passes $\Omega_c$, one stable point splits into two. This is called a **bifurcation**.
:::

:::pitfall
**Using $\omega^2 = k/m$ when the "spring" and "mass" are not obvious.** In the U-tube, the "mass" is all of the liquid, but the restoring force comes only from the height difference $2x$. In a rolling or rotating system, the "mass" must include rotational kinetic energy. For example, a solid cylinder of mass $m$ that rolls without slipping on a horizontal surface, attached at its axle to a spring, has $K = \tfrac12 m\dot x^2 + \tfrac12 I(\dot x/R)^2 = \tfrac34 m\dot x^2$. So $M = \tfrac32 m$ and $\omega^2 = 2k/(3m)$, not $k/m$. **Always write the energy first**, then read $M$ and $U''$ from it.
:::

## The pendulum beyond small angles

A point mass on a light rod of length $\ell$ obeys, exactly,

$$
\ddot\theta = -\omega_0^2\sin\theta, \qquad \omega_0^2 = \frac{g}{\ell} . \tag{12}
$$

We neglect air resistance, pivot friction and the mass of the rod. We use a rod, not a string, so that large angles cause no slack. For small $\theta$, $\sin\theta\approx\theta$ and the motion is simple harmonic with $T_0 = 2\pi\sqrt{\ell/g}$, independent of amplitude. This independence, called **isochronism**, is only approximate. The restoring force $\sin\theta$ is weaker than $\theta$, so large swings take longer.

:::derivation The period integral
**Step 1: energy.** Release the pendulum from rest at angle $\theta_0$. The height of the bob above the pivot is $-\ell\cos\theta$, so

$$
\tfrac12 m\ell^2\dot\theta^2 = mg\ell\left(\cos\theta - \cos\theta_0\right),
$$

$$
|\dot\theta| = \omega_0\sqrt{2\left(\cos\theta - \cos\theta_0\right)} .
$$

**Step 2: separate variables.** The motion is symmetric: the fall from $\theta_0$ to $0$ takes a quarter period. Since $dt = d\theta/|\dot\theta|$,

$$
T = \frac{4}{\omega_0}\int_0^{\theta_0}\frac{d\theta}{\sqrt{2\left(\cos\theta - \cos\theta_0\right)}} . \tag{13}
$$

The integrand becomes infinite at $\theta_0$, where the speed is zero. It grows only like $1/\sqrt{\theta_0 - \theta}$, so the integral is finite.

**Step 3: half angles.** Use $\cos\theta = 1 - 2\sin^2(\theta/2)$ and set $k = \sin(\theta_0/2)$:

$$
\cos\theta - \cos\theta_0 = 2\left(k^2 - \sin^2\frac{\theta}{2}\right),
$$

$$
T = \frac{2}{\omega_0}\int_0^{\theta_0}\frac{d\theta}{\sqrt{k^2 - \sin^2(\theta/2)}} .
$$

**Step 4: a substitution that removes the singularity.** Let $\sin(\theta/2) = k\sin\varphi$. As $\theta$ goes from $0$ to $\theta_0$, $\varphi$ goes from $0$ to $\pi/2$. Differentiating, $\tfrac12\cos(\theta/2)\,d\theta = k\cos\varphi\,d\varphi$, so

$$
d\theta = \frac{2k\cos\varphi\,d\varphi}{\sqrt{1 - k^2\sin^2\varphi}} .
$$

The square root in the denominator of the integral equals $k\cos\varphi$. It cancels, leaving

$$
T = \frac{4}{\omega_0}K(k), \qquad K(k) = \int_0^{\pi/2}\frac{d\varphi}{\sqrt{1 - k^2\sin^2\varphi}} . \tag{14}
$$

$K(k)$ is the **complete elliptic integral of the first kind**. It has no expression in elementary functions (a theorem we take as known; its proof is far beyond this level). Since $T_0 = 2\pi/\omega_0$,

$$
\frac{T}{T_0} = \frac{2}{\pi}K(k).
$$
:::

:::derivation The series for the period
**Step 1: expand the integrand.** For $0 \le u < 1$ the binomial series is

$$
(1-u)^{-1/2} = 1 + \tfrac12 u + \tfrac38 u^2 + \dots
$$

Put $u = k^2\sin^2\varphi$.

**Step 2: integrate term by term.** This is allowed because the series converges uniformly for $k < 1$. We need two averages over $0 \le \varphi \le \pi/2$. From $\sin^2\varphi = (1 - \cos2\varphi)/2$ the average of $\sin^2\varphi$ is $1/2$. From $\sin^4\varphi = (3 - 4\cos2\varphi + \cos4\varphi)/8$ the average of $\sin^4\varphi$ is $3/8$. The cosines integrate to zero. Therefore

$$
\frac{T}{T_0} = 1 + \frac14 k^2 + \frac{9}{64}k^4 + \dots
$$

**Step 3: express $k$ through $\theta_0$.** With $\sin x = x - x^3/6 + \dots$,

$$
k = \frac{\theta_0}{2} - \frac{\theta_0^3}{48} + \dots, \qquad k^2 = \frac{\theta_0^2}{4} - \frac{\theta_0^4}{48} + \dots, \qquad k^4 = \frac{\theta_0^4}{16} + \dots
$$

**Step 4: collect terms.** The $\theta_0^4$ coefficient is $-\tfrac{1}{192} + \tfrac{9}{1024} = \tfrac{11}{3072}$. So

$$
\frac{T}{T_0} = 1 + \frac{\theta_0^2}{16} + \frac{11\,\theta_0^4}{3072} + \dots \tag{15}
$$

Here $\theta_0$ is in **radians**.
:::

The table compares (15), cut after the $\theta_0^2$ term, with the exact value.

| $\theta_0$ | $1 + \theta_0^2/16$ | exact $T/T_0$ |
| --- | --- | --- |
| $5^\circ$ | $1.0005$ | $1.0005$ |
| $10^\circ$ | $1.0019$ | $1.0019$ |
| $30^\circ$ | $1.017$ | $1.017$ |
| $60^\circ$ | $1.069$ | $1.073$ |
| $90^\circ$ | $1.154$ | $1.180$ |
| $150^\circ$ | $1.43$ | $1.76$ |

The correction is $0.2\%$ at $10^\circ$, $7\%$ at $60^\circ$ and $18\%$ at $90^\circ$.

**The limit $\theta_0 \to 180^\circ$.** The period grows without bound. Near the top the pendulum is near an unstable equilibrium. It creeps away exponentially slowly at first, and the closer it starts to the top, the longer it waits.

### Computing it without tables: the AGM

Take two positive numbers and repeatedly replace $(a, b)$ by $\left(\tfrac{a+b}{2}, \sqrt{ab}\right)$. The two numbers approach a common limit, the **arithmetic–geometric mean** $\operatorname{AGM}(a,b)$. Gauss found its connection with $K$.

:::derivation Why the AGM gives the period
Define

$$
I(a,b) = \int_0^{\pi/2}\frac{d\varphi}{\sqrt{a^2\cos^2\varphi + b^2\sin^2\varphi}} .
$$

The substitution $t = b\tan\varphi$ turns this into

$$
I(a,b) = \int_0^{\infty}\frac{dt}{\sqrt{(t^2+a^2)(t^2+b^2)}} .
$$

Let $a_1 = (a+b)/2$ and $b_1 = \sqrt{ab}$. In $I(a_1,b_1)$, call the integration variable $u$ and set $u = \tfrac12(t - ab/t)$. As $t$ runs from $0$ to $\infty$, $u$ runs from $-\infty$ to $\infty$. Direct algebra gives

$$
du = \frac{t^2+ab}{2t^2}dt, \qquad u^2 + b_1^2 = \frac{(t^2+ab)^2}{4t^2}, \qquad u^2 + a_1^2 = \frac{(t^2+a^2)(t^2+b^2)}{4t^2},
$$

so that

$$
\frac{du}{\sqrt{(u^2+a_1^2)(u^2+b_1^2)}} = \frac{2\,dt}{\sqrt{(t^2+a^2)(t^2+b^2)}} .
$$

Integrate both sides. The left integrand is even in $u$, so the left side is $2I(a_1,b_1)$ and the right side is $2I(a,b)$. Hence $I(a,b) = I(a_1,b_1)$: **one AGM step does not change the integral.** Repeat until both numbers equal $\mu = \operatorname{AGM}(a,b)$. Then $I(\mu,\mu) = \pi/(2\mu)$.

Finally, $K(k) = I(1, \sqrt{1-k^2})$ and $\sqrt{1-k^2} = \cos(\theta_0/2)$. Therefore

$$
\frac{T}{T_0} = \frac{1}{\operatorname{AGM}\!\left(1, \cos\frac{\theta_0}{2}\right)} . \tag{16}
$$
:::

The AGM converges extremely fast. For $\theta_0 = 90^\circ$:

$$
(1,\ 0.7071) \to (0.8536,\ 0.8409) \to (0.8472,\ 0.8472),
$$

so $T/T_0 \approx 1.1803$ after two steps on a calculator. Try [the 90° pendulum problem](#/problems/p04-pendulum-90) and change the amplitude in [the pendulum simulation](#/lab/pendulum).

**A clock.** Over one day, amplitude $5^\circ$ instead of $4^\circ$ changes the period by the fraction $(\theta_{5}^2 - \theta_{4}^2)/16 = 1.7\times10^{-4}$, where the angles are in radians. Multiplied by $86400\ \text{s}$ this is about $15\ \text{s}$ per day. This is why a pendulum clock must keep its amplitude constant.

:::check
Does a clock pendulum run fast or slow when the amplitude grows?
:::
:::answer
Slow. By (15) the period increases with amplitude, so the clock makes fewer ticks per day than it should.
:::

## Damped oscillations

Real oscillations die out. The simplest model is a drag force proportional to velocity, $F = -b\dot x$. This suits slow motion in a viscous fluid and eddy-current braking. It does **not** describe dry friction (constant magnitude) or fast motion in air (roughly $\propto v^2$). Newton's law $m\ddot x = -kx - b\dot x$ becomes

$$
\ddot x + 2\beta\dot x + \omega_0^2 x = 0, \qquad \beta = \frac{b}{2m}, \quad \omega_0^2 = \frac{k}{m}. \tag{17}
$$

:::derivation Damped solutions
**The trick.** We expect decay, so write $x(t) = e^{-\beta t}u(t)$. Then

$$
\dot x = e^{-\beta t}(\dot u - \beta u), \qquad \ddot x = e^{-\beta t}(\ddot u - 2\beta\dot u + \beta^2 u).
$$

Substitute into (17) and cancel $e^{-\beta t}$, which is never zero. The $\dot u$ terms cancel:

$$
\ddot u + (\omega_0^2 - \beta^2)\,u = 0 .
$$

There are three cases.

**Underdamped, $\beta < \omega_0$.** This is SHM for $u$ with frequency $\omega_1 = \sqrt{\omega_0^2 - \beta^2}$:

$$
x = A e^{-\beta t}\cos(\omega_1 t + \varphi). \tag{18}
$$

**Critically damped, $\beta = \omega_0$.** Now $\ddot u = 0$, so $u = C_1 + C_2 t$:

$$
x = (C_1 + C_2 t)\,e^{-\beta t}. \tag{19}
$$

**Overdamped, $\beta > \omega_0$.** Let $\gamma = \sqrt{\beta^2 - \omega_0^2}$. Then $\ddot u = \gamma^2 u$, solved by $e^{\pm\gamma t}$:

$$
x = C_1 e^{-(\beta-\gamma)t} + C_2 e^{-(\beta+\gamma)t}. \tag{20}
$$

In each case the two constants are fixed by $x(0)$ and $\dot x(0)$.
:::

| Case | Condition | Behaviour |
| --- | --- | --- |
| under | $\beta < \omega_0$ | oscillates inside a shrinking envelope |
| critical | $\beta = \omega_0$ | no oscillation, fastest return |
| over | $\beta > \omega_0$ | no oscillation, slow creep |

Why is heavy damping slow? In (20) the longer-lived term decays at rate $\beta - \gamma$. For $\beta \gg \omega_0$ this is about $\omega_0^2/(2\beta)$, which **decreases** as damping grows. So door closers and measuring needles are designed near critical damping.

Note also that $\omega_1 < \omega_0$: drag slows the oscillation. For weak damping the shift is tiny, $\omega_1 \approx \omega_0(1 - \beta^2/2\omega_0^2)$.

### Energy and the quality factor

The energy $E = \tfrac12 m\dot x^2 + \tfrac12 kx^2$ changes at the rate

$$
\frac{dE}{dt} = \dot x\,(m\ddot x + kx) = -b\dot x^2 \le 0 .
$$

For weak damping ($\beta \ll \omega_0$), the amplitude hardly changes during one cycle. Then the average of $\tfrac12 m\dot x^2$ is $E/2$, as in SHM, so the average of $\dot x^2$ is $E/m$. Hence $dE/dt \approx -2\beta E$ and

$$
E(t) \approx E_0\,e^{-2\beta t}.
$$

Energy decays twice as fast (in the exponent) as amplitude, because $E \propto A^2$.

The **quality factor** is defined as

$$
Q = \frac{\omega_0}{2\beta}. \tag{21}
$$

It is dimensionless. The energy lost in one period $T \approx 2\pi/\omega_0$ is $\Delta E \approx 2\beta E T$, so $Q \approx 2\pi E/\Delta E$. The amplitude falls by a factor $e$ in the time $1/\beta$, which contains $Q/\pi$ oscillations. Critical damping is $Q = \tfrac12$.

**Numbers.** A $1.0\ \text{m}$ pendulum whose amplitude halves in $100\ \text{s}$ has $\beta = \ln 2/(100\ \text{s}) = 6.9\times10^{-3}\ \text{s}^{-1}$ and $Q \approx 230$. The frequency shift $\omega_1/\omega_0 - 1 \approx -1/(8Q^2)$ is only a few parts in a million. For this pendulum, the large-angle correction is far more important than the damping correction.

## Driven oscillations and resonance

Now push the damped oscillator with a force $F_0\cos\omega t$. Here $\omega$ is chosen by us; it need not equal $\omega_0$. With $f_0 = F_0/m$,

$$
\ddot x + 2\beta\dot x + \omega_0^2 x = f_0\cos\omega t . \tag{22}
$$

The equation is linear. If $x_p$ is one solution, the general solution is $x_p$ plus a solution of (17). The latter, the **transient**, dies as $e^{-\beta t}$ or similarly. What remains is the **steady state**.

:::derivation Steady-state amplitude and phase
Try a motion at the driving frequency that lags behind the force by an angle $\delta$:

$$
x = A\cos(\omega t - \delta).
$$

Let $\psi = \omega t - \delta$. The left side of (22) is

$$
A(\omega_0^2 - \omega^2)\cos\psi - 2\beta\omega A\sin\psi .
$$

The right side is

$$
f_0\cos(\psi + \delta) = f_0\cos\delta\cos\psi - f_0\sin\delta\sin\psi .
$$

The two sides agree at all times only if the coefficients of $\cos\psi$ and $\sin\psi$ agree separately:

$$
A(\omega_0^2 - \omega^2) = f_0\cos\delta, \qquad 2\beta\omega A = f_0\sin\delta .
$$

Square and add to remove $\delta$. Divide to remove $A$:

$$
A(\omega) = \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + 4\beta^2\omega^2}}, \tag{23}
$$

$$
\tan\delta = \frac{2\beta\omega}{\omega_0^2 - \omega^2}, \qquad 0 \le \delta \le \pi . \tag{24}
$$

The range of $\delta$ follows from $\sin\delta \ge 0$.
:::

| Driving frequency | Amplitude | Phase lag | What resists the force |
| --- | --- | --- | --- |
| $\omega \ll \omega_0$ | $F_0/k$ | $0$ | the spring |
| $\omega = \omega_0$ | $QF_0/k$ | $\pi/2$ | the damping |
| $\omega \gg \omega_0$ | $F_0/(m\omega^2)$ | $\pi$ | inertia |

**Where is the peak?** Minimise the quantity under the root in (23) with respect to $z = \omega^2$: $-2(\omega_0^2 - z) + 4\beta^2 = 0$. So

$$
\omega_{\text{peak}} = \sqrt{\omega_0^2 - 2\beta^2}, \qquad A_{\max} = \frac{f_0}{2\beta\sqrt{\omega_0^2 - \beta^2}} .
$$

A peak exists only if $\beta < \omega_0/\sqrt2$. For weak damping it is very close to $\omega_0$.

:::derivation Power absorbed and width of the resonance
The driving power is $P = F_0\cos\omega t\cdot\dot x$ with $\dot x = -\omega A\sin(\omega t - \delta)$. The average of $\cos\omega t\,\sin(\omega t - \delta)$ over a period is $-\tfrac12\sin\delta$. So $\bar P = \tfrac12 F_0\omega A\sin\delta$. Using $\sin\delta = 2\beta\omega A/f_0$ and (23):

$$
\bar P(\omega) = m\beta\omega^2A^2 = \frac{m\beta f_0^2\,\omega^2}{(\omega_0^2 - \omega^2)^2 + 4\beta^2\omega^2} . \tag{25}
$$

Divide top and bottom by $\omega^2$. The denominator becomes $(\omega_0^2/\omega - \omega)^2 + 4\beta^2$. It is smallest exactly at $\omega = \omega_0$, where $\bar P_{\max} = mf_0^2/(4\beta)$.

The power is half the maximum when the two terms in the denominator are equal:

$$
\omega_0^2 - \omega^2 = \pm 2\beta\omega .
$$

The positive roots are $\omega_{\pm} = \sqrt{\omega_0^2 + \beta^2} \pm \beta$. Their difference is exactly

$$
\Delta\omega = \omega_+ - \omega_- = 2\beta, \qquad Q = \frac{\omega_0}{\Delta\omega} . \tag{26}
$$
:::

So **the width of the resonance is proportional to the damping**. Weak damping gives a tall, narrow peak. The same $Q$ measures how long free oscillations last, how much the response is magnified and how sharp the tuning is.

**Numbers.** Let $m = 0.20\ \text{kg}$, $k = 20\ \text{N/m}$, $b = 0.080\ \text{kg/s}$ and $F_0 = 0.10\ \text{N}$. Then $\omega_0 = 10\ \text{rad/s}$, $\beta = 0.20\ \text{s}^{-1}$ and $Q = 25$. A static force would stretch the spring by $5.0\ \text{mm}$. At resonance the amplitude is $12.5\ \text{cm}$, the width is $0.40\ \text{rad/s}$ and the mean power is $63\ \text{mW}$.

The resonance curve for $Q = 25$:

| $\omega/\omega_0$ | $0.5$ | $0.9$ | $0.98$ | $1$ | $1.02$ | $1.1$ | $2$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $A/(F_0/k)$ | $1.33$ | $5.17$ | $17.9$ | $25$ | $17.4$ | $4.66$ | $0.33$ |

**Build-up time.** The transient decays in a time of order $1/\beta$ (here $5\ \text{s}$). A sharp resonance needs a long time to develop. The same mathematics describes an $LRC$ circuit, with charge in place of $x$.

:::check
At resonance, what is the phase between the driving force and the displacement?
:::
:::answer
At $\omega = \omega_0$ the displacement lags the force by $\pi/2$. The velocity is then in phase with the force, so the force feeds in energy during the whole cycle. At the slightly lower frequency $\omega_{\text{peak}}$, where the amplitude is largest, the lag is a little less than $\pi/2$.
:::

## Coupled oscillators (preview)

Take two identical simple pendulums (length $\ell$, mass $m$) and join the bobs by a light spring of stiffness $\kappa$. The spring has its natural length when both hang vertically. Let $x_1$ and $x_2$ be the small horizontal displacements. We neglect damping and the vertical motion of the bobs.

:::derivation Normal modes of two coupled pendulums
Each bob feels gravity, $-(mg/\ell)x$, and the spring, whose extension is $x_2 - x_1$:

$$
\begin{aligned}
m\ddot x_1 &= -\frac{mg}{\ell}x_1 + \kappa(x_2 - x_1), \\
m\ddot x_2 &= -\frac{mg}{\ell}x_2 - \kappa(x_2 - x_1).
\end{aligned} \tag{27}
$$

Each equation contains both unknowns. The system is symmetric under swapping the pendulums, which suggests using the sum and the difference:

$$
q_+ = x_1 + x_2, \qquad q_- = x_1 - x_2 .
$$

Adding and subtracting equations (27) gives two **independent** oscillators:

$$
\ddot q_+ = -\omega_1^2 q_+, \qquad \ddot q_- = -\omega_2^2 q_- ,
$$

with

$$
\omega_1^2 = \frac{g}{\ell}, \qquad \omega_2^2 = \frac{g}{\ell} + \frac{2\kappa}{m} . \tag{28}
$$
:::

A **normal mode** is a motion in which all parts oscillate with one frequency.

- **In phase** ($x_1 = x_2$): the spring never stretches, so the frequency is that of a single pendulum.
- **Out of phase** ($x_1 = -x_2$): the spring changes length by twice each displacement, so there is a stronger restoring force and $\omega_2 > \omega_1$.

Any motion of the system is a sum of the two modes.

:::derivation Beats and energy transfer
Pull the first bob to $x_1 = a$, hold the second at $x_2 = 0$, and release both from rest. Then $q_+ = a\cos\omega_1 t$ and $q_- = a\cos\omega_2 t$. Since $x_1 = (q_+ + q_-)/2$ and $x_2 = (q_+ - q_-)/2$, the sum-to-product formulas give

$$
\begin{aligned}
x_1 &= a\cos\left(\frac{\Delta\omega}{2}t\right)\cos\bar\omega t, \\
x_2 &= a\sin\left(\frac{\Delta\omega}{2}t\right)\sin\bar\omega t,
\end{aligned} \tag{29}
$$

where $\bar\omega = (\omega_1+\omega_2)/2$ and $\Delta\omega = \omega_2 - \omega_1$.
:::

If the coupling is weak, $\Delta\omega \ll \bar\omega$. Each bob then oscillates quickly at $\bar\omega$ inside a slowly varying envelope: these are **beats**. At $t = \pi/\Delta\omega$ the first pendulum stops and the second has the full amplitude. The energy goes back and forth with period $2\pi/\Delta\omega$.

**Numbers.** For $\ell = 1.0\ \text{m}$, $m = 0.50\ \text{kg}$ and $\kappa = 0.50\ \text{N/m}$: $\omega_1 = 3.13\ \text{rad/s}$ and $\omega_2 = 3.44\ \text{rad/s}$. The energy moves completely to the second pendulum in $10\ \text{s}$, about five swings.

**Olympiad technique.** In a symmetric system, guess the modes from the symmetry before writing any equations. Then each mode is a one-coordinate problem and (7) applies. In general, $N$ coordinates give $N$ normal modes.

:::summary
- SHM: $\boxed{\ddot x = -\omega^2x \Rightarrow x = A\cos(\omega t+\varphi)}$, and for a spring $E = \tfrac12 kA^2$.
- Any small oscillation: $\boxed{\omega^2 = U''(q_0)/M(q_0)}$.
- Physical pendulum: $\boxed{\omega^2 = mgd/(I_{\text{cm}}+md^2)}$.
- Large amplitude: $\boxed{T/T_0 = 1/\operatorname{AGM}(1,\cos(\theta_0/2)) \approx 1+\theta_0^2/16}$.
- Underdamped: $\boxed{x = Ae^{-\beta t}\cos(\omega_1t+\varphi)}$, $\omega_1^2 = \omega_0^2-\beta^2$, $Q = \omega_0/2\beta$.
- Driven: $\boxed{A = f_0/\sqrt{(\omega_0^2-\omega^2)^2+4\beta^2\omega^2}}$, half-power width $2\beta$.
- Coupled pendulums: $\boxed{\omega_1^2 = g/\ell, \quad \omega_2^2 = g/\ell+2\kappa/m}$.
:::

## Further reading

- Resnick, Halliday and Krane, *Physics*, Volume 1, chapter 17, sections 17-1 to 17-8 (simple harmonic motion, pendulums, reference circle, damping, forced oscillations; many exercises).
- Resnick, Halliday and Krane, *Physics*, Volume 1, chapter 15, section 15-4 (Archimedes' principle, used for the floating cylinder).
- Resnick, Halliday and Krane, *Physics*, Volume 2, chapter 36, section 36-7 (damped and forced oscillations in electric circuits).

<!-- mn -->
# Хэлбэлзэл ба бага өнцгөөс цааших дүүжин

Тогтвортой тэнцвэрт байгаа бараг бүх системийг бага зэрэг түлхэхэд хэлбэлздэг. Тиймээс $\ddot x = -\omega^2 x$ гэсэн ганц тэгшитгэл механик, цахилгаан хэлхээ, молекул, тойрог замын бодлогод дахин дахин гарч ирдэг. Энэ тэмдэглэлд бид түүнийг бүрэн бодож, аливаа системийн $\omega$-г хурдан олох аргыг эзэмшээд, дараа нь идеалчлалуудаа нэг нэгээр нь орхино: их өнцөг, үрэлт, гадны албадах хүч, хоёр дахь хэлбэлзэгч. Олимпиадын бодлогод хэлбэлзэгч ихэвчлэн танил бус хэлбэрээр нуугддаг тул түүнийг таньж сурах нь гол чадвар юм.

## Гармоник хэлбэлзэл

Хурдатгал нь тэнцвэрийн байрлалаас шилжсэн шилжилтэд пропорционал бөгөөд тэнцвэр рүү чиглэсэн бол уг хөдөлгөөнийг **гармоник хэлбэлзэл** (simple harmonic motion) гэнэ:

$$
\ddot x = -\omega^2 x . \tag{1}
$$

$k$ хаттай пүршинд бэхэлсэн $m$ масстай биеийн хувьд Ньютоны хоёрдугаар хуулиар $m\ddot x = -kx$ тул $\omega^2 = k/m$. Бид пүршийг массгүй, Гукийн хуулийг дагадаг, үрэлтгүй гэж үзнэ. Пүршийг хэт сунгавал, эсвэл ажиглах хугацаанд эсэргүүцлийн хүч мэдэгдэхүйц нөлөөлвөл энэ загвар хүчингүй болно.

:::derivation Гармоник хэлбэлзлийн шийд ба энерги
**1-р алхам: нэгдүгээр интеграл.** (1)-ийг $\dot x$-ээр үржүүлнэ. $\dot x\ddot x = \frac{d}{dt}\left(\tfrac12\dot x^2\right)$, $x\dot x = \frac{d}{dt}\left(\tfrac12 x^2\right)$ учир хоёр тал хоёулаа хугацаагаар авсан бүтэн уламжлал болно:

$$
\frac{d}{dt}\left(\tfrac12\dot x^2 + \tfrac12\omega^2x^2\right) = 0 .
$$

Хаалтан доторх хэмжигдэхүүн тогтмол. Утгыг нь $\tfrac12\omega^2A^2$ гэж тэмдэглэе ($A \ge 0$). Тэгвэл

$$
\dot x^2 = \omega^2\left(A^2 - x^2\right).
$$

Эндээс $|x| \le A$ бөгөөд $x = \pm A$ цэгт хурд тэг болно.

**2-р алхам: хувьсагчийг ялгах.** Хоёр эргэлтийн цэгийн хооронд $\dot x$-ийн тэмдэг өөрчлөгдөхгүй. $\dot x < 0$ байх хэсгийг авъя:

$$
\frac{dx}{\sqrt{A^2 - x^2}} = -\omega\, dt .
$$

Зүүн талын интеграл $-\arccos(x/A)$. Иймд $\arccos(x/A) = \omega t + \varphi$ ($\varphi$ нь тогтмол), эндээс

$$
x(t) = A\cos(\omega t + \varphi). \tag{2}
$$

(2)-ыг хоёр удаа дифференциалчилбал мөчлөгийн нөгөө хагаст ч гэсэн, хугацааны бүх агшинд (1)-ийг хангаж байгаа нь харагдана.

**3-р алхам: тогтмолуудыг олох.** $x(0) = x_0$, $\dot x(0) = v_0$ байг. (2)-оос $x_0 = A\cos\varphi$, $v_0 = -A\omega\sin\varphi$. Иймд

$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}}, \qquad \cos\varphi = \frac{x_0}{A}, \qquad \sin\varphi = -\frac{v_0}{\omega A}. \tag{3}
$$

$\varphi$ аль мөчид орохыг зөв тогтоохын тулд косинус, синус хоёулаа хэрэгтэй.

**4-р алхам: өөр шийд байхгүй.** Хоёр шийд ижил $x_0$, $v_0$-тэй байг. (1) шугаман тул тэдгээрийн ялгавар $y$ мөн (1)-ийг хангах ба $y = 0$, $\dot y = 0$-ээс эхэлнэ. 1-р алхмаар $\dot y^2 + \omega^2y^2$ үргэлж тэг хэвээр байна. Тэгэхээр бүх хугацаанд $y = 0$.

**5-р алхам: энерги.** Пүршний хувьд $K = \tfrac12 m\dot x^2$, $U = \tfrac12 kx^2$. (2) ба $k = m\omega^2$-ийг ашиглавал:

$$
K = \tfrac12 kA^2\sin^2(\omega t + \varphi), \qquad U = \tfrac12 kA^2\cos^2(\omega t + \varphi),
$$

$$
E = K + U = \tfrac12 kA^2 . \tag{4}
$$
:::

### Тэмдэглэгээний утга

- **Далайц** (amplitude) $A$ нь хамгийн их шилжилт. Хөдөлгөөнийг хэрхэн эхлүүлснээс хамаарна.
- **Мөчлөг давтамж** (angular frequency) $\omega$ (рад/с) нь зөвхөн системийн шинж чанараар тодорхойлогдоно.
- **Фаз** (phase) нь $\omega t + \varphi$. $\varphi$ тогтмол (анхны фаз) нь $t = 0$ үед мөчлөгийн хаана байгааг заана.
- Хэлбэлзлийн үе $T = 2\pi/\omega$, давтамж $f = 1/T$.

Үе нь $A$-аас хамаарахгүй. Далайц их бол туулах зам урт, гэхдээ хүч мөн адил пропорционалаар их тул бие яг хэрэгтэй хэмжээгээр хурдан хөдөлнө.

Хамгийн их хурд $\omega A$ (төвд), хамгийн их хурдатгал $\omega^2A$ (захын цэгүүдэд). $\sin^2$ ба $\cos^2$-ийн нэг үеийн дундаж хоёулаа $\tfrac12$ тул кинетик, потенциал энергийн дундаж утга тэнцүү, тус бүр $E/2$.

### Туслах тойрог

Цэг $A$ радиустай тойргоор $\omega$ тогтмол өнцөг хурдтай хөдөлж байг. Түүний туйлын өнцөг $\omega t + \varphi$ тул хэвтээ координат нь $A\cos(\omega t + \varphi)$. Энэ бол яг (2). **Гармоник хэлбэлзэл нь жигд тойрог хөдөлгөөний сүүдэр (проекц) юм.** Сүүдрийн хурд, хурдатгал нь тойрог дээрх цэгийн хурд ($\omega A$, шүргэгчийн дагуу), хурдатгалын ($\omega^2 A$, төв рүү) проекцууд болно.

Ингэснээр хугацааны асуулт өнцгийн асуулт болж хувирна. $x = 0$-ээс $x = A/2$ хүрэхэд хэр хугацаа орох вэ? Тойрог дээрх цэг $90^\circ$-аас $60^\circ$ хүртэл, өөрөөр хэлбэл $30^\circ$ эргэнэ, тэгэхээр хугацаа $T/12$. $A/2$-оос $A$ хүртэл $60^\circ$ буюу $T/6$: хоёр дахин их, учир нь захын орчимд хөдөлгөөн удаан.

### Босоо пүршинд дүүжилсэн бие

Биеийг пүршнээс дүүжилж, $x$-ийг пүршний чөлөөт уртаас доош хэмжье. Тэгвэл

$$
m\ddot x = mg - kx .
$$

Тэнцвэрийн үед $\ddot x = 0$ тул статик суналт $x_{\text{eq}} = mg/k$. $\xi = x - x_{\text{eq}}$ гэж тодорхойлъё. $\ddot\xi = \ddot x$, $mg - kx = -k\xi$ учир

$$
m\ddot\xi = -k\xi . \tag{5}
$$

Энэ бол хэвтээ пүршний тэгшитгэл. **Тогтмол хүч тэнцвэрийн байрлалыг шилжүүлдэг боловч давтамжийг өөрчилдөггүй.** Яагаад гэдгийг энерги харуулна:

$$
U = \tfrac12 kx^2 - mgx = \tfrac12 k\xi^2 - \tfrac12 kx_{\text{eq}}^2 .
$$

Параболд шугаман гишүүн нэмэхэд минимум нь шилжих ч муруйлт нь хэвээр үлдэнэ. Сүүлийн гишүүн тогтмол тул хөдөлгөөнд нөлөөгүй.

**Тоон жишээ.** $m = 0.50\ \text{kg}$, $k = 200\ \text{N/m}$ гэе. Тэгвэл $\omega = 20\ \text{rad/s}$, $T = 0.31\ \text{s}$, $x_{\text{eq}} = 2.45\ \text{cm}$. $A = 2.0\ \text{cm}$ үед хамгийн их хурд $0.40\ \text{m/s}$, $E = 0.040\ \text{J}$.

Хоёр хэрэгтэй өргөтгөл:

- $k/m = g/x_{\text{eq}}$ тул $\omega^2 = g/x_{\text{eq}}$. Зөвхөн статик суналтыг хэмжээд үеийг урьдчилан хэлж болно.
- Босоо чиглэлд хэлбэлзэх пүршт тавцан дээр (бэхлэлгүй) тавьсан бие, доош чиглэсэн хурдатгал $g$-ээс их болох үед, өөрөөр хэлбэл $\omega^2 A > g$ бол тавцангаас хөндийрнө. Хэлбэлзэж буй нийт массаар $x_{\text{eq}}$-ийг бодсон бол энэ нь $A > x_{\text{eq}}$ гэсэн үг.

Пүршний $m_s$ массыг үл тоож болохгүй бол пүршийг жигд сунана гэж үзье. Уртынх нь $s$ хувьд орших хэсэг $s\dot x$ хурдтай тул пүршний кинетик энерги $\int_0^1 \tfrac12 m_s (s\dot x)^2\, ds = \tfrac12 (m_s/3)\dot x^2$. Иймд $m$-ийг $m + m_s/3$-аар солино. $m_s$ нь $m$-тэй харьцуулахад бага үед энэ ойролцоолол сайн.

:::check
Босоо пүршинд дүүжилсэн биеийн хэлбэлзлийн үе $g$-ээс хамаарах уу?
:::
:::answer
Үгүй. $T = 2\pi\sqrt{m/k}$. Хүндийн хүч зөвхөн тэнцвэрийн суналт $mg/k$-г өөрчилнө. $\omega^2 = g/x_{\text{eq}}$ харьцаа үүнтэй зөрчилдөхгүй: $g$ өөрчлөгдвөл $x_{\text{eq}}$ мөн тэр харьцаагаар өөрчлөгдөнө. Саран дээр бие арай дээр дүүжлэгдэх боловч яг ижил үетэй хэлбэлзэнэ. Энэ нь пүрш шугаман мужаасаа гарахгүй, сулрахгүй байх нөхцөлд үнэн.
:::

## Аливаа системийн бага хэлбэлзэл

Ихэнх хэлбэлзэгч бол пүрштэй бие биш. Системийн байрлал ганц $q$ координатаар (урт эсвэл өнцөг) тодорхойлогдож, энергийг нь

$$
E = \tfrac12 M(q)\,\dot q^2 + U(q). \tag{6}
$$

гэж бичиж болдог гэе. Энергийн алдагдалгүй, (6)-д хугацаанаас шууд хамаарсан зүйлгүй гэж үзнэ. $M(q)$ бол **үр дүнт масс** (effective mass). Хэрэв $q$ өнцөг бол $M$ нь инерцийн моментын нэгжтэй.

:::derivation Бага хэлбэлзлийн энергийн арга
$U$-ийн минимум цэгийг $q_0$ гээд $q = q_0 + \xi$ ($\xi$ бага) гэж бичье. $U$-г Тейлорын цуваанд задална:

$$
U(q) = U(q_0) + U'(q_0)\,\xi + \tfrac12 U''(q_0)\,\xi^2 + \dots
$$

Минимум дээр $U'(q_0) = 0$ тул шугаман гишүүн алга болно. Кинетик гишүүний хувьд

$$
\tfrac12 M(q)\dot q^2 = \tfrac12 M(q_0)\dot\xi^2 + \tfrac12 M'(q_0)\,\xi\,\dot\xi^2 + \dots
$$

Хоёр дахь гишүүн гурван бага хэмжигдэхүүний үржвэр. Бидний үлдээж буй гишүүд ердөө хоёрыг агуулдаг тул түүнийг хаяна. Иймд

$$
E \approx U(q_0) + \tfrac12 M(q_0)\,\dot\xi^2 + \tfrac12 U''(q_0)\,\xi^2 .
$$

Энерги хадгалагдах тул $dE/dt = 0$:

$$
\dot\xi\left[M(q_0)\,\ddot\xi + U''(q_0)\,\xi\right] = 0 .
$$

Энэ нь бүх агшинд биелнэ, харин $\dot\xi$ зөвхөн тусгаарлагдсан агшнуудад тэг болно. Тиймээс хаалтан доторх нь тэг:

$$
\ddot\xi = -\frac{U''(q_0)}{M(q_0)}\,\xi .
$$

Энэ бол (1) тэгшитгэл, үүнд

$$
\omega^2 = \frac{U''(q_0)}{M(q_0)} . \tag{7}
$$
:::

**Жор.** (i) Нэг координат сонго. (ii) Потенциал энергийг бичиж, $U' = 0$ байх цэгийг ол. (iii) Хөдөлж буй **бүх** хэсгийн кинетик энергийг $\dot q$-ээр илэрхийлж, $M$-ийг тодорхойл. (iv) $U''$-ийг $M$-д хуваа.

**Хэзээ хүчинтэй вэ.** $U''(q_0) > 0$ байх ёстой. Хэрэв $U'' < 0$ бол тэгшитгэл $\ddot\xi = +|U''/M|\,\xi$ болж, шийд нь экспоненциалаар өснө: тэнцвэр тогтворгүй. Хэрэв $U'' = 0$ бол тэгээс ялгаатай эхний гишүүн нь дээд эрэмбийнх бөгөөд хөдөлгөөн гармоник биш. Жишээ нь $U = c\,\xi^4$ бол хэмжээсийн шинжилгээгээр $T \propto \sqrt{m/c}/A$, өөрөөр хэлбэл үе далайцаас хүчтэй хамаарна.

**Хэмжээсийн шалгалт.** $U''$ нь энергийг $q^2$-д хуваасантай, $M$ нь энерги үржих нь хугацааны квадратыг $q^2$-д хуваасантай адил нэгжтэй. Харьцаа нь $q$ юу ч байсан $1/\text{хугацаа}^2$ нэгжтэй.

### Физик дүүжин

$m$ масстай хатуу бие масс төвөөсөө $d$ зайд орших бэхлэгдсэн хэвтээ тэнхлэгийг тойрон савлана. $\theta$ нь босооноос хэмжсэн өнцөг. Тэнхлэг дээрх үрэлт, агаарын эсэргүүцлийг тооцохгүй. Кинетик энерги $\tfrac12 I\dot\theta^2$, үүнд параллель тэнхлэгийн теоремоор $I = I_{\text{cm}} + md^2$ (энэ теоремыг [Хатуу биеийн эргэлт](#/notes/rigid-body-rotation) тэмдэглэлээс авав, тэнд хамаарах сэдэв). Потенциал энерги $U = -mgd\cos\theta$. Тэгэхээр $M = I$, $U''(0) = mgd$:

$$
\omega^2 = \frac{mgd}{I_{\text{cm}} + md^2} . \tag{8}
$$

$\ell$ урттай хөнгөн саваанд бэхэлсэн цэгэн массын (**математик дүүжин**, simple pendulum) хувьд $I_{\text{cm}} = 0$, $d = \ell$ тул $\omega^2 = g/\ell$.

Ижил үетэй математик дүүжингийн урт (эквивалент урт) $L_{\text{eq}} = I/(md)$. $I_{\text{cm}} = m r_g^2$ ($r_g$ нь инерцийн радиус) гэж бичвэл

$$
L_{\text{eq}} = d + \frac{r_g^2}{d} .
$$

$d \to 0$ үед (эргүүлэх момент бараг үгүй) ч, $d$ их үед ч $L_{\text{eq}}$ их байна. $d + r_g^2/d \ge 2r_g$ бөгөөд тэнцэл $d = r_g$ үед биелэх тул тэнхлэг төвөөс инерцийн радиустай тэнцүү зайд байхад үе хамгийн богино.

**Тоон жишээ.** $1.0\ \text{m}$ урттай нэгэн төрлийн савааны хувьд $r_g^2 = (1.0\ \text{m})^2/12$. Үзүүрээс нь тулгуурлавал ($d = 0.50\ \text{m}$) $L_{\text{eq}} = 0.67\ \text{m}$, $T = 1.64\ \text{s}$. Хамгийн хурдан савлах тулгуур $d = 0.29\ \text{m}$ дээр, тэнд $T = 1.52\ \text{s}$. Одоо [савааны тулгуурын бодлогыг](#/problems/p05-rod-pivot) бодож үзээрэй.

:::example U хэлбэрийн хоолой дахь шингэн
**Бодлого.** Жигд $S$ огтлолтой U хэлбэрийн хоолойд нийт $L = 0.60\ \text{m}$ урттай шингэний багана байна. Нэг талын шингэнийг доош түлхээд тавив. Хэлбэлзлийн үеийг ол.

**Таамаглал.** Зунгааралт, гадаргуугийн таталцал байхгүй. Шингэн үл шахагдах тул бүх хэсэг нь ижил хурдтай. Хоёр чөлөөт гадаргуу хоёулаа шулуун босоо хэсэгт үлдэнэ.

**Координат.** Нэг салаан дахь түвшний дээшлэлтийг $x$ гэе. Нөгөө түвшин $x$-ээр доошилно.

**Кинетик энерги.** Нийт $\rho S L$ масс $\dot x$ хурдтай хөдөлнө:

$$
K = \tfrac12 \rho S L\,\dot x^2, \qquad M = \rho S L .
$$

**Потенциал энерги.** Тэнцвэртэй харьцуулахад нэг салаанаас $x$ урттай шингэнийг аваад нөгөөгийн дээр тавьсантай адил. Түүний масс $\rho S x$, төв нь $x$-ээр дээшилсэн:

$$
U = \rho S g x^2, \qquad U'' = 2\rho S g .
$$

**Давтамж.** (7)-оос

$$
\omega^2 = \frac{2g}{L}, \qquad T = 2\pi\sqrt{\frac{L}{2g}} .
$$

**Тоо.** $T = 2\pi\sqrt{0.60/19.6}\ \text{s} = 1.10\ \text{s}$.

**Шалгалт.** Математик дүүжинд масс хураагддаг шиг энд нягт, огтлолын талбай хураагдана. Үе нь $L/2$ урттай математик дүүжингийнхтэй тэнцүү.

**Хувилбар.** Салаанууд хэвтээ хавтгайтай $\alpha$, $\beta$ өнцөг үүсгэвэл хоолойн дагуух $s$ шилжилт нэг түвшнийг $s\sin\alpha$-аар өргөж, нөгөөг $s\sin\beta$-аар буулгана. Мөн энэ аргаар $\omega^2 = g(\sin\alpha + \sin\beta)/L$ гарна.
:::

### Хөвж буй цилиндр

$m$ масстай, $S$ огтлолтой босоо цилиндр $\rho$ нягттай шингэнд $h$ гүн живж хөвнө. Хөвөх нөхцөл $mg = \rho S h g$ тул $m = \rho S h$. Түүнийг $x$-ээр доош дарвал Архимедийн хүч $\rho g S x$-ээр нэмэгдэх нь $k = \rho g S$ хаттай пүрштэй адил үйлчилнэ. Иймд $U = \tfrac12 \rho g S x^2$ дээр тогтмол нэмсэнтэй тэнцэх бөгөөд

$$
\omega^2 = \frac{\rho g S}{m} = \frac{g}{h} . \tag{9}
$$

**Таамаглал.** Сав өргөн (усны түвшин өөрчлөгдөхгүй), цилиндр босоогоороо, хэсэгчлэн живсэн хэвээр байна, эсэргүүцэл, долгион, усны кинетик энергийг тооцохгүй. Сүүлийнх нь хамгийн сул таамаглал: ус зай тавьж хөдлөх ёстой тул үр дүнт масс нэмэгдэж, бодит үе арай урт гарна.

**Тоон жишээ.** $0.20\ \text{m}$ өндөртэй, $600\ \text{kg/m}^3$ нягттай модон цилиндр усанд $h = 0.12\ \text{m}$ живж хөвнө. Идеал үе $T = 2\pi\sqrt{h/g} = 0.70\ \text{s}$.

:::example Эргэх цагираг дээрх сувс: доод цэг хэзээ тогтворгүй болох вэ
**Бодлого.** $R$ радиустай дугуй цагираг дээр сувс үрэлтгүй гулсана. Цагираг босоо диаметрээ тойрон $\Omega$ тогтмол өнцөг хурдтай эргэнэ. Тэнцвэрийн байрлалууд, тэдгээрийн тогтворжилт, бага хэлбэлзлийн давтамжийг ол.

**Координат ба хүч.** Сувсны хамгийн доод цэгээс хэмжсэн өнцөг $\theta$ байг. Цагирагтай хамт эргэх тооллын системд ажиллая. Хүндийн хүч, тулгуурын хариу хүчээс гадна тэнхлэгээс гадагш хэвтээ чиглэсэн $m\Omega^2 R\sin\theta$ төвөөс зугтах хүч үйлчилнэ. Кориолисын хүч цагирагийн хавтгайд перпендикуляр тул цагираг түүнийг тэнцвэржүүлж, дагуу чиглэлд нөлөөлөхгүй. Цагирагийн дагуу:

$$
mR\ddot\theta = -mg\sin\theta + m\Omega^2R\sin\theta\cos\theta .
$$

**Үр дүнт потенциал энерги.** $R$-ээр үржүүлбэл баруун тал $-dU/d\theta$-тай тэнцэнэ, үүнд

$$
U(\theta) = -mgR\cos\theta - \tfrac12 m\Omega^2R^2\sin^2\theta, \qquad M = mR^2 .
$$

Энд ердийн $K + mgy$ энерги хадгалагдахгүй, учир нь хөдөлгүүр ажил хийдэг. Харин эргэх систем дэх $\tfrac12 mR^2\dot\theta^2 + U$ энерги хадгалагдана.

**Тэнцвэр.** $\Omega_c^2 = g/R$ гэе. Тэгвэл

$$
U'(\theta) = mR^2\sin\theta\left(\Omega_c^2 - \Omega^2\cos\theta\right) = 0 .
$$

Эндээс $\sin\theta = 0$ (доод эсвэл дээд цэг), эсвэл $\cos\theta_0 = \Omega_c^2/\Omega^2$; сүүлийнх нь зөвхөн $\Omega > \Omega_c$ үед боломжтой.

**Тогтворжилт.** Дахин уламжлал авбал:

$$
U''(\theta) = mR^2\left(\Omega_c^2\cos\theta - \Omega^2\cos 2\theta\right).
$$

Доод цэгт $U''(0) = mR^2(\Omega_c^2 - \Omega^2)$. Тиймээс $\Omega < \Omega_c$ үед доод цэг тогтвортой бөгөөд

$$
\omega^2 = \Omega_c^2 - \Omega^2, \tag{10}
$$

$\Omega > \Omega_c$ үед тогтворгүй. Дээд цэгт $U'' = -mR^2(\Omega_c^2 + \Omega^2) < 0$: үргэлж тогтворгүй.

Хажуугийн $\pm\theta_0$ байрлалд $\cos 2\theta_0 = 2\cos^2\theta_0 - 1$, $\Omega_c^2 = \Omega^2\cos\theta_0$-ийг ашиглавал:

$$
U''(\theta_0) = mR^2\Omega^2\sin^2\theta_0 > 0, \qquad \omega = \Omega\sin\theta_0 . \tag{11}
$$

**Критик хурд.** $\Omega = \Omega_c$ үед $U'' = 0$. Задалбал $U = \text{const} + mgR\,\theta^4/8 + \dots$ тул доод цэг тогтвортой хэвээр боловч хэлбэлзэл гармоник биш.

**Тоо.** $R = 0.10\ \text{m}$ бол $\Omega_c = 9.9\ \text{rad/s}$ (секундэд ойролцоогоор $1.6$ эргэлт). $\Omega = 7.0\ \text{rad/s}$ үед сувс доод цэгийн орчимд $\omega = 7.0\ \text{rad/s}$ давтамжтай хэлбэлзэнэ. $\Omega = 14\ \text{rad/s}$ үед сувс $\theta_0 = 60^\circ$ дээр тогтож, тэнд $\omega = 12\ \text{rad/s}$ давтамжтай хэлбэлзэнэ.

**Санах гол санаа.** $\Omega$ нь $\Omega_c$-г давахад нэг тогтвортой цэг хоёр болж салаална. Үүнийг **бифуркац** (bifurcation) гэдэг.
:::

:::pitfall
**"Пүрш" ба "масс" нь ил тод биш үед $\omega^2 = k/m$ томьёог хэрэглэх.** U хоолойд "масс" нь бүх шингэн, харин буцаах хүч зөвхөн $2x$ түвшний зөрүүнээс үүснэ. Өнхрөх буюу эргэх системд "масс"-д эргэлтийн кинетик энергийг заавал оруулна. Жишээлбэл, хэвтээ гадаргуу дээр гулсалтгүй өнхрөх, тэнхлэгээрээ пүршинд холбогдсон $m$ масстай бүтэн цилиндрийн хувьд $K = \tfrac12 m\dot x^2 + \tfrac12 I(\dot x/R)^2 = \tfrac34 m\dot x^2$. Тэгэхээр $M = \tfrac32 m$, $\omega^2 = 2k/(3m)$ болохоос $k/m$ биш. **Эхлээд энергийг заавал бич**, дараа нь түүнээс $M$ ба $U''$-ийг ол.
:::

## Бага өнцгөөс цааших дүүжин

$\ell$ урттай хөнгөн саваанд бэхэлсэн цэгэн масс дараах тэгшитгэлийг яг дагана:

$$
\ddot\theta = -\omega_0^2\sin\theta, \qquad \omega_0^2 = \frac{g}{\ell} . \tag{12}
$$

Агаарын эсэргүүцэл, тулгуурын үрэлт, савааны массыг тооцохгүй. Их өнцөгт утас сулрахаас сэргийлж утас биш саваа авлаа. Бага $\theta$-ийн хувьд $\sin\theta\approx\theta$ бөгөөд хөдөлгөөн нь далайцаас хамаарахгүй $T_0 = 2\pi\sqrt{\ell/g}$ үетэй гармоник хэлбэлзэл болно. Энэ хамааралгүй байдал буюу **изохронизм** зөвхөн ойролцоо. Буцаах хүч болох $\sin\theta$ нь $\theta$-аас сул тул их далайцтай савлалт урт хугацаа авна.

:::derivation Үеийн интеграл
**1-р алхам: энерги.** Дүүжинг $\theta_0$ өнцгөөс тайван байдлаас тавья. Тулгуураас тооцсон бөмбөлгийн өндөр $-\ell\cos\theta$ тул

$$
\tfrac12 m\ell^2\dot\theta^2 = mg\ell\left(\cos\theta - \cos\theta_0\right),
$$

$$
|\dot\theta| = \omega_0\sqrt{2\left(\cos\theta - \cos\theta_0\right)} .
$$

**2-р алхам: хувьсагчийг ялгах.** Хөдөлгөөн тэгш хэмтэй: $\theta_0$-ээс $0$ хүртэл унах хугацаа нь үеийн дөрөвний нэг. $dt = d\theta/|\dot\theta|$ учир

$$
T = \frac{4}{\omega_0}\int_0^{\theta_0}\frac{d\theta}{\sqrt{2\left(\cos\theta - \cos\theta_0\right)}} . \tag{13}
$$

Хурд тэг болох $\theta_0$ дээр интегралын доорх функц төгсгөлгүй болно. Гэхдээ зөвхөн $1/\sqrt{\theta_0 - \theta}$ шиг өсөх тул интеграл төгсгөлөг.

**3-р алхам: хагас өнцөг.** $\cos\theta = 1 - 2\sin^2(\theta/2)$-ийг ашиглаж, $k = \sin(\theta_0/2)$ гэе:

$$
\cos\theta - \cos\theta_0 = 2\left(k^2 - \sin^2\frac{\theta}{2}\right),
$$

$$
T = \frac{2}{\omega_0}\int_0^{\theta_0}\frac{d\theta}{\sqrt{k^2 - \sin^2(\theta/2)}} .
$$

**4-р алхам: онцгой цэгийг арилгах орлуулга.** $\sin(\theta/2) = k\sin\varphi$ гэе. $\theta$ нь $0$-ээс $\theta_0$ хүртэл өөрчлөгдөхөд $\varphi$ нь $0$-ээс $\pi/2$ хүртэл явна. Дифференциалчилбал $\tfrac12\cos(\theta/2)\,d\theta = k\cos\varphi\,d\varphi$, эндээс

$$
d\theta = \frac{2k\cos\varphi\,d\varphi}{\sqrt{1 - k^2\sin^2\varphi}} .
$$

Интегралын хуваарь дахь язгуур $k\cos\varphi$-тэй тэнцүү. Тэр хураагдаж,

$$
T = \frac{4}{\omega_0}K(k), \qquad K(k) = \int_0^{\pi/2}\frac{d\varphi}{\sqrt{1 - k^2\sin^2\varphi}} . \tag{14}
$$

$K(k)$ бол **нэгдүгээр төрлийн бүтэн эллипс интеграл** (complete elliptic integral). Түүнийг элементар функцээр илэрхийлэх боломжгүй (энэ теоремыг мэдэгдсэн гэж авна; баталгаа нь энэ түвшнээс хол давна). $T_0 = 2\pi/\omega_0$ тул

$$
\frac{T}{T_0} = \frac{2}{\pi}K(k).
$$
:::

:::derivation Үеийн цуваа
**1-р алхам: интегралын доорх функцийг задлах.** $0 \le u < 1$ үед биномын цуваа:

$$
(1-u)^{-1/2} = 1 + \tfrac12 u + \tfrac38 u^2 + \dots
$$

$u = k^2\sin^2\varphi$ гэж орлуулна.

**2-р алхам: гишүүнчлэн интегралчлах.** $k < 1$ үед цуваа жигд нийлдэг тул ингэж болно. $0 \le \varphi \le \pi/2$ завсар дахь хоёр дундаж хэрэгтэй. $\sin^2\varphi = (1 - \cos2\varphi)/2$-оос $\sin^2\varphi$-ийн дундаж $1/2$. $\sin^4\varphi = (3 - 4\cos2\varphi + \cos4\varphi)/8$-аас $\sin^4\varphi$-ийн дундаж $3/8$. Косинусуудын интеграл тэг. Иймд

$$
\frac{T}{T_0} = 1 + \frac14 k^2 + \frac{9}{64}k^4 + \dots
$$

**3-р алхам: $k$-г $\theta_0$-оор илэрхийлэх.** $\sin x = x - x^3/6 + \dots$ тул

$$
k = \frac{\theta_0}{2} - \frac{\theta_0^3}{48} + \dots, \qquad k^2 = \frac{\theta_0^2}{4} - \frac{\theta_0^4}{48} + \dots, \qquad k^4 = \frac{\theta_0^4}{16} + \dots
$$

**4-р алхам: гишүүдийг эмхэтгэх.** $\theta_0^4$-ийн коэффициент $-\tfrac{1}{192} + \tfrac{9}{1024} = \tfrac{11}{3072}$. Тэгэхээр

$$
\frac{T}{T_0} = 1 + \frac{\theta_0^2}{16} + \frac{11\,\theta_0^4}{3072} + \dots \tag{15}
$$

Энд $\theta_0$-ийг **радианаар** авна.
:::

Дараах хүснэгтэд (15)-ыг $\theta_0^2$ гишүүнээр таслан авсан утгыг яг утгатай харьцуулав.

| $\theta_0$ | $1 + \theta_0^2/16$ | яг $T/T_0$ |
| --- | --- | --- |
| $5^\circ$ | $1.0005$ | $1.0005$ |
| $10^\circ$ | $1.0019$ | $1.0019$ |
| $30^\circ$ | $1.017$ | $1.017$ |
| $60^\circ$ | $1.069$ | $1.073$ |
| $90^\circ$ | $1.154$ | $1.180$ |
| $150^\circ$ | $1.43$ | $1.76$ |

Засвар нь $10^\circ$ үед $0.2\%$, $60^\circ$ үед $7\%$, $90^\circ$ үед $18\%$.

**$\theta_0 \to 180^\circ$ хязгаар.** Үе хязгааргүй өснө. Дээд цэгийн орчимд дүүжин тогтворгүй тэнцвэрийн ойролцоо байна. Эхэндээ маш удаан холдож, дээд цэгт ойр байрлалаас эхлэх тусам удаан хүлээнэ.

### Хүснэгтгүйгээр тооцоолох: AGM

Хоёр эерэг тоо аваад $(a, b)$-г $\left(\tfrac{a+b}{2}, \sqrt{ab}\right)$-ээр дахин дахин солино. Хоёр тоо нэг хязгаарт тэмүүлэх ба түүнийг **арифметик-геометрийн дундаж** (arithmetic–geometric mean) $\operatorname{AGM}(a,b)$ гэнэ. Түүний $K$-тай холбоог Гаусс олсон.

:::derivation AGM яагаад үеийг өгдөг вэ
Дараах тодорхойлолтыг авъя:

$$
I(a,b) = \int_0^{\pi/2}\frac{d\varphi}{\sqrt{a^2\cos^2\varphi + b^2\sin^2\varphi}} .
$$

$t = b\tan\varphi$ орлуулга үүнийг

$$
I(a,b) = \int_0^{\infty}\frac{dt}{\sqrt{(t^2+a^2)(t^2+b^2)}} .
$$

болгоно. $a_1 = (a+b)/2$, $b_1 = \sqrt{ab}$ гэе. $I(a_1,b_1)$ дэх интегралчлах хувьсагчийг $u$ гээд $u = \tfrac12(t - ab/t)$ гэж орлуулна. $t$ нь $0$-ээс $\infty$ хүртэл явахад $u$ нь $-\infty$-ээс $\infty$ хүртэл явна. Шууд алгебрын хувиргалтаар

$$
du = \frac{t^2+ab}{2t^2}dt, \qquad u^2 + b_1^2 = \frac{(t^2+ab)^2}{4t^2}, \qquad u^2 + a_1^2 = \frac{(t^2+a^2)(t^2+b^2)}{4t^2},
$$

эндээс

$$
\frac{du}{\sqrt{(u^2+a_1^2)(u^2+b_1^2)}} = \frac{2\,dt}{\sqrt{(t^2+a^2)(t^2+b^2)}} .
$$

Хоёр талыг интегралчилна. Зүүн талын функц $u$-ийн хувьд тэгш тул зүүн тал $2I(a_1,b_1)$, баруун тал $2I(a,b)$. Иймд $I(a,b) = I(a_1,b_1)$: **AGM-ийн нэг алхам интегралыг өөрчлөхгүй.** Хоёр тоо хоёулаа $\mu = \operatorname{AGM}(a,b)$-тэй тэнцэх хүртэл давтана. Тэгвэл $I(\mu,\mu) = \pi/(2\mu)$.

Эцэст нь $K(k) = I(1, \sqrt{1-k^2})$ ба $\sqrt{1-k^2} = \cos(\theta_0/2)$. Тиймээс

$$
\frac{T}{T_0} = \frac{1}{\operatorname{AGM}\!\left(1, \cos\frac{\theta_0}{2}\right)} . \tag{16}
$$
:::

AGM маш хурдан нийлдэг. $\theta_0 = 90^\circ$ үед:

$$
(1,\ 0.7071) \to (0.8536,\ 0.8409) \to (0.8472,\ 0.8472),
$$

тэгэхээр тооны машин дээр хоёрхон алхмын дараа $T/T_0 \approx 1.1803$. [90°-ийн дүүжингийн бодлогыг](#/problems/p04-pendulum-90) бодож, [дүүжингийн симуляц](#/lab/pendulum) дээр далайцыг өөрчилж үзээрэй.

**Цаг.** Далайц $4^\circ$-ийн оронд $5^\circ$ байвал үе $(\theta_{5}^2 - \theta_{4}^2)/16 = 1.7\times10^{-4}$ харьцангуй хэмжээгээр өөрчлөгдөнө (өнцөг радианаар). Үүнийг $86400\ \text{s}$-ээр үржүүлбэл хоногт ойролцоогоор $15\ \text{s}$ болно. Тиймээс дүүжинт цаг далайцаа тогтмол барих ёстой.

:::check
Далайц өсөхөд дүүжинт цаг түрүүлэх үү, хоцрох уу?
:::
:::answer
Хоцорно. (15) ёсоор далайц өсөхөд үе уртсах тул цаг хоногт байх ёстойгоосоо цөөн цохино.
:::

## Унтрах хэлбэлзэл

Бодит хэлбэлзэл аажим унтардаг. Хамгийн энгийн загвар бол хурдад пропорционал эсэргүүцлийн хүч $F = -b\dot x$. Энэ нь зунгааралтай орчин дахь удаан хөдөлгөөн, хуйлрах гүйдлийн тормозлолтод тохирно. Харин хуурай үрэлт (хэмжээ нь тогтмол) эсвэл агаар дахь хурдан хөдөлгөөнийг (ойролцоогоор $\propto v^2$) тайлбарлахгүй. Ньютоны хууль $m\ddot x = -kx - b\dot x$ нь

$$
\ddot x + 2\beta\dot x + \omega_0^2 x = 0, \qquad \beta = \frac{b}{2m}, \quad \omega_0^2 = \frac{k}{m}. \tag{17}
$$

болно. $\beta$-г унтралтын илтгэлцүүр (damping coefficient) гэнэ.

:::derivation Унтрах хэлбэлзлийн шийдүүд
**Арга.** Далайц буурна гэж хүлээж байгаа тул $x(t) = e^{-\beta t}u(t)$ гэж бичье. Тэгвэл

$$
\dot x = e^{-\beta t}(\dot u - \beta u), \qquad \ddot x = e^{-\beta t}(\ddot u - 2\beta\dot u + \beta^2 u).
$$

(17)-д орлуулаад хэзээ ч тэг болдоггүй $e^{-\beta t}$-ийг хураана. $\dot u$ агуулсан гишүүд устана:

$$
\ddot u + (\omega_0^2 - \beta^2)\,u = 0 .
$$

Гурван тохиолдол бий.

**Сул унтралт (underdamped), $\beta < \omega_0$.** $u$-ийн хувьд $\omega_1 = \sqrt{\omega_0^2 - \beta^2}$ давтамжтай гармоник хэлбэлзэл:

$$
x = A e^{-\beta t}\cos(\omega_1 t + \varphi). \tag{18}
$$

**Критик унтралт (critically damped), $\beta = \omega_0$.** Одоо $\ddot u = 0$ тул $u = C_1 + C_2 t$:

$$
x = (C_1 + C_2 t)\,e^{-\beta t}. \tag{19}
$$

**Хүчтэй унтралт (overdamped), $\beta > \omega_0$.** $\gamma = \sqrt{\beta^2 - \omega_0^2}$ гэе. Тэгвэл $\ddot u = \gamma^2 u$, шийд нь $e^{\pm\gamma t}$:

$$
x = C_1 e^{-(\beta-\gamma)t} + C_2 e^{-(\beta+\gamma)t}. \tag{20}
$$

Тохиолдол бүрд хоёр тогтмолыг $x(0)$, $\dot x(0)$-оор олно.
:::

| Тохиолдол | Нөхцөл | Хөдөлгөөн |
| --- | --- | --- |
| сул | $\beta < \omega_0$ | агшиж буй хүрээ дотор хэлбэлзэнэ |
| критик | $\beta = \omega_0$ | хэлбэлзэхгүй, хамгийн хурдан буцна |
| хүчтэй | $\beta > \omega_0$ | хэлбэлзэхгүй, удаан мөлхөнө |

Хүчтэй унтралт яагаад удаан бэ? (20)-д удаан амьдрах гишүүн $\beta - \gamma$ хурдаар унтарна. $\beta \gg \omega_0$ үед энэ нь ойролцоогоор $\omega_0^2/(2\beta)$ бөгөөд эсэргүүцэл өсөх тусам **буурна**. Тиймээс хаалга хаагч, хэмжих багажийн зүүг критик унтралтын орчимд тохируулдаг.

Мөн $\omega_1 < \omega_0$ болохыг анзаараарай: эсэргүүцэл хэлбэлзлийг удаашруулна. Сул унтралтад шилжилт маш бага: $\omega_1 \approx \omega_0(1 - \beta^2/2\omega_0^2)$.

### Энерги ба чанарын илтгэлцүүр

$E = \tfrac12 m\dot x^2 + \tfrac12 kx^2$ энерги дараах хурдаар өөрчлөгдөнө:

$$
\frac{dE}{dt} = \dot x\,(m\ddot x + kx) = -b\dot x^2 \le 0 .
$$

Сул унтралтад ($\beta \ll \omega_0$) нэг мөчлөгийн дотор далайц бараг өөрчлөгдөхгүй. Тэгвэл гармоник хэлбэлзлийн адил $\tfrac12 m\dot x^2$-ийн дундаж $E/2$, өөрөөр хэлбэл $\dot x^2$-ийн дундаж $E/m$. Иймд $dE/dt \approx -2\beta E$ бөгөөд

$$
E(t) \approx E_0\,e^{-2\beta t}.
$$

$E \propto A^2$ тул энерги далайцаас (экспонентын илтгэгчээрээ) хоёр дахин хурдан буурна.

**Чанарын илтгэлцүүр** (quality factor) гэдгийг

$$
Q = \frac{\omega_0}{2\beta}. \tag{21}
$$

гэж тодорхойлно. Энэ нь хэмжээсгүй. Нэг $T \approx 2\pi/\omega_0$ үед алдах энерги $\Delta E \approx 2\beta E T$ тул $Q \approx 2\pi E/\Delta E$. Далайц $1/\beta$ хугацаанд $e$ дахин буурах ба энэ хугацаанд $Q/\pi$ хэлбэлзэл хийнэ. Критик унтралт $Q = \tfrac12$-д харгалзана.

**Тоон жишээ.** Далайц нь $100\ \text{s}$-д хоёр дахин буурдаг $1.0\ \text{m}$ урттай дүүжингийн хувьд $\beta = \ln 2/(100\ \text{s}) = 6.9\times10^{-3}\ \text{s}^{-1}$, $Q \approx 230$. Давтамжийн шилжилт $\omega_1/\omega_0 - 1 \approx -1/(8Q^2)$ нь саяны хэдхэн хэсэг. Энэ дүүжинд унтралтын засвараас их өнцгийн засвар хавьгүй чухал.

## Албадмал хэлбэлзэл ба резонанс

Одоо унтрах хэлбэлзэгчид $F_0\cos\omega t$ албадах хүч үйлчилье. $\omega$-г бид сонгоно, $\omega_0$-тэй тэнцүү байх албагүй. $f_0 = F_0/m$ гэвэл

$$
\ddot x + 2\beta\dot x + \omega_0^2 x = f_0\cos\omega t . \tag{22}
$$

Тэгшитгэл шугаман. $x_p$ нэг шийд бол ерөнхий шийд нь $x_p$ дээр (17)-гийн шийдийг нэмсэнтэй тэнцэнэ. Сүүлийнх нь буюу **шилжилтийн хэсэг** (transient) $e^{-\beta t}$ шиг унтарна. Үлдэх нь **тогтворжсон хэлбэлзэл** (steady state).

:::derivation Тогтворжсон хэлбэлзлийн далайц ба фаз
Албадах давтамжтай, хүчнээс $\delta$ фазаар хоцрох хөдөлгөөнийг туршъя:

$$
x = A\cos(\omega t - \delta).
$$

$\psi = \omega t - \delta$ гэе. (22)-ын зүүн тал

$$
A(\omega_0^2 - \omega^2)\cos\psi - 2\beta\omega A\sin\psi .
$$

Баруун тал

$$
f_0\cos(\psi + \delta) = f_0\cos\delta\cos\psi - f_0\sin\delta\sin\psi .
$$

Хоёр тал бүх агшинд тэнцүү байхын тулд $\cos\psi$, $\sin\psi$-ийн коэффициентууд тус тусдаа тэнцэх ёстой:

$$
A(\omega_0^2 - \omega^2) = f_0\cos\delta, \qquad 2\beta\omega A = f_0\sin\delta .
$$

Квадрат зэрэгт дэвшүүлж нэмбэл $\delta$ арилна. Хуваавал $A$ арилна:

$$
A(\omega) = \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + 4\beta^2\omega^2}}, \tag{23}
$$

$$
\tan\delta = \frac{2\beta\omega}{\omega_0^2 - \omega^2}, \qquad 0 \le \delta \le \pi . \tag{24}
$$

$\delta$-ийн муж $\sin\delta \ge 0$ гэдгээс гарна.
:::

| Албадах давтамж | Далайц | Фазын хоцролт | Хүчийг юу эсэргүүцэх вэ |
| --- | --- | --- | --- |
| $\omega \ll \omega_0$ | $F_0/k$ | $0$ | пүрш |
| $\omega = \omega_0$ | $QF_0/k$ | $\pi/2$ | эсэргүүцлийн хүч |
| $\omega \gg \omega_0$ | $F_0/(m\omega^2)$ | $\pi$ | инерц |

**Оргил хаана вэ?** (23)-ын язгуур доторх илэрхийллийг $z = \omega^2$-аар минимумчилна: $-2(\omega_0^2 - z) + 4\beta^2 = 0$. Эндээс

$$
\omega_{\text{peak}} = \sqrt{\omega_0^2 - 2\beta^2}, \qquad A_{\max} = \frac{f_0}{2\beta\sqrt{\omega_0^2 - \beta^2}} .
$$

Оргил зөвхөн $\beta < \omega_0/\sqrt2$ үед үүснэ. Сул унтралтад тэр нь $\omega_0$-д маш ойр.

:::derivation Шингээх чадал ба резонансын өргөн
Албадах хүчний чадал $P = F_0\cos\omega t\cdot\dot x$, үүнд $\dot x = -\omega A\sin(\omega t - \delta)$. $\cos\omega t\,\sin(\omega t - \delta)$-ийн нэг үеийн дундаж $-\tfrac12\sin\delta$. Тэгэхээр $\bar P = \tfrac12 F_0\omega A\sin\delta$. $\sin\delta = 2\beta\omega A/f_0$ ба (23)-ыг ашиглавал:

$$
\bar P(\omega) = m\beta\omega^2A^2 = \frac{m\beta f_0^2\,\omega^2}{(\omega_0^2 - \omega^2)^2 + 4\beta^2\omega^2} . \tag{25}
$$

Хүртвэр, хуваарийг $\omega^2$-д хуваана. Хуваарь $(\omega_0^2/\omega - \omega)^2 + 4\beta^2$ болно. Тэр яг $\omega = \omega_0$ дээр хамгийн бага бөгөөд тэнд $\bar P_{\max} = mf_0^2/(4\beta)$.

Хуваарийн хоёр гишүүн тэнцэх үед чадал хамгийн их утгынхаа хагастай тэнцэнэ:

$$
\omega_0^2 - \omega^2 = \pm 2\beta\omega .
$$

Эерэг язгуурууд $\omega_{\pm} = \sqrt{\omega_0^2 + \beta^2} \pm \beta$. Тэдгээрийн ялгавар яг

$$
\Delta\omega = \omega_+ - \omega_- = 2\beta, \qquad Q = \frac{\omega_0}{\Delta\omega} . \tag{26}
$$
:::

Ийнхүү **резонансын муруйн өргөн унтралтад пропорционал**. Унтралт сул бол оргил өндөр, нарийн. Нэг л $Q$ чөлөөт хэлбэлзэл хэр удаан үргэлжлэх, хариу хэдэн дахин өсгөгдөх, тохируулга хэр хурц болохыг хэмжинэ.

**Тоон жишээ.** $m = 0.20\ \text{kg}$, $k = 20\ \text{N/m}$, $b = 0.080\ \text{kg/s}$, $F_0 = 0.10\ \text{N}$ байг. Тэгвэл $\omega_0 = 10\ \text{rad/s}$, $\beta = 0.20\ \text{s}^{-1}$, $Q = 25$. Статик хүч пүршийг $5.0\ \text{mm}$ сунгана. Резонанс дээр далайц $12.5\ \text{cm}$, өргөн $0.40\ \text{rad/s}$, дундаж чадал $63\ \text{mW}$.

$Q = 25$ үеийн резонансын муруй:

| $\omega/\omega_0$ | $0.5$ | $0.9$ | $0.98$ | $1$ | $1.02$ | $1.1$ | $2$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $A/(F_0/k)$ | $1.33$ | $5.17$ | $17.9$ | $25$ | $17.4$ | $4.66$ | $0.33$ |

**Тогтворжих хугацаа.** Шилжилтийн хэсэг $1/\beta$ эрэмбийн (энд $5\ \text{s}$) хугацаанд унтарна. Хурц резонанс үүсэхэд удаан хугацаа хэрэгтэй. $LRC$ хэлхээг ч мөн энэ математик тайлбарлана, тэнд $x$-ийн оронд цэнэг орно.

:::check
Резонансын үед албадах хүч ба шилжилтийн хоорондох фазын ялгавар хэд вэ?
:::
:::answer
$\omega = \omega_0$ үед шилжилт хүчнээс $\pi/2$ фазаар хоцорно. Тэр үед хурд хүчтэй нэг фазтай тул хүч мөчлөгийн турш энерги өгнө. Далайц хамгийн их болдог, арай бага $\omega_{\text{peak}}$ давтамж дээр хоцролт $\pi/2$-оос бага зэрэг бага.
:::

## Холбоост хэлбэлзэгч (танилцуулга)

Хоёр ижил математик дүүжин ($\ell$ урт, $m$ масс) аваад бөмбөлгүүдийг $\kappa$ хаттай хөнгөн пүршээр холбоё. Хоёулаа босоо байхад пүрш чөлөөт урттай. $x_1$, $x_2$ нь бага хэвтээ шилжилтүүд. Унтралт болон бөмбөлгийн босоо хөдөлгөөнийг тооцохгүй.

:::derivation Холбоост хоёр дүүжингийн хувийн горимууд
Бөмбөлөг бүрд хүндийн хүчний буцаах хэсэг $-(mg/\ell)x$ ба $x_2 - x_1$ суналттай пүршний хүч үйлчилнэ:

$$
\begin{aligned}
m\ddot x_1 &= -\frac{mg}{\ell}x_1 + \kappa(x_2 - x_1), \\
m\ddot x_2 &= -\frac{mg}{\ell}x_2 - \kappa(x_2 - x_1).
\end{aligned} \tag{27}
$$

Тэгшитгэл бүрд хоёр үл мэдэгдэгч хоёулаа орсон байна. Дүүжингүүдийн байрыг солиход систем өөрчлөгдөхгүй тэгш хэм нь нийлбэр, ялгаврыг авахыг санал болгоно:

$$
q_+ = x_1 + x_2, \qquad q_- = x_1 - x_2 .
$$

(27)-гийн тэгшитгэлүүдийг нэмж, хасвал бие биенээсээ **үл хамаарах** хоёр хэлбэлзэгч гарна:

$$
\ddot q_+ = -\omega_1^2 q_+, \qquad \ddot q_- = -\omega_2^2 q_- ,
$$

үүнд

$$
\omega_1^2 = \frac{g}{\ell}, \qquad \omega_2^2 = \frac{g}{\ell} + \frac{2\kappa}{m} . \tag{28}
$$
:::

Бүх хэсэг нь нэг давтамжаар хэлбэлзэх хөдөлгөөнийг **хувийн горим** (normal mode) гэнэ.

- **Нэг фазтай** ($x_1 = x_2$): пүрш огт сунахгүй тул давтамж нь ганц дүүжингийнхтэй адил.
- **Эсрэг фазтай** ($x_1 = -x_2$): пүршний урт шилжилт бүрээс хоёр дахин ихээр өөрчлөгдөх тул буцаах хүч их, $\omega_2 > \omega_1$.

Системийн аливаа хөдөлгөөн энэ хоёр горимын нийлбэр байна.

:::derivation Лугшилт ба энерги дамжих нь
Эхний бөмбөлгийг $x_1 = a$ хүртэл татаж, хоёр дахийг $x_2 = 0$ дээр барьж байгаад хоёуланг нь тайван байдлаас тавья. Тэгвэл $q_+ = a\cos\omega_1 t$, $q_- = a\cos\omega_2 t$. $x_1 = (q_+ + q_-)/2$, $x_2 = (q_+ - q_-)/2$ тул нийлбэрийг үржвэр болгох томьёогоор

$$
\begin{aligned}
x_1 &= a\cos\left(\frac{\Delta\omega}{2}t\right)\cos\bar\omega t, \\
x_2 &= a\sin\left(\frac{\Delta\omega}{2}t\right)\sin\bar\omega t,
\end{aligned} \tag{29}
$$

үүнд $\bar\omega = (\omega_1+\omega_2)/2$, $\Delta\omega = \omega_2 - \omega_1$.
:::

Холбоо сул бол $\Delta\omega \ll \bar\omega$. Тэгвэл бөмбөлөг бүр удаан өөрчлөгдөх хүрээ дотор $\bar\omega$ давтамжаар хурдан хэлбэлзэнэ: энэ бол **лугшилт** (beats). $t = \pi/\Delta\omega$ агшинд эхний дүүжин зогсож, хоёр дахь нь бүтэн далайцтай болно. Энерги $2\pi/\Delta\omega$ үетэйгээр нааш цааш шилжинэ.

**Тоон жишээ.** $\ell = 1.0\ \text{m}$, $m = 0.50\ \text{kg}$, $\kappa = 0.50\ \text{N/m}$ үед $\omega_1 = 3.13\ \text{rad/s}$, $\omega_2 = 3.44\ \text{rad/s}$. Энерги $10\ \text{s}$-д буюу таван орчим савлалтад хоёр дахь дүүжинд бүрэн шилжинэ.

**Олимпиадын арга барил.** Тэгш хэмтэй системд тэгшитгэл бичихээсээ өмнө горимуудыг тэгш хэмээс нь таа. Тэгвэл горим бүр нэг координаттай бодлого болж, (7) шууд хэрэглэгдэнэ. Ерөнхийдөө $N$ координат $N$ хувийн горимтой.

:::summary
- Гармоник хэлбэлзэл: $\boxed{\ddot x = -\omega^2x \Rightarrow x = A\cos(\omega t+\varphi)}$, пүршний хувьд $E = \tfrac12 kA^2$.
- Аливаа бага хэлбэлзэл: $\boxed{\omega^2 = U''(q_0)/M(q_0)}$.
- Физик дүүжин: $\boxed{\omega^2 = mgd/(I_{\text{cm}}+md^2)}$.
- Их далайц: $\boxed{T/T_0 = 1/\operatorname{AGM}(1,\cos(\theta_0/2)) \approx 1+\theta_0^2/16}$.
- Сул унтралт: $\boxed{x = Ae^{-\beta t}\cos(\omega_1t+\varphi)}$, $\omega_1^2 = \omega_0^2-\beta^2$, $Q = \omega_0/2\beta$.
- Албадмал хэлбэлзэл: $\boxed{A = f_0/\sqrt{(\omega_0^2-\omega^2)^2+4\beta^2\omega^2}}$, хагас чадлын өргөн $2\beta$.
- Холбоост дүүжин: $\boxed{\omega_1^2 = g/\ell, \quad \omega_2^2 = g/\ell+2\kappa/m}$.
:::

## Further reading

- Resnick, Halliday and Krane, *Physics*, Volume 1, 17-р бүлэг, 17-1-ээс 17-8-р хэсэг (гармоник хэлбэлзэл, дүүжин, туслах тойрог, унтралт, албадмал хэлбэлзэл; олон дасгалтай).
- Resnick, Halliday and Krane, *Physics*, Volume 1, 15-р бүлэг, 15-4-р хэсэг (Архимедийн хууль, хөвж буй цилиндрт ашиглав).
- Resnick, Halliday and Krane, *Physics*, Volume 2, 36-р бүлэг, 36-7-р хэсэг (цахилгаан хэлхээн дэх унтрах ба албадмал хэлбэлзэл).

<!-- figures: 1) reference circle with the projected point, velocity and acceleration vectors; 2) U-tube with levels displaced by x; 3) rotating hoop with bead, forces in the rotating frame; 4) effective potential U(θ) of the bead for Ω below, at and above Ω_c; 5) T/T0 versus amplitude, exact and series; 6) x(t) for under-, critical and over-damping; 7) resonance amplitude and phase curves for several Q; 8) the two normal modes and the beat pattern of x1(t), x2(t) -->
<!-- omitted: nothing from the brief. Not covered: dry friction and quadratic drag, parametric resonance, general matrix method for N coupled oscillators. Books: coupled pendulums, the AGM, quality factor and the half-power width are derived directly in the note and are not attributed to the listed chapters. -->
