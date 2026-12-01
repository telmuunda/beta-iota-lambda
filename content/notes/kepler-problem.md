---
topic: gravitation
order: 30
sim: orbit
summary_en: Solve orbital problems with conservation laws, find the gravitational field of spheres, derive the orbit shape and Kepler's laws, and treat transfers and two-body motion.
summary_mn: Тойрог замын бодлогыг хадгалалтын хуулиар бодох, бөмбөрцөг биеийн таталцлын орныг олох, замын хэлбэр ба Кеплерийн хуулиудыг гаргах, зам шилжилт болон хоёр биеийн хөдөлгөөнийг тооцоолох.
---

<!-- en -->
# Gravitation and the Kepler problem

One force law explains falling stones, satellites, planets and binary stars. In this note we find the gravitational field of spherical bodies, then solve orbital motion mainly with conservation of energy and angular momentum. We derive the shape of the orbit, Kepler's laws, a transfer manoeuvre and the two-body problem. Olympiad problems use these results constantly, so you should be able to rebuild each one from scratch.

## Newton's law of gravitation

### The force, the field and the potential

Two point masses $M$ and $m$ a distance $r$ apart attract each other along the line joining them:

$$
\vec F = -\frac{GMm}{r^2}\,\hat r, \qquad G = 6.67\times10^{-11}\ \text{N m}^2/\text{kg}^2. \tag{1}
$$

Here $\hat r$ is the unit vector from $M$ to $m$, and $\vec F$ is the force on $m$. The law is taken from experiment, so we do not derive it. It assumes speeds much smaller than the speed of light and weak fields. Near very compact objects, general relativity is needed.

The **gravitational field** is the force per unit test mass, $\vec g = \vec F/m$. Fields from several sources add as vectors. This is the principle of superposition.

The force is central and depends only on $r$, so it is conservative. The potential energy follows from the work integral. We choose $U=0$ at infinity:

