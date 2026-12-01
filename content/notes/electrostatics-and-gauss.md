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
