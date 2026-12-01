---
topic: mechanics
order: 12
summary_en: Compute moments of inertia, write the rotational equation of motion about a correct point, and solve rolling, slipping and impact problems with every result derived.
summary_mn: Инерцийн моментыг тооцоолж, эргэлтийн хөдөлгөөний тэгшитгэлийг зөв цэгийн хувьд бичиж, өнхрөлт, гулсалт, цохилтын бодлогыг үр дүн бүрийг гарган авч бодно.
---

<!-- en -->
# Rigid-body rotation and rolling

Real bodies do not only move from place to place; they also turn. This note builds the tools for turning: angular velocity, angular momentum, torque and the moment of inertia. We then use them on statics, rolling, sliding and impacts. These problems appear in every olympiad, and most mistakes in them come from choosing the wrong point for torques.

## Angular velocity and angular momentum

**Assumptions.** Speeds are non-relativistic. A **rigid body** is one in which the distance between any two points never changes. This fails for soft bodies, and for impacts where we care about vibration.

### Kinematics of rotation

Let a body turn about a fixed axis, and let $\theta$ be the angle of one line painted on it. The **angular velocity** and **angular acceleration** are

$$
\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} .
$$

Every line in the body turns through the same angle, so $\omega$ and $\alpha$ belong to the whole body. If $\alpha$ is constant, integration gives the same forms as in linear motion: $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \tfrac12\alpha t^2$ and $\omega^2 = \omega_0^2 + 2\alpha\theta$.

The vector $\vec\omega$ points along the axis, with its direction given by the right-hand rule. A point at position $\vec r$ (measured from any point on the axis) moves on a circle of radius $r_\perp$, its distance from the axis. Its speed is $\omega r_\perp$ and its direction is perpendicular to both the axis and $\vec r$. Both facts are contained in $\vec v = \vec\omega\times\vec r$. Its acceleration has a tangential part $\alpha r_\perp$ and a centripetal part $\omega^2 r_\perp$ toward the axis.

A body that moves and turns at once is described by the velocity of one chosen point A plus a rotation about A. For any other point B,

$$
\vec v_B = \vec v_A + \vec\omega\times(\vec r_B - \vec r_A) . \tag{1}
$$

The reason: as seen from A, point B keeps a fixed distance, so all it can do is rotate. The vector $\vec\omega$ does not depend on which point A we choose.

### Torque and angular momentum of a particle

For a particle with momentum $\vec p = m\vec v$ at position $\vec r$ from an origin O, define the **angular momentum** $\vec L = \vec r\times\vec p$ and the **torque** of a force $\vec\tau = \vec r\times\vec F$. Both depend on the choice of O. The size of the torque is $F d$, where $d$ is the **lever arm**: the distance from O to the line of the force.

:::derivation Rate of change of angular momentum for a particle
O is fixed in an inertial frame. Differentiate with the product rule:

$$
\frac{d\vec L}{dt} = \frac{d\vec r}{dt}\times\vec p + \vec r\times\frac{d\vec p}{dt} .
$$

The first term is $\vec v\times m\vec v = 0$. In the second, $d\vec p/dt = \vec F$. Hence

$$
\frac{d\vec L}{dt} = \vec\tau . \tag{2}
$$
:::

A particle moving in a straight line past O has angular momentum $mvd$, constant if no force acts. So angular momentum does not require anything to go round.

### A system of particles

:::derivation Angular momentum of a system about a fixed point
Sum (2) over all particles, with $\vec L = \sum\vec r_i\times\vec p_i$. The force on particle $i$ is an external force plus forces $\vec f_{ij}$ from the other particles. Internal forces come in pairs with $\vec f_{ji} = -\vec f_{ij}$. The torque of one pair is

$$
\vec r_i\times\vec f_{ij} + \vec r_j\times\vec f_{ji} = (\vec r_i - \vec r_j)\times\vec f_{ij} .
$$

We assume the pair acts **along the line joining the two particles**. Then the cross product is zero. This is stronger than the third law alone. Only external torques remain:

$$
\frac{d\vec L}{dt} = \vec\tau_{\text{ext}} . \tag{3}
$$
:::

