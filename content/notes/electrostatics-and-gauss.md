---
topic: electromagnetism
order: 40
summary_en: Find the fields and potentials of symmetric charge distributions with Gauss's law, and reason confidently about conductors, image charges and capacitors.
summary_mn: Тэгш хэмтэй цэнэгийн тархалтын орон, потенциалыг Гауссын теоремоор олж, дамжуулагч, дүрслэлийн цэнэг, конденсаторын тухай бодлогыг итгэлтэй задлан шинжлэх.
---

<!-- en -->
# Electrostatics and Gauss's law

Electrostatics studies charges at rest and the fields they create. Almost every result follows from two facts: Coulomb's law and superposition. Olympiad problems rarely ask you to integrate blindly; they reward you for seeing symmetry, using Gauss's law, choosing potential over field, and exploiting the special behaviour of conductors. This note derives these tools and ends with capacitors. Throughout, all charges are at rest and in vacuum unless a dielectric is mentioned.

## Charge, Coulomb's law and the field

Charge comes in two signs and is conserved. It also comes in multiples of $e = 1.60\times10^{-19}\ \text{C}$, but for macroscopic bodies we treat it as continuous.

Coulomb's law is an experimental law. The force on a point charge $q_0$ due to a point charge $q$ at distance $r$ is

$$
\vec F = \frac{1}{4\pi\varepsilon_0}\frac{q q_0}{r^2}\,\hat r , \tag{1}
$$

where $\hat r$ points from $q$ to $q_0$. We write $k = 1/(4\pi\varepsilon_0) = 8.99\times10^{9}\ \text{N}\cdot\text{m}^2/\text{C}^2$, with $\varepsilon_0 = 8.85\times10^{-12}\ \text{F/m}$. Like signs repel and unlike signs attract.

The **electric field** is the force per unit test charge, $\vec E = \vec F/q_0$. The test charge must be small enough not to disturb the sources. For a point charge,

$$
\vec E = \frac{kq}{r^2}\,\hat r . \tag{2}
$$

**Superposition** says that the field of many charges is the vector sum of their separate fields:

$$
\vec E = \sum_i \frac{kq_i}{r_i^2}\,\hat r_i \quad\to\quad \vec E = \int \frac{k\,dq}{r^2}\,\hat r . \tag{3}
$$

For a continuous body we write $dq = \lambda\,dl$, $\sigma\,dA$ or $\rho\,dV$. The recipe is: choose an element, write its field, use symmetry to discard components that cancel, then integrate what is left.

### Field on the axis of a ring

:::derivation Ring of charge
A thin ring of radius $R$ carries charge $Q$ spread uniformly. We want the field at distance $z$ from its centre, on the axis. We neglect the thickness of the wire.

Every element $dq$ is at the same distance $s = \sqrt{R^2+z^2}$ from the point. Elements on opposite sides give components perpendicular to the axis that cancel. Only the axial component survives:

$$
dE_z = \frac{k\,dq}{s^2}\cos\alpha, \qquad \cos\alpha = \frac{z}{s} .
$$

Nothing except $dq$ changes around the ring, so $\int dq = Q$ and

$$
E_z = \frac{kQz}{(R^2+z^2)^{3/2}} . \tag{4}
$$
:::

Check the limits. At the centre $E_z = 0$, as symmetry demands. Far away, $z \gg R$, we get $kQ/z^2$: the ring looks like a point charge. Setting $dE_z/dz = 0$ gives $R^2 + z^2 = 3z^2$, so the field is largest at $z = R/\sqrt2$, where $E = 2kQ/(3\sqrt3 R^2)$. For $Q = 2.0\ \text{nC}$ and $R = 10\ \text{cm}$ this is about $690\ \text{V/m}$.

Near the centre, $z \ll R$, the field is $E_z \approx kQz/R^3$. A charge of opposite sign to $Q$, free to move along the axis, therefore performs simple harmonic motion. This small-parameter expansion is a favourite olympiad step.

### Field of a finite line

:::derivation Straight segment of charge
A thin straight segment has uniform linear density $\lambda > 0$. The field point $P$ is at perpendicular distance $r$ from the line containing it. Let $x$ be measured along the line from the foot of the perpendicular. Use the angle $\theta$ between the perpendicular and the line from $P$ to the element:

$$
x = r\tan\theta, \qquad dx = \frac{r\,d\theta}{\cos^2\theta}, \qquad s = \frac{r}{\cos\theta} .
$$

The element's field has magnitude

$$
dE = \frac{k\lambda\,dx}{s^2} = \frac{k\lambda}{r}\,d\theta .
$$

The distance has dropped out: equal angles give equal field magnitudes. Take the component away from the line, $dE\cos\theta$, and the component along $+x$, $-dE\sin\theta$. Integrating from $\theta_1$ to $\theta_2$,

$$
E_\perp = \frac{k\lambda}{r}(\sin\theta_2 - \sin\theta_1), \qquad E_x = \frac{k\lambda}{r}(\cos\theta_2 - \cos\theta_1) . \tag{5}
$$
:::

For a point on the perpendicular bisector of a segment of length $2L$, $\theta_2 = -\theta_1 = \theta_0$ with $\sin\theta_0 = L/\sqrt{r^2+L^2}$. Then $E_x = 0$ and

$$
E = \frac{2k\lambda}{r}\frac{L}{\sqrt{r^2+L^2}} . \tag{6}
$$

If $L \gg r$ this tends to $2k\lambda/r$, the infinite line. If $r \gg L$ it tends to $k(2\lambda L)/r^2$, a point charge. With $\lambda = 5.0\ \text{nC/m}$ and $r = 10\ \text{cm}$, an infinite line gives $899\ \text{V/m}$, while a segment with $L = 50\ \text{cm}$ gives $881\ \text{V/m}$. The "infinite" approximation is good to 2 %.

:::check
At a point level with one end of a very long line (a semi-infinite line), what angle does the field make with the perpendicular?
:::
:::answer
Here $\theta_1 = 0$ and $\theta_2 = \pi/2$. Equation (5) gives $E_\perp = k\lambda/r$ and $E_x = -k\lambda/r$. The two are equal in size, so the field makes $45^\circ$ with the perpendicular at every distance $r$.
:::

## Flux and Gauss's law

The **flux** of the field through a surface measures how much field passes through it:

$$
\Phi = \int \vec E\cdot d\vec A = \int E\cos\theta\,dA , \tag{7}
$$

where $d\vec A$ is along the normal to the surface. For a closed surface we always take the **outward** normal. Flux leaving is positive and flux entering is negative. Picture field lines: the flux counts the net number leaving.

:::derivation Gauss's law from Coulomb's law
**Assumptions:** charges at rest, in vacuum, and Coulomb's exact inverse-square law (1).

**Step 1: solid angle.** Put a point charge $q$ at the origin. An area element $dA$ at distance $r$, tilted by angle $\theta$ from the radial direction, subtends the solid angle

$$
d\Omega = \frac{dA\cos\theta}{r^2} .
$$

This is the area of its projection on a unit sphere.

**Step 2: flux of one element.**

$$
d\Phi = \frac{kq}{r^2}\,dA\cos\theta = kq\,d\Omega .
$$

The $r^2$ cancels. This cancellation happens only for an inverse-square field.

**Step 3: charge inside.** A closed surface around $q$ covers all directions once, so $\oint d\Omega = 4\pi$. If the surface folds back, a ray crosses it three or more times (out, in, out), and the extra crossings cancel in pairs. Hence $\Phi = 4\pi kq = q/\varepsilon_0$.

**Step 4: charge outside.** A ray from $q$ that enters the surface must also leave it. The two elements subtend the same $|d\Omega|$ with opposite signs of $\cos\theta$. The total is zero.

**Step 5: superposition.** For many charges, $\vec E = \sum \vec E_i$, and flux is linear in $\vec E$. Only enclosed charges contribute:

$$
\oint \vec E\cdot d\vec A = \frac{q_\text{enc}}{\varepsilon_0} . \tag{8}
$$
:::

Read (8) carefully. The right side counts only the charge inside. The field $\vec E$ on the left is the **total** field, including that of outside charges. Outside charges change $\vec E$ on the surface but not its net flux.

### When is it useful?

Gauss's law is always true, but it is one equation. It gives $\vec E$ only when symmetry tells us the direction of $\vec E$ and where its magnitude is constant. Then we pick a **Gaussian surface** on whose parts $\vec E$ is either normal with constant magnitude or tangential. Three symmetries work: spherical, cylindrical and planar.

### Spherical shell

A thin shell of radius $R$ carries uniform charge $Q$. By symmetry $\vec E$ is radial and depends only on $r$. On a concentric sphere, (8) reads $E\cdot4\pi r^2 = q_\text{enc}/\varepsilon_0$. Therefore

$$
E = 0 \quad (r<R), \qquad E = \frac{kQ}{r^2} \quad (r>R) . \tag{9}
$$

The zero inside is not because the charges are far away. Opposite patches seen from an inside point subtend equal solid angles; their areas grow as distance squared, exactly cancelling Coulomb's $1/r^2$.

### Uniformly charged ball

:::derivation Field of a uniform ball, inside and outside
**Assumptions:** a non-conducting ball of radius $R$ with charge $Q$ spread with constant density $\rho = 3Q/(4\pi R^3)$. The material itself does not polarise.

Symmetry makes $\vec E$ radial with magnitude $E(r)$. Take a concentric Gaussian sphere of radius $r$. The flux is $4\pi r^2E$.

**Outside**, $r \ge R$: $q_\text{enc} = Q$, so

$$
E = \frac{Q}{4\pi\varepsilon_0 r^2} .
$$

**Inside**, $r < R$: $q_\text{enc} = \rho\,\tfrac43\pi r^3 = Q r^3/R^3$, so

$$
E = \frac{Qr}{4\pi\varepsilon_0 R^3} = \frac{\rho r}{3\varepsilon_0} . \tag{10}
$$
:::

The field grows linearly from zero, reaches $kQ/R^2$ at the surface, then falls as $1/r^2$. The two formulas agree at $r = R$. In vector form the inside field is $\vec E = \rho\vec r/3\varepsilon_0$.

**Olympiad trick: the cavity.** Cut a spherical cavity out of the ball, with its centre displaced by $\vec d$. Treat the cavity as the full ball plus a small ball of density $-\rho$. At a point in the cavity, at $\vec r$ from the big centre and $\vec r - \vec d$ from the small one,

