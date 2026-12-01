---
topic: mechanics
order: 11
summary_en: Use momentum conservation and the centre-of-mass frame to solve collision, explosion and variable-mass problems quickly, and derive every result used.
summary_mn: Импульс хадгалагдах хууль болон масс төвийн тооллын системийг ашиглан мөргөлдөөн, дэлбэрэлт, хувьсах масстай биеийн бодлогыг хурдан бодож, хэрэглэсэн үр дүн бүрийг гарган авна.
---

<!-- en -->
# Momentum, the centre of mass and collisions

During a collision or an explosion the forces are huge, brief and usually unknown. Momentum lets us connect the state before to the state after without knowing them. The centre of mass then splits a complicated motion into a simple overall motion and an internal one. Olympiad problems use these two ideas constantly, from stacked balls to rockets and particle decays. This note derives the tools and shows how to choose the system and the frame so that the algebra stays short.

## Momentum and impulse

**Assumptions.** Speeds are much smaller than the speed of light, so masses are constant and momentum is $m\vec v$. We work in an inertial frame (see [Newton's laws and constraints](#/notes/newtons-laws-and-constraints)).

The **momentum** of a particle is $\vec p = m\vec v$. It is a vector, with units $\text{kg}\cdot\text{m/s}$, which equal $\text{N}\cdot\text{s}$.

:::derivation Impulse and momentum
For a particle of constant mass, Newton's second law is

$$
\vec F = m\frac{d\vec v}{dt} = \frac{d(m\vec v)}{dt} = \frac{d\vec p}{dt} .
$$

Here $\vec F$ is the net force. Multiply by $dt$:

$$
\vec F\,dt = d\vec p . \tag{1}
$$

Integrate from $t_1$ to $t_2$:

$$
\vec J \equiv \int_{t_1}^{t_2} \vec F\,dt = \vec p_2 - \vec p_1 . \tag{2}
$$

The vector $\vec J$ is called the **impulse** of the force.
:::

In one dimension, $J$ is the area under the graph of $F(t)$. Area below the time axis counts as negative. The average force is defined as the constant force with the same area, $\bar F = J/\Delta t$. Two forces with very different shapes give the same change of momentum if their areas are equal. For a triangular pulse, the peak force is twice the average force.

:::example A ball hit by a bat
A $0.15\ \text{kg}$ ball arrives at $40\ \text{m/s}$ and leaves in the opposite direction at $50\ \text{m/s}$. Contact lasts $1.0\ \text{ms}$.

Take the outgoing direction as positive:

$$
J = m(v_2 - v_1) = 0.15\,(50 - (-40)) = 13.5\ \text{N}\cdot\text{s} .
$$

The average force is $\bar F = J/\Delta t \approx 1.4\times10^4\ \text{N}$. The weight of the ball is only $1.5\ \text{N}$.
:::

This example shows the **impulse approximation**. During a very short collision, ordinary forces such as gravity and friction on a level table give a negligible impulse. So momentum just before equals momentum just after, even though external forces act. The approximation fails if an external force becomes huge during the collision too. A ball striking the floor is an example: the floor's normal force is not negligible.

### When is momentum conserved?

Write (1) for a whole system (the next section proves that internal forces cancel):

$$
\frac{d\vec P}{dt} = \vec F_{\text{ext}} . \tag{3}
$$

This is a vector equation. Each component holds separately. If $F_{\text{ext},x} = 0$, then $P_x$ is constant, even if $P_y$ changes. A block sliding down a wedge that rests on a smooth table is the standard case. Gravity and the table's force are vertical, so the horizontal momentum of block plus wedge is conserved. The vertical momentum is not.

**Technique.** Before writing any equation, state the system, the direction and the time interval. Then ask which external forces have a component along that direction.

## The centre of mass

For particles of masses $m_i$ at positions $\vec r_i$, with total mass $M = \sum m_i$, the **centre of mass** (CM) is

$$
\vec R = \frac{1}{M}\sum_i m_i \vec r_i . \tag{4}
$$

It is an average position, weighted by mass. For two particles it lies on the line joining them and divides it in the ratio $m_2 : m_1$, closer to the heavier one.

:::derivation Motion of the centre of mass
We assume the system contains the same particles at all times, and that internal forces obey Newton's third law.

Differentiate (4) once:

$$
M\dot{\vec R} = \sum_i m_i \dot{\vec r}_i = \vec P . \tag{5}
$$

Differentiate again:

$$
M\ddot{\vec R} = \sum_i m_i \ddot{\vec r}_i .
$$

By Newton's second law, $m_i\ddot{\vec r}_i$ is the total force on particle $i$. Split it into an external part and the forces $\vec f_{ij}$ from the other particles $j$:

$$
M\ddot{\vec R} = \sum_i \vec F_i^{\text{ext}} + \sum_i\sum_{j\ne i} \vec f_{ij} .
$$

The double sum can be grouped in pairs $\vec f_{ij} + \vec f_{ji}$. By the third law each pair is zero. Therefore

$$
M\ddot{\vec R} = \vec F_{\text{ext}} . \tag{6}
$$
:::

The CM moves like a single particle of mass $M$ acted on by the sum of the external forces. Internal forces, however violent, cannot move it. Equation (6) says nothing about rotation or deformation; for rotation see [rigid-body rotation](#/notes/rigid-body-rotation).

:::example A shell that splits at the top
A shell would land a distance $d$ from the gun. At the top of its path it splits into two equal pieces. One piece is momentarily at rest after the explosion and falls straight down. Where does the other land? Neglect air resistance.

The explosion gives no vertical velocity to the first piece, so the second has none either (vertical momentum is conserved). Both pieces land at the same time. Until then the only external force is gravity, so the CM follows the old parabola and lands at $d$. The first piece lands under the top, at $d/2$. Then

$$
d = \frac{d/2 + x}{2} \quad\Rightarrow\quad x = \frac{3d}{2} .
$$
:::

:::check
Does the CM of a firework move differently after it explodes?
:::
:::answer
No. The explosion forces are internal and cancel in pairs. Without air resistance, the CM continues along the same parabola until the first fragment hits the ground. After that the ground exerts a new external force. With air resistance the total drag on the fragments differs from the drag on the intact shell, so the CM path does change, but not because of the internal forces directly.
:::

### Continuous bodies

For a continuous body the sum becomes an integral:

$$
\vec R = \frac1M\int \vec r\,dm . \tag{7}
$$

The method is always the same. Cut the body into pieces whose own CM is obvious. Write $dm$ with one variable. Use symmetry to remove components before integrating.

:::derivation Centre of mass of a rod
A thin rod lies from $x = 0$ to $x = L$ with mass per length $\lambda(x)$. A piece $dx$ has mass $dm = \lambda\,dx$, so

$$
X = \frac{\int_0^L x\,\lambda\,dx}{\int_0^L \lambda\,dx} .
$$

If $\lambda$ is constant, $X = (L^2/2)/L = L/2$. If $\lambda = kx$, then $X = (kL^3/3)/(kL^2/2) = 2L/3$. The point shifts toward the heavy end, as it should.
:::

:::derivation Centre of mass of a semicircular wire
A uniform wire forms the upper half of a circle of radius $R$ centred at the origin. By symmetry $X = 0$. An arc element at angle $\varphi$ has mass $dm = (M/\pi)\,d\varphi$ and height $y = R\sin\varphi$. Then

$$
Y = \frac1M\int_0^\pi R\sin\varphi\,\frac{M}{\pi}\,d\varphi = \frac{2R}{\pi} \approx 0.64R . \tag{8}
$$
:::

:::derivation Centre of mass of a solid hemisphere
A uniform solid hemisphere of radius $R$ and density $\rho$ has its flat face in the plane $z = 0$. By symmetry the CM is on the $z$ axis. Slice it into discs of thickness $dz$. The disc at height $z$ has radius squared $R^2 - z^2$, so $dm = \rho\pi(R^2 - z^2)\,dz$. The numerator of (7) is

$$
\int_0^R z\,\rho\pi(R^2 - z^2)\,dz = \rho\pi\left(\frac{R^4}{2} - \frac{R^4}{4}\right) = \frac{\rho\pi R^4}{4} .
$$

The mass is $M = \tfrac23\rho\pi R^3$. Dividing,

$$
Z = \frac{3R}{8} . \tag{9}
$$
:::

The hemisphere's CM is lower than the wire's, because most of the solid's volume is near the wide base.

**Technique: negative mass.** A body with a hole is a full body plus a piece of negative mass. Take a uniform disc of radius $R$ with a circular hole of radius $R/2$ centred a distance $R/2$ to the right of the centre. The removed mass is one quarter of the full disc. So

$$
X = \frac{1\cdot 0 - \tfrac14\cdot\tfrac R2}{1 - \tfrac14} = -\frac R6 .
$$

## The centre-of-mass frame

The **CM frame** moves with velocity $\vec V = \dot{\vec R}$ and keeps its axes unrotated. Velocities in it are $\vec v_i' = \vec v_i - \vec V$. By (5), the total momentum in this frame is $\sum m_i\vec v_i' = \vec P - M\vec V = 0$. If $\vec F_{\text{ext}} = 0$, then $\vec V$ is constant and the CM frame is inertial.

:::derivation König's theorem
Write each velocity as $\vec v_i = \vec V + \vec v_i'$. The kinetic energy is

$$
K = \sum_i \tfrac12 m_i (\vec V + \vec v_i')^2 = \tfrac12\Big(\sum_i m_i\Big) V^2 + \vec V\cdot\sum_i m_i\vec v_i' + \sum_i\tfrac12 m_i v_i'^2 .
$$

The middle sum is the total momentum in the CM frame, which is zero. Hence

$$
K = \tfrac12 M V^2 + K_{\text{cm}} . \tag{10}
$$

Here $K_{\text{cm}} = \sum \tfrac12 m_i v_i'^2$ is the kinetic energy measured in the CM frame.
:::

Equation (10) is pure kinematics and holds even when the CM accelerates. Its physical message is important. In an isolated system, $\tfrac12 MV^2$ is locked: momentum conservation fixes $\vec V$. Only $K_{\text{cm}}$ can turn into heat, deformation or new particles. It can also grow, if an explosion releases stored energy.

### Two bodies and the reduced mass

Define the relative velocity $\vec v_{\text{rel}} = \vec v_1 - \vec v_2$. It is the same in every inertial frame.

:::derivation Kinetic energy and reduced mass
With $M = m_1 + m_2$ and $\vec V = (m_1\vec v_1 + m_2\vec v_2)/M$,

$$
\vec v_1' = \vec v_1 - \vec V = \frac{m_2}{M}\vec v_{\text{rel}}, \qquad \vec v_2' = -\frac{m_1}{M}\vec v_{\text{rel}} . \tag{11}
$$

Both momenta in the CM frame have the same size, $\mu v_{\text{rel}}$, where

$$
\mu = \frac{m_1 m_2}{m_1 + m_2} \tag{12}
$$

is the **reduced mass**. The kinetic energy is

$$
K_{\text{cm}} = \tfrac12 m_1\frac{m_2^2}{M^2}v_{\text{rel}}^2 + \tfrac12 m_2\frac{m_1^2}{M^2}v_{\text{rel}}^2 = \tfrac12\mu v_{\text{rel}}^2 . \tag{13}
$$
:::

Limits: if $m_2 \gg m_1$, then $\mu \approx m_1$; the heavy body just acts as a wall. If $m_1 = m_2 = m$, then $\mu = m/2$.

So $\tfrac12\mu v_{\text{rel}}^2$ is the **largest energy available for deformation** in a two-body collision with no external impulse. The same formula handles other questions at once. Two blocks joined by a spring have maximum compression when $v_{\text{rel}} = 0$, so $\tfrac12 kx_{\max}^2 = \tfrac12\mu v_{\text{rel}}^2$, using the initial relative speed. For an explosion that releases energy $Q$ into two fragments of a body, $Q = \tfrac12\mu v_{\text{rel}}^2$ gives their separation speed.

:::check
Can two bodies collide so that all of the kinetic energy is lost? When?
:::
:::answer
Yes, if and only if the total momentum is zero in the frame used ($\vec V = 0$) and they end at rest, for instance two equal lumps of clay meeting head-on with equal speeds. If $\vec V \ne 0$, the energy $\tfrac12 MV^2$ must survive. We assume no external impulse and no stored rotation.
:::

## Collisions in one dimension

**Assumptions.** The bodies move along one line, do not rotate, and external impulses are negligible. Before the collision the velocities are $u_1, u_2$; after it they are $v_1, v_2$. All are signed numbers. Momentum is always conserved:

$$
m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2 . \tag{14}
$$

A collision is **elastic** if kinetic energy is also conserved. This is a good model for hard steel balls and exact for many atomic collisions. It is poor for clay.

:::derivation Final velocities in an elastic collision
Energy conservation gives $m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2)$. Factorise:

$$
m_1(u_1 - v_1)(u_1 + v_1) = m_2(v_2 - u_2)(v_2 + u_2) .
$$

From (14), $m_1(u_1 - v_1) = m_2(v_2 - u_2)$. If a collision really happens this is not zero, so we may divide:

$$
u_1 + v_1 = v_2 + u_2 \quad\Rightarrow\quad v_1 - v_2 = -(u_1 - u_2) . \tag{15}
$$

The relative velocity reverses. Now we have two linear equations. Put $v_2 = v_1 + u_1 - u_2$ into (14) and solve:

$$
v_1 = \frac{(m_1 - m_2)u_1 + 2m_2u_2}{m_1 + m_2}, \qquad v_2 = \frac{(m_2 - m_1)u_2 + 2m_1u_1}{m_1 + m_2} . \tag{16}
$$
:::

**The shortcut.** In the CM frame the total momentum is zero before and after, and the energy is unchanged. So each body keeps its speed and simply turns round: $v_i - V = -(u_i - V)$. Therefore

$$
v_i = 2V - u_i, \qquad V = \frac{m_1u_1 + m_2u_2}{m_1 + m_2} . \tag{17}
$$

Velocities **reflect in the CM velocity**. In an exam, compute $V$, then reflect. This is faster and safer than remembering (16).

| Case | $v_1$ | $v_2$ |
| --- | --- | --- |
| $m_1 = m_2$ | $u_2$ | $u_1$ |
| $m_2 \gg m_1$ | $2u_2 - u_1$ | $u_2$ |
| $m_1 \gg m_2$, $u_2 = 0$ | $u_1$ | $2u_1$ |

Equal masses exchange velocities. A very light ball bouncing off a wall at rest reverses. A very heavy ball sends a light one off at twice its own speed.

:::derivation Energy transferred to a target at rest
With $u_2 = 0$, (16) gives $v_2 = 2m_1u_1/(m_1 + m_2)$. The fraction of energy transferred is

$$
\eta = \frac{\tfrac12 m_2 v_2^2}{\tfrac12 m_1 u_1^2} = \frac{4m_1m_2}{(m_1 + m_2)^2} . \tag{18}
$$

It equals 1 only for equal masses.
:::

This is why reactors slow neutrons with light nuclei. In one head-on collision a neutron gives about 89% of its energy to a deuteron (mass ratio 2) but only 28% to a carbon nucleus (mass ratio 12).

:::example Stacked balls
A small ball of mass $m = 58\ \text{g}$ sits just above a large ball of mass $M = 0.60\ \text{kg}$. They are dropped together so that the large ball falls $h = 1.0\ \text{m}$. How high does the small ball rise above the collision point? Take all collisions elastic and the radii small compared with $h$.

**Model.** Imagine a tiny gap between the balls. Then there are two separate collisions: first the large ball with the floor, then the two balls with each other.

**Step 1.** Both arrive with speed $v = \sqrt{2gh} \approx 4.4\ \text{m/s}$. Take up as positive. The large ball bounces to $+v$. The small ball still has $-v$.

**Step 2.** The CM velocity is $V = (M - m)v/(M + m)$. Reflect the small ball with (17):

$$
v_m = 2V - (-v) = \frac{3M - m}{M + m}\,v .
$$

**Step 3.** The height is proportional to speed squared:

$$
h_m = \left(\frac{3M - m}{M + m}\right)^2 h .
$$

The numbers give $v_m \approx 2.65v$ and $h_m \approx 7.0\ \text{m}$.

**Limits.** For $M \gg m$, $v_m \to 3v$ and $h_m \to 9h$. For $m = M$, $v_m = v$: the balls just exchange velocities. For $m = 3M$ the formula gives $v_m = 0$, so the upper ball stops.

**Reality check.** Real balls lose energy. If both collisions have restitution $e = 0.8$ (defined below), the same steps give $v_m \approx 1.95v$ and a height of about $3.8\ \text{m}$.
:::

### Inelastic collisions and restitution

The **coefficient of restitution** is the ratio of separation speed to approach speed:

$$
e = -\frac{v_1 - v_2}{u_1 - u_2} . \tag{19}
$$

$e = 1$ is elastic. $e = 0$ is **perfectly inelastic**: the bodies move on together. For ordinary collisions $0 \le e \le 1$. Taking $e$ as a constant is an empirical model; real values depend somewhat on impact speed. In the CM frame each velocity reverses and is multiplied by $e$:

$$
v_i = V - e\,(u_i - V) . \tag{20}
$$

:::derivation Energy lost in terms of e and reduced mass
No external impulse acts, so $V$ is the same before and after. By (10) and (13),

$$
K_{\text{before}} = \tfrac12 MV^2 + \tfrac12\mu v_{\text{rel}}^2, \qquad K_{\text{after}} = \tfrac12 MV^2 + \tfrac12\mu (e\,v_{\text{rel}})^2 ,
$$

where $v_{\text{rel}} = u_1 - u_2$. Subtract:

$$
\Delta K_{\text{lost}} = \tfrac12\mu v_{\text{rel}}^2\,(1 - e^2) . \tag{21}
$$
:::

No force law was needed. The answer is frame independent, as heat produced must be.

:::example Ballistic pendulum
A $10\ \text{g}$ bullet lodges in a $2.0\ \text{kg}$ block hanging on strings. The block rises $12\ \text{cm}$. Find the bullet speed.

Split the motion into two stages with different laws. **Impact:** momentum is conserved horizontally, energy is not: $mu = (M + m)V$. **Swing:** energy is conserved, momentum is not: $V = \sqrt{2gH} \approx 1.53\ \text{m/s}$. So

$$
u = \frac{M + m}{m}\sqrt{2gH} \approx 3.1\times10^2\ \text{m/s} .
$$

The fraction of energy lost in the impact is $M/(M + m) = 99.5\%$.
:::

**A useful series.** A ball dropped from height $h$ onto a floor rebounds with speed multiplied by $e$ each time. Flight times form a geometric series, so the total time until it stops is

$$
T = \sqrt{\frac{2h}{g}}\left(1 + 2e + 2e^2 + \dots\right) = \sqrt{\frac{2h}{g}}\,\frac{1 + e}{1 - e} .
$$

For $h = 1.0\ \text{m}$ and $e = 0.80$ this is $4.1\ \text{s}$: infinitely many bounces in a finite time.

## Collisions in two dimensions

In a plane, momentum gives two equations and an elastic collision gives one more. The two final velocities have four unknown components. So one number must come from the geometry of the impact or from a measured angle.

For smooth spheres, the contact force acts along the line of centres. So each sphere keeps its velocity component perpendicular to that line. Along the line, treat the collision as one-dimensional with (20). Friction and spin are neglected.

:::derivation The 90 degree rule
Assume equal masses, an elastic collision, a target at rest, and no spin. Momentum conservation, after dividing by $m$, is

$$
\vec u = \vec v_1 + \vec v_2 .
$$

Energy conservation, after dividing by $m/2$, is $u^2 = v_1^2 + v_2^2$. Square the first equation:

$$
u^2 = v_1^2 + v_2^2 + 2\,\vec v_1\cdot\vec v_2 .
$$

Comparing the two,

$$
\vec v_1\cdot\vec v_2 = 0 . \tag{22}
$$

Either the final velocities are perpendicular, or one of them is zero (a head-on hit stops the incoming ball).
:::

The momentum diagram is a right triangle with $\vec u$ as hypotenuse. By Thales' theorem, the tip of $\vec v_1$ lies on a circle whose diameter is $\vec u$. If the collision loses energy, $u^2 > v_1^2 + v_2^2$, so $\vec v_1\cdot\vec v_2 > 0$ and the angle is less than $90^\circ$.

:::example Billiard shot
A ball at $2.0\ \text{m/s}$ hits an identical ball at rest. The struck ball leaves at $30^\circ$ to the original direction. By (22) the cue ball leaves at $60^\circ$ on the other side. From the right triangle,

$$
v_2 = u\cos30^\circ \approx 1.7\ \text{m/s}, \qquad v_1 = u\sin30^\circ = 1.0\ \text{m/s} .
$$

Real billiard balls spin, which bends these paths afterwards.
:::

### The CM-frame circle

For unequal masses with the target at rest, $V = m_1u/(m_1 + m_2)$. In the CM frame an elastic collision keeps each speed and only rotates the line of motion, by some angle $\chi$. The incoming body has CM-frame speed $m_2u/(m_1 + m_2)$. Adding $\vec V$ back,

$$
v_{1x} = V + \frac{m_2 u}{m_1 + m_2}\cos\chi, \qquad v_{1y} = \frac{m_2 u}{m_1 + m_2}\sin\chi . \tag{23}
$$

So the tip of $\vec v_1$ lies on a circle of radius $m_2u/(m_1 + m_2)$ centred at the tip of $\vec V$. Draw the circle and every possible outcome is visible.

If $m_1 > m_2$, the origin lies outside the circle. The largest deflection is where $\vec v_1$ is tangent to it:

$$
\sin\theta_{\max} = \frac{\text{radius}}{V} = \frac{m_2}{m_1} . \tag{24}
$$

A heavy particle cannot be turned back by a light one at rest. If $m_1 = m_2$, the circle passes through the origin and we recover the 90° rule. If $m_1 < m_2$, every direction is possible.

## Variable mass: the rocket

Equation (3) applies to a **fixed set of particles**. A rocket body is not such a set, since fuel leaves it. The safe method is to follow everything that was inside at time $t$ until time $t + dt$.

:::derivation Rocket equation
Assume one-dimensional motion, non-relativistic speeds, and exhaust leaving at a constant speed $u$ relative to the rocket. At time $t$ the rocket has mass $m$ and velocity $v$. During $dt$ its mass changes by $dm$, with $dm < 0$. So gas of mass $-dm$ is ejected, with velocity $v - u$ in the ground frame (using $v + dv - u$ changes only second-order terms).

Momentum of the same matter before and after:

$$
p(t) = mv, \qquad p(t + dt) = (m + dm)(v + dv) + (-dm)(v - u) .
$$

Expand and drop the product $dm\,dv$:

$$
dp = m\,dv + u\,dm .
$$

Set $dp = F_{\text{ext}}\,dt$:

$$
m\frac{dv}{dt} = F_{\text{ext}} - u\frac{dm}{dt} . \tag{25}
$$

With no external force, $dv = -u\,dm/m$. Integrate from mass $m_0$ to mass $m$:

$$
\Delta v = u\ln\frac{m_0}{m} . \tag{26}
$$
:::

The term $-u\,dm/dt$ is positive and is called the **thrust**. The result (26) does not depend on how fast the fuel burns. It checks out: it vanishes if no fuel is burned, and has units of speed. If little fuel is burned, $\ln(m_0/m) \approx \Delta m/m_0$, which is ordinary recoil.

In uniform gravity, for vertical flight without drag, $F_{\text{ext}} = -mg$, and (25) integrates to $v - v_0 = u\ln(m_0/m) - gt$. A slow burn wastes speed. Lift-off needs thrust greater than $mg$.

**Numbers.** With $u = 3.0\ \text{km/s}$ and $m_0/m = 5$, $\Delta v \approx 4.8\ \text{km/s}$. Reaching low orbit needs roughly $9.4\ \text{km/s}$ including losses (a typical engineering figure, not derived here). One stage would need $m_0/m \approx 23$. This is why rockets drop empty stages.

### Gaining and losing mass in general

If the matter gained or lost has velocity $w$ in the ground frame, the same steps with $w$ in place of $v - u$ give

$$
m\frac{dv}{dt} = F_{\text{ext}} + (w - v)\frac{dm}{dt} . \tag{27}
$$

:::pitfall Writing F = d(mv)/dt for a variable mass
Expanding $F = d(mv)/dt = m\,dv/dt + v\,dm/dt$ looks natural but silently assumes $w = 0$ in (27). It also depends on the frame through $v$, although forces do not. Test it on a cart leaking sand with no horizontal force. The sand leaves with the cart's velocity, $w = v$, so (27) gives $dv/dt = 0$: correct. The blind formula predicts that the cart speeds up. It is right only when the added or removed matter is at rest in your frame. Always write the momentum of a fixed set of matter at $t$ and $t + dt$.
:::

:::example Sand on a conveyor belt
Sand falls vertically at $\sigma = 20\ \text{kg/s}$ onto a horizontal belt moving at constant $v = 1.5\ \text{m/s}$. Find the extra force and power needed. Neglect losses in the motor and rollers.

**Force.** Take the belt with the sand on it. Here $w = 0$ horizontally, $dv/dt = 0$ and $dm/dt = \sigma$. Equation (27) gives

$$
F = \sigma v = 30\ \text{N} .
$$

**Power.** The motor delivers $P = Fv = \sigma v^2 = 45\ \text{W}$.

**Kinetic energy.** The sand gains it at the rate $\tfrac12\sigma v^2 = 22.5\ \text{W}$. Half is missing.

**Where it goes.** Each grain lands with no horizontal speed and must slide before it moves with the belt. In the belt's frame it arrives with speed $v$ and comes to rest, so friction turns $\tfrac12 v^2$ per unit mass into heat. This is true for any friction law.

**Check** with a constant coefficient $\mu_k = 0.50$. A grain accelerates at $\mu_k g$ for $t = v/(\mu_k g) \approx 0.31\ \text{s}$. The belt moves $vt$, the grain only $vt/2$. The slip is $vt/2 \approx 0.23\ \text{m}$, and friction force times slip is $\mu_k mg\cdot vt/2 = \tfrac12 mv^2$.
:::

:::example Pulling a chain off a heap
One end of a chain with mass per length $\lambda = 0.50\ \text{kg/m}$ is lifted at constant speed $v = 2.0\ \text{m/s}$ from a small heap on the floor. Find the force when a length $y = 1.0\ \text{m}$ hangs. Assume each link is jerked from rest to speed $v$.

The moving part has mass $\lambda y$ and constant velocity. It gains mass at rate $\lambda v$ from matter with $w = 0$. Equation (27) reads $0 = F - \lambda yg - \lambda v^2$, so

$$
F = \lambda(gy + v^2) \approx 6.9\ \text{N} .
$$

The power $Fv = \lambda gyv + \lambda v^3$ exceeds the rate of increase of mechanical energy, $\lambda gyv + \tfrac12\lambda v^3$. The difference is lost in the jerks. Do **not** use energy conservation here. For more chain practice, try [the chain problem](#/problems/p03-chain).
:::

:::check
Why does a gun recoil less if it is held firmly against the shoulder?
:::
:::answer
The momentum given to bullet and gases is the same. Held firmly, gun and shoulder recoil together, so a much larger mass takes the opposite momentum $p$. Its speed $p/M$ and energy $p^2/2M$ are much smaller. For $p = 8\ \text{N}\cdot\text{s}$, a free $4\ \text{kg}$ gun moves at $2\ \text{m/s}$ with $8\ \text{J}$; with an effective mass of $60\ \text{kg}$ the figures are $0.13\ \text{m/s}$ and $0.53\ \text{J}$. A loosely held gun gains speed first and then strikes the shoulder.
:::

:::summary
$$
\vec J = \int\vec F\,dt = \Delta\vec p, \qquad M\ddot{\vec R} = \vec F_{\text{ext}}
$$

$$
K = \tfrac12 MV^2 + K_{\text{cm}}, \qquad K_{\text{cm}} = \tfrac12\mu v_{\text{rel}}^2 \ \text{(two bodies)}
$$

$$
v_i = V - e(u_i - V), \qquad \Delta K_{\text{lost}} = \tfrac12\mu v_{\text{rel}}^2(1 - e^2)
$$

$$
m\frac{dv}{dt} = F_{\text{ext}} + (w - v)\frac{dm}{dt}, \qquad \Delta v = u\ln\frac{m_0}{m}
$$

Checklist: choose the system, find the conserved components, separate collision from the motion before and after, and try the CM frame.
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Vol. 1, chapter 6 (momentum, impulse and two-body collisions).
- Resnick, Halliday, Krane, *Physics*, Vol. 1, chapter 7, sections 7-2 to 7-6 (centre of mass and variable-mass systems).
- Resnick, Halliday, Krane, *Physics*, Vol. 1, sections 11-8 and 13-5 (kinetic energy in collisions and centre-of-mass energy).

<!-- mn -->
# Импульс, масс төв ба мөргөлдөөн

Мөргөлдөөн эсвэл дэлбэрэлтийн үед үйлчлэх хүч маш их, богино хугацааных бөгөөд ихэвчлэн тодорхойгүй байдаг. Импульс (momentum) нь эдгээр хүчийг мэдэхгүйгээр өмнөх ба дараах төлөвийг холбох боломж олгоно. Харин масс төв (centre of mass) нь нарийн төвөгтэй хөдөлгөөнийг ерөнхий энгийн хөдөлгөөн, дотоод хөдөлгөөн хоёрт салгана. Олимпиадын бодлогод энэ хоёр санаа давхарласан бөмбөгнөөс эхлээд пуужин, бөөмийн задрал хүртэл байнга тааралддаг. Энэ тэмдэглэлд эдгээр аргыг гарган авч, алгебрыг богино байлгахын тулд систем болон тооллын системийг хэрхэн сонгохыг үзүүлнэ.

## Импульс ба хүчний импульс

**Таамаглал.** Хурд гэрлийн хурдаас хамаагүй бага тул масс тогтмол, импульс нь $m\vec v$ байна. Инерциал тооллын системд ажиллана ([Ньютоны хуулиуд ба холбоос](#/notes/newtons-laws-and-constraints)-ыг үз).

Материал цэгийн **импульс** (momentum) нь $\vec p = m\vec v$. Энэ бол вектор хэмжигдэхүүн, нэгж нь $\text{kg}\cdot\text{m/s}$ буюу $\text{N}\cdot\text{s}$.

:::derivation Хүчний импульс ба импульсийн өөрчлөлт
Тогтмол масстай цэгийн хувьд Ньютоны хоёрдугаар хууль:

$$
\vec F = m\frac{d\vec v}{dt} = \frac{d(m\vec v)}{dt} = \frac{d\vec p}{dt} .
$$

Энд $\vec F$ нь тэнцүү хүч. $dt$-ээр үржүүлбэл

$$
\vec F\,dt = d\vec p . \tag{1}
$$

$t_1$-ээс $t_2$ хүртэл интегралчилвал

$$
\vec J \equiv \int_{t_1}^{t_2} \vec F\,dt = \vec p_2 - \vec p_1 . \tag{2}
$$

$\vec J$ векторыг **хүчний импульс** (impulse) гэнэ.
:::

Нэг хэмжээст хөдөлгөөнд $J$ нь $F(t)$ графикийн доорх талбай юм. Хугацааны тэнхлэгээс доош талбайг сөрөг тэмдэгтэй авна. Ижил талбай өгөх тогтмол хүчийг дундаж хүч гэнэ: $\bar F = J/\Delta t$. Хэлбэрээрээ тэс өөр хоёр хүчний талбай тэнцүү бол импульсийн ижил өөрчлөлт өгнө. Гурвалжин хэлбэрийн импульсийн хувьд хамгийн их хүч нь дундажаас хоёр дахин их.

:::example Цохиураар цохисон бөмбөг
$0.15\ \text{kg}$ масстай бөмбөг $40\ \text{m/s}$ хурдтай ирээд эсрэг чиглэлд $50\ \text{m/s}$ хурдтай буцна. Шүргэлцэх хугацаа $1.0\ \text{ms}$.

Буцах чиглэлийг эерэг гэвэл:

$$
J = m(v_2 - v_1) = 0.15\,(50 - (-40)) = 13.5\ \text{N}\cdot\text{s} .
$$

Дундаж хүч $\bar F = J/\Delta t \approx 1.4\times10^4\ \text{N}$. Бөмбөгний жин ердөө $1.5\ \text{N}$.
:::

Энэ жишээ **импульсийн ойролцоог** (impulse approximation) харуулна. Маш богино мөргөлдөөний хугацаанд хүндийн хүч, хэвтээ ширээний үрэлт зэрэг энгийн хүчнүүдийн импульс үл тоохоор бага байдаг. Тиймээс гадаад хүч үйлчилж байсан ч мөргөлдөхийн дөнгөж өмнөх ба дөнгөж дараах импульс тэнцүү. Хэрэв мөргөлдөөний үед гадаад хүч бас маш их болбол энэ ойролцоо хүчингүй. Шаланд мөргөх бөмбөг бол жишээ: шалны нормаль хүчийг тоохгүй байж болохгүй.

### Импульс хэзээ хадгалагдах вэ?

(1)-ийг бүхэл системд бичье (дотоод хүчнүүд устдагийг дараагийн хэсэгт батална):

$$
\frac{d\vec P}{dt} = \vec F_{\text{ext}} . \tag{3}
$$

Энэ бол вектор тэгшитгэл. Компонент бүр нь тусдаа биелнэ. Хэрэв $F_{\text{ext},x} = 0$ бол $P_y$ өөрчлөгдөж байсан ч $P_x$ тогтмол. Гөлгөр ширээн дээрх шааны дагуу гулсах бие бол сонгодог жишээ. Хүндийн хүч болон ширээний хүч босоо чигтэй тул бие, шаа хоёрын хэвтээ импульс хадгалагдана. Босоо импульс хадгалагдахгүй.

**Арга барил.** Тэгшитгэл бичихээс өмнө систем, чиглэл, хугацааны завсрыг тогтоо. Дараа нь аль гадаад хүч тэр чиглэлд компоненттэй байгааг асуу.

## Масс төв

$\vec r_i$ байрлалд орших $m_i$ масстай, нийт масс нь $M = \sum m_i$ цэгүүдийн **масс төв** (centre of mass, CM):

$$
\vec R = \frac{1}{M}\sum_i m_i \vec r_i . \tag{4}
$$

Энэ бол массаар жинлэсэн дундаж байрлал. Хоёр цэгийн хувьд масс төв тэдгээрийг холбосон хэрчим дээр оршиж, түүнийг $m_2 : m_1$ харьцаагаар хуваана. Иймээс хүнд биед ойр байна.

:::derivation Масс төвийн хөдөлгөөн
Систем үргэлж нэг л цэгүүдээс тогтоно, дотоод хүчнүүд Ньютоны гуравдугаар хуулийг дагана гэж үзнэ.

(4)-ийг нэг удаа уламжлавал

$$
M\dot{\vec R} = \sum_i m_i \dot{\vec r}_i = \vec P . \tag{5}
$$

Дахин уламжлавал

$$
M\ddot{\vec R} = \sum_i m_i \ddot{\vec r}_i .
$$

Ньютоны хоёрдугаар хуулиар $m_i\ddot{\vec r}_i$ нь $i$ дугаар цэгт үйлчлэх нийт хүч. Түүнийг гадаад хэсэг ба бусад $j$ цэгээс үйлчлэх $\vec f_{ij}$ хүчнүүдэд задалбал:

$$
M\ddot{\vec R} = \sum_i \vec F_i^{\text{ext}} + \sum_i\sum_{j\ne i} \vec f_{ij} .
$$

Давхар нийлбэрийг $\vec f_{ij} + \vec f_{ji}$ хосуудаар бүлэглэж болно. Гуравдугаар хуулиар хос бүр тэг. Иймд

$$
M\ddot{\vec R} = \vec F_{\text{ext}} . \tag{6}
$$
:::

Масс төв нь гадаад хүчнүүдийн нийлбэр үйлчлэх $M$ масстай нэг цэг шиг хөдөлнө. Дотоод хүч хэчнээн их байсан ч масс төвийг хөдөлгөж чадахгүй. (6) тэгшитгэл эргэлт, деформацын тухай юу ч хэлэхгүй; эргэлтийг [хатуу биеийн эргэлт](#/notes/rigid-body-rotation) тэмдэглэлээс үз.

:::example Оргил цэг дээрээ хагарсан сум
Сум буунаас $d$ зайд унах ёстой байжээ. Замынхаа орой дээр тэр тэнцүү хоёр хэсэг болно. Нэг хэсэг нь дэлбэрсний дараа агшин зуур тайван байгаад эгц доош унана. Нөгөө нь хаана унах вэ? Агаарын эсэргүүцлийг тоохгүй.

Дэлбэрэлт эхний хэсэгт босоо хурд өгөөгүй тул хоёр дахь нь ч босоо хурдгүй (босоо импульс хадгалагдана). Хоёр хэсэг нэг зэрэг унана. Энэ хүртэл гадаад хүч нь зөвхөн хүндийн хүч тул масс төв хуучин параболоор явж $d$ цэгт унана. Эхний хэсэг оройн доор $d/2$ цэгт унана. Тэгвэл

$$
d = \frac{d/2 + x}{2} \quad\Rightarrow\quad x = \frac{3d}{2} .
$$
:::

:::check
Салют дэлбэрсний дараа түүний масс төв өөрөөр хөдөлж эхлэх үү?
:::
:::answer
Үгүй. Дэлбэрэлтийн хүчнүүд дотоод хүч бөгөөд хос хосоороо устдаг. Агаарын эсэргүүцэлгүй бол эхний хэлтэрхий газарт хүрэх хүртэл масс төв мөн л параболоор явна. Түүний дараа газрын зүгээс шинэ гадаад хүч үйлчилнэ. Агаарын эсэргүүцэлтэй үед хэлтэрхийнүүдэд үйлчлэх нийт эсэргүүцэл бүтэн сумныхаас өөр тул масс төвийн зам өөрчлөгдөнө, гэхдээ энэ нь дотоод хүчнээс шууд болсон хэрэг биш.
:::

### Тасралтгүй биет

Тасралтгүй биеийн хувьд нийлбэр интеграл болно:

$$
\vec R = \frac1M\int \vec r\,dm . \tag{7}
$$

Арга нь үргэлж ижил. Биеийг өөрийн масс төв нь илэрхий хэсгүүдэд хуваа. $dm$-ийг нэг хувьсагчаар илэрхийл. Интегралчлахаас өмнө тэгш хэмийг ашиглан зарим компонентыг хас.

:::derivation Савхны масс төв
Нарийн савх $x = 0$-ээс $x = L$ хүртэл орших бөгөөд нэгж уртын масс нь $\lambda(x)$. $dx$ хэсгийн масс $dm = \lambda\,dx$ тул

$$
X = \frac{\int_0^L x\,\lambda\,dx}{\int_0^L \lambda\,dx} .
$$

$\lambda$ тогтмол бол $X = (L^2/2)/L = L/2$. $\lambda = kx$ бол $X = (kL^3/3)/(kL^2/2) = 2L/3$. Масс төв хүлээгдэж байснаар хүнд төгсгөл рүү шилжинэ.
:::

:::derivation Хагас тойрог утасны масс төв
Нэгэн төрлийн утас нь координатын эхэд төвтэй, $R$ радиустай тойргийн дээд хагас болно. Тэгш хэмээр $X = 0$. $\varphi$ өнцгийн дэх нумын элементийн масс $dm = (M/\pi)\,d\varphi$, өндөр нь $y = R\sin\varphi$. Тэгвэл

$$
Y = \frac1M\int_0^\pi R\sin\varphi\,\frac{M}{\pi}\,d\varphi = \frac{2R}{\pi} \approx 0.64R . \tag{8}
$$
:::

:::derivation Битүү хагас бөмбөрцгийн масс төв
$R$ радиустай, $\rho$ нягттай нэгэн төрлийн хагас бөмбөрцгийн хавтгай тал $z = 0$ хавтгайд байна. Тэгш хэмээр масс төв $z$ тэнхлэг дээр байна. $dz$ зузаантай дискүүдэд зүсэе. $z$ өндрийн дискийн радиусын квадрат $R^2 - z^2$ тул $dm = \rho\pi(R^2 - z^2)\,dz$. (7)-ийн хүртвэр нь

$$
\int_0^R z\,\rho\pi(R^2 - z^2)\,dz = \rho\pi\left(\frac{R^4}{2} - \frac{R^4}{4}\right) = \frac{\rho\pi R^4}{4} .
$$

Масс нь $M = \tfrac23\rho\pi R^3$. Хуваавал

$$
Z = \frac{3R}{8} . \tag{9}
$$
:::

Битүү хагас бөмбөрцгийн масс төв утасныхаас доор байна, учир нь эзэлхүүний ихэнх нь өргөн суурийн орчим байдаг.

**Арга барил: сөрөг масс.** Нүхтэй бие бол бүтэн бие дээр сөрөг масстай хэсэг нэмсэнтэй адил. $R$ радиустай нэгэн төрлийн дискээс, төвөөс баруун тийш $R/2$ зайд төвтэй, $R/2$ радиустай дугуй нүх гаргая. Авсан масс бүтэн дискийн дөрөвний нэг. Иймд

$$
X = \frac{1\cdot 0 - \tfrac14\cdot\tfrac R2}{1 - \tfrac14} = -\frac R6 .
$$

## Масс төвийн тооллын систем

**Масс төвийн систем** (CM frame) нь $\vec V = \dot{\vec R}$ хурдтай хөдөлж, тэнхлэгүүд нь эргэдэггүй систем. Үүн дэх хурднууд $\vec v_i' = \vec v_i - \vec V$. (5) ёсоор энэ систем дэх нийт импульс $\sum m_i\vec v_i' = \vec P - M\vec V = 0$. Хэрэв $\vec F_{\text{ext}} = 0$ бол $\vec V$ тогтмол, масс төвийн систем инерциал байна.

:::derivation Кёнигийн теорем
Хурд бүрийг $\vec v_i = \vec V + \vec v_i'$ гэж бичье. Кинетик энерги нь

$$
K = \sum_i \tfrac12 m_i (\vec V + \vec v_i')^2 = \tfrac12\Big(\sum_i m_i\Big) V^2 + \vec V\cdot\sum_i m_i\vec v_i' + \sum_i\tfrac12 m_i v_i'^2 .
$$

Дундах нийлбэр нь масс төвийн систем дэх нийт импульс тул тэг. Иймээс

$$
K = \tfrac12 M V^2 + K_{\text{cm}} . \tag{10}
$$

Энд $K_{\text{cm}} = \sum \tfrac12 m_i v_i'^2$ нь масс төвийн системд хэмжсэн кинетик энерги.
:::

(10) бол цэвэр кинематикийн харьцаа бөгөөд масс төв хурдатгалтай үед ч биелнэ. Физик утга нь чухал. Битүү системд $\tfrac12 MV^2$ нь «түгжигдсэн»: импульс хадгалагдах хууль $\vec V$-г тогтоодог. Зөвхөн $K_{\text{cm}}$ л дулаан, деформац буюу шинэ бөөм болон хувирч чадна. Дэлбэрэлтээр хуримтлагдсан энерги чөлөөлөгдөхөд тэр өсч ч болно.

### Хоёр бие ба хураангуйлсан масс

Харьцангуй хурдыг (relative velocity) $\vec v_{\text{rel}} = \vec v_1 - \vec v_2$ гэж тодорхойлно. Энэ нь инерциал систем бүрт ижил.

:::derivation Кинетик энерги ба хураангуйлсан масс
$M = m_1 + m_2$, $\vec V = (m_1\vec v_1 + m_2\vec v_2)/M$ гэдгээс

$$
\vec v_1' = \vec v_1 - \vec V = \frac{m_2}{M}\vec v_{\text{rel}}, \qquad \vec v_2' = -\frac{m_1}{M}\vec v_{\text{rel}} . \tag{11}
$$

Масс төвийн системд хоёр импульсийн хэмжээ ижил, $\mu v_{\text{rel}}$ байна. Энд

$$
\mu = \frac{m_1 m_2}{m_1 + m_2} \tag{12}
$$

нь **хураангуйлсан масс** (reduced mass). Кинетик энерги нь

$$
K_{\text{cm}} = \tfrac12 m_1\frac{m_2^2}{M^2}v_{\text{rel}}^2 + \tfrac12 m_2\frac{m_1^2}{M^2}v_{\text{rel}}^2 = \tfrac12\mu v_{\text{rel}}^2 . \tag{13}
$$
:::

Хязгаарын тохиолдлууд: $m_2 \gg m_1$ бол $\mu \approx m_1$; хүнд бие ханы үүрэг гүйцэтгэнэ. $m_1 = m_2 = m$ бол $\mu = m/2$.

Ийнхүү $\tfrac12\mu v_{\text{rel}}^2$ нь гадаад импульсгүй хоёр биеийн мөргөлдөөнд **деформацад зарцуулах боломжтой хамгийн их энерги** юм. Мөн томьёо бусад асуултыг шууд шийднэ. Пүршээр холбосон хоёр биеийн агшилт $v_{\text{rel}} = 0$ үед хамгийн их тул $\tfrac12 kx_{\max}^2 = \tfrac12\mu v_{\text{rel}}^2$, энд анхны харьцангуй хурдыг авна. Бие дэлбэрэн $Q$ энерги чөлөөлж хоёр хэсэг болбол $Q = \tfrac12\mu v_{\text{rel}}^2$ нь салах хурдыг өгнө.

:::check
Хоёр бие кинетик энергиа бүгдийг нь алдахаар мөргөлдөж болох уу? Хэзээ?
:::
:::answer
Болно. Зөвхөн сонгосон системд нийт импульс тэг ($\vec V = 0$) бөгөөд биеүд тайван болоход. Жишээ нь тэнцүү хоёр шавар бөөм ижил хурдтайгаар эсрэг чиглэлд мөргөлдөх. Хэрэв $\vec V \ne 0$ бол $\tfrac12 MV^2$ энерги заавал үлдэнэ. Гадаад импульс ба эргэлтэнд хуримтлагдах энерги байхгүй гэж үзлээ.
:::
## Нэг хэмжээст мөргөлдөөн

**Таамаглал.** Биеүд нэг шулууны дагуу хөдөлнө, эргэхгүй, гадаад импульсийг тоохгүй. Мөргөлдөхөөс өмнөх хурднууд $u_1, u_2$, дараах нь $v_1, v_2$. Бүгд тэмдэгт тоо. Импульс үргэлж хадгалагдана:

$$
m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2 . \tag{14}
$$

Кинетик энерги мөн хадгалагдвал мөргөлдөөнийг **харимхай** (elastic) гэнэ. Хатуу ган бөмбөлөгийн хувьд энэ сайн загвар, олон атомын мөргөлдөөнд яг биелнэ. Шаврын хувьд тохирохгүй.

:::derivation Харимхай мөргөлдөөний дараах хурдууд
Энерги хадгалагдахаас $m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2)$. Үржигдэхүүнээр задалбал:

$$
m_1(u_1 - v_1)(u_1 + v_1) = m_2(v_2 - u_2)(v_2 + u_2) .
$$

(14)-өөс $m_1(u_1 - v_1) = m_2(v_2 - u_2)$. Мөргөлдөөн үнэхээр болсон бол энэ тэг биш тул хувааж болно:

$$
u_1 + v_1 = v_2 + u_2 \quad\Rightarrow\quad v_1 - v_2 = -(u_1 - u_2) . \tag{15}
$$

Харьцангуй хурд эсрэгээр өөрчлөгдөнө. Одоо хоёр шугаман тэгшитгэлтэй. $v_2 = v_1 + u_1 - u_2$-г (14)-д орлуулж бодвол:

$$
v_1 = \frac{(m_1 - m_2)u_1 + 2m_2u_2}{m_1 + m_2}, \qquad v_2 = \frac{(m_2 - m_1)u_2 + 2m_1u_1}{m_1 + m_2} . \tag{16}
$$
:::

**Товч арга.** Масс төвийн системд нийт импульс өмнө нь ч, дараа нь ч тэг, энерги өөрчлөгдөхгүй. Иймд бие бүр хурдныхаа хэмжээг хадгалж, зүгээ эсрэг болгоно: $v_i - V = -(u_i - V)$. Тиймээс

$$
v_i = 2V - u_i, \qquad V = \frac{m_1u_1 + m_2u_2}{m_1 + m_2} . \tag{17}
$$

Хурднууд **масс төвийн хурдны хувьд толин тусна**. Шалгалт дээр $V$-г олоод толин тусга. Энэ нь (16)-г цээжлэхээс хурдан, найдвартай.

| Тохиолдол | $v_1$ | $v_2$ |
| --- | --- | --- |
| $m_1 = m_2$ | $u_2$ | $u_1$ |
| $m_2 \gg m_1$ | $2u_2 - u_1$ | $u_2$ |
| $m_1 \gg m_2$, $u_2 = 0$ | $u_1$ | $2u_1$ |

Тэнцүү масстай биеүд хурдаа солилцоно. Тайван хананд мөргөх маш хөнгөн бөмбөг эсрэг буцна. Маш хүнд бөмбөг хөнгөн бөмбөгийг өөрийн хурднаас хоёр дахин их хурдтай илгээнэ.

:::derivation Тайван байгаа байд шилжих энерги
$u_2 = 0$ үед (16)-аас $v_2 = 2m_1u_1/(m_1 + m_2)$. Шилжсэн энергийн хувь нь

$$
\eta = \frac{\tfrac12 m_2 v_2^2}{\tfrac12 m_1 u_1^2} = \frac{4m_1m_2}{(m_1 + m_2)^2} . \tag{18}
$$

Зөвхөн масс тэнцүү үед л 1-тэй тэнцнэ.
:::

Цөмийн реакторт нейтроныг хөнгөн цөмүүдээр удаашруулдаг нь үүний учир юм. Нэг төвийн мөргөлдөөнд нейтрон энергийнхаа ойролцоогоор 89%-ийг дейтронд (массын харьцаа 2), ердөө 28%-ийг нүүрстөрөгчийн цөмд (харьцаа 12) өгнө.

:::example Давхарласан бөмбөгүүд
$m = 58\ \text{g}$ масстай жижиг бөмбөг $M = 0.60\ \text{kg}$ масстай том бөмбөгний яг дээр байна. Тэдгээрийг хамт нь тавихад том бөмбөг $h = 1.0\ \text{m}$ унана. Жижиг бөмбөг мөргөлдөөний цэгээс хэр өндөр хөөрөх вэ? Бүх мөргөлдөөн харимхай, радиусууд $h$-тэй харьцуулахад бага.

**Загвар.** Бөмбөгүүдийн хооронд чамгүй бага зай байна гэж төсөөлье. Тэгвэл хоёр тусдаа мөргөлдөөн болно: эхлээд том бөмбөг шаланд, дараа нь хоёр бөмбөг хоорондоо.

**1-р алхам.** Хоёулан $v = \sqrt{2gh} \approx 4.4\ \text{m/s}$ хурдтай ирнэ. Дээшээ чиглэлийг эерэг гэье. Том бөмбөг $+v$ хурдтай ойно. Жижиг нь $-v$ хэвээр.

**2-р алхам.** Масс төвийн хурд $V = (M - m)v/(M + m)$. Жижиг бөмбөгийн хурдыг (17)-оор толин тусгавал:

$$
v_m = 2V - (-v) = \frac{3M - m}{M + m}\,v .
$$

**3-р алхам.** Өндөр нь хурдны квадраттай пропорциональ:

$$
h_m = \left(\frac{3M - m}{M + m}\right)^2 h .
$$

Тоог орлуулбал $v_m \approx 2.65v$, $h_m \approx 7.0\ \text{m}$.

**Хязгаарын тохиолдол.** $M \gg m$ бол $v_m \to 3v$, $h_m \to 9h$. $m = M$ бол $v_m = v$: бөмбөгүүд хурдаа солилцоно. $m = 3M$ үед $v_m = 0$ тул дээд бөмбөг зогсоно.

**Бодит байдал.** Жинхэнэ бөмбөг энерги алддаг. Хоёр мөргөлдөөний сэргэлтийн коэффициент $e = 0.8$ (доор тодорхойлно) бол мөн л алхмуудаар $v_m \approx 1.95v$, өндөр нь ойролцоогоор $3.8\ \text{m}$ болно.
:::

### Харимхай бус мөргөлдөөн ба сэргэлт

**Сэргэлтийн коэффициент** (coefficient of restitution) нь салах хурдыг ойртох хурдад харьцуулсан харьцаа:

$$
e = -\frac{v_1 - v_2}{u_1 - u_2} . \tag{19}
$$

$e = 1$ бол харимхай. $e = 0$ бол **туйлын харимхай бус** (perfectly inelastic): биеүд хамтаа хөдөлнө. Энгийн мөргөлдөөнд $0 \le e \le 1$. $e$-г тогтмол гэж авах нь туршлагын загвар; бодит утга нь мөргөлтийн хурдаас бага зэрэг хамаардаг. Масс төвийн системд хурд бүр эсрэг болж $e$ дахин өөрчлөгдөнө:

$$
v_i = V - e\,(u_i - V) . \tag{20}
$$

:::derivation Алдагдах энергийг e ба хураангуйлсан массаар илэрхийлэх
Гадаад импульс байхгүй тул $V$ өмнө, дараа нь ижил. (10), (13)-аар

$$
K_{\text{before}} = \tfrac12 MV^2 + \tfrac12\mu v_{\text{rel}}^2, \qquad K_{\text{after}} = \tfrac12 MV^2 + \tfrac12\mu (e\,v_{\text{rel}})^2 ,
$$

энд $v_{\text{rel}} = u_1 - u_2$. Хасвал:

$$
\Delta K_{\text{lost}} = \tfrac12\mu v_{\text{rel}}^2\,(1 - e^2) . \tag{21}
$$
:::

Хүчний хууль огт хэрэг болсонгүй. Хариу нь тооллын системээс хамаарахгүй: ялгарсан дулаан ийм л байх ёстой.

:::example Баллистик дүүжин
$10\ \text{g}$ масстай сум утсанд өлгөсөн $2.0\ \text{kg}$ модон блокт шигдэнэ. Блок $12\ \text{cm}$ өргөгдөнө. Сумны хурдыг ол.

Хөдөлгөөнийг өөр өөр хууль үйлчлэх хоёр үе шатанд хуваа. **Шигдэлт:** хэвтээ импульс хадгалагдана, энерги үгүй: $mu = (M + m)V$. **Савлалт:** энерги хадгалагдана, импульс үгүй: $V = \sqrt{2gH} \approx 1.53\ \text{m/s}$. Иймд

$$
u = \frac{M + m}{m}\sqrt{2gH} \approx 3.1\times10^2\ \text{m/s} .
$$

Шигдэх үед алдагдсан энергийн хувь $M/(M + m) = 99.5\%$.
:::

**Ашигтай цуваа.** $h$ өндрөөс шаланд унасан бөмбөгний хурд ойх бүрт $e$ дахин өөрчлөгдөнө. Нисэх хугацаанууд геометр прогресс үүсгэх тул зогстолх нийт хугацаа:

$$
T = \sqrt{\frac{2h}{g}}\left(1 + 2e + 2e^2 + \dots\right) = \sqrt{\frac{2h}{g}}\,\frac{1 + e}{1 - e} .
$$

$h = 1.0\ \text{m}$, $e = 0.80$ бол $4.1\ \text{s}$: төгсгөлгүй олон ойлт төгсгөлөг хугацаанд болно.

## Хоёр хэмжээст мөргөлдөөн

Хавтгай дээр импульс хоёр тэгшитгэл, харимхай мөргөлдөөн бас нэгийг өгнө. Хоёр эцсийн хурд дөрвөн үл мэдэгдэх компоненттай. Тиймээс нэг хэмжигдэхүүнийг мөргөлтийн геометрээс эсвэл хэмжсэн өнцгөөс авна.

Гөлгөр бөмбөлөгүүдийн хувьд шүргэлцэх хүч төвүүдийг холбосон шулууны дагуу үйлчилнэ. Иймд бөмбөлөг бүр тэр шулуунд перпендикуляр хурдны компонентаа хадгална. Шулууны дагуухь мөргөлдөөнийг (20)-оор нэг хэмжээст мэт бодно. Үрэлт ба эргэлтийг тоохгүй.

:::derivation 90 градусын дүрэм
Масс тэнцүү, мөргөлдөөн харимхай, бай тайван, эргэлтгүй гэж үзнэ. Импульсийн хуулийг $m$-ээр хуваавал

$$
\vec u = \vec v_1 + \vec v_2 .
$$

Энергийн хуулийг $m/2$-д хуваавал $u^2 = v_1^2 + v_2^2$. Эхний тэгшитгэлийг квадрат зэрэгт дэвшүүлье:

$$
u^2 = v_1^2 + v_2^2 + 2\,\vec v_1\cdot\vec v_2 .
$$

Хоёрыг харьцуулбал

$$
\vec v_1\cdot\vec v_2 = 0 . \tag{22}
$$

Эцсийн хурднууд перпендикуляр, эсвэл аль нэг нь тэг (төвийн цохилтод ирж буй бөмбөлөг зогсоно).
:::

Импульсийн диаграм (momentum diagram) нь $\vec u$ гипотенузтай тэгш өнцөгт гурвалжин. Фалесийн теорем ёсоор $\vec v_1$-ийн төгсгөл нь $\vec u$ диаметртай тойрог дээр оршино. Энерги алдвал $u^2 > v_1^2 + v_2^2$ тул $\vec v_1\cdot\vec v_2 > 0$, өнцөг $90^\circ$-аас бага.

:::example Бильярдын цохилт
$2.0\ \text{m/s}$ хурдтай бөмбөлөг тайван байгаа ижил бөмбөлөгийг мөргөнө. Мөргүүлсэн бөмбөлөг анхны чиглэлээс $30^\circ$ өнцгөөр явна. (22) ёсоор цохигч бөмбөлөг нөгөө талд $60^\circ$-аар явна. Тэгш өнцөгт гурвалжнаас

$$
v_2 = u\cos30^\circ \approx 1.7\ \text{m/s}, \qquad v_1 = u\sin30^\circ = 1.0\ \text{m/s} .
$$

Жинхэнэ бильярдын бөмбөлөг эргэлддэг тул дараа нь зам нь муруйна.
:::

### Масс төвийн системийн тойрог

Масс нь тэнцүү биш, бай тайван үед $V = m_1u/(m_1 + m_2)$. Масс төвийн системд харимхай мөргөлдөөн хурдны хэмжээг хадгалж, зөвхөн хөдөлгөөний шулууныг $\chi$ өнцгөөр эргүүлнэ. Ирж буй биеийн энэ систем дэх хурд $m_2u/(m_1 + m_2)$. $\vec V$-г буцааж нэмбэл

$$
v_{1x} = V + \frac{m_2 u}{m_1 + m_2}\cos\chi, \qquad v_{1y} = \frac{m_2 u}{m_1 + m_2}\sin\chi . \tag{23}
$$

Иймд $\vec v_1$-ийн төгсгөл $\vec V$-ийн төгсгөлд төвтэй, $m_2u/(m_1 + m_2)$ радиустай тойрог дээр байна. Тойрог зурахад боломжтой бүх үр дүн харагдана.

$m_1 > m_2$ бол координатын эх тойргийн гадна оршино. $\vec v_1$ тойргийг шүргэх үед хазайлт хамгийн их:

$$
\sin\theta_{\max} = \frac{\text{radius}}{V} = \frac{m_2}{m_1} . \tag{24}
$$

Хүнд бөөмийг тайван хөнгөн бөөм буцааж чадахгүй. $m_1 = m_2$ бол тойрог эхийг дайрч, 90°-ын дүрэм гарна. $m_1 < m_2$ бол ямар ч чиглэл боломжтой.

## Хувьсах масс: пуужин

(3) тэгшитгэл **тогтмол цэгүүдийн бүрдэлд** хэрэглэгдэнэ. Пуужингийн бие ийм бүрдэл биш, учир нь түлш гарч одно. Найдвартай арга нь $t$ мөчид дотор байсан бүхнийг $t + dt$ хүртэл дагах юм.

:::derivation Пуужингийн тэгшитгэл
Хөдөлгөөн нэг хэмжээст, хурд релятивист биш, хий пуужинтай харьцангуй $u$ тогтмол хурдтай гарна гэж үзнэ. $t$ мөчид пуужингийн масс $m$, хурд $v$. $dt$ хугацаанд масс нь $dm$-ээр өөрчлөгдөнө, $dm < 0$. Иймд $-dm$ масстай хий газрын системд $v - u$ хурдтай гарна ($v + dv - u$ гэж аввал зөвхөн хоёрдугаар эрэмбийн гишүүн өөрчлөгдөнө).

Нэг л бодисын өмнөх ба дараах импульс:

$$
p(t) = mv, \qquad p(t + dt) = (m + dm)(v + dv) + (-dm)(v - u) .
$$

Задалж $dm\,dv$ үржвэрийг орхивол:

$$
dp = m\,dv + u\,dm .
$$

$dp = F_{\text{ext}}\,dt$ гэвэл:

$$
m\frac{dv}{dt} = F_{\text{ext}} - u\frac{dm}{dt} . \tag{25}
$$

Гадаад хүчгүй бол $dv = -u\,dm/m$. $m_0$ массаас $m$ хүртэл интегралчилвал:

$$
\Delta v = u\ln\frac{m_0}{m} . \tag{26}
$$
:::

$-u\,dm/dt$ гишүүн эерэг бөгөөд үүнийг **түлхэх хүч** (thrust) гэнэ. (26) үр дүн түлш хэр хурдан шатахаас хамаарахгүй. Шалгалт: түлш шатаагүй бол тэг болно, нэгж нь хурдных. Бага түлш шатвал $\ln(m_0/m) \approx \Delta m/m_0$ буюу энгийн ухралт гарна.

Нэгэн төрлийн хүндийн оронд, эсэргүүцэлгүй босоо нислэгт $F_{\text{ext}} = -mg$ бөгөөд (25)-аас $v - v_0 = u\ln(m_0/m) - gt$. Удаан шатах нь хурдыг үрэнэ. Хөөрөхийн тулд түлхэх хүч $mg$-ээс их байх хэрэгтэй.

**Тоон жишээ.** $u = 3.0\ \text{km/s}$, $m_0/m = 5$ бол $\Delta v \approx 4.8\ \text{km/s}$. Нам тойрог замд гарахад алдагдлыг оруулаад ойролцоогоор $9.4\ \text{km/s}$ хэрэгтэй (инженерийн типийн утга, энд гаргахгүй). Нэг шаттай пуужинд $m_0/m \approx 23$ хэрэг болно. Пуужингууд хоосон шатаа хаядаг нь үүний учир.

### Масс нэмэгдэх, хорогдох ерөнхий тохиолдол

Нэмэгдэх буюу алдагдах бодисын газрын систем дэх хурд $w$ бол $v - u$-ийн оронд $w$ тавиад мөн л алхмуудыг хийхэд:

$$
m\frac{dv}{dt} = F_{\text{ext}} + (w - v)\frac{dm}{dt} . \tag{27}
$$

:::pitfall Хувьсах массанд F = d(mv)/dt гэж бичих
$F = d(mv)/dt = m\,dv/dt + v\,dm/dt$ гэж задлах нь зүйн мэт харагдавч (27)-д $w = 0$ гэж чимээгүй үзсэн хэрэг юм. Мөн $v$-ээр дамжин тооллын системээс хамаарна, гэтэл хүч хамаардаггүй. Хэвтээ хүч үйлчлээгүй, элс нь гоожиж яваа тэрэг дээр шалга. Элс тэргний хурдтайгаар салах тул $w = v$, (27)-оос $dv/dt = 0$: зөв. Сохор томьёо тэрэг хурдасна гэж хэлнэ. Тэр нь зөвхөн нэмэгдэх эсвэл авагдах бодис таны системд тайван үед л зөв. Ямагт тогтмол бодисын бүрдлийн $t$ ба $t + dt$ дэх импульсийг бич.
:::

:::example Туузан дамжуулагч дээрх элс
Хэвтээ тууз $v = 1.5\ \text{m/s}$ тогтмол хурдтай хөдөлж, дээр нь элс $\sigma = 20\ \text{kg/s}$ зарцуулгатай эгц дээрээс унана. Нэмэлт хүч ба чадлыг ол. Хөдөлгүүр, булны алдагдлыг тоохгүй.

**Хүч.** Туузыг дээрх элстэй нь авья. Энд хэвтээ чигт $w = 0$, $dv/dt = 0$, $dm/dt = \sigma$. (27)-оос

$$
F = \sigma v = 30\ \text{N} .
$$

**Чадал.** Хөдөлгүүр $P = Fv = \sigma v^2 = 45\ \text{W}$ өгнө.

**Кинетик энерги.** Элсний кинетик энерги $\tfrac12\sigma v^2 = 22.5\ \text{W}$ хурдаар өснө. Тал нь дутаж байна.

**Хаашаа одсон бэ?** Элсний ширхэг бүр хэвтээ хурдгүй бууж, туузтай хамт хөдөлж эхлэхээс өмнө гулсана. Туузын системд тэр $v$ хурдтай ирээд зогсоно, иймд үрэлт нэгж масс бүрт $\tfrac12 v^2$ энергийг дулаан болгоно. Энэ нь үрэлтийн аливаа хуульд биелнэ.

**Шалгалт.** $\mu_k = 0.50$ тогтмол гэье. Ширхэг $\mu_k g$ хурдатгалтайгаар $t = v/(\mu_k g) \approx 0.31\ \text{s}$ хурдана. Тууз $vt$, ширхэг ердөө $vt/2$ явна. Гулсалт $vt/2 \approx 0.23\ \text{m}$ бөгөөд үрэлтийн хүчийг гулсалтаар үржвэл $\mu_k mg\cdot vt/2 = \tfrac12 mv^2$.
:::

:::example Овоолсон гинжийг татах
Нэгж уртын масс нь $\lambda = 0.50\ \text{kg/m}$ гинжийн нэг үзүүрийг шалан дээрх жижиг овооноос $v = 2.0\ \text{m/s}$ тогтмол хурдтай өргөнө. $y = 1.0\ \text{m}$ урт хэсэг өлгөгдсөн үеийн хүчийг ол. Холбоос бүр тайвнаас $v$ хурд хүртэл гэнэт угзардана гэж үз.

Хөдөлж буй хэсгийн масс $\lambda y$, хурд тогтмол. Тэр $w = 0$ бодисоос $\lambda v$ зарцуулгатайгаар масс нэмнэ. (27) нь $0 = F - \lambda yg - \lambda v^2$ болох тул

$$
F = \lambda(gy + v^2) \approx 6.9\ \text{N} .
$$

Чадал $Fv = \lambda gyv + \lambda v^3$ нь механик энергийн өсөх хурд $\lambda gyv + \tfrac12\lambda v^3$-ээс их. Ялгавар нь гэнэт угзралтад алдагдана. Энд энерги хадгалагдах хуулийг хэрэглэж **болохгүй**. Гинжийн бодлогод нэмж дасгаллахын тулд [гинжийн бодлого](#/problems/p03-chain)-ыг үз.
:::

:::check
Бууг мөрөнд бат нааж барихад ухралт яагаад бага мэдрэгддэг вэ?
:::
:::answer
Сум ба хийд өгөх импульс ижил. Бат барихад буу, мөр хамтаа ухрах тул хамаагүй их масс эсрэг $p$ импульсийг авна. Түүний $p/M$ хурд, $p^2/2M$ энерги нь хариу бага. $p = 8\ \text{N}\cdot\text{s}$ үед чөлөөт $4\ \text{kg}$ буу $2\ \text{m/s}$ хурдтай, $8\ \text{J}$ энергитэй; үйлчлэх масс $60\ \text{kg}$ бол $0.13\ \text{m/s}$, $0.53\ \text{J}$ болно. Сул барьсан буу эхлээд хурд авч, дараа нь мөрийг цохино.
:::

:::summary
$$
\vec J = \int\vec F\,dt = \Delta\vec p, \qquad M\ddot{\vec R} = \vec F_{\text{ext}}
$$

$$
K = \tfrac12 MV^2 + K_{\text{cm}}, \qquad K_{\text{cm}} = \tfrac12\mu v_{\text{rel}}^2 \ \text{(two bodies)}
$$

$$
v_i = V - e(u_i - V), \qquad \Delta K_{\text{lost}} = \tfrac12\mu v_{\text{rel}}^2(1 - e^2)
$$

$$
m\frac{dv}{dt} = F_{\text{ext}} + (w - v)\frac{dm}{dt}, \qquad \Delta v = u\ln\frac{m_0}{m}
$$

Шалгах жагсаалт: системээ сонго, хадгалагдах компонентыг ол, мөргөлдөөнийг өмнөх ба дараах хөдөлгөөнөөс салга, масс төвийн системийг туршиж үз.
:::

## Нэмж унших
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 6-р бүлэг (импульс, хүчний импульс, хоёр биеийн мөргөлдөөн).
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 7-р бүлэг, 7-2–7-6 (масс төв ба хувьсах масстай систем).
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 11-8, 13-5 (мөргөлдөөн дэх кинетик энерги ба масс төвийн энерги).

<!-- figures: 1) F(t) pulse with equal-area average force; 2) shell splitting at the top, with CM parabola and both pieces; 3) semicircular wire, hemisphere disc slice and disc with hole; 4) 1-D collision in lab and CM frames; 5) stacked balls, three stages; 6) momentum right triangle for the 90 degree rule; 7) CM-frame circle for m1 greater than, equal to and less than m2; 8) rocket at t and t+dt; 9) sand on a conveyor belt; 10) chain lifted from a heap -->
<!-- omitted: oblique collisions with friction or spin; a full worked oblique smooth-sphere problem; multistage rocket optimisation; relativistic collisions. The falling-chain case was left for problem p03-chain, whose statement was not available, so check that the link wording matches it. -->