$$
U(r) = -\int_\infty^r \left(-\frac{GMm}{r'^2}\right)dr' = -\frac{GMm}{r}. \tag{2}
$$

The **gravitational potential** is the potential energy per unit mass, $V = U/m = -GM/r$. The radial field component is recovered by $g_r = -dV/dr$. Potentials are scalars, so adding them is much easier than adding field vectors. **Olympiad technique:** for an extended body, find $V$ first and differentiate at the end.

### The shell theorem

Planets are not points. We need the field of a sphere. We start with a thin uniform spherical shell of mass $M$ and radius $R$. We assume only that the shell is thin and that its mass is spread evenly.

:::derivation Shell theorem by integration
Let the test point P be a distance $d$ from the centre of the shell. Cut the shell into rings around the line from the centre to P. A ring at polar angle $\theta$ has angular width $d\theta$. Its area is $2\pi R\sin\theta \cdot R\,d\theta$. The whole area is $4\pi R^2$, so the mass of the ring is

$$
dM = \frac{M}{2}\sin\theta\, d\theta .
$$

Every point of the ring is the same distance $s$ from P. So the potential of the ring is simply $-G\,dM/s$. By the cosine rule,

$$
s^2 = R^2 + d^2 - 2Rd\cos\theta .
$$

Differentiate, keeping $R$ and $d$ fixed:

$$
2s\,ds = 2Rd\sin\theta\,d\theta \quad\Rightarrow\quad \sin\theta\,d\theta = \frac{s\,ds}{Rd}.
$$

The factor $s$ now cancels:

$$
V = -\int \frac{G\,dM}{s} = -\frac{GM}{2Rd}\int_{s_{\min}}^{s_{\max}} ds = -\frac{GM}{2Rd}\,(s_{\max}-s_{\min}).
$$

The largest distance is $s_{\max}=d+R$. The smallest is $s_{\min}=\lvert d-R\rvert$.

Outside the shell ($d>R$) we have $s_{\max}-s_{\min}=2R$, so

$$
V_{\text{out}} = -\frac{GM}{d}, \qquad g = \frac{GM}{d^2}.
$$

The field points to the centre. Inside the shell ($d<R$) we have $s_{\max}-s_{\min}=2d$, so

$$
V_{\text{in}} = -\frac{GM}{R} = \text{const}, \qquad g = 0.
$$
:::

So a uniform shell attracts an outside body as if all its mass were at the centre. It exerts no force at all on a body inside. A planet whose density depends only on the radius is a stack of such shells. Therefore its outside field is exactly that of a point mass.

Check the limits. The potential is continuous at $d=R$, since both formulas give $-GM/R$. The field jumps there from zero to $GM/R^2$, because we crossed a layer of mass with no thickness.

### The same result from Gauss's law for gravity

:::derivation Gauss's law for gravity and the shell theorem
Take a point mass $M$ and any closed surface around it. Let $d\vec A$ be an outward area element at distance $r$, and $\alpha$ the angle between $d\vec A$ and $\hat r$. Then

$$
\vec g\cdot d\vec A = -\frac{GM}{r^2}\,dA\cos\alpha = -GM\, d\Omega ,
$$

because $dA\cos\alpha/r^2$ is by definition the solid angle $d\Omega$ seen from the mass. The full solid angle is $4\pi$. For a mass outside the surface, each narrow cone enters and leaves, and the two contributions cancel. Adding all masses by superposition gives

$$
\oint \vec g\cdot d\vec A = -4\pi G M_{\text{enc}}. \tag{3}
$$

For a spherical mass distribution, symmetry says that $\vec g$ is radial and has the same size everywhere on a concentric sphere of radius $r$. Hence $-g\cdot 4\pi r^2 = -4\pi G M_{\text{enc}}$, and

$$
g(r) = \frac{GM_{\text{enc}}(r)}{r^2}. \tag{4}
$$

For a thin shell, $M_{\text{enc}}=0$ inside and $M_{\text{enc}}=M$ outside.
:::

**Olympiad technique:** use (3) to find a field only when symmetry lets you take $g$ out of the integral. The law is always true, but it is not always useful. The same method works for the electric field.

### Inside a uniform Earth

Assume the Earth is a sphere of uniform density, mass $M$ and radius $R$. The real Earth is much denser in the core, so this is only a model. Inside radius $r$ the enclosed mass is $M r^3/R^3$. Equation (4) gives

$$
g(r) = \frac{GM}{R^3}\,r = g_0\frac{r}{R}, \qquad g_0 = \frac{GM}{R^2}. \tag{5}
$$

The field grows linearly from zero at the centre to $g_0$ at the surface, then falls as $1/r^2$. For the potential we integrate from the surface, where $V=-GM/R$:

$$
V(r) = -\frac{GM}{R} - \int_r^R \frac{GM}{R^3}r'\,dr' = -\frac{GM}{2R^3}\left(3R^2 - r^2\right).
$$

The centre is the bottom of the potential well, with $V(0) = -\tfrac32 GM/R$.

### A tunnel through the Earth

Drill a straight frictionless tunnel along a diameter. Neglect air and the Earth's rotation. For a position $x$ measured from the centre, (5) gives

$$
\ddot x = -\frac{g_0}{R}\,x .
$$

This is simple harmonic motion with $\omega^2 = g_0/R$. Using $g_0=9.8\ \text{m/s}^2$ and $R = 6.37\times10^6\ \text{m}$:

$$
T = 2\pi\sqrt{\frac{R}{g_0}} \approx 5.07\times10^3\ \text{s}.
$$

A one-way trip takes $T/2 \approx 42$ minutes. The speed at the centre is $\omega R = \sqrt{g_0R} \approx 7.9\ \text{km/s}$.

Now take a tunnel along any chord. Let $x$ be measured from the middle of the chord, and let $r$ be the distance from the Earth's centre. The force has size $(g_0/R)\,mr$ toward the centre. Its component along the chord is $-(g_0/R)\,mr\cdot(x/r) = -(g_0/R)\,mx$. So the period is the same for every chord. It also equals the period of a satellite skimming the surface, because uniform circular motion projected on a line is simple harmonic motion.

## Circular orbits and escape

### Speed, period and energy

Take $M \gg m$, so $M$ stays at rest. Neglect other bodies and drag. On a circle of radius $r$, gravity supplies the centripetal force:

$$
\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v_c = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v_c} = 2\pi\sqrt{\frac{r^3}{GM}}. \tag{6}
$$

The energies are

$$
K = \frac{GMm}{2r}, \qquad U = -\frac{GMm}{r}, \qquad E = K+U = -\frac{GMm}{2r}. \tag{7}
$$

So $U=-2K$ and $E=-K$. Remember these ratios. Just above the Earth's surface, $v_c \approx 7.91\ \text{km/s}$ and $T\approx 84$ min.

:::check
Why does a satellite speed up when atmospheric drag acts on it?
:::
:::answer
Drag does negative work, so the total energy $E$ decreases. For a nearly circular orbit, $E=-GMm/(2r)$, so $r$ must shrink. Then $v=\sqrt{GM/r}$ increases. As the satellite spirals down, gravity does positive work. The potential energy drops by twice as much as the kinetic energy rises. The other half is lost to drag. In terms of forces, the velocity points slightly inward, so gravity has a forward component. For a slow spiral that component is twice the drag, and the net tangential force is forward.
:::

### Escape velocity

We ask for the smallest launch speed that takes a body to infinity with no further engine thrust. We neglect air, the planet's rotation and all other bodies.

:::derivation Escape velocity
Only gravity does work, so energy is conserved. The smallest sufficient speed lets the body arrive at infinity with zero speed. There both $K$ and $U$ are zero. Therefore

$$
\tfrac12 m v_{\text{esc}}^2 - \frac{GMm}{r} = 0
$$

and so

$$
v_{\text{esc}} = \sqrt{\frac{2GM}{r}} = \sqrt2\, v_c . \tag{8}
$$
:::

The mass $m$ cancels. The direction does not matter, as long as the path does not hit the planet. Dimensions check: $GM/r$ has units of $\text{m}^2/\text{s}^2$.

From the Earth's surface $v_{\text{esc}}\approx 11.2\ \text{km/s}$. Escaping the Sun from the Earth's orbital distance needs $42.1\ \text{km/s}$, while the Earth already moves at $29.8\ \text{km/s}$. Launching along the orbital motion therefore saves a great deal. Practise with [the escape kick problem](#/problems/p06-escape-kick).

If the launch speed $v_0$ exceeds $v_{\text{esc}}$, energy conservation gives the speed far away: $v_\infty^2 = v_0^2 - v_{\text{esc}}^2$. Speeds subtract in squares, not directly.

### The geostationary orbit

A geostationary satellite stays above one point of the equator. Its orbit must be circular, in the equatorial plane, in the direction of the Earth's spin. Its period must be one sidereal day, $T = 86\,164\ \text{s}$. This is the rotation period relative to the stars. Using 24 h gives almost the same answer. With $M = 5.98\times10^{24}\ \text{kg}$, equation (6) gives

$$
r = \left(\frac{GMT^2}{4\pi^2}\right)^{1/3} \approx 4.22\times10^7\ \text{m}.
$$

The height above the surface is about $3.58\times10^4\ \text{km}$ and the speed is $3.08\ \text{km/s}$. The radius is about $6.6$ Earth radii. Such a satellite cannot be seen from the poles, because the planet itself is in the way.

## The Kepler problem by conservation laws

### Two conserved quantities

A body of mass $m$ moves around a much heavier mass $M$. The force points to the centre, so its torque about the centre is zero. Hence the angular momentum $\vec L = m\,\vec r\times\vec v$ is constant. Both $\vec r$ and $\vec v$ stay perpendicular to this fixed vector, so the motion stays in one plane.

In polar coordinates the velocity has a radial part $\dot r$ and a transverse part $r\dot\varphi$. Therefore

$$
L = mr^2\dot\varphi, \qquad E = \tfrac12 m\dot r^2 + \tfrac12 m r^2\dot\varphi^2 - \frac{GMm}{r}.
$$

Eliminate $\dot\varphi = L/(mr^2)$:

$$
E = \tfrac12 m\dot r^2 + \frac{L^2}{2mr^2} - \frac{GMm}{r}. \tag{9}
$$

### The effective potential

The last two terms form the **effective potential**

$$
U_{\text{eff}}(r) = \frac{L^2}{2mr^2} - \frac{GMm}{r}.
$$

The radial motion is now a one-dimensional problem. Since $\dot r^2 \ge 0$, the body can only be where $E\ge U_{\text{eff}}$. At small $r$ the positive $1/r^2$ term wins and forms a barrier. At large $r$ gravity wins and $U_{\text{eff}}$ approaches zero from below. Between them there is one minimum:

$$
\frac{dU_{\text{eff}}}{dr} = -\frac{L^2}{mr^3} + \frac{GMm}{r^2} = 0 \quad\Rightarrow\quad r_0 = \frac{L^2}{GMm^2}.
$$

A body that stays at the minimum has $\dot r=0$ always. This is a circular orbit. For a small radial disturbance, we expand $U_{\text{eff}}$ about $r_0$. This is the standard small-oscillation method. The second derivative is

$$
U_{\text{eff}}''(r_0) = \frac{3L^2}{mr_0^4} - \frac{2GMm}{r_0^3} = \frac{GMm}{r_0^3},
$$

so the radial angular frequency is $\omega_r = \sqrt{GM/r_0^3}$. This equals the orbital angular frequency. One radial oscillation takes exactly one revolution, so the slightly disturbed orbit closes on itself.

### Turning points and vis-viva

:::derivation Energy of an ellipse and the vis-viva equation
At the closest point (periapsis, $r_p$) and the farthest point (apoapsis, $r_a$) we have $\dot r=0$. Put this into (9) and multiply by $r^2$:

$$
Er^2 + GMm\,r - \frac{L^2}{2m} = 0 . \tag{10}
$$

For a bound orbit, $E<0$, this quadratic has two positive roots, $r_p$ and $r_a$. By Vieta's formulas,

$$
r_p + r_a = -\frac{GMm}{E}, \qquad r_p r_a = -\frac{L^2}{2mE}.
$$

Define $2a = r_p+r_a$. In the next section we show that the path is an ellipse, so $a$ is its semi-major axis. The first relation becomes

$$
E = -\frac{GMm}{2a}. \tag{11}
$$

Now write the energy at a general point as $\tfrac12 mv^2 - GMm/r$ and set it equal to (11):

$$
\tfrac12 mv^2 - \frac{GMm}{r} = -\frac{GMm}{2a}.
$$

Divide by $m/2$ and rearrange:

$$
v^2 = GM\left(\frac{2}{r} - \frac1a\right). \tag{12}
$$
:::

**The energy depends only on the semi-major axis**, not on the shape. A circle of radius $a$ and a very thin ellipse with the same $a$ have the same energy and, as we will see, the same period. Check the circle: $r=a$ gives $v^2=GM/a$.

**Olympiad technique:** at periapsis and apoapsis the velocity is perpendicular to the radius. There the angular momentum is simply $L = mrv$. Writing energy and angular momentum for these two points solves most orbit problems:

$$
r_p v_p = r_a v_a, \qquad \tfrac12 v_p^2 - \frac{GM}{r_p} = \tfrac12 v_a^2 - \frac{GM}{r_a}.
$$

:::check
Is the speed larger at perihelion or at aphelion? By how much?
:::
:::answer
It is larger at perihelion. Angular momentum gives $v_p/v_a = r_a/r_p$. With $r_p=a(1-e)$ and $r_a=a(1+e)$, derived in the next section, $v_p/v_a=(1+e)/(1-e)$. For the Earth, $e=0.0167$ and the ratio is $1.034$. For Halley's comet, $e\approx0.967$ and the ratio is about $60$.
:::

:::example Where does a sideways launch go?
A satellite at radius $r_0$ is launched perpendicular to the radius with speed $v_0 = 1.2\,v_c$. Find the other turning point and the semi-major axis.

Use (12) at the launch point, with $v_0^2 = k^2GM/r_0$ and $k=1.2$:

$$
\frac1a = \frac{2-k^2}{r_0} \quad\Rightarrow\quad a = \frac{r_0}{2-1.44} = 1.79\,r_0 .
$$

The launch point has $\dot r=0$, so it is a turning point. The other one is $r = 2a-r_0 = 2.57\,r_0$. This is farther out, so the launch point is the periapsis. The eccentricity is $e = 1 - r_0/a = 0.44$.

The speed at apoapsis is $v_a = v_0 r_0/r = 1.2\,v_c/2.57 = 0.47\,v_c$.
:::

## The shape of the orbit

Energy and angular momentum told us the turning points. They did not yet prove that the path is an ellipse. Inverse-square forces have a third conserved quantity, which gives the shape without solving a differential equation.

:::derivation Orbit equation from the Laplace–Runge–Lenz vector
Assume a fixed central mass and an exact $1/r^2$ force. Let $\vec h = \vec r\times\vec v$, the angular momentum per unit mass. It is constant, with size $h=L/m = r^2\dot\varphi$. Consider

$$
\vec A = \vec v\times\vec h - GM\,\hat r .
$$

Differentiate. Since $\vec h$ is constant,

$$
\dot{\vec A} = \dot{\vec v}\times\vec h - GM\,\dot{\hat r}.
$$

Newton's second law gives $\dot{\vec v} = -GM\hat r/r^2$. Take $\vec h = h\hat z$. Then $\hat r\times\hat z = -\hat\varphi$, where $\hat\varphi$ is the unit vector in the direction of increasing angle. So

$$
\dot{\vec v}\times\vec h = -\frac{GM}{r^2}\,r^2\dot\varphi\,(\hat r\times\hat z) = GM\,\dot\varphi\,\hat\varphi .
$$

The unit vector turns as $\dot{\hat r} = \dot\varphi\,\hat\varphi$. The two terms cancel, so $\dot{\vec A}=0$.

Now take the dot product with $\vec r$. Cycling the triple product,

$$
\vec r\cdot(\vec v\times\vec h) = \vec h\cdot(\vec r\times\vec v) = h^2 .
$$

Let $\varphi$ be the angle between $\vec r$ and the fixed vector $\vec A$. Then

$$
Ar\cos\varphi = h^2 - GMr .
$$

Solve for $r$:

$$
r = \frac{p}{1+e\cos\varphi}, \qquad p = \frac{h^2}{GM} = \frac{L^2}{GMm^2}, \qquad e = \frac{A}{GM}. \tag{13}
$$
:::

The vector $\vec A$ points from the central body toward periapsis, because $r$ is smallest at $\varphi=0$. Its constancy means that the ellipse does not rotate. A small extra force that is not inverse-square makes the periapsis slowly turn. The length $p$ is the distance from the focus at $\varphi=90^\circ$.

### Eccentricity from energy and angular momentum

:::derivation Eccentricity
Square $\vec A$. Because $\vec v\perp\vec h$, we have $\lvert\vec v\times\vec h\rvert = vh$:

$$
A^2 = v^2h^2 - \frac{2GM}{r}\,\vec r\cdot(\vec v\times\vec h) + G^2M^2 = h^2\left(v^2 - \frac{2GM}{r}\right) + G^2M^2 .
$$

The bracket equals $2E/m$. Divide by $G^2M^2$ and put $h=L/m$:

$$
e = \sqrt{1 + \frac{2EL^2}{G^2M^2m^3}}. \tag{14}
$$
:::

For a circle $e=0$, so $E = -G^2M^2m^3/(2L^2)$. This is exactly the minimum of $U_{\text{eff}}$ found above.

### Which conic?

| Energy | Eccentricity | Orbit | Speed at distance $r$ |
|---|---|---|---|
| $E<0$ | $e<1$ | ellipse (circle if $e=0$) | $v<\sqrt{2GM/r}$ |
| $E=0$ | $e=1$ | parabola | $v=\sqrt{2GM/r}$ |
| $E>0$ | $e>1$ | hyperbola | $v>\sqrt{2GM/r}$ |

The table assumes $L\neq0$. A purely radial path is a straight line.

Let us confirm the ellipse. Write (13) as $r = p - ex$ with $x=r\cos\varphi$, and square it using $r^2=x^2+y^2$. Completing the square for $e<1$ gives

$$
\frac{(x+ea)^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a = \frac{p}{1-e^2}, \qquad b = \frac{p}{\sqrt{1-e^2}} = \sqrt{ap}. \tag{15}
$$

The centre of the ellipse is a distance $ea$ from the origin, so the central body sits at a **focus**, not at the centre. The turning points are $r_p = p/(1+e) = a(1-e)$ and $r_a = p/(1-e) = a(1+e)$. Their sum is $2a$, as promised.

For a launch perpendicular to the radius with $v_0 = k\,v_c$, we have $h = r_0 v_0$, so $p = k^2 r_0$. The launch point is at $\varphi=0$ or $\pi$, and (13) gives

$$
e = \lvert k^2-1\rvert .
$$

Try it in [the orbit simulation](#/lab/orbit): choose $k=0.8$, $1$, $1.2$ and $1.5$ and watch the shape change. For $k<1$ the launch point is the apoapsis.

:::check
What happens to a satellite's orbit if its speed is suddenly doubled? Assume the orbit was circular.
:::
:::answer
Here $k=2$, which is larger than $\sqrt2$. The satellite escapes on a hyperbola with $e = k^2-1 = 3$. The point of the kick is the periapsis. We assume the direction of motion is unchanged. Far away, $v_\infty^2 = 4v_c^2 - 2v_c^2$, so $v_\infty=\sqrt2\,v_c$.
:::

## Kepler's laws

Kepler found three laws from observations. The first says that planets move on ellipses with the Sun at a focus. We have just derived it.

### Second law: equal areas

In time $dt$ the radius turns by $d\varphi$ and sweeps a thin triangle of area $\tfrac12 r^2 d\varphi$. Hence

$$
\frac{dS}{dt} = \tfrac12 r^2\dot\varphi = \frac{L}{2m} = \text{const}. \tag{16}
$$

Here $S$ is the swept area. The second law is nothing but angular momentum conservation. It holds for any central force.

### Third law: periods

Over one period the whole ellipse, of area $\pi ab$, is swept. So $T = \pi ab\big/(h/2)$. Square this, and use $b^2 = ap$ and $h^2 = GMp$:

$$
T^2 = \frac{4\pi^2a^2b^2}{h^2} = \frac{4\pi^2 a^3 p}{GMp} = \frac{4\pi^2}{GM}\,a^3. \tag{17}
$$

The period depends only on $a$, just like the energy. **Olympiad technique:** use ratios. In years and astronomical units (AU, the mean Earth–Sun distance), bodies orbiting the Sun satisfy $T^2=a^3$. A comet with $a=4$ AU has a period of $8$ years. See also [the comet problem](#/problems/p07-comet).

Dimensions give the same scaling quickly. From $GM$ (units $\text{m}^3/\text{s}^2$) and $a$, the only time one can build is $\sqrt{a^3/GM}$. The derivation supplies the factor $2\pi$ and shows that $e$ does not enter.

### The radial fall trick

A body is released from rest at distance $R$ from a point mass. How long does it take to fall in? Integrating the equation of motion is possible but long.

Instead, treat the fall as a degenerate ellipse with $e\to1$. It is extremely thin. The release point is the apoapsis and the centre is the periapsis, so $a = R/2$. The fall takes half a period:

$$
t = \frac T2 = \pi\sqrt{\frac{a^3}{GM}} = \pi\sqrt{\frac{R^3}{8GM}}. \tag{18}
$$

If the Earth suddenly stopped in its orbit, it would reach the Sun after $1\ \text{year}/(4\sqrt2)\approx 65$ days. This neglects the size of the Sun. A real central body has a surface, so (18) is accurate only when its radius is much smaller than $R$.

## Transfers and two-body problems

### The Hohmann transfer

We want to move from a circular orbit of radius $r_1$ to a larger one of radius $r_2$. The **Hohmann transfer** uses half of an ellipse that touches both circles. We assume very short engine burns along the velocity, coplanar orbits and only one attracting body.

:::derivation Hohmann transfer
The transfer ellipse has periapsis $r_1$ and apoapsis $r_2$, so

$$
a_t = \frac{r_1+r_2}{2}.
$$

The initial and final circular speeds are $v_1=\sqrt{GM/r_1}$ and $v_2=\sqrt{GM/r_2}$. Apply (12) at the two ends of the ellipse:

$$
v_p = v_1\sqrt{\frac{2r_2}{r_1+r_2}}, \qquad v_a = v_2\sqrt{\frac{2r_1}{r_1+r_2}}.
$$

The first burn raises the speed from $v_1$ to $v_p$:

$$
\Delta v_1 = \sqrt{\frac{GM}{r_1}}\left(\sqrt{\frac{2r_2}{r_1+r_2}} - 1\right). \tag{19}
$$

At apoapsis the craft is slower than the outer circle requires. Without a second burn it would fall back. So it speeds up again:

$$
\Delta v_2 = \sqrt{\frac{GM}{r_2}}\left(1 - \sqrt{\frac{2r_1}{r_1+r_2}}\right). \tag{20}
$$

The total is $\Delta v = \Delta v_1+\Delta v_2$. The flight takes half a period:

$$
t = \pi\sqrt{\frac{a_t^3}{GM}}. \tag{21}
$$
:::

Both burns are forward, yet the final speed $v_2$ is lower than the starting speed $v_1$. The added energy has gone into height. If $r_2\to r_1$, both burns vanish, as they should. For an inward transfer, both burns are backward.

:::example Hohmann transfer from Earth to Mars
Treat both orbits as coplanar circles around the Sun and ignore the gravity of the two planets. Take $M=1.99\times10^{30}\ \text{kg}$, $r_1 = 1.496\times10^{11}\ \text{m}$ and $r_2 = 1.524\,r_1 = 2.28\times10^{11}\ \text{m}$.

**Circular speeds:** $v_1 = 29.8\ \text{km/s}$ and $v_2 = 24.1\ \text{km/s}$.

**Transfer ellipse:** $a_t = 1.89\times10^{11}\ \text{m}$, with $v_p = 32.7\ \text{km/s}$ and $v_a = 21.5\ \text{km/s}$.

**Burns:** $\Delta v_1 = v_p-v_1 = 2.95\ \text{km/s}$ and $\Delta v_2 = v_2-v_a = 2.65\ \text{km/s}$. The total is $\Delta v \approx 5.6\ \text{km/s}$.

**Time:** from (21), $t = 2.24\times10^7\ \text{s} \approx 259$ days.

**Launch window:** Mars must reach the far point when the craft does. Mars has a period of about $687$ days, so in $259$ days it moves $136^\circ$. The craft moves $180^\circ$. At launch Mars must therefore be $180^\circ-136^\circ = 44^\circ$ ahead of the Earth. This configuration repeats about every $780$ days.

A real mission must also climb out of the Earth's gravity well and brake at Mars, so its fuel budget differs from this Sun-only value.
:::

### The two-body problem and reduced mass

Now let neither mass be fixed. Take masses $m_1$ and $m_2$ with no external forces. Their total momentum is constant, as explained in [Momentum and collisions](#/notes/momentum-and-collisions). So the centre of mass moves uniformly, and we may work in its frame. Let $\vec r = \vec r_1-\vec r_2$ and $M = m_1+m_2$.

:::derivation Reduction to one body
Newton's second law for each body reads

$$
m_1\ddot{\vec r}_1 = -\frac{Gm_1m_2}{r^2}\hat r, \qquad m_2\ddot{\vec r}_2 = +\frac{Gm_1m_2}{r^2}\hat r .
$$

Divide each by its mass and subtract:

$$
\ddot{\vec r} = -\frac{G(m_1+m_2)}{r^2}\,\hat r . \tag{22}
$$

Multiply by the **reduced mass** $\mu = m_1m_2/(m_1+m_2)$:

$$
\mu\,\ddot{\vec r} = -\frac{Gm_1m_2}{r^2}\,\hat r .
$$

In the centre-of-mass frame, $m_1\vec r_1 + m_2\vec r_2 = 0$, so $\vec r_1 = (m_2/M)\,\vec r$ and $\vec r_2 = -(m_1/M)\,\vec r$. Substituting these into the kinetic energies and angular momenta of both bodies gives

$$
E = \tfrac12\mu v^2 - \frac{Gm_1m_2}{r}, \qquad \vec L = \mu\,\vec r\times\vec v, \qquad \vec v = \dot{\vec r}. \tag{23}
$$
:::

Equation (22) is the Kepler problem with central mass $M=m_1+m_2$. So the relative orbit is a conic, and for a bound pair

$$
T^2 = \frac{4\pi^2 a^3}{G(m_1+m_2)}, \qquad E = -\frac{Gm_1m_2}{2a}. \tag{24}
$$

Here $a$ is the semi-major axis of the **relative** orbit. Each body moves on a similar ellipse about the centre of mass, with $a_1 = a\,m_2/M$ and $a_2 = a\,m_1/M$. If $m_2\gg m_1$, then $\mu\approx m_1$ and we recover the earlier results. For one body to escape from the other, set $E=0$ in (23), which gives a relative speed $v = \sqrt{2GM/r}$.

:::pitfall Satellite mass instead of reduced mass
In a binary system, writing $K=\tfrac12 m_1v^2$ with the relative speed $v$ is wrong. The correct kinetic energy in the centre-of-mass frame is $\tfrac12\mu v^2$, and the angular momentum is $\mu rv_\perp$. The force still contains $Gm_1m_2$, which equals $G\mu M$. A safe rule for relative motion: inertia is $\mu$, the force contains $m_1m_2$, and the period contains $m_1+m_2$. For two equal masses $m$, $\mu=m/2$, so using $m$ is wrong by a factor of two.
:::

### Binary stars

Many stars come in pairs. Their period and separation give the total mass through (24). The sizes of the two orbits about the centre of mass give the ratio: $m_1/m_2 = a_2/a_1$. This is a basic direct way of measuring stellar masses.

:::example Binary star masses from period and separation
A pair has period $T=50.1$ years and relative semi-major axis $a = 19.8$ AU. The orbit of star 2 about the centre of mass is twice as large as that of star 1. These are rounded values close to those of Sirius and its companion.

**In SI units:** $a = 2.96\times10^{12}\ \text{m}$ and $T = 1.58\times10^9\ \text{s}$. Then

$$
m_1+m_2 = \frac{4\pi^2a^3}{GT^2} \approx 6.15\times10^{30}\ \text{kg}.
$$

**Ratio:** $m_1/m_2 = a_2/a_1 = 2$. Therefore $m_1 = 4.10\times10^{30}\ \text{kg}$ and $m_2 = 2.05\times10^{30}\ \text{kg}$, about $2.1$ and $1.0$ solar masses.

**Shortcut:** in solar masses, years and AU, $m_1+m_2 = a^3/T^2 = 19.8^3/50.1^2 = 3.09$.

The period and separation alone give only the sum. We also assumed that $a$ is the true size of the orbit. In real observations the tilt of the orbit must be taken into account.
:::

:::summary
$$
g(r) = \frac{GM_{\text{enc}}}{r^2}, \qquad v_{\text{esc}} = \sqrt{\frac{2GM}{r}}
$$

$$
E = -\frac{GMm}{2a}, \qquad v^2 = GM\left(\frac2r-\frac1a\right)
$$

$$
r = \frac{p}{1+e\cos\varphi}, \qquad p = \frac{L^2}{GMm^2}, \qquad e = \sqrt{1+\frac{2EL^2}{G^2M^2m^3}}
$$

$$
\frac{dS}{dt} = \frac{L}{2m}, \qquad T^2 = \frac{4\pi^2a^3}{G(m_1+m_2)}, \qquad \mu = \frac{m_1m_2}{m_1+m_2}
$$
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Volume 1, chapter 14 (gravitation: force law, shell theorems, potential energy, escape speed, planets and satellites; sections 14-2 and 14-5 to 14-7).
- Resnick, Halliday, Krane, *Physics*, Volume 1, chapter 10 (angular momentum) and chapter 17 (simple harmonic motion; section 17-9 on two-body oscillations).
- Resnick, Halliday, Krane, *Physics*, Volume 2, chapter 27 (Gauss' law, including the gravitational form as a problem).

<!-- mn -->
# Таталцал ба Кеплерийн бодлого

Унаж буй чулуу, хиймэл дагуул, гараг, хос одны хөдөлгөөнийг хүчний нэг л хууль тайлбарладаг. Энэ тэмдэглэлд эхлээд бөмбөрцөг биеийн таталцлын орныг олж, дараа нь тойрон эргэх хөдөлгөөнийг голчлон энерги ба импульсийн моментийн хадгалалтаар бодно. Замын хэлбэр, Кеплерийн хуулиуд, нэг замаас нөгөөд шилжих маневр, хоёр биеийн бодлогыг гарган авна. Олимпиадын бодлогод эдгээр үр дүн байнга хэрэглэгддэг тул тус бүрийг эхнээс нь өөрөө гаргаж чаддаг байх хэрэгтэй.

## Ньютоны таталцлын хууль

### Хүч, орон, потенциал

Хоорондоо $r$ зайтай $M$ ба $m$ цэгэн массууд тэдгээрийг холбосон шулууны дагуу бие биеэ татна:

$$
\vec F = -\frac{GMm}{r^2}\,\hat r, \qquad G = 6.67\times10^{-11}\ \text{N m}^2/\text{kg}^2. \tag{1}
$$

Энд $\hat r$ нь $M$-ээс $m$ рүү чиглэсэн нэгж вектор, $\vec F$ нь $m$-д үйлчлэх хүч. Энэ хууль туршлагаас гарсан тул бид гаргалгаа хийхгүй. Хурд нь гэрлийн хурдаас хамаагүй бага, орон нь сул гэж үзнэ. Маш нягт биетийн ойролцоо харьцангуйн ерөнхий онол шаардлагатай болно.

**Таталцлын орны хүчлэг** (gravitational field) гэдэг нь нэгж туршилтын массад үйлчлэх хүч: $\vec g = \vec F/m$. Хэд хэдэн эх үүсвэрийн орон вектороор нэмэгдэнэ. Үүнийг суперпозицийн зарчим гэнэ.

Хүч нь төвийн бөгөөд зөвхөн $r$-ээс хамаарах тул консерватив хүч. Потенциал энергийг ажлын интегралаас олно. Хязгааргүй алсад $U=0$ гэж сонгоё:

$$
U(r) = -\int_\infty^r \left(-\frac{GMm}{r'^2}\right)dr' = -\frac{GMm}{r}. \tag{2}
$$

**Таталцлын потенциал** (gravitational potential) нь нэгж массад ногдох потенциал энерги: $V = U/m = -GM/r$. Орны радиал байгуулагчийг $g_r = -dV/dr$ гэж буцаан олно. Потенциал скаляр тул нэмэхэд вектор нэмэхээс хамаагүй хялбар. **Олимпиадын арга:** хэмжээтэй биеийн хувьд эхлээд $V$-г олоод эцэст нь уламжлал ав.

### Бөмбөрцөг бүрхүүлийн теорем

Гараг бол цэг биш. Тиймээс бөмбөрцгийн орныг мэдэх хэрэгтэй. $M$ масстай, $R$ радиустай нимгэн жигд бөмбөрцөг бүрхүүлээс (spherical shell) эхэлье. Бүрхүүл нимгэн, масс нь жигд тархсан гэж л үзнэ.

:::derivation Бүрхүүлийн теоремыг интегралаар батлах
Туршилтын P цэг бүрхүүлийн төвөөс $d$ зайд байг. Бүрхүүлийг төвөөс P хүрэх шулууныг тойрсон цагиргуудад хуваая. $\theta$ туйлын өнцөгт орших цагирагийн өнцгөн өргөн $d\theta$. Талбай нь $2\pi R\sin\theta \cdot R\,d\theta$. Бүх талбай $4\pi R^2$ тул цагирагийн масс

$$
dM = \frac{M}{2}\sin\theta\, d\theta .
$$

Цагирагийн бүх цэг P-ээс ижил $s$ зайд байна. Тиймээс цагирагийн потенциал шууд $-G\,dM/s$. Косинусын теоремоор

$$
s^2 = R^2 + d^2 - 2Rd\cos\theta .
$$

$R$ ба $d$-г тогтмол гэж үзэн дифференциалчилбал

$$
2s\,ds = 2Rd\sin\theta\,d\theta \quad\Rightarrow\quad \sin\theta\,d\theta = \frac{s\,ds}{Rd}.
$$

Одоо $s$ үржигдэхүүн хураагдана:

$$
V = -\int \frac{G\,dM}{s} = -\frac{GM}{2Rd}\int_{s_{\min}}^{s_{\max}} ds = -\frac{GM}{2Rd}\,(s_{\max}-s_{\min}).
$$

Хамгийн их зай $s_{\max}=d+R$, хамгийн бага зай $s_{\min}=\lvert d-R\rvert$.

Бүрхүүлийн гадна ($d>R$) бол $s_{\max}-s_{\min}=2R$ тул

$$
V_{\text{out}} = -\frac{GM}{d}, \qquad g = \frac{GM}{d^2}.
$$

Орон төв рүү чиглэнэ. Бүрхүүлийн дотор ($d<R$) бол $s_{\max}-s_{\min}=2d$ тул

$$
V_{\text{in}} = -\frac{GM}{R} = \text{const}, \qquad g = 0.
$$
:::

Ийнхүү жигд бүрхүүл гаднах биеийг бүх масс нь төвдөө төвлөрсөн мэт татна. Дотор нь байгаа биед огт хүч үйлчлэхгүй. Нягт нь зөвхөн радиусаас хамаардаг гараг бол ийм бүрхүүлүүдийн давхарга юм. Тиймээс түүний гаднах орон цэгэн массынхтай яг адил.

Хязгаарын тохиолдлыг шалгая. $d=R$ дээр хоёр томьёо хоёулаа $-GM/R$ өгөх тул потенциал тасралтгүй. Харин орон тэгээс $GM/R^2$ болж үсрэн өөрчлөгдөнө, учир нь бид зузаангүй массын давхаргыг нэвтэлсэн.

### Таталцлын Гауссын хуулиас мөн үр дүнг гаргах

:::derivation Таталцлын Гауссын хууль ба бүрхүүлийн теорем
$M$ цэгэн масс ба түүнийг хүрээлсэн дурын битүү гадаргууг авъя. $d\vec A$ нь $r$ зайд орших гадагш чиглэсэн талбайн элемент, $\alpha$ нь $d\vec A$ ба $\hat r$-ийн хоорондох өнцөг байг. Тэгвэл

$$
\vec g\cdot d\vec A = -\frac{GM}{r^2}\,dA\cos\alpha = -GM\, d\Omega ,
$$

учир нь $dA\cos\alpha/r^2$ бол тодорхойлолт ёсоор массаас харагдах биет өнцөг $d\Omega$. Бүтэн биет өнцөг $4\pi$. Гадаргуугийн гадна орших массын хувьд нарийн конус бүр орж, гардаг тул хоёр хувь нэмэр устана. Бүх массыг суперпозициор нэмбэл

$$
\oint \vec g\cdot d\vec A = -4\pi G M_{\text{enc}}. \tag{3}
$$

Массын тархалт бөмбөрцөг тэгш хэмтэй бол $\vec g$ радиал чиглэлтэй, $r$ радиустай төв нэгт бөмбөрцгийн бүх цэгт ижил хэмжээтэй. Иймд $-g\cdot 4\pi r^2 = -4\pi G M_{\text{enc}}$, эндээс

$$
g(r) = \frac{GM_{\text{enc}}(r)}{r^2}. \tag{4}
$$

Нимгэн бүрхүүлийн дотор $M_{\text{enc}}=0$, гадна $M_{\text{enc}}=M$.
:::

**Олимпиадын арга:** (3)-аар орныг олохдоо зөвхөн тэгш хэм нь $g$-г интегралаас гаргах боломж олгох үед хэрэглэ. Хууль үргэлж үнэн боловч үргэлж хэрэг болдоггүй. Цахилгаан орны хувьд ч мөн ийм арга ажиллана.

### Жигд нягттай Дэлхийн дотор

Дэлхийг $M$ масстай, $R$ радиустай, жигд нягттай бөмбөрцөг гэж үзье. Бодит Дэлхийн цөм хамаагүй нягт тул энэ бол зөвхөн загвар. $r$ радиусын дотор $M r^3/R^3$ масс агуулагдана. (4) тэгшитгэлээс

$$
g(r) = \frac{GM}{R^3}\,r = g_0\frac{r}{R}, \qquad g_0 = \frac{GM}{R^2}. \tag{5}
$$

Орон төв дээрх тэгээс гадаргуу дээрх $g_0$ хүртэл шугаман өсөөд, цааш $1/r^2$ хуулиар буурна. Потенциалыг олохын тулд $V=-GM/R$ байх гадаргуугаас интегралчилъя:

$$
V(r) = -\frac{GM}{R} - \int_r^R \frac{GM}{R^3}r'\,dr' = -\frac{GM}{2R^3}\left(3R^2 - r^2\right).
$$

Төв нь потенциалын нүхний ёроол бөгөөд $V(0) = -\tfrac32 GM/R$.

### Дэлхийг нэвт гарсан хонгил

Диаметрийн дагуу үрэлтгүй шулуун хонгил ухъя. Агаар болон Дэлхийн эргэлтийг тооцохгүй. Төвөөс хэмжсэн $x$ байрлалын хувьд (5)-аас

$$
\ddot x = -\frac{g_0}{R}\,x .
$$

Энэ бол $\omega^2 = g_0/R$ байх гармоник хэлбэлзэл (simple harmonic motion). $g_0=9.8\ \text{m/s}^2$, $R = 6.37\times10^6\ \text{m}$ гэвэл

$$
T = 2\pi\sqrt{\frac{R}{g_0}} \approx 5.07\times10^3\ \text{s}.
$$

Нэг талдаа гарах хугацаа $T/2 \approx 42$ минут. Төв дээрх хурд $\omega R = \sqrt{g_0R} \approx 7.9\ \text{km/s}$.

Одоо дурын хөвчийн дагуух хонгил авъя. $x$-ийг хөвчийн дундаж цэгээс, $r$-ийг Дэлхийн төвөөс хэмжинэ. Хүч нь $(g_0/R)\,mr$ хэмжээтэй бөгөөд төв рүү чиглэнэ. Хөвчийн дагуух байгуулагч нь $-(g_0/R)\,mr\cdot(x/r) = -(g_0/R)\,mx$. Тиймээс бүх хөвчийн хувьд үе ижил. Энэ үе нь гадаргууг шүргэн нисэх дагуулын үетэй мөн тэнцүү, учир нь жигд тойрох хөдөлгөөний шулуун дээрх проекц бол гармоник хэлбэлзэл.

## Тойрог зам ба зугтах хурд

### Хурд, үе, энерги

$M \gg m$ тул $M$ тайван байна гэж үзье. Бусад бие болон орчны эсэргүүцлийг тооцохгүй. $r$ радиустай тойрог дээр таталцлын хүч төвд тэмүүлэх хүч болно:

$$
\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v_c = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v_c} = 2\pi\sqrt{\frac{r^3}{GM}}. \tag{6}
$$

Энергиүд нь

$$
K = \frac{GMm}{2r}, \qquad U = -\frac{GMm}{r}, \qquad E = K+U = -\frac{GMm}{2r}. \tag{7}
$$

Эндээс $U=-2K$, $E=-K$. Эдгээр харьцааг тогтоож ав. Дэлхийн гадаргуугийн яг дээр $v_c \approx 7.91\ \text{km/s}$, $T\approx 84$ мин.

:::check
Агаар мандлын эсэргүүцэл үйлчлэхэд хиймэл дагуулын хурд яагаад нэмэгддэг вэ?
:::
:::answer
Эсэргүүцлийн хүч сөрөг ажил хийх тул бүтэн энерги $E$ буурна. Бараг тойрог замд $E=-GMm/(2r)$ тул $r$ багасах ёстой. Тэгвэл $v=\sqrt{GM/r}$ өснө. Дагуул мушгирсан замаар доошлоход таталцлын хүч эерэг ажил хийнэ. Потенциал энергийн бууралт кинетик энергийн өсөлтөөс хоёр дахин их. Нөгөө тал нь эсэргүүцэлд алдагдана. Хүчээр тайлбарлавал хурд бага зэрэг дотогш чиглэдэг тул таталцлын хүч урагшаа байгуулагчтай болно. Удаан мушгирах үед энэ байгуулагч эсэргүүцлээс хоёр дахин их тул шүргэгчийн дагуух нийлбэр хүч урагш чиглэнэ.
:::

### Зугтах хурд

Хөдөлгүүрийн нэмэлт хүчгүйгээр биеийг хязгааргүй алсад хүргэх хамгийн бага хөөргөх хурдыг олъё. Агаар, гарагийн эргэлт, бусад биеийг тооцохгүй.

:::derivation Зугтах хурд
Зөвхөн таталцлын хүч ажил хийх тул энерги хадгалагдана. Хамгийн бага хурдтай үед бие хязгааргүй алсад тэг хурдтай хүрнэ. Тэнд $K$ ба $U$ хоёулаа тэг. Иймд

$$
\tfrac12 m v_{\text{esc}}^2 - \frac{GMm}{r} = 0
$$

эндээс

$$
v_{\text{esc}} = \sqrt{\frac{2GM}{r}} = \sqrt2\, v_c . \tag{8}
$$
:::

$m$ масс хураагдана. Зам гараг мөргөхгүй бол чиглэл хамаагүй. Нэгжийн шалгалт: $GM/r$ нь $\text{m}^2/\text{s}^2$ нэгжтэй.

Дэлхийн гадаргуугаас зугтах хурд (escape velocity) $v_{\text{esc}}\approx 11.2\ \text{km/s}$. Дэлхийн тойрог замын зайнаас Нарны таталцлыг орхиход $42.1\ \text{km/s}$ хэрэгтэй, харин Дэлхий өөрөө $29.8\ \text{km/s}$ хурдтай явдаг. Тиймээс Дэлхийн хөдөлгөөний дагуу хөөргөх нь их хэмнэлттэй. [Зугтах түлхэлтийн бодлого](#/problems/p06-escape-kick) дээр дасгал хий.

Хөөргөх хурд $v_0$ нь $v_{\text{esc}}$-ээс их бол алс дахь хурдыг энергийн хадгалалтаас олно: $v_\infty^2 = v_0^2 - v_{\text{esc}}^2$. Хурдууд шууд биш, квадратаараа хасагддагийг анхаар.

### Геостационар тойрог зам

Геостационар дагуул экваторын нэг цэгийн дээр байнга оршино. Зам нь тойрог, экваторын хавтгайд, Дэлхийн эргэлтийн чиглэлд байх ёстой. Үе нь нэг оддын хоног, $T = 86\,164\ \text{s}$ байна. Энэ бол оддод харьцангуй эргэлтийн үе. 24 цагаар бодоход бараг ижил хариу гарна. $M = 5.98\times10^{24}\ \text{kg}$ гэвэл (6)-аас

$$
r = \left(\frac{GMT^2}{4\pi^2}\right)^{1/3} \approx 4.22\times10^7\ \text{m}.
$$

Гадаргуугаас дээшх өндөр ойролцоогоор $3.58\times10^4\ \text{km}$, хурд $3.08\ \text{km/s}$. Радиус нь Дэлхийн радиусаас $6.6$ орчим дахин их. Ийм дагуул туйлаас харагдахгүй, учир нь гараг өөрөө халхална.

## Кеплерийн бодлогыг хадгалалтын хуулиар бодох

### Хоёр хадгалагдах хэмжигдэхүүн

$m$ масстай бие түүнээс хамаагүй хүнд $M$ массыг тойрон хөдөлнө. Хүч төв рүү чиглэх тул төвтэй харьцангуй хүчний момент тэг. Иймд импульсийн момент (angular momentum) $\vec L = m\,\vec r\times\vec v$ тогтмол. $\vec r$ ба $\vec v$ энэ тогтмол векторт үргэлж перпендикуляр тул хөдөлгөөн нэг хавтгайд явагдана.

Туйлын координатад хурд $\dot r$ радиал ба $r\dot\varphi$ хөндлөн байгуулагчтай. Тиймээс

$$
L = mr^2\dot\varphi, \qquad E = \tfrac12 m\dot r^2 + \tfrac12 m r^2\dot\varphi^2 - \frac{GMm}{r}.
$$

$\dot\varphi = L/(mr^2)$-г орлуулж зайлуулбал

$$
E = \tfrac12 m\dot r^2 + \frac{L^2}{2mr^2} - \frac{GMm}{r}. \tag{9}
$$

### Эффектив потенциал

Сүүлийн хоёр гишүүн **эффектив потенциалыг** (effective potential) үүсгэнэ:

$$
U_{\text{eff}}(r) = \frac{L^2}{2mr^2} - \frac{GMm}{r}.
$$

Радиал хөдөлгөөн одоо нэг хэмжээст бодлого боллоо. $\dot r^2 \ge 0$ тул бие зөвхөн $E\ge U_{\text{eff}}$ мужид байж чадна. Бага $r$ дээр эерэг $1/r^2$ гишүүн давамгайлж саад үүсгэнэ. Их $r$ дээр таталцал давамгайлж, $U_{\text{eff}}$ доороос тэг рүү тэмүүлнэ. Тэдгээрийн хооронд нэг минимум бий:

$$
\frac{dU_{\text{eff}}}{dr} = -\frac{L^2}{mr^3} + \frac{GMm}{r^2} = 0 \quad\Rightarrow\quad r_0 = \frac{L^2}{GMm^2}.
$$

Минимум дээр байсаар байх биеийн хувьд үргэлж $\dot r=0$. Энэ бол тойрог зам. Радиал чиглэлд бага зэрэг хөндөгдвөл $U_{\text{eff}}$-г $r_0$ орчимд задална. Энэ бол бага хэлбэлзлийн стандарт арга. Хоёрдугаар уламжлал нь

$$
U_{\text{eff}}''(r_0) = \frac{3L^2}{mr_0^4} - \frac{2GMm}{r_0^3} = \frac{GMm}{r_0^3},
$$

тул радиал хэлбэлзлийн өнцгөн давтамж $\omega_r = \sqrt{GM/r_0^3}$. Энэ нь тойрон эргэх өнцгөн давтамжтай тэнцүү. Нэг радиал хэлбэлзэл яг нэг эргэлтийн хугацаанд болох тул бага хөндөгдсөн зам өөр дээрээ битүүрнэ.

### Эргэх цэгүүд ба вис-вива

:::derivation Эллипсийн энерги ба вис-вива тэгшитгэл
Хамгийн ойр цэг (перицентр, $r_p$) ба хамгийн хол цэг (апоцентр, $r_a$) дээр $\dot r=0$. Үүнийг (9)-д орлуулаад $r^2$-аар үржүүлбэл

$$
Er^2 + GMm\,r - \frac{L^2}{2m} = 0 . \tag{10}
$$

Холбоост замд, $E<0$, энэ квадрат тэгшитгэл $r_p$, $r_a$ гэсэн хоёр эерэг язгууртай. Виетийн теоремоор

$$
r_p + r_a = -\frac{GMm}{E}, \qquad r_p r_a = -\frac{L^2}{2mE}.
$$

$2a = r_p+r_a$ гэж тодорхойлъё. Дараагийн хэсэгт зам эллипс болохыг харуулах тул $a$ нь түүний их хагас тэнхлэг. Эхний холбоосоос

$$
E = -\frac{GMm}{2a}. \tag{11}
$$

Одоо дурын цэг дээрх энергийг $\tfrac12 mv^2 - GMm/r$ гэж бичээд (11)-тэй тэнцүүлье:

$$
\tfrac12 mv^2 - \frac{GMm}{r} = -\frac{GMm}{2a}.
$$

$m/2$-т хувааж эмхэтгэвэл

$$
v^2 = GM\left(\frac{2}{r} - \frac1a\right). \tag{12}
$$
:::

**Энерги зөвхөн их хагас тэнхлэгээс хамаарна**, хэлбэрээс хамаарахгүй. $a$ радиустай тойрог ба ижил $a$-тай маш нарийн эллипс ижил энергитэй, мөн доор үзэх ёсоор ижил үетэй. Тойргоор шалгавал $r=a$ үед $v^2=GM/a$.

**Олимпиадын арга:** перицентр ба апоцентр дээр хурд радиуст перпендикуляр. Тэнд импульсийн момент энгийнээр $L = mrv$. Энэ хоёр цэгт энерги ба импульсийн моментийн хадгалалтыг бичихэд ихэнх бодлого бодогдоно:

$$
r_p v_p = r_a v_a, \qquad \tfrac12 v_p^2 - \frac{GM}{r_p} = \tfrac12 v_a^2 - \frac{GM}{r_a}.
$$

:::check
Перигелий ба афелийн алинд нь хурд их вэ? Хэд дахин?
:::
:::answer
Перигелий дээр их. Импульсийн моментоос $v_p/v_a = r_a/r_p$. Дараагийн хэсэгт гаргах $r_p=a(1-e)$, $r_a=a(1+e)$-г ашиглавал $v_p/v_a=(1+e)/(1-e)$. Дэлхийн хувьд $e=0.0167$, харьцаа $1.034$. Галлейн сүүлт одны хувьд $e\approx0.967$, харьцаа $60$ орчим.
:::

:::example Хажуу тийш хөөргөсөн бие хаашаа явах вэ?
$r_0$ радиус дээрх дагуулыг радиуст перпендикуляр $v_0 = 1.2\,v_c$ хурдтай хөөргөв. Нөгөө эргэх цэг ба их хагас тэнхлэгийг ол.

Хөөргөх цэг дээр (12)-ыг, $v_0^2 = k^2GM/r_0$, $k=1.2$ гэж бичвэл

$$
\frac1a = \frac{2-k^2}{r_0} \quad\Rightarrow\quad a = \frac{r_0}{2-1.44} = 1.79\,r_0 .
$$

Хөөргөх цэг дээр $\dot r=0$ тул энэ нь эргэх цэг. Нөгөө нь $r = 2a-r_0 = 2.57\,r_0$. Энэ нь илүү хол тул хөөргөх цэг перицентр болно. Эксцентриситет $e = 1 - r_0/a = 0.44$.

Апоцентр дээрх хурд $v_a = v_0 r_0/r = 1.2\,v_c/2.57 = 0.47\,v_c$.
:::

## Тойрог замын хэлбэр

Энерги ба импульсийн момент эргэх цэгүүдийг өгсөн. Гэхдээ зам эллипс гэдгийг хараахан батлаагүй. Урвуу квадратын хүчинд гурав дахь хадгалагдах хэмжигдэхүүн байдаг бөгөөд дифференциал тэгшитгэл бодолгүйгээр хэлбэрийг өгдөг.

:::derivation Лаплас–Рунге–Ленцийн вектороор замын тэгшитгэл гаргах
Төвийн масс хөдөлгөөнгүй, хүч яг $1/r^2$ хуультай гэж үзнэ. Нэгж массын импульсийн момент $\vec h = \vec r\times\vec v$ байг. Энэ тогтмол, хэмжээ нь $h=L/m = r^2\dot\varphi$. Дараах векторыг авч үзье:

$$
\vec A = \vec v\times\vec h - GM\,\hat r .
$$

Уламжлал авъя. $\vec h$ тогтмол тул

$$
\dot{\vec A} = \dot{\vec v}\times\vec h - GM\,\dot{\hat r}.
$$

Ньютоны хоёрдугаар хуулиар $\dot{\vec v} = -GM\hat r/r^2$. $\vec h = h\hat z$ гэж авъя. Тэгвэл $\hat r\times\hat z = -\hat\varphi$, энд $\hat\varphi$ нь өнцөг өсөх чиглэлийн нэгж вектор. Иймд

$$
\dot{\vec v}\times\vec h = -\frac{GM}{r^2}\,r^2\dot\varphi\,(\hat r\times\hat z) = GM\,\dot\varphi\,\hat\varphi .
$$

Нэгж вектор $\dot{\hat r} = \dot\varphi\,\hat\varphi$ хуулиар эргэнэ. Хоёр гишүүн устах тул $\dot{\vec A}=0$.

Одоо $\vec r$-тэй скаляр үржвэр авъя. Холимог үржвэрийг цикл сэлгэвэл

$$
\vec r\cdot(\vec v\times\vec h) = \vec h\cdot(\vec r\times\vec v) = h^2 .
$$

$\varphi$ нь $\vec r$ ба тогтмол $\vec A$ векторын хоорондох өнцөг байг. Тэгвэл

$$
Ar\cos\varphi = h^2 - GMr .
$$

$r$-ийг олбол

$$
r = \frac{p}{1+e\cos\varphi}, \qquad p = \frac{h^2}{GM} = \frac{L^2}{GMm^2}, \qquad e = \frac{A}{GM}. \tag{13}
$$
:::

$\varphi=0$ үед $r$ хамгийн бага тул $\vec A$ вектор төвийн биеэс перицентр рүү чиглэнэ. Энэ вектор тогтмол гэдэг нь эллипс эргэдэггүй гэсэн үг. Урвуу квадрат биш бага нэмэлт хүч байвал перицентр аажим эргэнэ. $p$ урт бол $\varphi=90^\circ$ үеийн фокусаас хэмжсэн зай.

### Энерги ба импульсийн моментоос эксцентриситет олох

:::derivation Эксцентриситет
$\vec A$-г квадрат зэрэгт дэвшүүлье. $\vec v\perp\vec h$ тул $\lvert\vec v\times\vec h\rvert = vh$:

$$
A^2 = v^2h^2 - \frac{2GM}{r}\,\vec r\cdot(\vec v\times\vec h) + G^2M^2 = h^2\left(v^2 - \frac{2GM}{r}\right) + G^2M^2 .
$$

Хаалтан доторх нь $2E/m$-тэй тэнцүү. $G^2M^2$-д хувааж, $h=L/m$-г орлуулбал

$$
e = \sqrt{1 + \frac{2EL^2}{G^2M^2m^3}}. \tag{14}
$$
:::

Тойргийн хувьд $e=0$ тул $E = -G^2M^2m^3/(2L^2)$. Энэ нь дээр олсон $U_{\text{eff}}$-ийн минимумтай яг таарна.

### Аль конус огтлол вэ?

| Энерги | Эксцентриситет | Зам | $r$ зайд байх хурд |
|---|---|---|---|
| $E<0$ | $e<1$ | эллипс ($e=0$ бол тойрог) | $v<\sqrt{2GM/r}$ |
| $E=0$ | $e=1$ | парабол | $v=\sqrt{2GM/r}$ |
| $E>0$ | $e>1$ | гипербол | $v>\sqrt{2GM/r}$ |

Хүснэгтэд $L\neq0$ гэж үзсэн. Цэвэр радиал зам бол шулуун шугам.

Эллипс мөн болохыг батлая. (13)-ыг $x=r\cos\varphi$ ашиглан $r = p - ex$ гэж бичээд, $r^2=x^2+y^2$ болохыг хэрэглэн квадрат зэрэгт дэвшүүлнэ. $e<1$ үед бүтэн квадрат ялгавал

$$
\frac{(x+ea)^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a = \frac{p}{1-e^2}, \qquad b = \frac{p}{\sqrt{1-e^2}} = \sqrt{ap}. \tag{15}
$$

Эллипсийн төв координатын эхээс $ea$ зайд байгаа тул төвийн бие эллипсийн төвд биш, **фокуст** (focus) байна. Эргэх цэгүүд $r_p = p/(1+e) = a(1-e)$, $r_a = p/(1-e) = a(1+e)$. Нийлбэр нь амласан ёсоор $2a$.

Радиуст перпендикуляр $v_0 = k\,v_c$ хурдтай хөөргөвөл $h = r_0 v_0$ тул $p = k^2 r_0$. Хөөргөх цэг $\varphi=0$ эсвэл $\pi$ дээр байх тул (13)-аас

$$
e = \lvert k^2-1\rvert .
$$

[Тойрог замын симуляц](#/lab/orbit) дээр туршиж үз: $k=0.8$, $1$, $1.2$, $1.5$ утгуудыг сонгоод хэлбэр хэрхэн өөрчлөгдөхийг ажигла. $k<1$ үед хөөргөх цэг апоцентр болно.

:::check
Дагуулын хурдыг гэнэт хоёр дахин нэмэгдүүлбэл зам нь яах вэ? Анх тойрог замтай байсан гэж үз.
:::
:::answer
Энд $k=2$ буюу $\sqrt2$-оос их. Дагуул $e = k^2-1 = 3$ эксцентриситеттэй гиперболоор зугтана. Түлхэлт өгсөн цэг нь перицентр болно. Хөдөлгөөний чиглэл өөрчлөгдөөгүй гэж үзэв. Алсад $v_\infty^2 = 4v_c^2 - 2v_c^2$ тул $v_\infty=\sqrt2\,v_c$.
:::

## Кеплерийн хуулиуд

Кеплер ажиглалтын өгөгдлөөс гурван хууль нээсэн. Нэгдүгээр хуулиар гарагууд Нар фокуст нь орших эллипсээр хөдөлдөг. Бид үүнийг дөнгөж сая гаргалаа.

### Хоёрдугаар хууль: тэнцүү талбай

$dt$ хугацаанд радиус $d\varphi$ өнцгөөр эргэж, $\tfrac12 r^2 d\varphi$ талбайтай нарийн гурвалжин зурна. Иймд

$$
\frac{dS}{dt} = \tfrac12 r^2\dot\varphi = \frac{L}{2m} = \text{const}. \tag{16}
$$

Энд $S$ бол радиус векторын зурсан талбай. Хоёрдугаар хууль бол импульсийн моментийн хадгалалтаас өөр юу ч биш. Энэ нь дурын төвийн хүчний хувьд биелнэ.

### Гуравдугаар хууль: эргэлтийн үе

Нэг үеийн хугацаанд $\pi ab$ талбайтай бүтэн эллипс зурагдана. Тиймээс $T = \pi ab\big/(h/2)$. Квадрат зэрэгт дэвшүүлээд $b^2 = ap$, $h^2 = GMp$-г ашиглавал

$$
T^2 = \frac{4\pi^2a^2b^2}{h^2} = \frac{4\pi^2 a^3 p}{GMp} = \frac{4\pi^2}{GM}\,a^3. \tag{17}
$$

Үе нь энергийн адил зөвхөн $a$-аас хамаарна. **Олимпиадын арга:** харьцаа ашигла. Жил ба астрономийн нэгжээр (AU, Дэлхий–Нарны дундаж зай) Нарыг тойрох биеийн хувьд $T^2=a^3$. $a=4$ AU байх сүүлт одны үе $8$ жил. Мөн [сүүлт одны бодлогыг](#/problems/p07-comet) үз.

Хэмжээсийн шинжилгээ ч мөн энэ хамаарлыг хурдан өгнө. $GM$ (нэгж нь $\text{m}^3/\text{s}^2$) ба $a$-аас зохиож болох цорын ганц хугацаа бол $\sqrt{a^3/GM}$. Харин гаргалгаа $2\pi$ коэффициентийг өгч, $e$ орохгүйг харуулна.

### Радиал уналтын арга

Биеийг цэгэн массаас $R$ зайд тайван байдлаас тавьжээ. Хэдий хугацаанд унаж хүрэх вэ? Хөдөлгөөний тэгшитгэлийг интегралчилж болох ч урт.

Үүний оронд уналтыг $e\to1$ байх доройтсон эллипс гэж үзье. Энэ эллипс туйлын нарийн. Тавьсан цэг нь апоцентр, төв нь перицентр тул $a = R/2$. Уналт хагас үе үргэлжилнэ:

$$
t = \frac T2 = \pi\sqrt{\frac{a^3}{GM}} = \pi\sqrt{\frac{R^3}{8GM}}. \tag{18}
$$

Дэлхий тойрог зам дээрээ гэнэт зогсвол $1/(4\sqrt2)$ жил буюу ойролцоогоор $65$ хоногийн дараа Наранд хүрнэ. Энд Нарны хэмжээг тооцоогүй. Бодит төвийн бие гадаргуутай тул зөвхөн түүний радиус $R$-ээс хамаагүй бага үед (18) нарийвчлалтай.

## Зам шилжилт ба хоёр биеийн бодлого

### Гоманы шилжилт

$r_1$ радиустай тойрог замаас $r_2$ радиустай том тойрог зам руу шилжих гэж байна. **Гоманы шилжилт** (Hohmann transfer) хоёр тойргийг хоёуланг нь шүргэх эллипсийн хагасыг ашиглана. Хөдөлгүүр хурдны дагуу маш богино хугацаанд ажиллана, замууд нэг хавтгайд, татах бие ганц гэж үзнэ.

:::derivation Гоманы шилжилт
Шилжилтийн эллипсийн перицентр $r_1$, апоцентр $r_2$ тул

$$
a_t = \frac{r_1+r_2}{2}.
$$

Анхны ба эцсийн тойргийн хурд $v_1=\sqrt{GM/r_1}$, $v_2=\sqrt{GM/r_2}$. Эллипсийн хоёр төгсгөлд (12)-ыг хэрэглэвэл

$$
v_p = v_1\sqrt{\frac{2r_2}{r_1+r_2}}, \qquad v_a = v_2\sqrt{\frac{2r_1}{r_1+r_2}}.
$$

Эхний асаалтаар хурдыг $v_1$-ээс $v_p$ хүртэл нэмнэ:

$$
\Delta v_1 = \sqrt{\frac{GM}{r_1}}\left(\sqrt{\frac{2r_2}{r_1+r_2}} - 1\right). \tag{19}
$$

Апоцентр дээр хөлгийн хурд гадна тойрогт шаардагдахаас бага. Хоёр дахь асаалтгүй бол буцаж унана. Тиймээс дахин хурдална:

$$
\Delta v_2 = \sqrt{\frac{GM}{r_2}}\left(1 - \sqrt{\frac{2r_1}{r_1+r_2}}\right). \tag{20}
$$

Хурдны нийт өөрчлөлт $\Delta v = \Delta v_1+\Delta v_2$. Нислэг хагас үе үргэлжилнэ:

$$
t = \pi\sqrt{\frac{a_t^3}{GM}}. \tag{21}
$$
:::

Асаалт хоёулаа урагш чиглэсэн боловч эцсийн хурд $v_2$ анхны $v_1$-ээс бага. Нэмсэн энерги өндөрт гарахад зарцуулагджээ. $r_2\to r_1$ үед хоёр асаалт тэг болох нь зүй ёсны. Дотогш шилжихэд асаалт хоёулаа хойш чиглэнэ.

:::example Дэлхийгээс Ангараг руу Гоманы шилжилт
Хоёр замыг Нарыг тойрсон, нэг хавтгай дахь тойрог гэж үзээд хоёр гарагийн таталцлыг тооцохгүй. $M=1.99\times10^{30}\ \text{kg}$, $r_1 = 1.496\times10^{11}\ \text{m}$, $r_2 = 1.524\,r_1 = 2.28\times10^{11}\ \text{m}$.

**Тойргийн хурдууд:** $v_1 = 29.8\ \text{km/s}$, $v_2 = 24.1\ \text{km/s}$.

**Шилжилтийн эллипс:** $a_t = 1.89\times10^{11}\ \text{m}$, $v_p = 32.7\ \text{km/s}$, $v_a = 21.5\ \text{km/s}$.

**Асаалтууд:** $\Delta v_1 = v_p-v_1 = 2.95\ \text{km/s}$, $\Delta v_2 = v_2-v_a = 2.65\ \text{km/s}$. Нийт $\Delta v \approx 5.6\ \text{km/s}$.

**Хугацаа:** (21)-ээс $t = 2.24\times10^7\ \text{s} \approx 259$ хоног.

**Хөөргөх цонх:** хөлөг алс цэгт хүрэхэд Ангараг мөн тэнд ирсэн байх ёстой. Ангарагийн үе $687$ орчим хоног тул $259$ хоногт $136^\circ$ явна. Хөлөг $180^\circ$ явна. Иймд хөөргөх үед Ангараг Дэлхийгээс $180^\circ-136^\circ = 44^\circ$ түрүүлж байх ёстой. Ийм байрлал ойролцоогоор $780$ хоног тутам давтагдана.

Бодит нислэг Дэлхийн таталцлын нүхнээс гарч, Ангараг дээр тоормослох ёстой тул түлшний зарцуулалт нь зөвхөн Нарыг тооцсон энэ утгаас ялгаатай.
:::

### Хоёр биеийн бодлого ба хөрвүүлсэн масс

Одоо аль ч масс бэхлэгдээгүй байг. Гадны хүч үйлчлэхгүй $m_1$, $m_2$ массуудыг авъя. [Импульс ба мөргөлдөөн](#/notes/momentum-and-collisions) тэмдэглэлд тайлбарласнаар нийт импульс тогтмол. Тиймээс массын төв жигд хөдлөх бөгөөд бид түүний тооллын системд ажиллаж болно. $\vec r = \vec r_1-\vec r_2$, $M = m_1+m_2$ гэе.

:::derivation Нэг биеийн бодлогод шилжүүлэх
Бие тус бүрд Ньютоны хоёрдугаар хууль:

$$
m_1\ddot{\vec r}_1 = -\frac{Gm_1m_2}{r^2}\hat r, \qquad m_2\ddot{\vec r}_2 = +\frac{Gm_1m_2}{r^2}\hat r .
$$

Тус бүрийг массад нь хуваагаад хасвал

$$
\ddot{\vec r} = -\frac{G(m_1+m_2)}{r^2}\,\hat r . \tag{22}
$$

**Хөрвүүлсэн массаар** (reduced mass) $\mu = m_1m_2/(m_1+m_2)$ үржүүлбэл

$$
\mu\,\ddot{\vec r} = -\frac{Gm_1m_2}{r^2}\,\hat r .
$$

Массын төвийн системд $m_1\vec r_1 + m_2\vec r_2 = 0$ тул $\vec r_1 = (m_2/M)\,\vec r$, $\vec r_2 = -(m_1/M)\,\vec r$. Эдгээрийг хоёр биеийн кинетик энерги ба импульсийн моментод орлуулбал

$$
E = \tfrac12\mu v^2 - \frac{Gm_1m_2}{r}, \qquad \vec L = \mu\,\vec r\times\vec v, \qquad \vec v = \dot{\vec r}. \tag{23}
$$
:::

(22) тэгшитгэл бол төвийн масс нь $M=m_1+m_2$ байх Кеплерийн бодлого. Иймд харьцангуй зам конус огтлол бөгөөд холбоост хосын хувьд

$$
T^2 = \frac{4\pi^2 a^3}{G(m_1+m_2)}, \qquad E = -\frac{Gm_1m_2}{2a}. \tag{24}
$$

Энд $a$ нь **харьцангуй** замын их хагас тэнхлэг. Бие тус бүр массын төвийг тойрон төсөөтэй эллипсээр хөдлөх бөгөөд $a_1 = a\,m_2/M$, $a_2 = a\,m_1/M$. $m_2\gg m_1$ бол $\mu\approx m_1$ болж өмнөх үр дүнгүүд гарна. Нэг бие нөгөөгөөсөө зугтахын тулд (23)-т $E=0$ гэж авбал харьцангуй хурд $v = \sqrt{2GM/r}$.

:::pitfall Хөрвүүлсэн массын оронд дагуулын массыг авах
Хос системд харьцангуй $v$ хурдаар $K=\tfrac12 m_1v^2$ гэж бичих нь буруу. Массын төвийн систем дэх зөв кинетик энерги $\tfrac12\mu v^2$, импульсийн момент $\mu rv_\perp$. Хүчний томьёонд $Gm_1m_2$ хэвээр орох бөгөөд энэ нь $G\mu M$-тэй тэнцүү. Харьцангуй хөдөлгөөний найдвартай дүрэм: инерцийг $\mu$ илэрхийлнэ, хүчинд $m_1m_2$ орно, үед $m_1+m_2$ орно. Тэнцүү хоёр $m$ массын хувьд $\mu=m/2$ тул $m$-ийг авбал хоёр дахин алдана.
:::

### Хос одод

Олон од хосоороо оршдог. Тэдгээрийн үе ба хоорондын зайгаас (24)-өөр нийт массыг олно. Массын төвийг тойрсон хоёр замын хэмжээ массын харьцааг өгнө: $m_1/m_2 = a_2/a_1$. Энэ бол оддын массыг шууд хэмжих үндсэн арга юм.

:::example Үе ба зайгаас хос одны массыг олох
Хос одны үе $T=50.1$ жил, харьцангуй замын их хагас тэнхлэг $a = 19.8$ AU. Массын төвийг тойрох 2-р одны зам 1-р одныхоос хоёр дахин том. Эдгээр нь Сириус ба түүний хамтрагчийнхтай ойролцоо, тоймолсон утгууд.

**SI нэгжээр:** $a = 2.96\times10^{12}\ \text{m}$, $T = 1.58\times10^9\ \text{s}$. Тэгвэл

$$
m_1+m_2 = \frac{4\pi^2a^3}{GT^2} \approx 6.15\times10^{30}\ \text{kg}.
$$

**Харьцаа:** $m_1/m_2 = a_2/a_1 = 2$. Иймд $m_1 = 4.10\times10^{30}\ \text{kg}$, $m_2 = 2.05\times10^{30}\ \text{kg}$ буюу Нарны массаас ойролцоогоор $2.1$ ба $1.0$ дахин их.

**Товч арга:** Нарны масс, жил, AU нэгжээр $m_1+m_2 = a^3/T^2 = 19.8^3/50.1^2 = 3.09$.

Зөвхөн үе ба зай нь массын нийлбэрийг л өгнө. Мөн $a$-г замын жинхэнэ хэмжээ гэж үзсэн. Бодит ажиглалтад замын хавтгайн налууг тооцох ёстой.
:::

:::summary
$$
g(r) = \frac{GM_{\text{enc}}}{r^2}, \qquad v_{\text{esc}} = \sqrt{\frac{2GM}{r}}
$$

$$
E = -\frac{GMm}{2a}, \qquad v^2 = GM\left(\frac2r-\frac1a\right)
$$

$$
r = \frac{p}{1+e\cos\varphi}, \qquad p = \frac{L^2}{GMm^2}, \qquad e = \sqrt{1+\frac{2EL^2}{G^2M^2m^3}}
$$

$$
\frac{dS}{dt} = \frac{L}{2m}, \qquad T^2 = \frac{4\pi^2a^3}{G(m_1+m_2)}, \qquad \mu = \frac{m_1m_2}{m_1+m_2}
$$
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, 1-р боть, 14-р бүлэг (таталцал: хүчний хууль, бүрхүүлийн теорем, потенциал энерги, зугтах хурд, гараг ба дагуулын хөдөлгөөн; 14-2 ба 14-5 – 14-7).
- Resnick, Halliday, Krane, *Physics*, 1-р боть, 10-р бүлэг (импульсийн момент) ба 17-р бүлэг (гармоник хэлбэлзэл; 17-9 хоёр биеийн хэлбэлзэл).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 27-р бүлэг (Гауссын хууль; таталцлын хэлбэрийг бодлого болгон өгсөн).

<!-- figures: 1) shell cut into rings, showing R, d, s and theta; 2) g(r) for a uniform Earth; 3) chord tunnel with the force component; 4) effective potential with energy levels and turning points; 5) ellipse showing foci, a, b, p, periapsis, apoapsis and the LRL vector; 6) Hohmann transfer with both burns and the Mars lead angle; 7) binary orbits about the centre of mass -->
<!-- omitted: Binet-equation derivation (the LRL vector route is used instead); hyperbolic scattering angle. Note for the editor: the project books were not found to cover the LRL vector or the Hohmann transfer; both are derived here from first principles. -->