If the external torque about O has no component along some axis through O, that component of $\vec L$ is conserved. This is the rotational partner of momentum conservation (see [momentum and collisions](#/notes/momentum-and-collisions)).

### When may the reference point move?

Let Q be any moving point, with acceleration $\vec a_Q$. Write $\vec\rho_i = \vec r_i - \vec r_Q$, and define the angular momentum as an observer travelling with Q (without rotating) would: $\vec L_Q = \sum\vec\rho_i\times m_i\dot{\vec\rho}_i$.

:::derivation Torque equation about a moving point
Differentiate. The term $\dot{\vec\rho}_i\times m_i\dot{\vec\rho}_i$ vanishes, so

$$
\frac{d\vec L_Q}{dt} = \sum\vec\rho_i\times m_i\ddot{\vec\rho}_i = \sum\vec\rho_i\times m_i(\ddot{\vec r}_i - \vec a_Q) .
$$

The first part is the external torque $\vec\tau_Q$ about Q, as before. In the second, $\sum m_i\vec\rho_i = M\vec\rho_{\text{cm}}$, where $M$ is the total mass and $\vec\rho_{\text{cm}}$ points from Q to the centre of mass (CM). Therefore

$$
\frac{d\vec L_Q}{dt} = \vec\tau_Q - M\vec\rho_{\text{cm}}\times\vec a_Q . \tag{4}
$$
:::

The extra term is the torque of a pseudo-force $-M\vec a_Q$ acting at the CM. It vanishes in three cases:

1. Q does not accelerate.
2. Q is the centre of mass ($\vec\rho_{\text{cm}} = 0$), however it accelerates.
3. $\vec a_Q$ points along the line from Q to the CM.

The safe choices are therefore **a point fixed in an inertial frame** or **the centre of mass**. A point that is only at rest for an instant is not automatically safe: it may still be accelerating.

### Splitting the angular momentum

:::derivation Orbital and spin parts
Take a fixed origin O. Let $\vec R$ and $\vec V$ be the position and velocity of the CM, and write $\vec r_i = \vec R + \vec r_i'$, $\vec v_i = \vec V + \vec v_i'$. Expand $\sum m_i(\vec R + \vec r_i')\times(\vec V + \vec v_i')$. The two cross terms contain $\sum m_i\vec r_i'$ or $\sum m_i\vec v_i'$, which are zero by the definition of the CM. So

$$
\vec L = \vec R\times M\vec V + \vec L_{\text{cm}} . \tag{5}
$$
:::

The first part is the angular momentum of the whole mass moving with the CM. The second is the spin about the CM.

### Rotation about an axis

Take the axis as $z$. A particle at distance $r_{\perp i}$ has speed $\omega r_{\perp i}$ at right angles to that distance, so its $z$ component of angular momentum is $m_i r_{\perp i}^2\omega$. Summing,

$$
L_z = I\omega, \qquad I = \sum m_i r_{\perp i}^2 . \tag{6}
$$

$I$ is the **moment of inertia** about that axis. Note that (6) gives only the component along the axis. The full vector $\vec L$ need not be parallel to $\vec\omega$. It is parallel when the axis is a symmetry axis of the body. In this note all motion is planar: the axis keeps its direction and we only need $z$ components.

## Moments of inertia

For a continuous body the sum becomes

$$
I = \int r_\perp^2\,dm . \tag{7}
$$

**Assumptions.** The bodies below are uniform and perfectly rigid. Rods are very thin, rings and shells have negligible thickness.

**Technique.** Cut the body into pieces whose moment of inertia you already know. All of a piece should be at the same distance, or the piece should be a shape solved before.

:::derivation Moment of inertia of a rod
A rod of length $L$ and mass $M$ has mass per length $M/L$. A piece $dx$ at distance $x$ from the axis has $dm = (M/L)\,dx$.

For an axis through the **centre**, perpendicular to the rod:

$$
I = \frac ML\int_{-L/2}^{L/2}x^2\,dx = \frac1{12}ML^2 . \tag{8}
$$

For an axis through one **end**, only the limits change:

$$
I = \frac ML\int_0^L x^2\,dx = \frac13 ML^2 . \tag{9}
$$
:::

The end value is four times larger, because more mass is far from the axis.

:::derivation Ring and disc
**Ring** of radius $R$, axis through the centre and perpendicular to its plane. Every piece is at distance $R$:

$$
I_{\text{ring}} = MR^2 . \tag{10}
$$

The same holds for a thin hollow cylinder about its axis.

**Disc.** Cut it into rings of radius $r$ and width $dr$. A ring has area $2\pi r\,dr$, so $dm = M\,2\pi r\,dr/(\pi R^2) = 2Mr\,dr/R^2$. Then

$$
I_{\text{disc}} = \int_0^R r^2\,\frac{2Mr}{R^2}\,dr = \frac12 MR^2 . \tag{11}
$$

A solid cylinder is a stack of discs, so it has the same formula.
:::

:::derivation Solid sphere
Slice the sphere into discs perpendicular to the axis. The disc at height $z$ has radius squared $R^2 - z^2$ and mass $dm = \rho\pi(R^2 - z^2)\,dz$, where $\rho$ is the density. By (11) it contributes $\tfrac12 (R^2 - z^2)\,dm$. So

$$
I = \frac{\rho\pi}{2}\int_{-R}^{R}(R^2 - z^2)^2\,dz = \frac{\rho\pi}{2}\cdot\frac{16R^5}{15} = \frac{8}{15}\rho\pi R^5 .
$$

With $M = \tfrac43\pi R^3\rho$,

$$
I_{\text{solid}} = \frac25 MR^2 . \tag{12}
$$
:::

:::derivation Hollow sphere, by a symmetry trick
For a thin spherical shell, the moments about the $x$, $y$ and $z$ axes through the centre are equal. Add them:

$$
3I = \sum m\big[(y^2 + z^2) + (z^2 + x^2) + (x^2 + y^2)\big] = 2\sum m\,(x^2 + y^2 + z^2) = 2MR^2 .
$$

Hence, with no integral at all,

$$
I_{\text{shell}} = \frac23 MR^2 . \tag{13}
$$
:::

As a check, a solid sphere is a set of shells with $dm = 3Mr^2\,dr/R^3$, and $\int_0^R \tfrac23 r^2\,dm = \tfrac25 MR^2$, in agreement with (12).

| Body | Axis | $I$ |
| --- | --- | --- |
| Ring, thin hollow cylinder | symmetry axis | $MR^2$ |
| Disc, solid cylinder | symmetry axis | $\tfrac12 MR^2$ |
| Hollow sphere | through centre | $\tfrac23 MR^2$ |
| Solid sphere | through centre | $\tfrac25 MR^2$ |
| Rod | centre | $\tfrac1{12}ML^2$ |
| Rod | end | $\tfrac13 ML^2$ |

Every entry is (number) × mass × length², as dimensions require. The number is never larger than the value it would have if all the mass sat at the far edge.

### Parallel-axis theorem

:::derivation Parallel-axis theorem
Choose the origin at the CM and the $z$ axis parallel to the two axes. The second axis passes through $(a, b)$, a distance $d = \sqrt{a^2 + b^2}$ from the first. Then

$$
I = \sum m\big[(x - a)^2 + (y - b)^2\big] = \sum m(x^2 + y^2) - 2a\sum mx - 2b\sum my + d^2\sum m .
$$

Because the origin is the CM, $\sum mx = \sum my = 0$. So

$$
I = I_{\text{cm}} + Md^2 . \tag{14}
$$
:::

Two warnings. One of the axes **must** pass through the CM. And the CM axis gives the smallest $I$ among all parallel axes. Check with the rod: $\tfrac1{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2$.

### Perpendicular-axis theorem

:::derivation Perpendicular-axis theorem
The body must be a **flat sheet** lying in the $xy$ plane, so that $z = 0$ for all its mass. The distance from the $x$ axis is then $|y|$, and from the $y$ axis $|x|$. Therefore

$$
I_z = \sum m(x^2 + y^2) = I_x + I_y . \tag{15}
$$
:::

It fails for thick bodies such as a sphere or a long cylinder.

:::example Disc about a diameter, ring about a tangent
**Disc about a diameter.** By symmetry $I_x = I_y$. From (15) and (11), $2I_x = \tfrac12 MR^2$, so $I_x = \tfrac14 MR^2$.

**Ring about a tangent lying in its plane.** About a diameter, $I = \tfrac12 MR^2$ by the same argument. The tangent is parallel to a diameter, a distance $R$ away. By (14), $I = \tfrac12 MR^2 + MR^2 = \tfrac32 MR^2$.

For a ring with $M = 0.50\ \text{kg}$ and $R = 0.20\ \text{m}$ this is $0.030\ \text{kg}\cdot\text{m}^2$.
:::

## Torque and the equation of motion

### Fixed axis

For a rigid body on a fixed axis, $I$ is constant. The $z$ component of (3) with (6) becomes

$$
I\alpha = \tau_z . \tag{16}
$$

Only external torques about the axis appear. Forces from the bearing act on the axis and have no torque about it. Compare with $ma = F$: $I$ plays the role of mass.

:::derivation Rotational kinetic energy and work
Each particle has speed $\omega r_\perp$, so

$$
K = \sum\tfrac12 m(\omega r_\perp)^2 = \tfrac12 I\omega^2 . \tag{17}
$$

Differentiate: $dK/dt = I\omega\alpha = \tau_z\omega$. Multiply by $dt$ and use $\omega\,dt = d\theta$:

$$
dW = \tau_z\,d\theta, \qquad P = \tau_z\omega . \tag{18}
$$
:::

For a body in general planar motion, König's theorem (derived in [momentum and collisions](#/notes/momentum-and-collisions)) splits the energy. In the CM frame a rigid body can only rotate, so

$$
K = \tfrac12 MV^2 + \tfrac12 I_{\text{cm}}\omega^2 . \tag{19}
$$

Gravity acting on all the particles has the same total torque as a single force $M\vec g$ at the CM, because $\sum\vec r_i\times m_i\vec g = M\vec R\times\vec g$ in a uniform field. Its potential energy is $Mgh_{\text{cm}}$.

**Physical pendulum.** A body hangs from a pivot a distance $d$ from its CM. Then $I\ddot\theta = -Mgd\sin\theta$. For small angles, $\sin\theta\approx\theta$, so the motion is harmonic with $\omega_0^2 = Mgd/I$. For large swings see [the pendulum beyond small angles](#/notes/large-amplitude-pendulum).

:::example Rod released from horizontal
A uniform rod of length $L = 1.0\ \text{m}$ is pivoted without friction at one end and released from rest while horizontal. Find the initial angular acceleration, the initial pivot force and the angular velocity at the bottom.

**Start.** Gravity acts at the middle, so $\tau = MgL/2$. By (16) and (9), $\alpha = 3g/(2L) = 14.7\ \text{rad/s}^2$.

**Pivot force.** The CM accelerates downward at $\alpha L/2 = \tfrac34 g$. Newton's second law for the CM gives $Mg - N = \tfrac34 Mg$, so $N = Mg/4$, upward.

**Bottom.** The angular acceleration changes during the fall, so use energy: $MgL/2 = \tfrac12\cdot\tfrac13 ML^2\omega^2$. Hence $\omega = \sqrt{3g/L} = 5.4\ \text{rad/s}$.

The free end initially accelerates at $\alpha L = 1.5g$, faster than free fall. For more practice try [the rod on a pivot](#/problems/p05-rod-pivot).
:::

### Statics and the freedom to choose the pivot

A rigid body at rest satisfies

$$
\sum\vec F = 0, \qquad \sum\vec\tau = 0 . \tag{20}
$$

:::derivation The pivot may be anywhere
Take torques about Q and about another point Q′. With forces $\vec F_i$ applied at $\vec r_i$,

$$
\vec\tau_{Q'} = \sum(\vec r_i - \vec r_{Q'})\times\vec F_i = \vec\tau_Q + (\vec r_Q - \vec r_{Q'})\times\sum\vec F_i . \tag{21}
$$

If $\sum\vec F = 0$, the two torques are equal. So if the torques balance about one point, they balance about every point.
:::

**Technique.** Put the pivot where the most unknown forces act, or where their lines cross. Those unknowns then drop out of the equation. In a plane problem there are only three independent equations.

:::example Ladder against a frictionless wall
A uniform ladder of mass $m = 20\ \text{kg}$ and length $L = 5.0\ \text{m}$ leans at $\theta = 60^\circ$ to the floor. The wall is frictionless. Find the smallest coefficient of static friction at the floor.

**Forces.** Weight $mg$ at the middle. Wall force $N_w$, horizontal. Floor normal force $N$, vertical. Floor friction $f$, horizontal, toward the wall.

**Force balance.** $N = mg = 196\ \text{N}$ and $f = N_w$.

**Torques about the foot.** This removes $N$ and $f$:

$$
N_w L\sin\theta = mg\,\frac L2\cos\theta \quad\Rightarrow\quad N_w = \frac{mg}{2\tan\theta} = 57\ \text{N} .
$$

**Friction condition.** $f\le\mu N$ gives

$$
\mu_{\min} = \frac{1}{2\tan\theta} = 0.29 .
$$

The length and mass cancel. As $\theta\to 90^\circ$, no friction is needed. As $\theta\to 0$, no finite coefficient is enough.

**A climber.** Add a person of mass $70\ \text{kg}$ a distance $s$ up the ladder, with $\mu = 0.40$. The same steps give $f = g(m/2 + 70\ \text{kg}\cdot s/L)/\tan\theta$ and $N = (m + 70\ \text{kg})g$. Slipping starts when $f = \mu N$, at $s\approx 3.7\ \text{m}$. Climbing higher is what makes ladders slip.
:::

:::check
About which points may you take torques in a statics problem?
:::
:::answer
About any point at all, on or off the body, provided the body is in equilibrium in an inertial frame. By (21), when the total force is zero the total torque is the same about every point. Choose the point that removes the most unknowns. In an accelerating body this freedom is lost.
:::

:::pitfall Taking torques about an accelerating point that is not the CM
A pendulum hangs at rest relative to a car with acceleration $a$. The pivot looks like a natural point for torques. Writing "torque of gravity about the pivot is zero" gives $\theta = 0$, which is wrong. The pivot accelerates, so the last term of (4) is needed. With $d$ from pivot to CM and $\theta$ from the vertical, the balance is $mgd\sin\theta = mad\cos\theta$, giving $\tan\theta = a/g$.

Cure: take torques about the CM or about a point with no acceleration, or add the pseudo-force $-M\vec a_Q$ at the CM. Do not assume that a contact point is safe. For a wheel whose CM is off-centre, the contact point generally accelerates in a direction that does not pass through the CM.
:::

## Rolling

### The rolling constraint

A round body of radius $R$, with its CM at the geometric centre, rolls on a fixed surface. **Rolling without slipping** means that the material point in contact, P, has zero velocity relative to the surface. Apply (1) with A the centre and B the point P a distance $R$ below it. For a body moving to the right and turning clockwise, P has velocity $V - \omega R$. Setting this to zero and differentiating,

$$
V = \omega R, \qquad a = \alpha R . \tag{22}
$$

This is a constraint, just like the fixed length of a string. It adds one equation, and it comes with one unknown force: the static friction at P. The top of the wheel moves at $2V$, and every point of the rim traces a cycloid.

### Rotation about the contact point

Use (1) again, now with A = P. Since $\vec v_P = 0$, every point moves as $\vec v_B = \vec\omega\times(\vec r_B - \vec r_P)$: at each instant the rolling body is in pure rotation about P. Its kinetic energy is therefore $\tfrac12 I_P\omega^2$, with $I_P = I_{\text{cm}} + MR^2$ by (14). This agrees with (19):

$$
K = \tfrac12 MV^2 + \tfrac12 I_{\text{cm}}\omega^2 = \tfrac12\left(I_{\text{cm}} + MR^2\right)\omega^2 . \tag{23}
$$

P is at rest only for an instant. Its acceleration is $\omega^2 R$, pointing up towards the centre. For a round body with its CM at the centre, this is case 3 after (4), so torques about P are allowed: $I_P\alpha = \tau_P$. For an off-centre CM they are not.

Below we write $I_{\text{cm}} = \beta MR^2$. From the table, $\beta = 1$ for a ring, $\tfrac12$ for a disc, $\tfrac25$ for a solid sphere and $\tfrac23$ for a hollow sphere.

:::derivation Rolling down an incline, two ways
A round body of mass $M$, radius $R$ and $I_{\text{cm}} = \beta MR^2$ rolls without slipping down a fixed incline of angle $\theta$. Neglect rolling resistance and air drag. The forces are the weight, the normal force $N$ and the static friction $f$ at P, up the slope. Take the positive direction down the slope.

**Forces and torques.** Along the slope, and about the CM,

$$
Ma = Mg\sin\theta - f, \qquad I_{\text{cm}}\alpha = fR .
$$

With $\alpha = a/R$ from (22), the second equation gives $f = \beta Ma$. Substituting into the first,

$$
a = \frac{g\sin\theta}{1 + I_{\text{cm}}/MR^2} = \frac{g\sin\theta}{1 + \beta} . \tag{24}
$$

**Energy.** Friction acts on a point at rest, so it does no work, and neither does $N$. After the body has moved a distance $s$ down the slope, (23) gives

$$
Mgs\sin\theta = \tfrac12 MV^2 + \tfrac12 I_{\text{cm}}\frac{V^2}{R^2} = \tfrac12(1 + \beta)MV^2 .
$$

Differentiate with respect to time, with $ds/dt = V$ and $dV/dt = a$: $MgV\sin\theta = (1 + \beta)MVa$. This is (24) again.

**A third check.** About P only gravity has a lever arm, $R\sin\theta$. So $(1 + \beta)MR^2\alpha = MgR\sin\theta$, which is once more (24).
:::

| Body | $\beta$ | $a/(g\sin\theta)$ |
| --- | --- | --- |
| Ring | $1$ | $\tfrac12$ |
| Hollow sphere | $\tfrac23$ | $\tfrac35$ |
| Disc, solid cylinder | $\tfrac12$ | $\tfrac23$ |
| Solid sphere | $\tfrac25$ | $\tfrac57$ |
| Frictionless block | $0$ | $1$ |

The more of the mass sits far from the axis, the slower the body: part of the released energy must go into rotation.

### Friction in rolling

The friction found above is static, with $f = \beta Ma = \frac{\beta}{1+\beta}Mg\sin\theta$, up the slope. It may not exceed $\mu_s N = \mu_s Mg\cos\theta$. So rolling without slipping requires

$$
\mu_s \ge \frac{\beta}{1 + \beta}\tan\theta . \tag{25}
$$

At $\theta = 30^\circ$ a solid sphere needs $\mu_s \ge 0.16$ and a ring needs $\mu_s \ge 0.29$: the ring must be spun up harder. If (25) fails, the body rolls and slips. Then $f = \mu_k Mg\cos\theta$, the CM accelerates at $g(\sin\theta - \mu_k\cos\theta)$, and $\omega$ grows more slowly than $V/R$. Sliding friction does negative work and mechanical energy is lost. In pure rolling none is lost.

Friction does not always oppose the motion of the CM. Its direction must come out of the equations, as the next example shows.

:::example Which way does a spool roll?
**Problem.** A spool of mass $m = 0.40\ \text{kg}$ and $I_{\text{cm}} = 4.0\times10^{-4}\ \text{kg}\cdot\text{m}^2$ rests on its outer rims, of radius $R = 5.0\ \text{cm}$, on a table. A thread wound on its axle, of radius $r = 2.0\ \text{cm}$, leaves from the bottom of the axle and is pulled with $F = 1.0\ \text{N}$ at an angle $\varphi$ above the horizontal. The spool rolls without slipping. Find its acceleration.

**Torques about P.** The CM is at the centre, so this is allowed. The normal force and friction pass through P. The thread is tangent to the axle, so its line is a distance $r$ from the centre. Measured along the normal to the thread, P lies a distance $R\cos\varphi$ from the centre. So the lever arm of $F$ about P is $R\cos\varphi - r$, and

$$
I_P\alpha = F(R\cos\varphi - r), \qquad a = \frac{FR\,(R\cos\varphi - r)}{I_{\text{cm}} + mR^2} , \tag{26}
$$

with $a$ positive towards the pull.

**Answer.** The spool rolls towards the pull if $\cos\varphi > r/R$, and away from it, winding up the thread, if $\cos\varphi < r/R$. At $\cos\varphi = r/R$ the thread's line passes through P and the spool stays at rest. Here $r/R = 0.40$, so the critical angle is $66^\circ$.

**Numbers.** $I_P = 1.4\times10^{-3}\ \text{kg}\cdot\text{m}^2$. At $\varphi = 0$, $a = +1.1\ \text{m/s}^2$. At $\varphi = 80^\circ$, $a = -0.40\ \text{m/s}^2$.

**Check with CM equations.** Let friction $f$ be positive towards the pull and take clockwise torques as positive. Then $ma = F\cos\varphi + f$ and $I_{\text{cm}}a/R = -Fr - fR$. Eliminating $f$ gives (26). At $\varphi = 0$, $f = ma - F = -0.57\ \text{N}$: friction points **away** from the pull. With $N = mg = 3.9\ \text{N}$ this needs $\mu_s \ge 0.15$.
:::

:::check
Which reaches the bottom first: a hollow or a solid sphere? Does mass matter?
:::
:::answer
The solid sphere. By (24), $a = g\sin\theta/(1 + \beta)$, which is $\tfrac57 g\sin\theta$ for the solid sphere and $\tfrac35 g\sin\theta$ for the hollow one. Mass and radius cancel, so any solid sphere beats any hollow sphere, whatever their sizes. The hollow sphere takes $\sqrt{25/21} \approx 1.09$ times as long. This assumes rolling without slipping, with negligible rolling resistance and air drag.
:::

:::check
Why does a car not need friction to roll at constant speed on a flat road?
:::
:::answer
For a rigid wheel rolling at constant $V$ with $\omega = V/R$, nothing accelerates, so no net force and no net torque are needed. The constraint (22) is already satisfied and stays satisfied. Friction is needed only to change $V$ and $\omega$ together: to speed up, brake or turn. In reality air drag and rolling resistance (the deformation of tyre and road) act, so the driven wheels need a small forward static friction to balance them. That friction does no work; the engine's energy goes into drag and heating the tyres.
:::

## Rolling with slipping and impulsive problems

### The bowling ball

:::derivation From sliding to rolling
A solid ball ($\beta = \tfrac25$) of mass $M$ and radius $R$ is launched along a level lane with speed $v_0$ and no spin. The coefficient of kinetic friction is $\mu_k$. Neglect rolling resistance.

**While sliding.** The contact point slides forward, so friction $\mu_k Mg$ acts backwards. It slows the CM and spins the ball up:

$$
V = v_0 - \mu_k g t, \qquad I_{\text{cm}}\frac{d\omega}{dt} = \mu_k MgR \ \Rightarrow\ \omega = \frac{\mu_k g}{\beta R}\,t .
$$

Sliding stops when $V = \omega R$:

$$
t_1 = \frac{\beta}{1 + \beta}\,\frac{v_0}{\mu_k g} = \frac{2v_0}{7\mu_k g}, \qquad V_1 = \frac{v_0}{1 + \beta} = \frac57 v_0 .
$$

From then on friction is zero (as for the car above), and the ball rolls on at $\tfrac57 v_0$.

**Shortcut: angular momentum about a point on the floor.** Take a point Q fixed on the lane surface, in the plane of motion. It is fixed in an inertial frame, so (3) applies. Friction acts along the floor, through Q, so it has no torque. $N$ and $Mg$ are equal, since nothing accelerates vertically, and they act along the same vertical line, so their torques cancel. Hence $L_Q$ is conserved. By (5) and (6), $L_Q = MVR + I_{\text{cm}}\omega$, both parts clockwise for a ball moving forward. At the start $L_Q = Mv_0R$; at the end it is $(MR + I_{\text{cm}}/R)V_1$. So

$$
V_1 = \frac{v_0}{1 + I_{\text{cm}}/MR^2} = \frac57 v_0 . \tag{27}
$$

Neither the friction law nor the time was needed. The answer holds even if $\mu_k$ varies along the lane.
:::

The kinetic energy falls from $\tfrac12 Mv_0^2$ to $\tfrac12(1+\beta)MV_1^2$, so a fraction $\beta/(1+\beta) = \tfrac27$ becomes heat. With $v_0 = 8.0\ \text{m/s}$ and $\mu_k = 0.20$, the ball slides for $1.2\ \text{s}$ and $8.0\ \text{m}$, then rolls at $5.7\ \text{m/s}$.

The same argument with an initial spin $\omega_0$ (positive for topspin) gives $V_1 = (v_0 + \beta R\omega_0)/(1 + \beta)$. With strong backspin, $R\omega_0 < -v_0/\beta$, $V_1$ is negative and the ball comes back: this is the "draw" shot in billiards.

### Angular impulse and the sweet spot

Integrate (3) over a short blow:

$$
\int\vec\tau\,dt = \Delta\vec L . \tag{28}
$$

As with the linear impulse of [momentum and collisions](#/notes/momentum-and-collisions), a large brief force swamps the ordinary forces during the blow. A free rigid body that receives an impulse $J$ at a distance $b$ from its CM, perpendicular to the line from the CM, gets $\Delta V = J/M$ and $\Delta\omega = Jb/I_{\text{cm}}$.

:::derivation The centre of percussion
A bat at rest is held loosely at a point O a distance $a$ from its CM. The ball gives an impulse $J$ at a distance $b$ from the CM, on the other side. Suppose the hands give no impulse. Just after the hit,

$$
V = \frac{J}{M}, \qquad \omega = \frac{Jb}{I_{\text{cm}}} .
$$

By (1), point O then moves with velocity $V - \omega a = J\left(\dfrac1M - \dfrac{ab}{I_{\text{cm}}}\right)$. This is zero when

$$
ab = \frac{I_{\text{cm}}}{M} . \tag{29}
$$

Then O does not start to move, the hands need to supply no impulse, and they feel no sting. The point of impact that satisfies (29) is the **centre of percussion** with respect to O: the sweet spot.
:::

For a uniform rod of length $L$ held at one end, $a = L/2$ and $I_{\text{cm}} = ML^2/12$, so $b = L/6$: the sweet spot is $2L/3$ from the hands, or $0.56\ \text{m}$ for $L = 0.84\ \text{m}$. A hit at the far end ($b = L/2$) gives O the velocity $-2J/M$: the handle is jerked hard against the hands. By (14), the distance $a + b = I_O/(Ma)$ is also the length of the simple pendulum with the same period as the bat swinging about O, since $\omega_0^2 = Mga/I_O$; see [the pendulum beyond small angles](#/notes/large-amplitude-pendulum).

:::summary
- About a fixed point or the CM: $\boxed{d\vec L/dt = \vec\tau_{\text{ext}}}$; fixed axis: $\boxed{I\alpha = \tau}$.
- $I = \int r_\perp^2\,dm$; parallel axes $\boxed{I = I_{\text{cm}} + Md^2}$; flat sheet $I_z = I_x + I_y$.
- Ring $MR^2$, disc $\tfrac12 MR^2$, solid sphere $\tfrac25 MR^2$, hollow sphere $\tfrac23 MR^2$, rod $\tfrac1{12}ML^2$ (centre), $\tfrac13 ML^2$ (end).
- $K = \tfrac12 MV^2 + \tfrac12 I_{\text{cm}}\omega^2$; statics: $\sum\vec F = 0$, $\sum\vec\tau = 0$ about any point.
- Rolling: $V = \omega R$, $\boxed{a = \dfrac{g\sin\theta}{1 + I_{\text{cm}}/MR^2}}$, $\mu_s \ge \dfrac{\beta}{1+\beta}\tan\theta$.
- Sliding ball: $\boxed{V_1 = \tfrac57 v_0}$, from $L$ about a point on the floor. Sweet spot: $\boxed{ab = I_{\text{cm}}/M}$.
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 8 (rotational kinematics).
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 9 (rotational dynamics: torque, moment of inertia, rolling).
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 10 (angular momentum).

<!-- mn -->
# Хатуу биеийн эргэлт ба өнхрөлт

Бодит биес зөвхөн нэг газраас нөгөөд шилжээд зогсохгүй, бас эргэдэг. Энэ тэмдэглэлд эргэлтийг судлах хэрэгслүүдийг бүтээнэ: өнцөг хурд, импульсийн момент, хүчний момент, инерцийн момент. Дараа нь тэдгээрийг статик, өнхрөлт, гулсалт, цохилтын бодлогод хэрэглэнэ. Ийм бодлого олимпиад бүрт гардаг бөгөөд ихэнх алдаа нь хүчний моментыг буруу цэгээс авснаас үүсдэг.

## Өнцөг хурд ба импульсийн момент

**Таамаглал.** Хурд релятивист биш. **Хатуу бие** (rigid body) гэдэг нь дурын хоёр цэгийн хоорондох зай хэзээ ч өөрчлөгддөггүй бие юм. Зөөлөн биед, мөн чичиргээ нь чухал цохилтод энэ загвар хүчингүй.

### Эргэлтийн кинематик

Бие хөдөлгөөнгүй тэнхлэгийг тойрон эргэнэ гэж үзээд, түүн дээр будсан нэг шугамын өнцгийг $\theta$ гэе. **Өнцөг хурд** ба **өнцөг хурдатгал** нь

$$
\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} .
$$

Биеийн шугам бүр ижил өнцгөөр эргэх тул $\omega$, $\alpha$ нь бүхэл биед хамаарна. $\alpha$ тогтмол бол интегралчлахад шулуун хөдөлгөөнийхтэй ижил хэлбэр гарна: $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \tfrac12\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\theta$.

$\vec\omega$ вектор тэнхлэгийн дагуу чиглэх ба чиглэлийг баруун гарын дүрмээр тогтооно. Тэнхлэгийн дурын цэгээс хэмжсэн $\vec r$ байрлалтай цэг тэнхлэгээс зайгаа $r_\perp$ радиус болгосон тойргоор хөдөлнө. Түүний хурдны хэмжээ $\omega r_\perp$, чиглэл нь тэнхлэг болон $\vec r$-д хоёуланд нь перпендикуляр. Энэ хоёр баримтыг $\vec v = \vec\omega\times\vec r$ томьёо агуулна. Хурдатгал нь шүргэгч байгуулагч $\alpha r_\perp$ ба тэнхлэг рүү чиглэсэн төвд тэмүүлэх байгуулагч $\omega^2 r_\perp$-ээс тогтоно.

Нэгэн зэрэг шилжиж, эргэж буй биеийг сонгосон нэг A цэгийн хурд ба A-г тойрсон эргэлтээр дүрсэлнэ. Өөр дурын B цэгийн хувьд

$$
\vec v_B = \vec v_A + \vec\omega\times(\vec r_B - \vec r_A) . \tag{1}
$$

Шалтгаан нь: A-аас харахад B цэг зайгаа хадгалах тул зөвхөн эргэж л чадна. $\vec\omega$ вектор аль A цэгийг сонгохоос хамаарахгүй.

### Цэгийн хүчний момент ба импульсийн момент

O эхээс $\vec r$ байрлалд орших, $\vec p = m\vec v$ импульстэй цэгийн **импульсийн момент** (angular momentum) $\vec L = \vec r\times\vec p$, хүчний **момент** (torque) $\vec\tau = \vec r\times\vec F$ гэж тодорхойлно. Хоёулаа O-г сонгохоос хамаарна. Хүчний моментын хэмжээ $F d$, энд $d$ нь **хүчний мөр** (lever arm): O-оос хүчний шугам хүртэлх зай.

:::derivation Цэгийн импульсийн моментын өөрчлөлтийн хурд
O нь инерциал системд бэхлэгдсэн. Үржвэрийн уламжлалын дүрмээр

$$
\frac{d\vec L}{dt} = \frac{d\vec r}{dt}\times\vec p + \vec r\times\frac{d\vec p}{dt} .
$$

Эхний гишүүн $\vec v\times m\vec v = 0$. Хоёр дахьд нь $d\vec p/dt = \vec F$. Иймд

$$
\frac{d\vec L}{dt} = \vec\tau . \tag{2}
$$
:::

O-ийн хажуугаар шулуунаар хөдөлж буй цэг $mvd$ импульсийн моменттой бөгөөд хүч үйлчлэхгүй бол тогтмол. Тиймээс импульсийн момент байхын тулд юм заавал эргэлдэх албагүй.

### Цэгүүдийн систем

:::derivation Хөдөлгөөнгүй цэгийн хувьд системийн импульсийн момент
$\vec L = \sum\vec r_i\times\vec p_i$ гэж аваад (2)-ыг бүх цэгээр нийлбэрчилнэ. $i$ цэгт үйлчлэх хүч нь гадаад хүч ба бусад цэгээс үйлчлэх $\vec f_{ij}$ хүчнүүдээс тогтоно. Дотоод хүчнүүд $\vec f_{ji} = -\vec f_{ij}$ хосоороо байна. Нэг хосын хүчний момент

$$
\vec r_i\times\vec f_{ij} + \vec r_j\times\vec f_{ji} = (\vec r_i - \vec r_j)\times\vec f_{ij} .
$$

Хос хүч **хоёр цэгийг холбосон шулууны дагуу** үйлчилнэ гэж үзье. Тэгвэл вектор үржвэр тэг. Энэ нь дан гуравдугаар хуулиас илүү хүчтэй нөхцөл. Зөвхөн гадаад хүчний момент үлдэнэ:

$$
\frac{d\vec L}{dt} = \vec\tau_{\text{ext}} . \tag{3}
$$
:::

O-г дайрсан ямар нэг тэнхлэгийн дагуу гадаад хүчний момент байгуулагчгүй бол $\vec L$-ийн тэр байгуулагч хадгалагдана. Энэ бол импульс хадгалагдах хуулийн эргэлтийн хос юм ([импульс ба мөргөлдөөн](#/notes/momentum-and-collisions)-ийг үз).

### Момент авах цэг хөдөлж болох уу?

Q нь $\vec a_Q$ хурдатгалтай дурын хөдөлж буй цэг байг. $\vec\rho_i = \vec r_i - \vec r_Q$ гэж бичээд, Q-тэй хамт (эргэлгүйгээр) явж буй ажиглагчийн тодорхойлох ёсоор импульсийн моментыг $\vec L_Q = \sum\vec\rho_i\times m_i\dot{\vec\rho}_i$ гэж авна.

:::derivation Хөдөлж буй цэгийн хувьд моментын тэгшитгэл
Уламжлал авна. $\dot{\vec\rho}_i\times m_i\dot{\vec\rho}_i$ гишүүн тэг тул

$$
\frac{d\vec L_Q}{dt} = \sum\vec\rho_i\times m_i\ddot{\vec\rho}_i = \sum\vec\rho_i\times m_i(\ddot{\vec r}_i - \vec a_Q) .
$$

Эхний хэсэг нь өмнөхийн адил Q-ийн хувьд гадаад хүчний момент $\vec\tau_Q$. Хоёр дахьд нь $\sum m_i\vec\rho_i = M\vec\rho_{\text{cm}}$, энд $M$ нь нийт масс, $\vec\rho_{\text{cm}}$ нь Q-ээс масс төв (CM) рүү чиглэсэн вектор. Иймд

$$
\frac{d\vec L_Q}{dt} = \vec\tau_Q - M\vec\rho_{\text{cm}}\times\vec a_Q . \tag{4}
$$
:::

Нэмэлт гишүүн бол масс төвд үйлчлэх $-M\vec a_Q$ инерцийн хүчний момент. Тэр гурван тохиолдолд тэг болно:

1. Q хурдатгалгүй.
2. Q нь масс төв ($\vec\rho_{\text{cm}} = 0$), хэрхэн хурдатгаж байгаагаас үл хамаарна.
3. $\vec a_Q$ нь Q-ээс масс төв рүү чиглэсэн шулууны дагуу.

Иймээс найдвартай сонголт нь **инерциал системд бэхлэгдсэн цэг** эсвэл **масс төв**. Зөвхөн агшин зуур тайван байгаа цэг автоматаар найдвартай биш: тэр хурдатгалтай байж болно.

### Импульсийн моментыг задлах

:::derivation Тойрог замын ба өөрийн эргэлтийн хэсэг
O эхийг бэхэлсэн гэе. Масс төвийн байрлал, хурдыг $\vec R$, $\vec V$ гээд $\vec r_i = \vec R + \vec r_i'$, $\vec v_i = \vec V + \vec v_i'$ гэж бичнэ. $\sum m_i(\vec R + \vec r_i')\times(\vec V + \vec v_i')$-г задлахад хөндлөн хоёр гишүүн $\sum m_i\vec r_i'$ эсвэл $\sum m_i\vec v_i'$-г агуулах бөгөөд масс төвийн тодорхойлолтоор тэд тэг. Иймд

$$
\vec L = \vec R\times M\vec V + \vec L_{\text{cm}} . \tag{5}
$$
:::

Эхний хэсэг нь масс төвтэй хамт хөдлөх бүх массын импульсийн момент. Хоёр дахь нь масс төвийг тойрсон өөрийн эргэлт (spin).

### Тэнхлэгийг тойрсон эргэлт

Тэнхлэгийг $z$ гэе. Тэнхлэгээс $r_{\perp i}$ зайд орших цэг тэр зайд перпендикуляр $\omega r_{\perp i}$ хурдтай тул импульсийн моментын $z$ байгуулагч нь $m_i r_{\perp i}^2\omega$. Нийлбэрчилбэл

$$
L_z = I\omega, \qquad I = \sum m_i r_{\perp i}^2 . \tag{6}
$$

$I$ нь тэр тэнхлэгийн хувьд **инерцийн момент** (moment of inertia). (6) зөвхөн тэнхлэгийн дагуух байгуулагчийг өгнө гэдгийг анхаар. Бүтэн $\vec L$ вектор $\vec\omega$-тэй параллель байх албагүй; тэнхлэг нь биеийн тэгш хэмийн тэнхлэг бол параллель. Энэ тэмдэглэлд бүх хөдөлгөөн хавтгай: тэнхлэг чиглэлээ хадгалах ба бидэнд зөвхөн $z$ байгуулагч хэрэгтэй.

## Инерцийн момент

Тасралтгүй биеийн хувьд нийлбэр нь

$$
I = \int r_\perp^2\,dm . \tag{7}
$$

**Таамаглал.** Доорх биес нэгэн төрлийн, төгс хатуу. Савх маш нарийн, цагираг ба бөмбөрцөг хальсны зузаан үл тоомсорлох бага.

**Арга барил.** Биеийг инерцийн момент нь мэдэгдэж буй хэсгүүдэд хуваа. Хэсэг бүхэлдээ ижил зайд байх, эсвэл өмнө бодсон хэлбэр байх ёстой.

:::derivation Савхны инерцийн момент
$L$ урттай, $M$ масстай савхны нэгж уртын масс $M/L$. Тэнхлэгээс $x$ зайд орших $dx$ хэсгийн масс $dm = (M/L)\,dx$.

Савханд перпендикуляр, **төвийг** дайрсан тэнхлэгийн хувьд:

$$
I = \frac ML\int_{-L/2}^{L/2}x^2\,dx = \frac1{12}ML^2 . \tag{8}
$$

Нэг **үзүүрийг** дайрсан тэнхлэгийн хувьд зөвхөн хязгаар өөрчлөгдөнө:

$$
I = \frac ML\int_0^L x^2\,dx = \frac13 ML^2 . \tag{9}
$$
:::

Илүү их масс тэнхлэгээс хол байгаа тул үзүүрийн утга дөрөв дахин их.

:::derivation Цагираг ба диск
$R$ радиустай **цагираг**, тэнхлэг нь төвийг дайрч хавтгайд нь перпендикуляр. Хэсэг бүр $R$ зайд байна:

$$
I_{\text{ring}} = MR^2 . \tag{10}
$$

Нимгэн хөндий цилиндрийн тэнхлэгийнх ч мөн адил.

**Диск.** Түүнийг $r$ радиустай, $dr$ өргөнтэй цагирагуудад хуваа. Цагирагийн талбай $2\pi r\,dr$ тул $dm = M\,2\pi r\,dr/(\pi R^2) = 2Mr\,dr/R^2$. Тэгвэл

$$
I_{\text{disc}} = \int_0^R r^2\,\frac{2Mr}{R^2}\,dr = \frac12 MR^2 . \tag{11}
$$

Битүү цилиндр бол давхарласан дискүүд тул томьёо нь ижил.
:::

:::derivation Битүү бөмбөрцөг
Бөмбөрцгийг тэнхлэгт перпендикуляр дискүүдэд зүсье. $z$ өндрийн дискийн радиусын квадрат $R^2 - z^2$, масс нь $dm = \rho\pi(R^2 - z^2)\,dz$, энд $\rho$ нь нягт. (11)-ээр түүний хувь нэмэр $\tfrac12 (R^2 - z^2)\,dm$. Иймд

$$
I = \frac{\rho\pi}{2}\int_{-R}^{R}(R^2 - z^2)^2\,dz = \frac{\rho\pi}{2}\cdot\frac{16R^5}{15} = \frac{8}{15}\rho\pi R^5 .
$$

$M = \tfrac43\pi R^3\rho$ гэдгийг ашиглавал

$$
I_{\text{solid}} = \frac25 MR^2 . \tag{12}
$$
:::

:::derivation Хөндий бөмбөрцөг, тэгш хэмийн аргаар
Нимгэн бөмбөрцөг хальсны хувьд төвийг дайрсан $x$, $y$, $z$ тэнхлэгүүдийн инерцийн момент тэнцүү. Тэдгээрийг нэмье:

$$
3I = \sum m\big[(y^2 + z^2) + (z^2 + x^2) + (x^2 + y^2)\big] = 2\sum m\,(x^2 + y^2 + z^2) = 2MR^2 .
$$

Иймд огт интегралгүйгээр

$$
I_{\text{shell}} = \frac23 MR^2 . \tag{13}
$$
:::

Шалгалт болгон: битүү бөмбөрцөг бол $dm = 3Mr^2\,dr/R^3$ масстай хальснуудаас тогтох ба $\int_0^R \tfrac23 r^2\,dm = \tfrac25 MR^2$ нь (12)-той таарна.

| Бие | Тэнхлэг | $I$ |
| --- | --- | --- |
| Цагираг, нимгэн хөндий цилиндр | тэгш хэмийн тэнхлэг | $MR^2$ |
| Диск, битүү цилиндр | тэгш хэмийн тэнхлэг | $\tfrac12 MR^2$ |
| Хөндий бөмбөрцөг | төвийг дайрсан | $\tfrac23 MR^2$ |
| Битүү бөмбөрцөг | төвийг дайрсан | $\tfrac25 MR^2$ |
| Савх | төв | $\tfrac1{12}ML^2$ |
| Савх | үзүүр | $\tfrac13 ML^2$ |

Хэмжигдэхүүний шаардлагын дагуу мөр бүр (тоо) × масс × урт² хэлбэртэй. Тоо нь бүх масс хамгийн алс захад байх үеийн утгаас хэзээ ч их биш.

### Параллель тэнхлэгийн теорем

:::derivation Параллель тэнхлэгийн (Штейнерийн) теорем
Эхийг масс төвд, $z$ тэнхлэгийг хоёр тэнхлэгт параллель авна. Хоёр дахь тэнхлэг $(a, b)$ цэгийг дайрах бөгөөд эхнийхээс $d = \sqrt{a^2 + b^2}$ зайд байна. Тэгвэл

$$
I = \sum m\big[(x - a)^2 + (y - b)^2\big] = \sum m(x^2 + y^2) - 2a\sum mx - 2b\sum my + d^2\sum m .
$$

Эх нь масс төв тул $\sum mx = \sum my = 0$. Иймд

$$
I = I_{\text{cm}} + Md^2 . \tag{14}
$$
:::

Хоёр анхааруулга. Тэнхлэгүүдийн нэг нь масс төвийг **заавал** дайрах ёстой. Мөн масс төвийг дайрсан тэнхлэг бүх параллель тэнхлэгүүдээс хамгийн бага $I$ өгнө. Савхаар шалгая: $\tfrac1{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2$.

### Перпендикуляр тэнхлэгийн теорем

:::derivation Перпендикуляр тэнхлэгийн теорем
Бие нь $xy$ хавтгайд орших **хавтгай хуудас** байх ёстой, өөрөөр хэлбэл бүх масс нь $z = 0$. Тэгвэл $x$ тэнхлэг хүртэлх зай $|y|$, $y$ тэнхлэг хүртэлх зай $|x|$. Иймд

$$
I_z = \sum m(x^2 + y^2) = I_x + I_y . \tag{15}
$$
:::

Бөмбөрцөг, урт цилиндр зэрэг зузаан биед энэ хүчингүй.

:::example Диаметрийн хувьд диск, шүргэгчийн хувьд цагираг
**Диаметрийн хувьд диск.** Тэгш хэмээр $I_x = I_y$. (15) ба (11)-ээс $2I_x = \tfrac12 MR^2$, иймд $I_x = \tfrac14 MR^2$.

**Хавтгай дээрээ орших шүргэгчийн хувьд цагираг.** Мөн аргаар диаметрийн хувьд $I = \tfrac12 MR^2$. Шүргэгч нь диаметрт параллель, $R$ зайд оршино. (14)-өөр $I = \tfrac12 MR^2 + MR^2 = \tfrac32 MR^2$.

$M = 0.50\ \text{kg}$, $R = 0.20\ \text{m}$ цагирагийн хувьд энэ нь $0.030\ \text{kg}\cdot\text{m}^2$.
:::

## Хүчний момент ба хөдөлгөөний тэгшитгэл

### Хөдөлгөөнгүй тэнхлэг

Хөдөлгөөнгүй тэнхлэг дээрх хатуу биеийн $I$ тогтмол. (3)-ын $z$ байгуулагч (6)-тай хамт

$$
I\alpha = \tau_z . \tag{16}
$$

болно. Зөвхөн тэнхлэгийн хувьд гадаад хүчний моментууд орно. Холхивчийн хүчнүүд тэнхлэг дээр үйлчлэх тул тэнхлэгийн хувьд моментгүй. $ma = F$-тэй харьцуул: $I$ нь массын үүргийг гүйцэтгэнэ.

:::derivation Эргэлтийн кинетик энерги ба ажил
Цэг бүр $\omega r_\perp$ хурдтай тул

$$
K = \sum\tfrac12 m(\omega r_\perp)^2 = \tfrac12 I\omega^2 . \tag{17}
$$

Уламжлавал $dK/dt = I\omega\alpha = \tau_z\omega$. $dt$-ээр үржүүлж $\omega\,dt = d\theta$-г ашиглавал

$$
dW = \tau_z\,d\theta, \qquad P = \tau_z\omega . \tag{18}
$$
:::

Ерөнхий хавтгай хөдөлгөөнд Кёнигийн теорем ([импульс ба мөргөлдөөн](#/notes/momentum-and-collisions)-д гаргасан) энергийг задална. Масс төвийн системд хатуу бие зөвхөн эргэж чадах тул

$$
K = \tfrac12 MV^2 + \tfrac12 I_{\text{cm}}\omega^2 . \tag{19}
$$

Нэгэн төрлийн хүндийн оронд $\sum\vec r_i\times m_i\vec g = M\vec R\times\vec g$ тул бүх цэгт үйлчлэх хүндийн хүч масс төвд үйлчлэх ганц $M\vec g$ хүчтэй ижил нийт моменттой. Түүний потенциал энерги $Mgh_{\text{cm}}$.

**Физик дүүжин.** Бие масс төвөөсөө $d$ зайд орших тулгуураас өлгөөтэй. Тэгвэл $I\ddot\theta = -Mgd\sin\theta$. Бага өнцөгт $\sin\theta\approx\theta$ тул хөдөлгөөн $\omega_0^2 = Mgd/I$ гармоник хэлбэлзэл. Их далайцтай савлалтыг [их өнцгийн дүүжин](#/notes/large-amplitude-pendulum) тэмдэглэлээс үз.

:::example Хэвтээ байрлалаас суллагдсан савх
$L = 1.0\ \text{m}$ урттай нэгэн төрлийн савхыг нэг үзүүрээр нь үрэлтгүй тулгуурт бэхэлж, хэвтээ байрлалаас тайван суллав. Анхны өнцөг хурдатгал, тулгуурын анхны хүч, доод байрлал дахь өнцөг хурдыг ол.

**Эхлэл.** Хүндийн хүч дунд нь үйлчлэх тул $\tau = MgL/2$. (16), (9)-өөр $\alpha = 3g/(2L) = 14.7\ \text{rad/s}^2$.

**Тулгуурын хүч.** Масс төв доошоо $\alpha L/2 = \tfrac34 g$ хурдатгалтай. Масс төвд Ньютоны хоёрдугаар хуулийг бичвэл $Mg - N = \tfrac34 Mg$, иймд $N = Mg/4$, дээшээ.

**Доод байрлал.** Уналтын явцад өнцөг хурдатгал өөрчлөгдөх тул энерги ашиглана: $MgL/2 = \tfrac12\cdot\tfrac13 ML^2\omega^2$. Эндээс $\omega = \sqrt{3g/L} = 5.4\ \text{rad/s}$.

Чөлөөт үзүүр эхэндээ $\alpha L = 1.5g$ хурдатгалтай, чөлөөт уналтаас хурдан. Нэмж дасгалжихын тулд [тулгуур дээрх савх](#/problems/p05-rod-pivot) бодлогыг үз.
:::

### Статик ба момент авах цэгийг сонгох эрх чөлөө

Тайван байгаа хатуу бие

$$
\sum\vec F = 0, \qquad \sum\vec\tau = 0 \tag{20}
$$

нөхцөлийг хангана.

:::derivation Момент авах цэг хаана ч байж болно
Q болон өөр Q′ цэгийн хувьд момент авъя. $\vec r_i$ цэгүүдэд $\vec F_i$ хүчнүүд үйлчилбэл

$$
\vec\tau_{Q'} = \sum(\vec r_i - \vec r_{Q'})\times\vec F_i = \vec\tau_Q + (\vec r_Q - \vec r_{Q'})\times\sum\vec F_i . \tag{21}
$$

$\sum\vec F = 0$ бол хоёр момент тэнцүү. Тиймээс моментууд нэг цэгийн хувьд тэнцвэрт байвал бүх цэгийн хувьд тэнцвэрт байна.
:::

**Арга барил.** Момент авах цэгийг хамгийн олон үл мэдэгдэх хүч үйлчилж буй, эсвэл тэдгээрийн шугамууд огтлолцох газар сонго. Тэр үл мэдэгдэгчид тэгшитгэлээс хасагдана. Хавтгай бодлогод ердөө гурван бие даасан тэгшитгэл бий.

:::example Үрэлтгүй хананд түшсэн шат
$m = 20\ \text{kg}$ масстай, $L = 5.0\ \text{m}$ урттай нэгэн төрлийн шат шалтай $\theta = 60^\circ$ өнцөг үүсгэн түшжээ. Хана үрэлтгүй. Шалны тайвны үрэлтийн хамгийн бага коэффициентыг ол.

**Хүчнүүд.** Дунд нь $mg$ жин. Хананы хэвтээ $N_w$ хүч. Шалны босоо тулгуурын $N$ хүч. Шалны хэвтээ, хана руу чиглэсэн $f$ үрэлт.

**Хүчний тэнцвэр.** $N = mg = 196\ \text{N}$, $f = N_w$.

**Шатны хөлийн хувьд момент.** Ингэвэл $N$, $f$ хасагдана:

$$
N_w L\sin\theta = mg\,\frac L2\cos\theta \quad\Rightarrow\quad N_w = \frac{mg}{2\tan\theta} = 57\ \text{N} .
$$

**Үрэлтийн нөхцөл.** $f\le\mu N$-ээс

$$
\mu_{\min} = \frac{1}{2\tan\theta} = 0.29 .
$$

Урт ба масс хураагдана. $\theta\to 90^\circ$ үед үрэлт огт хэрэггүй. $\theta\to 0$ үед ямар ч төгсгөлөг коэффициент хүрэлцэхгүй.

**Шатаар авирагч.** $\mu = 0.40$ үед шатаар $s$ зайд $70\ \text{kg}$ масстай хүн авирсан гэе. Мөн л алхмаар $f = g(m/2 + 70\ \text{kg}\cdot s/L)/\tan\theta$, $N = (m + 70\ \text{kg})g$. $f = \mu N$ үед буюу $s\approx 3.7\ \text{m}$-т шат гулсаж эхэлнэ. Шат дээш авирах тусам гулсдаг нь үүний учир.
:::

:::check
Статикийн бодлогод аль цэгүүдийн хувьд момент авч болох вэ?
:::
:::answer
Бие инерциал системд тэнцвэрт байвал бие дээрх ч бай, гадна ч бай дурын цэгийн хувьд. (21)-ээр нийт хүч тэг үед нийт момент бүх цэгийн хувьд ижил. Хамгийн олон үл мэдэгдэгчийг хасах цэгийг сонго. Хурдатгалтай биед энэ эрх чөлөө алга болно.
:::

:::pitfall Масс төв биш, хурдатгалтай цэгийн хувьд момент авах
Дүүжин $a$ хурдатгалтай машинтай харьцангуй тайван өлгөөтэй байна. Тулгуурын цэг момент авахад тохиромжтой мэт харагдана. «Тулгуурын хувьд хүндийн хүчний момент тэг» гэж бичвэл $\theta = 0$ гарах нь буруу. Тулгуур хурдатгалтай тул (4)-ийн сүүлийн гишүүн хэрэгтэй. Тулгуураас масс төв хүртэлх зай $d$, босоогоос хэмжсэн өнцөг $\theta$ бол тэнцвэр нь $mgd\sin\theta = mad\cos\theta$, эндээс $\tan\theta = a/g$.

Засах арга: масс төвийн эсвэл хурдатгалгүй цэгийн хувьд момент ав, эсвэл масс төвд $-M\vec a_Q$ инерцийн хүч нэм. Шүргэлтийн цэгийг найдвартай гэж бүү үз. Масс төв нь төвөөсөө зөрсөн дугуйн хувьд шүргэлтийн цэгийн хурдатгал ерөнхийдөө масс төвийг дайрахгүй чиглэлтэй.
:::

## Өнхрөлт

### Өнхрөлтийн холбоос

Масс төв нь геометр төвдөө байх $R$ радиустай бөөрөнхий бие хөдөлгөөнгүй гадаргуу дээр өнхөрнө. **Гулсалтгүй өнхрөлт** гэдэг нь шүргэлцэж буй P материал цэг гадаргуутай харьцангуй тэг хурдтай гэсэн үг. (1)-ийг A нь төв, B нь түүнээс $R$ доор орших P цэг гэж хэрэглэе. Баруун тийш хөдөлж, цагийн зүүний дагуу эргэж буй биеийн P цэгийн хурд $V - \omega R$. Үүнийг тэгтэй тэнцүүлээд уламжлавал

$$
V = \omega R, \qquad a = \alpha R . \tag{22}
$$

Энэ бол утасны тогтмол урттай яг адил холбоос. Нэг тэгшитгэл нэмэх ба нэг үл мэдэгдэх хүчтэй хамт ирнэ: P дахь тайвны үрэлт. Дугуйн дээд цэг $2V$ хурдтай хөдлөх ба хүрээний цэг бүр циклоид зурна.

### Шүргэлтийн цэгийг тойрсон эргэлт

(1)-ийг дахин, одоо A = P гэж хэрэглэе. $\vec v_P = 0$ тул цэг бүр $\vec v_B = \vec\omega\times(\vec r_B - \vec r_P)$ хурдтай: агшин бүрт өнхөрч буй бие P-г тойрсон цэвэр эргэлтэд байна. Иймд кинетик энерги нь $\tfrac12 I_P\omega^2$, энд (14)-өөр $I_P = I_{\text{cm}} + MR^2$. Энэ нь (19)-тэй таарна:

$$
K = \tfrac12 MV^2 + \tfrac12 I_{\text{cm}}\omega^2 = \tfrac12\left(I_{\text{cm}} + MR^2\right)\omega^2 . \tag{23}
$$

P зөвхөн агшин зуур тайван. Түүний хурдатгал $\omega^2 R$, дээшээ төв рүү чиглэнэ. Масс төв нь төвдөө байх бөөрөнхий биед энэ нь (4)-ийн дараах 3-р тохиолдол тул P-ийн хувьд момент авч болно: $I_P\alpha = \tau_P$. Масс төв нь зөрсөн бол болохгүй.

Цаашид $I_{\text{cm}} = \beta MR^2$ гэж бичнэ. Хүснэгтээс цагирагт $\beta = 1$, дискэнд $\tfrac12$, битүү бөмбөрцөгт $\tfrac25$, хөндий бөмбөрцөгт $\tfrac23$.

:::derivation Налуугаар өнхрөх, хоёр аргаар
$M$ масстай, $R$ радиустай, $I_{\text{cm}} = \beta MR^2$ бөөрөнхий бие $\theta$ өнцөгтэй хөдөлгөөнгүй налуугаар гулсалтгүй өнхөрнө. Өнхрөлтийн эсэргүүцэл, агаарын эсэргүүцлийг тооцохгүй. Хүчнүүд: жин, тулгуурын $N$ хүч, P дахь налууг өгсөж чиглэсэн $f$ тайвны үрэлт. Налууг уруудах чиглэлийг эерэг гэе.

**Хүч ба момент.** Налуугийн дагуу ба масс төвийн хувьд

$$
Ma = Mg\sin\theta - f, \qquad I_{\text{cm}}\alpha = fR .
$$

(22)-оос $\alpha = a/R$ тул хоёр дахь тэгшитгэл $f = \beta Ma$ өгнө. Эхнийхэд орлуулбал

$$
a = \frac{g\sin\theta}{1 + I_{\text{cm}}/MR^2} = \frac{g\sin\theta}{1 + \beta} . \tag{24}
$$

**Энерги.** Үрэлт тайван цэгт үйлчлэх тул ажил хийхгүй, $N$ ч мөн адил. Бие налуугаар $s$ зай уруудсаны дараа (23)-аар

$$
Mgs\sin\theta = \tfrac12 MV^2 + \tfrac12 I_{\text{cm}}\frac{V^2}{R^2} = \tfrac12(1 + \beta)MV^2 .
$$

$ds/dt = V$, $dV/dt = a$ гэж хугацаагаар уламжлавал $MgV\sin\theta = (1 + \beta)MVa$. Дахиад л (24).

**Гурав дахь шалгалт.** P-ийн хувьд зөвхөн хүндийн хүч $R\sin\theta$ мөртэй. Иймд $(1 + \beta)MR^2\alpha = MgR\sin\theta$, мөн л (24).
:::

| Бие | $\beta$ | $a/(g\sin\theta)$ |
| --- | --- | --- |
| Цагираг | $1$ | $\tfrac12$ |
| Хөндий бөмбөрцөг | $\tfrac23$ | $\tfrac35$ |
| Диск, битүү цилиндр | $\tfrac12$ | $\tfrac23$ |
| Битүү бөмбөрцөг | $\tfrac25$ | $\tfrac57$ |
| Үрэлтгүй гулсах бие | $0$ | $1$ |

Масс тэнхлэгээс хол байх тусам бие удаан: чөлөөлөгдсөн энергийн нэг хэсэг эргэлтэд зарцуулагдах ёстой.

### Өнхрөлт дэх үрэлт

Дээр олсон үрэлт тайвны үрэлт бөгөөд $f = \beta Ma = \frac{\beta}{1+\beta}Mg\sin\theta$, налууг өгсөж чиглэнэ. Тэр $\mu_s N = \mu_s Mg\cos\theta$-ээс хэтэрч болохгүй. Иймд гулсалтгүй өнхрөхөд

$$
\mu_s \ge \frac{\beta}{1 + \beta}\tan\theta \tag{25}
$$

байх шаардлагатай. $\theta = 30^\circ$ үед битүү бөмбөрцөгт $\mu_s \ge 0.16$, цагирагт $\mu_s \ge 0.29$ хэрэгтэй: цагирагийг илүү хүчтэй эргүүлэх ёстой. (25) биелэхгүй бол бие гулсангаа өнхөрнө. Тэгвэл $f = \mu_k Mg\cos\theta$, масс төв $g(\sin\theta - \mu_k\cos\theta)$ хурдатгалтай, $\omega$ нь $V/R$-ээс удаан өснө. Гулсалтын үрэлт сөрөг ажил хийж, механик энерги алдагдана. Цэвэр өнхрөлтөд энерги алдагдахгүй.

Үрэлт масс төвийн хөдөлгөөнийг үргэлж эсэргүүцдэггүй. Дараагийн жишээ харуулах ёсоор чиглэлийг нь тэгшитгэлээс гаргах ёстой.

:::example Ороомог аль тийш өнхрөх вэ?
**Бодлого.** $m = 0.40\ \text{kg}$ масстай, $I_{\text{cm}} = 4.0\times10^{-4}\ \text{kg}\cdot\text{m}^2$ ороомог $R = 5.0\ \text{cm}$ радиустай гадна хүрээгээрээ ширээн дээр байна. $r = 2.0\ \text{cm}$ радиустай тэнхлэгт ороосон утас тэнхлэгийн доод талаас гарч, хэвтээгээс дээш $\varphi$ өнцгөөр $F = 1.0\ \text{N}$ хүчээр татагдана. Ороомог гулсалтгүй өнхөрнө. Хурдатгалыг ол.

**P-ийн хувьд момент.** Масс төв төвдөө байх тул зөвшөөрөгдөнө. Тулгуурын хүч, үрэлт P-г дайрна. Утас тэнхлэгийг шүргэх тул түүний шугам төвөөс $r$ зайд байна. Утасны нормалийн дагуу хэмжихэд P нь төвөөс $R\cos\varphi$ зайд оршино. Иймд P-ийн хувьд $F$-ийн мөр $R\cos\varphi - r$ бөгөөд

$$
I_P\alpha = F(R\cos\varphi - r), \qquad a = \frac{FR\,(R\cos\varphi - r)}{I_{\text{cm}} + mR^2} , \tag{26}
$$

энд $a$ нь татсан зүг рүү эерэг.

**Хариу.** $\cos\varphi > r/R$ бол ороомог татсан зүг рүү, $\cos\varphi < r/R$ бол эсрэг зүг рүү утсаа ороон өнхөрнө. $\cos\varphi = r/R$ үед утасны шугам P-г дайрч, ороомог тайван үлдэнэ. Энд $r/R = 0.40$ тул хязгаар өнцөг $66^\circ$.

**Тоо.** $I_P = 1.4\times10^{-3}\ \text{kg}\cdot\text{m}^2$. $\varphi = 0$ үед $a = +1.1\ \text{m/s}^2$. $\varphi = 80^\circ$ үед $a = -0.40\ \text{m/s}^2$.

**Масс төвийн тэгшитгэлээр шалгах.** $f$ үрэлтийг татсан зүг рүү эерэг, цагийн зүүний дагуух моментыг эерэг гэе. Тэгвэл $ma = F\cos\varphi + f$, $I_{\text{cm}}a/R = -Fr - fR$. $f$-ийг зайлуулбал (26) гарна. $\varphi = 0$ үед $f = ma - F = -0.57\ \text{N}$: үрэлт татсан зүгийн **эсрэг** чиглэнэ. $N = mg = 3.9\ \text{N}$ тул $\mu_s \ge 0.15$ хэрэгтэй.
:::

:::check
Хөндий ба битүү бөмбөрцгийн аль нь налуугийн ёроолд түрүүлж хүрэх вэ? Масс нөлөөлөх үү?
:::
:::answer
Битүү бөмбөрцөг. (24)-өөр $a = g\sin\theta/(1 + \beta)$ нь битүү бөмбөрцөгт $\tfrac57 g\sin\theta$, хөндийд $\tfrac35 g\sin\theta$. Масс ба радиус хураагдах тул хэмжээнээс үл хамааран аливаа битүү бөмбөрцөг аливаа хөндий бөмбөрцгөөс түрүүлнэ. Хөндий бөмбөрцөгт $\sqrt{25/21} \approx 1.09$ дахин урт хугацаа шаардлагатай. Энд гулсалтгүй өнхөрнө, өнхрөлтийн болон агаарын эсэргүүцэл үл тоомсорлох бага гэж үзлээ.
:::

:::check
Хавтгай замаар тогтмол хурдтай өнхрөхөд машинд яагаад үрэлт хэрэггүй вэ?
:::
:::answer
Тогтмол $V$ ба $\omega = V/R$-тэй өнхөрч буй хатуу дугуйн юу ч хурдатгалгүй тул нийт хүч ч, нийт момент ч хэрэггүй. (22) холбоос аль хэдийн биелсэн бөгөөд биелсээр байна. Үрэлт зөвхөн $V$, $\omega$-г хамтад нь өөрчлөхөд хэрэгтэй: хурдлах, тоормослох, эргэхэд. Бодит байдал дээр агаарын эсэргүүцэл болон өнхрөлтийн эсэргүүцэл (дугуй, замын хэв гажилт) үйлчлэх тул хөтлөгч дугуйд тэдгээрийг тэнцвэржүүлэх бага зэргийн урагш тайвны үрэлт хэрэгтэй. Тэр үрэлт ажил хийхгүй; хөдөлгүүрийн энерги эсэргүүцэлд болон дугуйг халаахад зарцуулагдана.
:::

## Гулсалттай өнхрөлт ба цохилтын бодлого

### Боулингийн бөмбөг

:::derivation Гулсалтаас өнхрөлт рүү
$M$ масстай, $R$ радиустай битүү бөмбөг ($\beta = \tfrac25$) хэвтээ замаар $v_0$ хурдтай, эргэлтгүйгээр шидэгджээ. Гулсалтын үрэлтийн коэффициент $\mu_k$. Өнхрөлтийн эсэргүүцлийг тооцохгүй.

**Гулсах үед.** Шүргэлтийн цэг урагш гулсах тул $\mu_k Mg$ үрэлт хойш үйлчилнэ. Тэр масс төвийг удаашруулж, бөмбөгийг эргүүлнэ:

$$
V = v_0 - \mu_k g t, \qquad I_{\text{cm}}\frac{d\omega}{dt} = \mu_k MgR \ \Rightarrow\ \omega = \frac{\mu_k g}{\beta R}\,t .
$$

$V = \omega R$ болоход гулсалт зогсоно:

$$
t_1 = \frac{\beta}{1 + \beta}\,\frac{v_0}{\mu_k g} = \frac{2v_0}{7\mu_k g}, \qquad V_1 = \frac{v_0}{1 + \beta} = \frac57 v_0 .
$$

Үүнээс хойш үрэлт тэг (дээрх машины адил) бөгөөд бөмбөг $\tfrac57 v_0$ хурдтай өнхөрсөөр байна.

**Товч арга: шалан дээрх цэгийн хувьд импульсийн момент.** Замын гадаргуу дээр, хөдөлгөөний хавтгайд бэхлэгдсэн Q цэг авъя. Тэр инерциал системд бэхлэгдсэн тул (3) хэрэглэгдэнэ. Үрэлт шалны дагуу Q-г дайран үйлчлэх тул моментгүй. Босоо хурдатгал байхгүй тул $N$, $Mg$ тэнцүү бөгөөд нэг босоо шулууны дагуу үйлчилнэ; моментууд нь харилцан устана. Иймд $L_Q$ хадгалагдана. (5), (6)-аар $L_Q = MVR + I_{\text{cm}}\omega$, урагш явж буй бөмбөгт хоёр хэсэг хоёулаа цагийн зүүний дагуу. Эхэнд $L_Q = Mv_0R$, эцэст нь $(MR + I_{\text{cm}}/R)V_1$. Иймд

$$
V_1 = \frac{v_0}{1 + I_{\text{cm}}/MR^2} = \frac57 v_0 . \tag{27}
$$

Үрэлтийн хууль ч, хугацаа ч хэрэг болсонгүй. $\mu_k$ замын дагуу өөрчлөгдөж байсан ч хариу хүчинтэй.
:::

Кинетик энерги $\tfrac12 Mv_0^2$-аас $\tfrac12(1+\beta)MV_1^2$ болж буурах тул $\beta/(1+\beta) = \tfrac27$ хувь нь дулаан болно. $v_0 = 8.0\ \text{m/s}$, $\mu_k = 0.20$ үед бөмбөг $1.2\ \text{s}$-ийн турш $8.0\ \text{m}$ гулсаад, $5.7\ \text{m/s}$ хурдтай өнхөрнө.

Анхны $\omega_0$ эргэлттэй (урагш эргэлтэд эерэг) үед мөн аргаар $V_1 = (v_0 + \beta R\omega_0)/(1 + \beta)$. Хүчтэй хойш эргэлттэй, $R\omega_0 < -v_0/\beta$ үед $V_1$ сөрөг болж бөмбөг буцаж ирнэ: бильярдын «татах» цохилт ийм.

### Моментын импульс ба «амттай цэг»

(3)-ыг богино цохилтын хугацаагаар интегралчилъя:

$$
\int\vec\tau\,dt = \Delta\vec L . \tag{28}
$$

[Импульс ба мөргөлдөөн](#/notes/momentum-and-collisions)-ий шугаман импульсийн адил, их бөгөөд богино хүч цохилтын үед энгийн хүчнүүдийг дарна. Масс төвөөсөө $b$ зайд, масс төвөөс татсан шулуунд перпендикуляр $J$ импульс хүлээн авсан чөлөөт хатуу бие $\Delta V = J/M$, $\Delta\omega = Jb/I_{\text{cm}}$ авна.

:::derivation Цохилтын төв
Тайван байгаа цохиурыг масс төвөөс $a$ зайд орших O цэгээр сул барьжээ. Бөмбөг масс төвийн нөгөө талд $b$ зайд $J$ импульс өгнө. Гар импульс өгөхгүй гэж үзье. Цохилтын дараахан

$$
V = \frac{J}{M}, \qquad \omega = \frac{Jb}{I_{\text{cm}}} .
$$

(1)-ээр O цэг $V - \omega a = J\left(\dfrac1M - \dfrac{ab}{I_{\text{cm}}}\right)$ хурдтай болно. Энэ нь

$$
ab = \frac{I_{\text{cm}}}{M} \tag{29}
$$

үед тэг. Тэгвэл O хөдлөхгүй, гар ямар ч импульс өгөх шаардлагагүй тул гар хорсохгүй. (29)-ийг хангах цохих цэгийг O-ийн хувьд **цохилтын төв** (centre of percussion) гэнэ: энэ бол цохиурын «амттай цэг» (sweet spot).
:::

$L$ урттай нэгэн төрлийн савхыг нэг үзүүрээр барихад $a = L/2$, $I_{\text{cm}} = ML^2/12$ тул $b = L/6$: амттай цэг гарнаас $2L/3$ зайд, $L = 0.84\ \text{m}$ бол $0.56\ \text{m}$-т байна. Алс үзүүрээр ($b = L/2$) цохивол O цэг $-2J/M$ хурд авна: бариул гарыг хүчтэй угзарна. (14)-өөр $a + b = I_O/(Ma)$ зай нь O-г тойрон савлах цохиуртай ижил үетэй математик дүүжингийн урт болно, учир нь $\omega_0^2 = Mga/I_O$; [их өнцгийн дүүжин](#/notes/large-amplitude-pendulum)-г үз.

:::summary
- Хөдөлгөөнгүй цэг эсвэл масс төвийн хувьд: $\boxed{d\vec L/dt = \vec\tau_{\text{ext}}}$; хөдөлгөөнгүй тэнхлэг: $\boxed{I\alpha = \tau}$.
- $I = \int r_\perp^2\,dm$; параллель тэнхлэг $\boxed{I = I_{\text{cm}} + Md^2}$; хавтгай хуудас $I_z = I_x + I_y$.
- Цагираг $MR^2$, диск $\tfrac12 MR^2$, битүү бөмбөрцөг $\tfrac25 MR^2$, хөндий бөмбөрцөг $\tfrac23 MR^2$, савх $\tfrac1{12}ML^2$ (төв), $\tfrac13 ML^2$ (үзүүр).
- $K = \tfrac12 MV^2 + \tfrac12 I_{\text{cm}}\omega^2$; статик: $\sum\vec F = 0$, дурын цэгийн хувьд $\sum\vec\tau = 0$.
- Өнхрөлт: $V = \omega R$, $\boxed{a = \dfrac{g\sin\theta}{1 + I_{\text{cm}}/MR^2}}$, $\mu_s \ge \dfrac{\beta}{1+\beta}\tan\theta$.
- Гулсах бөмбөг: шалан дээрх цэгийн хувьд $L$-ээс $\boxed{V_1 = \tfrac57 v_0}$. Амттай цэг: $\boxed{ab = I_{\text{cm}}/M}$.
:::

## Нэмж унших
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 8 (эргэлтийн кинематик).
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 9 (эргэлтийн динамик: хүчний момент, инерцийн момент, өнхрөлт).
- Resnick, Halliday, Krane, *Physics*, Volume 1, 5th edition, chapter 10 (импульсийн момент).

<!-- figures: 1) rigid body with omega, a point at r and its velocity omega x r; 2) torque about a moving point Q with the pseudo-force -M a_Q at the CM; 3) slicing a disc into rings and a sphere into discs; 4) parallel-axis geometry; 5) ladder against a wall with N_w, N, f and mg; 6) rolling wheel with velocities 0 at P, V at the centre and 2V at the top; 7) body rolling down an incline with N, f and mg; 8) spool pulled at angle phi, showing the thread line passing above, through and below P; 9) bowling ball sliding then rolling, with friction and the floor point Q; 10) bat held at O and struck at the centre of percussion -->
<!-- omitted: rotation in three dimensions (inertia tensor, gyroscopes, precession); rolling resistance; the full free-fall-of-a-chimney problem. Sections 4–5, the summary, the reading list and the whole Mongolian text were completed in Claude Code from the brief, without the project's books: check the chapter numbers in the reading list. -->