$$
\vec E = \frac{\rho\vec r}{3\varepsilon_0} - \frac{\rho(\vec r-\vec d)}{3\varepsilon_0} = \frac{\rho\vec d}{3\varepsilon_0} .
$$

The field in the cavity is perfectly uniform.

### Infinite line

For a very long line with density $\lambda$, $\vec E$ points radially away from the line. Take a coaxial cylinder of radius $r$ and length $l$. The end caps carry no flux because $\vec E$ lies in them. So $E\cdot2\pi rl = \lambda l/\varepsilon_0$ and

$$
E = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2k\lambda}{r} , \tag{11}
$$

in agreement with the integration (6). Gauss's law got it in one line.

### Infinite plane

For a thin sheet with density $\sigma$, $\vec E$ is normal to the sheet and has the same size at equal distances on both sides. Take a cylinder (a "pillbox") of cap area $A$ piercing the sheet. Flux goes through both caps: $2EA = \sigma A/\varepsilon_0$, so

$$
E = \frac{\sigma}{2\varepsilon_0} . \tag{12}
$$

The field does not depend on distance. This holds when the distance to the sheet is much smaller than the sheet's width.

| Source | Field outside | Dependence |
| --- | --- | --- |
| Point or sphere | $Q/(4\pi\varepsilon_0 r^2)$ | $1/r^2$ |
| Long line | $\lambda/(2\pi\varepsilon_0 r)$ | $1/r$ |
| Large plane | $\sigma/(2\varepsilon_0)$ | constant |

:::pitfall Pulling E out of the integral without symmetry
Put a charge $q$ at the centre of a cube of side $a$. Gauss's law correctly gives the total flux $q/\varepsilon_0$, and symmetry gives $q/6\varepsilon_0$ per face. It does **not** give $E = q/(6\varepsilon_0 a^2)$ on the face. At the face centre $E = 4kq/a^2$, but at a corner $E = 4kq/(3a^2)$, three times smaller, and tilted to the normal. The quotient flux/area is only an average of the normal component.

The same applies to a finite rod. Using a cylinder and writing $E\cdot2\pi rl = \lambda l/\varepsilon_0$ gives (11), which is wrong near the ends. At $r = L$ on the bisector, the true field (6) is only $0.71$ of that value. Before writing $E\oint dA$, state the symmetry that makes $E$ constant. If you cannot, integrate directly.
:::

## Potential and energy

The field of a point charge is central, so the work it does between two points does not depend on the path. By superposition this is true for every electrostatic field. We can therefore define the **potential** $V$, the potential energy per unit charge:

$$
V(B) - V(A) = -\int_A^B \vec E\cdot d\vec l , \qquad \oint \vec E\cdot d\vec l = 0 . \tag{13}
$$

For localised charges we choose $V = 0$ at infinity. Conversely, $\vec E = -\nabla V$; in one coordinate, $E_x = -dV/dx$. Potential is a scalar, so adding potentials is much easier than adding vectors. A key olympiad technique is: find $V$ first, then differentiate.

### Potentials of the standard cases

**Point charge.** $V(r) = -\int_\infty^r (kq/r'^2)\,dr' = kq/r$. For many charges, $V = \sum kq_i/r_i$.

**Ring, on the axis.** Every element is at the same distance, so

$$
V = \frac{kQ}{\sqrt{R^2+z^2}} . \tag{14}
$$

Differentiating, $-dV/dz$ reproduces (4) with no vector components at all.

**Spherical shell.** Outside it behaves like a point charge. Inside, $E = 0$, so $V$ stays at its surface value:

$$
V = \frac{kQ}{r} \ \ (r\ge R), \qquad V = \frac{kQ}{R} \ \ (r<R) . \tag{15}
$$

**Uniform ball.** Outside, $V = kQ/r$. Inside, integrate (10) inward from the surface:

$$
V(r) = \frac{kQ}{R} + \int_r^R \frac{kQr'}{R^3}\,dr' = \frac{kQ}{2R}\left(3 - \frac{r^2}{R^2}\right) . \tag{16}
$$

The centre is at $1.5$ times the surface potential.

**Infinite line.** Here the charge extends to infinity, so we cannot set $V = 0$ there. Choose a reference radius $r_0$:

$$
V(r) = -\frac{\lambda}{2\pi\varepsilon_0}\ln\frac{r}{r_0} . \tag{17}
$$

**Infinite plane.** With $V = 0$ on the sheet and $x$ the coordinate normal to it,

$$
V(x) = -\frac{\sigma}{2\varepsilon_0}|x| . \tag{18}
$$

**Finite line, on the bisector.** Add the scalar contributions:

$$
V = \int_{-L}^{L}\frac{k\lambda\,dx}{\sqrt{x^2+r^2}} = 2k\lambda\ln\frac{L+\sqrt{L^2+r^2}}{r} .
$$

### Equipotentials

An **equipotential surface** is one on which $V$ is constant. Moving a charge along it takes no work, so $\vec E$ is everywhere perpendicular to it. Field lines point from high to low potential. Where equipotentials with equal steps are crowded, the field is strong. For a point charge they are spheres, for a long line cylinders, for a plane parallel planes.

:::check
For charges $+q$ and $-q$ a distance $2a$ apart, where is $V = 0$, and where is $E = 0$?
:::
:::answer
$V = kq(1/r_+ - 1/r_-)$ vanishes where $r_+ = r_-$: on the whole plane that bisects the segment perpendicularly (and at infinity). $E$ is not zero at any finite point. The two fields could cancel only if they were antiparallel and equal, which needs a point on the line with equal distances, the midpoint. There both fields point from $+q$ to $-q$ and add to $2kq/a^2$. So $V = 0$ does not imply $E = 0$.
:::

### Energy of a system of charges

The potential energy of charges is the work needed to bring them slowly from infinity. Bringing the first costs nothing, the second costs $kq_1q_2/r_{12}$, the third costs work against both, and so on. Each pair counts once:

$$
U = \sum_{i<j}\frac{kq_iq_j}{r_{ij}} = \frac12\sum_i q_iV_i , \tag{19}
$$

where $V_i$ is the potential at charge $i$ due to all the **others**. The factor $\tfrac12$ removes double counting.

:::derivation Self-energy of a uniformly charged sphere
**Assumptions:** the ball is built slowly, so no kinetic energy or radiation appears. Charge is treated as continuous, and its density is uniform.

Build the ball in thin spherical layers. When the radius is $r$, the charge already there is $q(r) = Qr^3/R^3$, and by (15) the potential at its surface is $kq/r$. The next layer carries

$$
dq = \frac{3Qr^2}{R^3}\,dr .
$$

Bringing it from infinity costs

$$
dU = \frac{kq(r)}{r}\,dq = \frac{3kQ^2r^4}{R^6}\,dr .
$$

Integrating from $0$ to $R$,

$$
U = \frac35\frac{kQ^2}{R} . \tag{20}
$$
:::

If instead all the charge sits on the surface (a conducting sphere), the layer picture is $dU = (kq/R)\,dq$, giving $U = kQ^2/2R$. This is less than (20): charge lowers its energy by spreading to the surface.

For $Q = 1.0\ \mu\text{C}$ and $R = 10\ \text{cm}$, the shell stores $45\ \text{mJ}$ and the uniform ball $54\ \text{mJ}$. A uranium nucleus ($Z = 92$, $R = 7.4\ \text{fm}$) has $U \approx 990\ \text{MeV}$ by (20). Splitting it into two equal spheres lowers the total Coulomb energy by about $37\,\%$. This is the source of fission energy, although surface energy, ignored here, takes back a large part.

### Energy density of the field

:::derivation Energy density from a parallel-plate capacitor
Take two large plates of area $A$ with a small gap $d$, carrying $+q$ and $-q$. Neglect edge effects. By (12) each plate gives $\sigma/2\varepsilon_0$; between the plates they add to $E = q/(\varepsilon_0A)$, and outside they cancel. The potential difference is $V = Ed = qd/(\varepsilon_0 A)$.

Moving a further $dq$ from the negative to the positive plate costs $dW = V\,dq$. So

$$
U = \int_0^Q \frac{qd}{\varepsilon_0A}\,dq = \frac{Q^2d}{2\varepsilon_0A} = \frac12\varepsilon_0E^2\,(Ad) .
$$

The volume holding the field is $Ad$, so the energy per volume is

$$
u = \frac12\varepsilon_0E^2 . \tag{21}
$$
:::

We derived (21) for a uniform field. It holds for any electrostatic field in vacuum (the general proof needs vector calculus and is not given here; see the books). Test it on the charged shell, whose field exists only outside:

$$
U = \int_R^\infty \frac12\varepsilon_0\left(\frac{Q}{4\pi\varepsilon_0r^2}\right)^2 4\pi r^2\,dr = \frac{kQ^2}{2R} ,
$$

exactly as before. For the uniform ball, the inside field adds $kQ^2/10R$, giving $\tfrac35 kQ^2/R$ again.

## Conductors

A conductor contains charges that are free to move. In **electrostatic equilibrium** they have stopped moving. We treat the metal as an ideal, continuous medium and ignore the atomic-scale field.

### What equilibrium forces on a conductor

- **$\vec E = 0$ inside the metal.** If it were not, free charges would feel a force and move. They rearrange until their own field cancels the external one. For metals this takes an extremely short time.
- **The whole conductor is one equipotential**, since $\int\vec E\cdot d\vec l = 0$ between any two of its points.
- **Net charge lives on surfaces.** Any Gaussian surface drawn inside the metal has zero flux, so it encloses zero net charge.
- **$\vec E$ just outside is normal to the surface.** A tangential component would drive surface currents.

### Field just outside

:::derivation Field at a conductor's surface
Take a tiny pillbox of cap area $A$ with one cap just inside the metal and one just outside. Over such a small patch the surface is flat and $\sigma$ is constant. The inner cap has no flux because $E = 0$. The side wall has none because $\vec E$ is parallel to it. So $EA = \sigma A/\varepsilon_0$:

$$
E = \frac{\sigma}{\varepsilon_0} . \tag{22}
$$
:::

This is twice the sheet result (12). The nearby patch gives $\sigma/2\varepsilon_0$ on each side. All the other charges give another $\sigma/2\varepsilon_0$, which cancels the patch inside and doubles it outside.

This also gives the pressure on the surface. The patch cannot push itself, so it feels only the field of the other charges, $\sigma/2\varepsilon_0$:

$$
P = \sigma\cdot\frac{\sigma}{2\varepsilon_0} = \frac{\sigma^2}{2\varepsilon_0} = \frac12\varepsilon_0E^2 . \tag{23}
$$

The force is always outward, for either sign of $\sigma$.

### Cavities and shielding

Suppose a conductor has an empty cavity. Its wall is an equipotential. If $V$ varied inside, it would have a maximum or minimum somewhere in the empty space. Around such a point the field would point all outward or all inward, giving non-zero flux with no charge inside. That contradicts (8). So $V$ is constant and $\vec E = 0$ in the cavity, whatever its shape and whatever charges are outside. This is electrostatic shielding.

If a charge $q$ is placed in the cavity, a Gaussian surface in the metal around the cavity has zero flux. So the cavity wall carries $-q$. If the conductor's net charge is $Q$, its outer surface carries $Q + q$.

:::check
Is the field zero inside a charged hollow conductor of any shape? Is it zero inside a charged non-conducting shell?
:::
:::answer
For a hollow conductor with **no charge in the cavity**: yes, for any shape, by the argument above. For a non-conducting shell the charges are fixed where they were put. The field inside is zero for a **uniformly** charged **spherical** shell (and a few special distributions), but not in general. A uniformly charged cubical shell, for example, does not give zero field everywhere inside. The conductor works because its charges are free to arrange themselves.
:::

:::example Spherical shell with a point charge at its centre
A conducting shell has inner radius $a = 10.0\ \text{cm}$, outer radius $b = 12.0\ \text{cm}$ and net charge $Q = -5.0\ \text{nC}$. A point charge $q = +2.0\ \text{nC}$ sits at the centre. Find $E$ and $V$ everywhere, with $V(\infty) = 0$.

**Charges.** The inner surface carries $-q = -2.0\ \text{nC}$. The outer surface carries $Q + q = -3.0\ \text{nC}$. The surface densities are $-q/4\pi a^2 = -1.6\times10^{-8}\ \text{C/m}^2$ and $(Q+q)/4\pi b^2 = -1.7\times10^{-8}\ \text{C/m}^2$.

**Field** from Gauss's law:

$$
E_r = \frac{kq}{r^2}\ (r<a), \qquad E_r = 0\ (a<r<b), \qquad E_r = \frac{k(q+Q)}{r^2}\ (r>b) .
$$

**Potential**, integrating inward from infinity:

$$
\begin{aligned}
V &= \frac{k(q+Q)}{r} && (r\ge b)\\
V &= \frac{k(q+Q)}{b} && (a\le r\le b)\\
V &= \frac{k(q+Q)}{b} + kq\left(\frac1r - \frac1a\right) && (r\le a)
\end{aligned}
$$

**Numbers.** At $r = 20\ \text{cm}$: $E_r = -670\ \text{V/m}$ (inward) and $V = -135\ \text{V}$. The metal is at $V = -225\ \text{V}$. At $r = 5.0\ \text{cm}$: $E_r = +7.2\ \text{kV/m}$ and $V = -45\ \text{V}$. The potential is zero at $r \approx 4.4\ \text{cm}$.

**Variations.** If the shell is grounded, $V = 0$ on it, the outer charge flows away and the outside field vanishes. If $q$ is moved off centre, the inner-surface charge becomes non-uniform, but the outer surface stays uniform: the metal screens the position of $q$. If the shell is instead a very thin one, let $b \to a$.
:::

### Method of images

A point charge $q$ is at height $d$ above a large grounded conducting plane $z = 0$. The plane acquires induced charge of unknown distribution. We need $V$ in $z>0$ satisfying: the singularity of $q$ at $(0,0,d)$, no other charge there, $V = 0$ on the plane and $V \to 0$ far away.

**Uniqueness.** Only one potential satisfies these conditions. The difference of two solutions has no charge in the region and is zero on its whole boundary. As in the cavity argument, it cannot have a maximum or minimum inside, so it is zero everywhere. Hence **any** guess that meets the conditions is the answer.

The guess: remove the plane and put a charge $-q$ at $(0,0,-d)$. With $s$ the distance from the axis,

$$
V(s,z) = kq\left[\frac{1}{\sqrt{s^2+(z-d)^2}} - \frac{1}{\sqrt{s^2+(z+d)^2}}\right] . \tag{24}
$$

At $z = 0$ the two terms are equal, so $V = 0$. The image lies outside the region, so it adds no charge there.

:::derivation Force on a charge near a grounded plane
In $z>0$ the field of the induced charges is identical to the field of the image. So the force on $q$ is the force from $-q$ at distance $2d$:

$$
F = \frac{kq^2}{(2d)^2} = \frac{q^2}{16\pi\varepsilon_0d^2} , \tag{25}
$$

directed toward the plane. It is attractive for either sign of $q$.
:::

The image field is real only in $z>0$. Below the surface of the metal the true field is zero.

:::example Point charge above a grounded plate: force and induced charge
Take $q = +10\ \text{nC}$ and $d = 5.0\ \text{cm}$. Find the force, the induced surface density and the total induced charge.

**Force**, from (25): $F = kq^2/4d^2 = 9.0\times10^{-5}\ \text{N}$, toward the plate.

**Field on the surface.** At distance $s$ from the foot of the perpendicular, both $q$ and $-q$ are at distance $\sqrt{s^2+d^2}$. Their horizontal components cancel and their downward components add:

$$
E_z = -\frac{2kqd}{(s^2+d^2)^{3/2}} .
$$

**Surface density**, from (22) with the normal along $+z$:

$$
\sigma(s) = \varepsilon_0E_z = -\frac{qd}{2\pi(s^2+d^2)^{3/2}} . \tag{26}
$$

Directly below the charge, $\sigma = -q/2\pi d^2 = -6.4\times10^{-7}\ \text{C/m}^2$, and $E = 72\ \text{kV/m}$.

**Total charge.** Use rings of area $2\pi s\,ds$:

$$
q_\text{ind}(s) = \int_0^s\sigma\,2\pi s'\,ds' = -q\left(1 - \frac{d}{\sqrt{s^2+d^2}}\right) .
$$

As $s\to\infty$, $q_\text{ind}\to -q = -10\ \text{nC}$. All field lines from $q$ end on the plate. Half of the induced charge lies within $s = \sqrt3\,d = 8.7\ \text{cm}$.

**Work to remove the charge** to infinity, slowly:

$$
W = \int_d^\infty \frac{q^2}{16\pi\varepsilon_0x^2}\,dx = \frac{q^2}{16\pi\varepsilon_0d} = 4.5\times10^{-6}\ \text{J} .
$$

Note that this is half of $kq^2/2d$, the work needed to separate two real charges $\pm q$ initially $2d$ apart. The image moves as $q$ moves, and no work is done on the grounded plate.
:::

## Capacitors

A **capacitor** is a pair of conductors carrying $+Q$ and $-Q$. All fields are proportional to $Q$ by superposition, so the potential difference $V$ is too. The ratio

$$
C = \frac{Q}{V} \tag{27}
$$

is the **capacitance**. It depends only on geometry and the material between the conductors. Its unit is the farad, $1\ \text{F} = 1\ \text{C/V}$.

### Parallel plates

:::derivation Capacitance of parallel plates
**Assumptions:** plate dimensions much larger than the gap $d$, so edge (fringing) fields are neglected; vacuum between the plates.

The opposite charges attract, so they sit on the inner faces with $\sigma = Q/A$. By (22), the field in the gap is $E = \sigma/\varepsilon_0$. It is uniform, so $V = Ed = Qd/\varepsilon_0A$. Therefore

$$
C = \frac{\varepsilon_0A}{d} . \tag{28}
$$
:::

Capacitance grows with area and with smaller gaps. For $A = 200\ \text{cm}^2$ and $d = 1.0\ \text{mm}$, $C = 177\ \text{pF}$. At $100\ \text{V}$ each plate holds $17.7\ \text{nC}$. One farad is enormous.

The same method gives other shapes. For concentric spheres of radii $a<b$, $V = kQ(1/a - 1/b)$, so $C = 4\pi\varepsilon_0ab/(b-a)$. Letting $b\to\infty$ gives the isolated sphere, $C = 4\pi\varepsilon_0a$.

### Series and parallel

**Parallel:** both capacitors have the same $V$, and the charges add: $Q = C_1V + C_2V$. So

$$
C_\text{par} = C_1 + C_2 . \tag{29}
$$

**Series:** the isolated middle section started neutral, so both capacitors carry the same $Q$. The voltages add: $V = Q/C_1 + Q/C_2$. So

$$
\frac{1}{C_\text{ser}} = \frac1{C_1} + \frac1{C_2} . \tag{30}
$$

If the middle section carries an initial charge, (30) does not apply. Write charge conservation for each isolated piece instead.

### Stored energy

As in the derivation of (21), $dU = (q/C)\,dq$, so

$$
U = \frac{Q^2}{2C} = \frac12CV^2 = \frac12QV . \tag{31}
$$

Our $177\ \text{pF}$ capacitor at $100\ \text{V}$ stores $0.89\ \mu\text{J}$.

**A classic trap.** Connect a capacitor $C_1$ at voltage $V_0$ to an uncharged $C_2$. Charge is conserved, so the common voltage is $V = C_1V_0/(C_1+C_2)$. The final energy is only $C_1/(C_1+C_2)$ of the initial one. The rest becomes heat in the wires (and a little radiation), however small the resistance. For the time dependence of this process see [DC and RC circuits](#/notes/dc-and-rc-circuits).

### Force between the plates

:::derivation Force between capacitor plates
**Assumptions:** no fringing; the plates are moved slowly; they are isolated, so $Q$ is fixed.

Let the gap be $x$. By (28) and (31),

$$
U(x) = \frac{Q^2x}{2\varepsilon_0A} .
$$

Pull one plate out by $dx$ with a force that just balances the attraction $F$. The work done, $F\,dx$, becomes stored energy $dU$. Hence

$$
F = \frac{dU}{dx} = \frac{Q^2}{2\varepsilon_0A} = \frac12QE , \tag{32}
$$

where $E = Q/\varepsilon_0A$ is the field in the gap. The force is attractive.
:::

This matches the pressure (23) times $A$. Energy view: the extra work creates new field volume $A\,dx$ with density $\tfrac12\varepsilon_0E^2$. For our example, $F = 8.9\times10^{-4}\ \text{N}$.

What if a battery keeps $V$ fixed? The force at a given gap depends only on the charges present, so it is the same: $F = \varepsilon_0AV^2/2x^2$. But the energy bookkeeping changes. Here $U = \varepsilon_0AV^2/2x$ **decreases** as $x$ grows, while the battery takes back charge and receives energy $V|dQ| = 2|dU|$. Using $F = +dU/dx$ at fixed $V$ would give the wrong sign. Include the battery, or work at fixed $Q$.

:::check
Why is the force on a capacitor plate $\tfrac12QE$ and not $QE$?
:::
:::answer
$E$ is the field of **both** plates. A plate cannot exert a net force on itself. Only the other plate's field acts on it, and that is $\sigma/2\varepsilon_0 = E/2$. Equivalently, the surface charge sits at a boundary where the field falls from $E$ to $0$, so the average field acting on it is $E/2$.
:::

### Dielectrics, briefly

An insulator placed in a field becomes **polarised**: its molecules stretch or turn. This creates bound charge on its surfaces that partly cancels the field. For a linear dielectric that fills the gap, the field produced by given free charges is reduced by the factor $\kappa$, the **dielectric constant** (a measured property, taken from the books). So

$$
E = \frac{E_0}{\kappa}, \qquad C = \kappa C_0 . \tag{33}
$$

Since $E = (\sigma - \sigma_b)/\varepsilon_0 = \sigma/\kappa\varepsilon_0$, the bound density is $\sigma_b = \sigma(1 - 1/\kappa)$. A metal behaves like the limit $\kappa\to\infty$.

| Dielectric inserted with | Fixed | Voltage | Charge | Energy |
| --- | --- | --- | --- | --- |
| battery disconnected | $Q$ | divided by $\kappa$ | unchanged | divided by $\kappa$ |
| battery connected | $V$ | unchanged | times $\kappa$ | times $\kappa$ |

In both cases the slab is pulled into the capacitor by the fringing field. A dielectric also usually withstands a stronger field than air before it breaks down.

:::summary
$$
\oint\vec E\cdot d\vec A = \frac{q_\text{enc}}{\varepsilon_0}, \qquad V(B)-V(A) = -\int_A^B\vec E\cdot d\vec l
$$

$$
E_\text{ball,in} = \frac{\rho r}{3\varepsilon_0}, \qquad E_\text{line} = \frac{\lambda}{2\pi\varepsilon_0r}, \qquad E_\text{sheet} = \frac{\sigma}{2\varepsilon_0}
$$

$$
E_\text{conductor} = \frac{\sigma}{\varepsilon_0}, \qquad P = \frac{\sigma^2}{2\varepsilon_0}, \qquad F_\text{image} = \frac{q^2}{16\pi\varepsilon_0d^2}
$$

$$
U_\text{ball} = \frac35\frac{kQ^2}{R}, \qquad u = \frac12\varepsilon_0E^2
$$

$$
C = \frac{\varepsilon_0A}{d}, \qquad U = \frac{Q^2}{2C}, \qquad F = \frac12QE
$$

Method: look for symmetry first; use superposition (including negative charge for holes); prefer potential to field; on conductors use $E = 0$ inside and one value of $V$; check limits.
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 25 (electric charge and Coulomb's law).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 26 (the electric field of point and continuous charges).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 27 (flux, Gauss's law, conductors).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 28 (potential, potential energy, equipotentials).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 29, sections 29-2 and 29-6 (conductors and insulators in a field).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 30 (capacitors, energy storage, dielectrics).

<!-- mn -->
# Электростатик ба Гауссын хууль

Электростатик нь тайван байгаа цэнэг ба тэдний үүсгэх орныг судалдаг. Бараг бүх үр дүн Кулоны хууль ба суперпозиция гэсэн хоёр баримтаас мөрдөнө. Олимпиадын бодлого сохроор интеграл бодохыг ховор шаарддаг; харин тэгш хэмийг олж харах, Гауссын хуулийг ашиглах, орны оронд потенциалыг сонгох, дамжуулагчийн онцгой шинжийг ашиглахыг үнэлдэг. Энэ тэмдэглэлд эдгээр арга хэрэгслийг гаргаж, төгсгөлд нь конденсаторыг авч үзнэ. Диэлектрик дурдаагүй бол бүх цэнэг тайван, вакуумд байна гэж үзнэ.

## Цэнэг, Кулоны хууль ба цахилгаан орон

Цэнэг хоёр тэмдэгтэй бөгөөд хадгалагддаг. Мөн $e = 1.60\times10^{-19}\ \text{C}$-ийн бүхэл тоо дахин байдаг боловч макро биеийн хувьд үүнийг тасралтгүй гэж үзнэ.

Кулоны хууль (Coulomb's law) бол туршлагын хууль. $q$ цэгэн цэнэгээс $r$ зайд байгаа $q_0$ цэгэн цэнэгт үйлчлэх хүч:

$$
\vec F = \frac{1}{4\pi\varepsilon_0}\frac{q q_0}{r^2}\,\hat r , \tag{1}
$$

энд $\hat r$ нь $q$-аас $q_0$ руу чиглэнэ. $k = 1/(4\pi\varepsilon_0) = 8.99\times10^{9}\ \text{N}\cdot\text{m}^2/\text{C}^2$, $\varepsilon_0 = 8.85\times10^{-12}\ \text{F/m}$ гэж тэмдэглэнэ. Ижил тэмдэгтэй цэнэг түлхэлцэж, эсрэг тэмдэгтэй нь таталцана.

**Цахилгаан орон** (electric field) нь нэгж сорилт цэнэгт үйлчлэх хүч, $\vec E = \vec F/q_0$. Сорилт цэнэг нь эх үүсвэрийг өөрчлөхгүйгээр жижиг байх ёстой. Цэгэн цэнэгийн хувьд

$$
\vec E = \frac{kq}{r^2}\,\hat r . \tag{2}
$$

**Суперпозиция** (superposition): олон цэнэгийн орон нь тус бүрийн оронгийн вектор нийлбэр:

$$
\vec E = \sum_i \frac{kq_i}{r_i^2}\,\hat r_i \quad\to\quad \vec E = \int \frac{k\,dq}{r^2}\,\hat r . \tag{3}
$$

Тасралтгүй биед $dq = \lambda\,dl$, $\sigma\,dA$ эсвэл $\rho\,dV$ гэж бичнэ. Арга нь: элемент сонго, түүний орныг бич, тэгш хэмээр устах байгуулагчдыг хая, үлдсэнийг нь интегралч.

### Цагирагийн тэнхлэг дээрх орон

:::derivation Цэнэгтэй цагираг
$R$ радиустай нарийн цагираг $Q$ цэнэгийг жигд тээнэ. Төвөөс $z$ зайд, тэнхлэг дээрх оронг олъё. Утасны зузааныг тооцохгүй.

Элемент $dq$ бүр цэгээс ижил $s = \sqrt{R^2+z^2}$ зайтай. Эсрэг талын элементүүдийн тэнхлэгт перпендикуляр байгуулагчид устана. Зөвхөн тэнхлэгийн байгуулагч үлдэнэ:

$$
dE_z = \frac{k\,dq}{s^2}\cos\alpha, \qquad \cos\alpha = \frac{z}{s} .
$$

Цагирагийг тойрох хооронд $dq$-ээс бусад нь өөрчлөгдөхгүй тул $\int dq = Q$ бөгөөд

$$
E_z = \frac{kQz}{(R^2+z^2)^{3/2}} . \tag{4}
$$
:::

Хязгаарын тохиолдлыг шалгая. Төв дээр $E_z = 0$, тэгш хэмийн шаардсанаар. Хол зайд $z \gg R$ үед $kQ/z^2$ гарна: цагираг цэгэн цэнэг шиг харагдана. $dE_z/dz = 0$ гэвэл $R^2 + z^2 = 3z^2$ тул орон $z = R/\sqrt2$ дээр хамгийн их бөгөөд $E = 2kQ/(3\sqrt3 R^2)$. $Q = 2.0\ \text{nC}$, $R = 10\ \text{cm}$ үед энэ нь ойролцоогоор $690\ \text{V/m}$.

Төвийн орчимд $z \ll R$ үед $E_z \approx kQz/R^3$. Иймд тэнхлэгийн дагуу чөлөөтэй хөдөлж чадах, $Q$-тэй эсрэг тэмдэгтэй цэнэг гармоник хэлбэлзэл хийнэ. Жижиг параметрээр задлах энэ алхам олимпиадад дуртай хэрэглэгддэг.

### Төгсгөлөг шулууны орон

:::derivation Цэнэгтэй шулуун хэрчим
Нарийн шулуун хэрчим $\lambda > 0$ жигд шугаман нягттай. $P$ цэг нь хэрчмийг агуулсан шулуунаас перпендикуляр $r$ зайтай. $x$-ийг перпендикулярын суурь цэгээс шулууны дагуу хэмжье. $P$-ээс элемент хүрэх шулуун ба перпендикуляр хоёрын хоорондох өнцгийг $\theta$ гэе:

$$
x = r\tan\theta, \qquad dx = \frac{r\,d\theta}{\cos^2\theta}, \qquad s = \frac{r}{\cos\theta} .
$$

Элементийн оронгийн хэмжээ

$$
dE = \frac{k\lambda\,dx}{s^2} = \frac{k\lambda}{r}\,d\theta .
$$

Зай хураагдлаа: тэнцүү өнцөг тэнцүү хэмжээний орон өгнө. Шулуунаас холдох байгуулагч $dE\cos\theta$, $+x$ дагуух байгуулагч $-dE\sin\theta$. $\theta_1$-ээс $\theta_2$ хүртэл интегралчилбал

$$
E_\perp = \frac{k\lambda}{r}(\sin\theta_2 - \sin\theta_1), \qquad E_x = \frac{k\lambda}{r}(\cos\theta_2 - \cos\theta_1) . \tag{5}
$$
:::

$2L$ урттай хэрчмийн дундаж перпендикуляр дээрх цэгийн хувьд $\theta_2 = -\theta_1 = \theta_0$, $\sin\theta_0 = L/\sqrt{r^2+L^2}$. Тэгвэл $E_x = 0$ ба

$$
E = \frac{2k\lambda}{r}\frac{L}{\sqrt{r^2+L^2}} . \tag{6}
$$

$L \gg r$ үед энэ нь төгсгөлгүй шулууны $2k\lambda/r$-д ойртоно. $r \gg L$ үед $k(2\lambda L)/r^2$, өөрөөр хэлбэл цэгэн цэнэг. $\lambda = 5.0\ \text{nC/m}$, $r = 10\ \text{cm}$ үед төгсгөлгүй шулуун $899\ \text{V/m}$, $L = 50\ \text{cm}$ хэрчим $881\ \text{V/m}$ өгнө. "Төгсгөлгүй" гэсэн ойролцоолол 2 %-ийн нарийвчлалтай.

:::check
Маш урт шулууны (хагас төгсгөлгүй шулууны) нэг үзүүртэй ижил түвшний цэг дээр орон перпендикулярын хамт ямар өнцөг үүсгэх вэ?
:::
:::answer
Энд $\theta_1 = 0$, $\theta_2 = \pi/2$. (5)-аас $E_\perp = k\lambda/r$, $E_x = -k\lambda/r$. Хоёр нь хэмжээгээрээ тэнцүү тул $r$ ямар ч байсан орон перпендикулярын хамт $45^\circ$ өнцөг үүсгэнэ.
:::

## Урсгал ба Гауссын хууль

Гадаргуугаар нэвтрэх оронгийн **урсгал** (flux) нь тэр гадаргуугаар хэр их орон нэвтэрч байгааг хэмждэг:

$$
\Phi = \int \vec E\cdot d\vec A = \int E\cos\theta\,dA , \tag{7}
$$

энд $d\vec A$ нь гадаргуугийн нормалийн дагуу. Битүү гадаргуугийн хувьд үргэлж **гадагш** чиглэсэн нормал авна. Гарч буй урсгал эерэг, орж буй урсгал сөрөг. Хүчний шугамыг төсөөл: урсгал нь цэвэр гарч буй шугамын тоог тоолно.

:::derivation Кулоны хуулиас Гауссын хуулийг гаргах
**Таамаглал:** цэнэг тайван, вакуумд, Кулоны яг урвуу квадрат хууль (1) биелнэ.

**1-р алхам: нийлмэл өнцөг.** Эхэнд $q$ цэгэн цэнэг тавья. Радиал чиглэлээс $\theta$ өнцгөөр хазайсан, $r$ зайд байгаа $dA$ талбайн элемент дараах нийлмэл өнцгөөр (solid angle) харагдана:

$$
d\Omega = \frac{dA\cos\theta}{r^2} .
$$

Энэ бол нэгж бөмбөрцөг дээрх түүний проекцийн талбай.

**2-р алхам: нэг элементийн урсгал.**

$$
d\Phi = \frac{kq}{r^2}\,dA\cos\theta = kq\,d\Omega .
$$

$r^2$ хураагдана. Энэ хураагдал зөвхөн урвуу квадрат оронд л болно.

**3-р алхам: дотор байгаа цэнэг.** $q$-г хүрээлсэн битүү гадаргуу бүх чиглэлийг нэг удаа хамарна, иймд $\oint d\Omega = 4\pi$. Хэрэв гадаргуу нугарсан бол цацраг түүнийг гурав ба түүнээс дээш удаа огтолно (гарах, орох, гарах) бөгөөд илүү огтлолууд хос хосоороо устна. Иймд $\Phi = 4\pi kq = q/\varepsilon_0$.

**4-р алхам: гадна байгаа цэнэг.** $q$-ээс гарсан цацраг гадаргууд орвол заавал гарах ёстой. Хоёр элемент ижил $|d\Omega|$-ыг $\cos\theta$-ийн эсрэг тэмдэгтэйгээр харуулна. Нийлбэр нь тэг.

**5-р алхам: суперпозиция.** Олон цэнэгийн хувьд $\vec E = \sum \vec E_i$, урсгал $\vec E$-ээс шугаман хамааралтай. Зөвхөн дотор байгаа цэнэг хувь нэмэр оруулна:

$$
\oint \vec E\cdot d\vec A = \frac{q_\text{enc}}{\varepsilon_0} . \tag{8}
$$
:::

(8)-ыг анхааралтай унш. Баруун тал нь зөвхөн дотор байгаа цэнэгийг тоолно. Зүүн талын $\vec E$ нь гадна цэнэгийнхийг оролцуулсан **нийт** орон. Гадна цэнэг гадаргуу дээрх $\vec E$-ийг өөрчилнө, харин нийт урсгалыг өөрчлөхгүй.

### Хэзээ хэрэгтэй вэ?

Гауссын хууль үргэлж үнэн боловч нэг л тэгшитгэл. Тэгш хэм нь $\vec E$-ийн чиглэл ба хэмжээ хаана тогтмол болохыг хэлж өгөхөд л тэр $\vec E$-ийг өгнө. Тэгвэл **Гауссын гадаргуу** сонгоно: түүний хэсэг бүр дээр $\vec E$ нь нормал ба тогтмол хэмжээтэй, эсвэл шүргэгч байна. Гурван тэгш хэм ажилладаг: бөмбөрцөг, цилиндр, хавтгай.

### Бөмбөрцөг хальс

$R$ радиустай нимгэн хальс $Q$ цэнэгийг жигд тээнэ. Тэгш хэмээр $\vec E$ радиал бөгөөд зөвхөн $r$-ээс хамаарна. Төвтэй бөмбөрцөг дээр (8) нь $E\cdot4\pi r^2 = q_\text{enc}/\varepsilon_0$. Иймд

$$
E = 0 \quad (r<R), \qquad E = \frac{kQ}{r^2} \quad (r>R) . \tag{9}
$$

Доторх тэг нь цэнэгүүд хол байгаагаас биш. Дотоод цэгээс харахад эсрэг талын хэсгүүд тэнцүү нийлмэл өнцөг харуулна; тэдгээрийн талбай зайн квадраттай өсч, Кулоны $1/r^2$-ыг яг нөхнө.

### Жигд цэнэглэгдсэн бөмбөлөг

:::derivation Жигд бөмбөлгийн орон, дотор ба гадна
**Таамаглал:** $R$ радиустай, $Q$ цэнэгийг $\rho = 3Q/(4\pi R^3)$ тогтмол нягтаар тээсэн, дамжуулагч биш бөмбөлөг. Материал өөрөө туйлшрахгүй.

Тэгш хэмээр $\vec E$ радиал, хэмжээ нь $E(r)$. $r$ радиустай төвтэй Гауссын бөмбөрцөг авъя. Урсгал $4\pi r^2E$.

**Гадна**, $r \ge R$: $q_\text{enc} = Q$, иймд

$$
E = \frac{Q}{4\pi\varepsilon_0 r^2} .
$$

**Дотор**, $r < R$: $q_\text{enc} = \rho\,\tfrac43\pi r^3 = Q r^3/R^3$, иймд

$$
E = \frac{Qr}{4\pi\varepsilon_0 R^3} = \frac{\rho r}{3\varepsilon_0} . \tag{10}
$$
:::

Орон тэгээс шугаман өсч, гадаргуу дээр $kQ/R^2$-д хүрээд дараа нь $1/r^2$-аар буурна. Хоёр томьёо $r = R$ дээр давхцана. Вектор хэлбэрээр доторх орон $\vec E = \rho\vec r/3\varepsilon_0$.

**Олимпиадын арга: хөндий.** Бөмбөлгөөс төвөө $\vec d$-ээр шилжүүлсэн бөмбөрцөг хөндий огтолъё. Хөндийг бүтэн бөмбөлөг дээр $-\rho$ нягттай жижиг бөмбөлөг нэмсэн гэж үз. Том төвөөс $\vec r$, жижиг төвөөс $\vec r - \vec d$ байрлах хөндийн цэг дээр

$$
\vec E = \frac{\rho\vec r}{3\varepsilon_0} - \frac{\rho(\vec r-\vec d)}{3\varepsilon_0} = \frac{\rho\vec d}{3\varepsilon_0} .
$$

Хөндий доторх орон бүрэн жигд.

### Төгсгөлгүй шулуун

$\lambda$ нягттай маш урт шулууны хувьд $\vec E$ шулуунаас радиалаар холдох чиглэлтэй. $r$ радиустай, $l$ урттай ижил тэнхлэгтэй цилиндр авъя. $\vec E$ тэдгээр дээр шүргэгч тул төгсгөлийн таг урсгалгүй. Иймд $E\cdot2\pi rl = \lambda l/\varepsilon_0$ ба

$$
E = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2k\lambda}{r} , \tag{11}
$$

энэ нь (6)-ийн интегралаар олсонтой тохирно. Гауссын хууль үүнийг нэг мөрөнд өгөв.

### Төгсгөлгүй хавтгай

$\sigma$ нягттай нимгэн хавтгайн хувьд $\vec E$ хавтгайд перпендикуляр, хоёр талд тэнцүү зайд ижил хэмжээтэй. Хавтгайг нэвт цоолсон $A$ талбайтай таг бүхий цилиндр ("шахмал хайрцаг") авъя. Урсгал хоёр тагаар гарна: $2EA = \sigma A/\varepsilon_0$, иймд

$$
E = \frac{\sigma}{2\varepsilon_0} . \tag{12}
$$

Орон зайнаас хамаарахгүй. Хавтгай хүртэлх зай нь хавтгайн өргөнөөс хамаагүй бага үед энэ биелнэ.

| Эх үүсвэр | Гадна орон | Хамаарал |
| --- | --- | --- |
| Цэг эсвэл бөмбөрцөг | $Q/(4\pi\varepsilon_0 r^2)$ | $1/r^2$ |
| Урт шулуун | $\lambda/(2\pi\varepsilon_0 r)$ | $1/r$ |
| Том хавтгай | $\sigma/(2\varepsilon_0)$ | тогтмол |

:::pitfall Тэгш хэмгүйгээр E-г интегралаас гаргах
$a$ ирмэгтэй шоо төвд $q$ цэнэг тавья. Гауссын хууль нийт урсгалыг $q/\varepsilon_0$ гэж зөв өгч, тэгш хэм нь нүүр бүрт $q/6\varepsilon_0$ өгнө. Харин нүүр дээр $E = q/(6\varepsilon_0 a^2)$ гэж **өгөхгүй**. Нүүрийн төвд $E = 4kq/a^2$, харин өнцөгт $E = 4kq/(3a^2)$ буюу гурав дахин бага, бас нормалиас хазайсан. Урсгал/талбайн харьцаа нь нормал байгуулагчийн дундаж л болно.

Төгсгөлөг саваанд ч мөн адил. Цилиндр авч $E\cdot2\pi rl = \lambda l/\varepsilon_0$ гэж бичвэл (11) гарах бөгөөд энэ нь үзүүрийн орчимд буруу. Дундаж перпендикуляр дээр $r = L$ үед жинхэнэ орон (6) энэ утгын ердөө $0.71$. $E\oint dA$ гэж бичихийн өмнө $E$-г тогтмол болгох тэгш хэмээ нэрлэ. Чадахгүй бол шууд интегралч.
:::

## Потенциал ба энерги

Цэгэн цэнэгийн орон төвт тул хоёр цэгийн хоорондох түүний хийх ажил замаас хамаарахгүй. Суперпозицийн ачаар энэ нь бүх электростатик оронд үнэн. Иймд нэгж цэнэгийн потенциал энерги болох **потенциал** (potential) $V$-г тодорхойлж болно:

$$
V(B) - V(A) = -\int_A^B \vec E\cdot d\vec l , \qquad \oint \vec E\cdot d\vec l = 0 . \tag{13}
$$

Орон нутгийн цэнэгийн хувьд төгсгөлгүйд $V = 0$ гэж сонгоно. Эсрэгээр $\vec E = -\nabla V$; нэг координатад $E_x = -dV/dx$. Потенциал скаляр тул потенциалыг нэмэх нь векторыг нэмэхээс хамаагүй хялбар. Олимпиадын гол арга: эхлээд $V$-г ол, дараа нь дифференциалч.

### Стандарт тохиолдлуудын потенциал

**Цэгэн цэнэг.** $V(r) = -\int_\infty^r (kq/r'^2)\,dr' = kq/r$. Олон цэнэгийн хувьд $V = \sum kq_i/r_i$.

**Цагираг, тэнхлэг дээр.** Элемент бүр ижил зайд байх тул

$$
V = \frac{kQ}{\sqrt{R^2+z^2}} . \tag{14}
$$

Дифференциалчилбал $-dV/dz$ нь (4)-ийг ямар ч векторын байгуулагчгүйгээр дахин гаргана.

**Бөмбөрцөг хальс.** Гадна нь цэгэн цэнэг шиг. Дотор $E = 0$ тул $V$ гадаргуугийн утгандаа хэвээр:

$$
V = \frac{kQ}{r} \ \ (r\ge R), \qquad V = \frac{kQ}{R} \ \ (r<R) . \tag{15}
$$

**Жигд бөмбөлөг.** Гадна $V = kQ/r$. Дотор (10)-ыг гадаргуугаас дотогш интегралчилна:

$$
V(r) = \frac{kQ}{R} + \int_r^R \frac{kQr'}{R^3}\,dr' = \frac{kQ}{2R}\left(3 - \frac{r^2}{R^2}\right) . \tag{16}
$$

Төв дэх потенциал нь гадаргуугийнхаас $1.5$ дахин их.

**Төгсгөлгүй шулуун.** Энд цэнэг төгсгөлгүй хүртэл тархсан тул тэнд $V = 0$ гэж тавьж болохгүй. $r_0$ лавлах радиус сонго:

$$
V(r) = -\frac{\lambda}{2\pi\varepsilon_0}\ln\frac{r}{r_0} . \tag{17}
$$

**Төгсгөлгүй хавтгай.** Хавтгай дээр $V = 0$, $x$ нь түүнд перпендикуляр координат гэвэл

$$
V(x) = -\frac{\sigma}{2\varepsilon_0}|x| . \tag{18}
$$

**Төгсгөлөг шулуун, дундаж перпендикуляр дээр.** Скаляр хувь нэмрүүдийг нэмнэ:

$$
V = \int_{-L}^{L}\frac{k\lambda\,dx}{\sqrt{x^2+r^2}} = 2k\lambda\ln\frac{L+\sqrt{L^2+r^2}}{r} .
$$

### Эквипотенциал

**Эквипотенциал гадаргуу** (equipotential surface) нь $V$ тогтмол байх гадаргуу. Түүний дагуу цэнэг зөөхөд ажил хийгдэхгүй тул $\vec E$ хаа сайгүй түүнд перпендикуляр. Хүчний шугам өндөр потенциалаас намхан руу чиглэнэ. Тэнцүү алхамтай эквипотенциалууд шигдсэн газар орон хүчтэй. Цэгэн цэнэгийн хувьд тэд бөмбөрцөг, урт шулууны хувьд цилиндр, хавтгайн хувьд параллель хавтгайнууд.

:::check
$+q$, $-q$ цэнэгүүд $2a$ зайтай бол $V = 0$ хаана, $E = 0$ хаана вэ?
:::
:::answer
$V = kq(1/r_+ - 1/r_-)$ нь $r_+ = r_-$ үед тэг болно: хэрчмийг перпендикуляраар хуваах бүхэл хавтгай дээр (мөн төгсгөлгүйд). $E$ нь ямар ч төгсгөлөг цэгт тэг биш. Хоёр орон тэнцүү, эсрэг чиглэлтэй байж л устгана, энэ нь шулуун дээрх тэнцүү зайтай цэг буюу дундаж цэг шаардана. Тэнд хоёр орон хоёулаа $+q$-аас $-q$ руу чиглэж $2kq/a^2$-ээр нэмэгдэнэ. Иймд $V = 0$ нь $E = 0$ гэсэн үг биш.
:::

### Цэнэгийн системийн энерги

Цэнэгийн потенциал энерги нь тэднийг төгсгөлгүйгээс аажуухан авчрахад шаардагдах ажил. Эхнийхийг авчрахад юу ч зарцуулахгүй, хоёр дахь нь $kq_1q_2/r_{12}$, гурав дахь нь хоёуланд нь эсрэг ажил гэх мэтээр үргэлжилнэ. Хос бүрийг нэг удаа тоолно:

$$
U = \sum_{i<j}\frac{kq_iq_j}{r_{ij}} = \frac12\sum_i q_iV_i , \tag{19}
$$

энд $V_i$ нь $i$-р цэнэг дээрх **бусад** бүх цэнэгийн потенциал. $\tfrac12$ үржигдэхүүн давхар тоолохыг арилгана.

:::derivation Жигд цэнэглэгдсэн бөмбөрцгийн өөрийн энерги
**Таамаглал:** бөмбөлгийг аажуухан бүтээх тул кинетик энерги ба цацаргалт үүсэхгүй. Цэнэгийг тасралтгүй, нягтыг жигд гэж үзнэ.

Бөмбөлгийг нимгэн бөмбөрцөг давхаргуудаар бүтээе. Радиус $r$ байхад аль хэдийн байгаа цэнэг $q(r) = Qr^3/R^3$ бөгөөд (15)-аар түүний гадаргуу дээрх потенциал $kq/r$. Дараагийн давхарга

$$
dq = \frac{3Qr^2}{R^3}\,dr
$$

цэнэгтэй. Үүнийг төгсгөлгүйгээс авчрахад

$$
dU = \frac{kq(r)}{r}\,dq = \frac{3kQ^2r^4}{R^6}\,dr
$$

зарцуулагдана. $0$-ээс $R$ хүртэл интегралчилбал

$$
U = \frac35\frac{kQ^2}{R} . \tag{20}
$$
:::

Харин бүх цэнэг гадаргуу дээр байвал (дамжуулагч бөмбөрцөг) давхаргын бодолт $dU = (kq/R)\,dq$ бөгөөд $U = kQ^2/2R$ гарна. Энэ нь (20)-оос бага: цэнэг гадаргуу руу тархаж энергиэ бууруулдаг.

$Q = 1.0\ \mu\text{C}$, $R = 10\ \text{cm}$ үед хальс $45\ \text{mJ}$, жигд бөмбөлөг $54\ \text{mJ}$ хадгална. Ураны цөм ($Z = 92$, $R = 7.4\ \text{fm}$) (20)-оор $U \approx 990\ \text{MeV}$ энергитэй. Түүнийг хоёр тэнцүү бөмбөрцөгт хуваавал нийт Кулоны энерги ойролцоогоор $37\,\%$-иар буурна. Энэ бол хуваагдлын энергийн эх сурвалж, гэхдээ энд тооцоогүй гадаргуугийн энерги ихэнхийг нь буцааж авдаг.

### Оронгийн энергийн нягт

:::derivation Хавтгай конденсаторын энергийн нягт
Бага $d$ завсартай, $A$ талбайтай хоёр том ялтас $+q$, $-q$ цэнэг тээнэ. Захын нөлөөг тооцохгүй. (12)-оор ялтас бүр $\sigma/2\varepsilon_0$ өгнө; хоёрын хооронд тэдгээр нийлж $E = q/(\varepsilon_0A)$, гадна нь устана. Потенциалын зөрүү $V = Ed = qd/(\varepsilon_0 A)$.

Сөрөг ялтаснаас эерэг ялтас руу нэмэлт $dq$ зөөхөд $dW = V\,dq$ зарцуулна. Иймд

$$
U = \int_0^Q \frac{qd}{\varepsilon_0A}\,dq = \frac{Q^2d}{2\varepsilon_0A} = \frac12\varepsilon_0E^2\,(Ad) .
$$

Оронг агуулсан эзэлхүүн $Ad$ тул нэгж эзэлхүүний энерги

$$
u = \frac12\varepsilon_0E^2 . \tag{21}
$$
:::

(21)-ийг бид жигд оронд гаргасан. Энэ нь вакуум дахь дурын электростатик оронд биелнэ (ерөнхий баталгаанд вектор анализ хэрэгтэй тул энд өгөөгүй; номуудаас үз). Түүний орон зөвхөн гадна оршдог цэнэгтэй хальсаар шалгая:

$$
U = \int_R^\infty \frac12\varepsilon_0\left(\frac{Q}{4\pi\varepsilon_0r^2}\right)^2 4\pi r^2\,dr = \frac{kQ^2}{2R} ,
$$

яг өмнөхтэй адил. Жигд бөмбөлгийн хувьд доторх орон $kQ^2/10R$ нэмж, дахин $\tfrac35 kQ^2/R$ болгоно.

## Дамжуулагч

Дамжуулагч нь чөлөөтэй хөдөлж чадах цэнэг агуулдаг. **Электростатик тэнцвэрт** (electrostatic equilibrium) тэд хөдөлгөөнөө зогсоосон байна. Металлыг идеал, тасралтгүй орчин гэж үзэж, атомын масштабын оронг үл тооцно.

### Тэнцвэр дамжуулагчид юу шаардах вэ

- **Металл дотор $\vec E = 0$.** Тэгтэл чөлөөт цэнэг хүч мэдэрч хөдлөх байсан. Тэд өөрийн орноороо гадаад оронг нөхтөл дахин байршина. Металлд энэ нь маш богино хугацаа авна.
- **Бүх дамжуулагч нэг эквипотенциал**, учир нь түүний дурын хоёр цэгийн хооронд $\int\vec E\cdot d\vec l = 0$.
- **Цэвэр цэнэг гадаргуу дээр байрлана.** Металл дотор зурсан дурын Гауссын гадаргуугийн урсгал тэг тул цэвэр цэнэг агуулахгүй.
- **Гадаргуугийн яг гадна талд $\vec E$ гадаргуугт нормал.** Шүргэгч байгуулагч байвал гадаргуугийн гүйдэл үүсгэх байсан.

### Яг гадна талын орон

:::derivation Дамжуулагчийн гадаргуу дээрх орон
$A$ талбайтай нэг таг нь металлын яг дотор, нөгөө нь яг гадна байх жижиг шахмал хайрцаг авъя. Ийм жижиг хэсэгт гадаргуу хавтгай, $\sigma$ тогтмол. Дотоод таг дээр $E = 0$ тул урсгал байхгүй. Хажуугийн хана дээр $\vec E$ түүнтэй параллель тул урсгал байхгүй. Иймд $EA = \sigma A/\varepsilon_0$:

$$
E = \frac{\sigma}{\varepsilon_0} . \tag{22}
$$
:::

Энэ нь хавтгайн үр дүн (12)-ын хоёр дахин. Ойр хэсэг хоёр талдаа $\sigma/2\varepsilon_0$ өгнө. Бусад бүх цэнэг нэмэлт $\sigma/2\varepsilon_0$ өгч, дотор нь тэр хэсгийнхийг нөхөж, гадна нь хоёр дахин болгоно.

Энэ нь гадаргуугийн даралтыг мөн өгнө. Хэсэг өөрийгөө түлхэж чадахгүй тул зөвхөн бусад цэнэгийн орон $\sigma/2\varepsilon_0$-ийг мэдэрнэ:

$$
P = \sigma\cdot\frac{\sigma}{2\varepsilon_0} = \frac{\sigma^2}{2\varepsilon_0} = \frac12\varepsilon_0E^2 . \tag{23}
$$

$\sigma$-ийн аль ч тэмдэгтэй үед хүч үргэлж гадагш чиглэнэ.

### Хөндий ба хамгаалалт

Дамжуулагч хоосон хөндийтэй гэе. Түүний хана эквипотенциал. Хэрэв дотор нь $V$ өөрчлөгдвөл хоосон зайн аль нэг газар максимум эсвэл минимум байх байсан. Ийм цэгийн орчимд орон бүгд гадагш эсвэл бүгд дотогш чиглэж, дотор цэнэггүй атлаа тэг биш урсгал өгнө. Энэ нь (8)-тай зөрчилдөнө. Иймд хөндийн хэлбэр, гадна цэнэг ямар ч байсан хөндий дотор $V$ тогтмол, $\vec E = 0$. Энэ бол электростатик хамгаалалт.

Хөндийд $q$ цэнэг тавибал хөндийг хүрээлсэн металл доторх Гауссын гадаргуугийн урсгал тэг. Иймд хөндийн хана $-q$ тээнэ. Дамжуулагчийн цэвэр цэнэг $Q$ бол гадна гадаргуу $Q + q$ тээнэ.

:::check
Ямар ч хэлбэртэй цэнэглэгдсэн хөндий дамжуулагч дотор орон тэг үү? Цэнэглэгдсэн дамжуулагч биш хальс дотор тэг үү?
:::
:::answer
**Хөндийд цэнэггүй** хөндий дамжуулагчийн хувьд: тийм, дээрх үндэслэлээр ямар ч хэлбэрт. Дамжуулагч биш хальсанд цэнэг тавьсан газраа тогтсон. **Жигд** цэнэглэгдсэн **бөмбөрцөг** хальсны (болон цөөн онцгой тархалтын) дотор орон тэг, харин ерөнхийдөө тэг биш. Жишээлбэл жигд цэнэглэгдсэн шооны хальс дотор хаа сайгүй тэг орон өгөхгүй. Дамжуулагч ажиллах шалтгаан нь түүний цэнэг өөрөө дахин тархаж чаддагт оршино.
:::

:::example Төвдөө цэгэн цэнэгтэй бөмбөрцөг хальс
Дамжуулагч хальсны дотоод радиус $a = 10.0\ \text{cm}$, гадна радиус $b = 12.0\ \text{cm}$, цэвэр цэнэг $Q = -5.0\ \text{nC}$. Төвд $q = +2.0\ \text{nC}$ цэгэн цэнэг байна. $V(\infty) = 0$ гэж үзээд хаа сайгүй $E$ ба $V$-г ол.

**Цэнэгүүд.** Дотоод гадаргуу $-q = -2.0\ \text{nC}$ тээнэ. Гадна гадаргуу $Q + q = -3.0\ \text{nC}$ тээнэ. Гадаргуугийн нягт $-q/4\pi a^2 = -1.6\times10^{-8}\ \text{C/m}^2$, $(Q+q)/4\pi b^2 = -1.7\times10^{-8}\ \text{C/m}^2$.

**Орон** Гауссын хуулиар:

$$
E_r = \frac{kq}{r^2}\ (r<a), \qquad E_r = 0\ (a<r<b), \qquad E_r = \frac{k(q+Q)}{r^2}\ (r>b) .
$$

**Потенциал**, төгсгөлгүйгээс дотогш интегралчилбал:

$$
\begin{aligned}
V &= \frac{k(q+Q)}{r} && (r\ge b)\\
V &= \frac{k(q+Q)}{b} && (a\le r\le b)\\
V &= \frac{k(q+Q)}{b} + kq\left(\frac1r - \frac1a\right) && (r\le a)
\end{aligned}
$$

**Тоон утга.** $r = 20\ \text{cm}$ үед: $E_r = -670\ \text{V/m}$ (дотогш) ба $V = -135\ \text{V}$. Металл $V = -225\ \text{V}$ дээр байна. $r = 5.0\ \text{cm}$ үед: $E_r = +7.2\ \text{kV/m}$, $V = -45\ \text{V}$. Потенциал $r \approx 4.4\ \text{cm}$ дээр тэг.

**Хувилбарууд.** Хальсыг газардуулбал, түүн дээр $V = 0$, гадна цэнэг урсаж одоод гадна орон алга болно. $q$-г төвөөс хазайлгавал дотоод гадаргуугийн цэнэг жигд бус болох боловч гадна гадаргуу жигд хэвээр: металл $q$-ийн байрлалыг хамгаална. Хальс маш нимгэн бол $b \to a$ гэж авна.
:::

### Дүрслэлийн цэнэгийн арга

$q$ цэгэн цэнэг том газардуулсан дамжуулагч $z = 0$ хавтгайгаас $d$ өндөрт байна. Хавтгайд үүсэх индукцийн цэнэгийн тархалт үл мэдэгдэх. Бидэнд $z>0$ мужид дараах нөхцөлийг хангах $V$ хэрэгтэй: $(0,0,d)$ цэг дэх $q$-ийн сингуляр байдал, өөр цэнэг байхгүй, хавтгай дээр $V = 0$ ба хол зайд $V \to 0$.

**Цор ганц байдал.** Эдгээр нөхцөлийг зөвхөн нэг л потенциал хангана. Хоёр шийдийн зөрүү нь муж дотор цэнэггүй, бүх хилээрээ тэг. Хөндийн үндэслэлтэй адил дотор нь максимум, минимум байж чадахгүй тул хаа сайгүй тэг. Иймд нөхцөлийг хангасан **дурын** таамаг нь хариу болно.

Таамаг: хавтгайг аваад $(0,0,-d)$ дээр $-q$ цэнэг тавь. Тэнхлэгээс зайг $s$ гэвэл

$$
V(s,z) = kq\left[\frac{1}{\sqrt{s^2+(z-d)^2}} - \frac{1}{\sqrt{s^2+(z+d)^2}}\right] . \tag{24}
$$

$z = 0$ дээр хоёр гишүүн тэнцүү тул $V = 0$. Дүрслэл муж гадна байх тул тэнд цэнэг нэмэхгүй.

:::derivation Газардуулсан хавтгайн ойролцоох цэнэгт үйлчлэх хүч
$z>0$ мужид индукцийн цэнэгийн орон дүрслэлийн оронтой адил. Иймд $q$-д үйлчлэх хүч нь $2d$ зайд байгаа $-q$-ийн хүч:

$$
F = \frac{kq^2}{(2d)^2} = \frac{q^2}{16\pi\varepsilon_0d^2} , \tag{25}
$$

хавтгай руу чиглэнэ. $q$-ийн аль ч тэмдэгтэй үед таталцал.
:::

Дүрслэлийн орон зөвхөн $z>0$ мужид бодит. Металлын гадаргуугаас доош жинхэнэ орон тэг.

:::example Газардуулсан ялтасны дээрх цэгэн цэнэг: хүч ба индукцийн цэнэг
$q = +10\ \text{nC}$, $d = 5.0\ \text{cm}$ гэе. Хүч, индукцийн гадаргуугийн нягт болон нийт индукцийн цэнэгийг ол.

**Хүч**, (25)-аас: $F = kq^2/4d^2 = 9.0\times10^{-5}\ \text{N}$, ялтас руу.

**Гадаргуу дээрх орон.** Перпендикулярын суурь цэгээс $s$ зайд $q$, $-q$ хоёулаа $\sqrt{s^2+d^2}$ зайтай. Хэвтээ байгуулагчид устаж, доош байгуулагчид нэмэгдэнэ:

$$
E_z = -\frac{2kqd}{(s^2+d^2)^{3/2}} .
$$

**Гадаргуугийн нягт**, (22)-оос, нормал $+z$ дагуу:

$$
\sigma(s) = \varepsilon_0E_z = -\frac{qd}{2\pi(s^2+d^2)^{3/2}} . \tag{26}
$$

Цэнэгийн яг доор $\sigma = -q/2\pi d^2 = -6.4\times10^{-7}\ \text{C/m}^2$, $E = 72\ \text{kV/m}$.

**Нийт цэнэг.** $2\pi s\,ds$ талбайтай цагирагуудыг ашиглана:

$$
q_\text{ind}(s) = \int_0^s\sigma\,2\pi s'\,ds' = -q\left(1 - \frac{d}{\sqrt{s^2+d^2}}\right) .
$$

$s\to\infty$ үед $q_\text{ind}\to -q = -10\ \text{nC}$. $q$-ээс гарсан бүх хүчний шугам ялтсанд төгснө. Индукцийн цэнэгийн тал нь $s = \sqrt3\,d = 8.7\ \text{cm}$ дотор байна.

**Цэнэгийг** төгсгөлгүйд аажуухан **зайлуулах ажил**:

$$
W = \int_d^\infty \frac{q^2}{16\pi\varepsilon_0x^2}\,dx = \frac{q^2}{16\pi\varepsilon_0d} = 4.5\times10^{-6}\ \text{J} .
$$

Энэ нь анх $2d$ зайтай хоёр бодит $\pm q$ цэнэгийг салгахад шаардагдах $kq^2/2d$ ажлын хагас гэдгийг анхаар. $q$ хөдлөхөд дүрслэл хамт хөдөлдөг ба газардуулсан ялтсан дээр ажил хийгдэхгүй.
:::

## Конденсатор

**Конденсатор** (capacitor) нь $+Q$, $-Q$ цэнэг тээсэн хос дамжуулагч. Суперпозицийн ачаар бүх орон $Q$-тэй пропорциональ тул потенциалын зөрүү $V$ ч мөн тийм. Харьцаа

$$
C = \frac{Q}{V} \tag{27}
$$

нь **багтаамж** (capacitance). Энэ нь зөвхөн геометр ба дамжуулагчдын хоорондох материалаас хамаарна. Нэгж нь фарад, $1\ \text{F} = 1\ \text{C/V}$.

### Хавтгай ялтас

:::derivation Хавтгай ялтасны багтаамж
**Таамаглал:** ялтасны хэмжээс $d$ завсараас хамаагүй том тул захын орныг тооцохгүй; ялтасны хооронд вакуум.

Эсрэг цэнэгүүд таталцдаг тул дотоод нүүр дээр $\sigma = Q/A$ нягттай байрлана. (22)-оор завсар дахь орон $E = \sigma/\varepsilon_0$. Энэ нь жигд тул $V = Ed = Qd/\varepsilon_0A$. Иймд

$$
C = \frac{\varepsilon_0A}{d} . \tag{28}
$$
:::

Багтаамж талбайтай өсч, завсар багасахад өснө. $A = 200\ \text{cm}^2$, $d = 1.0\ \text{mm}$ үед $C = 177\ \text{pF}$. $100\ \text{V}$-д ялтас бүр $17.7\ \text{nC}$ тээнэ. Нэг фарад асар том.

Ижил аргаар бусад хэлбэрийг олно. $a<b$ радиустай төвт бөмбөрцгүүдийн хувьд $V = kQ(1/a - 1/b)$ тул $C = 4\pi\varepsilon_0ab/(b-a)$. $b\to\infty$ гэвэл тусгаарлагдсан бөмбөрцөг, $C = 4\pi\varepsilon_0a$.

### Цуваа ба зэрэгцээ

**Зэрэгцээ:** хоёр конденсаторт ижил $V$, цэнэгүүд нэмэгдэнэ: $Q = C_1V + C_2V$. Иймд

$$
C_\text{par} = C_1 + C_2 . \tag{29}
$$

**Цуваа:** тусгаарлагдсан дундах хэсэг эхэндээ цэнэггүй байсан тул хоёр конденсатор ижил $Q$ тээнэ. Хүчдэлүүд нэмэгдэнэ: $V = Q/C_1 + Q/C_2$. Иймд

$$
\frac{1}{C_\text{ser}} = \frac1{C_1} + \frac1{C_2} . \tag{30}
$$

Дундах хэсэгт анхны цэнэг байвал (30) хамаарахгүй. Тусгаарлагдсан хэсэг бүрт цэнэгийн хадгалалтыг бич.

### Хуримтлагдсан энерги

(21)-ийг гаргасантай адил $dU = (q/C)\,dq$ тул

$$
U = \frac{Q^2}{2C} = \frac12CV^2 = \frac12QV . \tag{31}
$$

Манай $177\ \text{pF}$ конденсатор $100\ \text{V}$-д $0.89\ \mu\text{J}$ хадгална.

**Сонгодог хавх.** $V_0$ хүчдэлтэй $C_1$ конденсаторыг цэнэггүй $C_2$-той холбо. Цэнэг хадгалагдах тул нийтлэг хүчдэл $V = C_1V_0/(C_1+C_2)$. Эцсийн энерги эхнийхийн ердөө $C_1/(C_1+C_2)$ хэсэг. Үлдсэн нь эсэргүүцэл ямар ч бага байсан утсанд дулаан (мөн бага зэрэг цацаргалт) болно. Энэ үйл явцын хугацааны хамаарлыг [Тогтмол гүйдэл ба RC хэлхээ](#/notes/dc-and-rc-circuits) тэмдэглэлээс үз.

### Ялтасуудын хоорондох хүч

:::derivation Конденсаторын ялтасуудын хоорондох хүч
**Таамаглал:** захын нөлөөгүй; ялтсыг аажуухан хөдөлгөнө; тэд тусгаарлагдсан тул $Q$ тогтмол.

Завсар $x$ байг. (28) ба (31)-ээс

$$
U(x) = \frac{Q^2x}{2\varepsilon_0A} .
$$

Нэг ялтсыг $dx$-ээр таталцлыг яг тэнцвэржүүлэх хүчээр холдуул. Хийсэн ажил $F\,dx$ нь хуримтлагдсан энерги $dU$ болно. Иймд

$$
F = \frac{dU}{dx} = \frac{Q^2}{2\varepsilon_0A} = \frac12QE , \tag{32}
$$

энд $E = Q/\varepsilon_0A$ нь завсар дахь орон. Хүч таталцал.
:::

Энэ нь даралт (23)-ыг $A$-аар үржүүлсэнтэй таарна. Энергийн үүднээс: нэмэлт ажил нь $\tfrac12\varepsilon_0E^2$ нягттай $A\,dx$ шинэ оронтой эзэлхүүн үүсгэнэ. Манай жишээнд $F = 8.9\times10^{-4}\ \text{N}$.

Батарей $V$-г тогтмол барьвал яах вэ? Өгөгдсөн завсар дахь хүч зөвхөн байгаа цэнэгээс хамаарах тул ижил: $F = \varepsilon_0AV^2/2x^2$. Харин энергийн тооцоо өөрчлөгдөнө. Энд $U = \varepsilon_0AV^2/2x$ нь $x$ өсөхөд **буурдаг**, батарей цэнэгийг буцааж авч $V|dQ| = 2|dU|$ энерги хүлээн авна. $V$ тогтмол үед $F = +dU/dx$ хэрэглэх нь буруу тэмдэг өгнө. Батарейг оруулж тооц, эсвэл тогтмол $Q$-д бод.

:::check
Конденсаторын ялтасны хүч яагаад $QE$ биш $\tfrac12QE$ байдаг вэ?
:::
:::answer
$E$ нь **хоёр** ялтасны орон. Ялтас өөртөө цэвэр хүч үйлчилж чадахгүй. Түүнд зөвхөн нөгөө ялтасны орон үйлчилнэ, тэр нь $\sigma/2\varepsilon_0 = E/2$. Үүнтэй адил, гадаргуугийн цэнэг оронгийн $E$-ээс $0$ хүртэл буурах хилд байрлах тул түүнд үйлчлэх дундаж орон $E/2$.
:::

### Диэлектрик, товчоор

Орон дотор тавьсан тусгаарлагч **туйлшрана** (polarised): түүний молекулууд сунаж эсвэл эргэнэ. Энэ нь гадаргуу дээр холбоот цэнэг үүсгэж, оронг хэсэгчлэн нөхнө. Завсрыг дүүргэсэн шугаман диэлектрикийн хувьд өгөгдсөн чөлөөт цэнэгийн үүсгэх орон $\kappa$ дахин буурна, энд $\kappa$ нь **диэлектрик нэвтрэлт** (dielectric constant) (хэмжигдсэн шинж, номоос авна). Иймд

$$
E = \frac{E_0}{\kappa}, \qquad C = \kappa C_0 . \tag{33}
$$

$E = (\sigma - \sigma_b)/\varepsilon_0 = \sigma/\kappa\varepsilon_0$ тул холбоот нягт $\sigma_b = \sigma(1 - 1/\kappa)$. Металл нь $\kappa\to\infty$ хязгаартай адил ажилладаг.

| Диэлектрикийг оруулах үед | Тогтмол | Хүчдэл | Цэнэг | Энерги |
| --- | --- | --- | --- | --- |
| батарей салгасан | $Q$ | $\kappa$-д хуваагдана | өөрчлөгдөхгүй | $\kappa$-д хуваагдана |
| батарей холбогдсон | $V$ | өөрчлөгдөхгүй | $\kappa$ дахин | $\kappa$ дахин |

Аль ч тохиолдолд ялтсыг захын орон конденсатор руу татна. Диэлектрик нь мөн агаараас илүү хүчтэй оронг тэсвэрлэж цохилт гарахаас өмнө тэсдэг.

:::summary
$$
\oint\vec E\cdot d\vec A = \frac{q_\text{enc}}{\varepsilon_0}, \qquad V(B)-V(A) = -\int_A^B\vec E\cdot d\vec l
$$

$$
E_\text{ball,in} = \frac{\rho r}{3\varepsilon_0}, \qquad E_\text{line} = \frac{\lambda}{2\pi\varepsilon_0r}, \qquad E_\text{sheet} = \frac{\sigma}{2\varepsilon_0}
$$

$$
E_\text{conductor} = \frac{\sigma}{\varepsilon_0}, \qquad P = \frac{\sigma^2}{2\varepsilon_0}, \qquad F_\text{image} = \frac{q^2}{16\pi\varepsilon_0d^2}
$$

$$
U_\text{ball} = \frac35\frac{kQ^2}{R}, \qquad u = \frac12\varepsilon_0E^2
$$

$$
C = \frac{\varepsilon_0A}{d}, \qquad U = \frac{Q^2}{2C}, \qquad F = \frac12QE
$$

Арга: эхлээд тэгш хэмийг хай; суперпозиция хэрэглэ (хөндийн хувьд сөрөг цэнэгийг оролцуул); оронгоос потенциалыг илүүд үз; дамжуулагч дээр доторх $E = 0$ ба нэг $V$ утгыг ашигла; хязгаарын тохиолдлыг шалга.
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 25-р бүлэг (цахилгаан цэнэг ба Кулоны хууль).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 26-р бүлэг (цэгэн ба тасралтгүй цэнэгийн цахилгаан орон).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 27-р бүлэг (урсгал, Гауссын хууль, дамжуулагч).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 28-р бүлэг (потенциал, потенциал энерги, эквипотенциал).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 29-р бүлэг, 29-2 ба 29-6 зүйл (орон дахь дамжуулагч ба тусгаарлагч).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 30-р бүлэг (конденсатор, энергийн хадгалалт, диэлектрик).
