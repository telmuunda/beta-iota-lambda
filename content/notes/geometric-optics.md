---
topic: optics
order: 60
summary_en: Trace rays and compute images for mirrors, lenses, prisms and optical instruments, starting from Fermat's principle and using one consistent sign convention.
summary_mn: Ферма зарчмаас эхлэн тэмдгийн нэг дүрмийг тууштай хэрэглэж, толь, линз, призм, оптик багажид цацрагийн замыг байгуулж, дүрсийг тооцож сурна.
---

<!-- en -->
# Geometric optics: mirrors, lenses and instruments

When mirrors, lenses and openings are much larger than the wavelength of light, we can describe light by rays: straight lines in a uniform medium that bend or reflect at boundaries. This note builds the whole theory from one idea, Fermat's principle, and then applies it to mirrors, lenses, instruments and prisms. Olympiad problems like geometric optics because a few formulas cover a huge range of setups, provided you keep the signs straight. When apertures or details become comparable to the wavelength, rays fail and you need [Interference and diffraction](#/notes/interference-and-diffraction).

## Fermat's principle

In a medium of **refractive index** $n$, light travels with speed $c/n$, where $c$ is its speed in vacuum. Air has $n \approx 1.00$, water about $1.33$, ordinary glass about $1.5$.

**Fermat's principle:** between two fixed points, light follows a path whose travel time is **stationary** compared with neighbouring paths. Usually the time is a minimum. For straight segments of length $L_k$ in media $n_k$,

$$
t = \frac{1}{c}\sum_k n_k L_k . \tag{1}
$$

The sum $\sum n_k L_k$ is the **optical path length**. We take the principle as a postulate here; it follows from wave theory, because only near a stationary path do neighbouring waves arrive in step and reinforce each other.

:::derivation The law of reflection from Fermat
**Assumptions.** A flat, smooth mirror in a uniform medium. Roughness is small compared with the wavelength.

Put the mirror along the $x$ axis. Light goes from $A = (0, a)$ to $B = (d, b)$, with $a, b > 0$, touching the mirror at $P = (x, 0)$. The speed is the same on both legs, so we only need the length:

$$
L(x) = \sqrt{a^2 + x^2} + \sqrt{b^2 + (d-x)^2} .
$$

Set the derivative to zero:

$$
\frac{dL}{dx} = \frac{x}{\sqrt{a^2+x^2}} - \frac{d-x}{\sqrt{b^2+(d-x)^2}} = 0 .
$$

The first fraction is $\sin\theta_i$ and the second is $\sin\theta_r$, where both angles are measured from the **normal** to the mirror. Both are between $0$ and $90^\circ$, so

$$
\theta_r = \theta_i . \tag{2}
$$

The second derivative, $a^2/(a^2+x^2)^{3/2} + b^2/(b^2+(d-x)^2)^{3/2}$, is positive: this is a true minimum. Moving $P$ out of the plane containing $A$, $B$ and the normal makes both legs longer, so the reflected ray stays in that plane.
:::

**Trick: the image point.** Reflect $B$ in the mirror to get $B'$. Every path $APB$ has the same length as $APB'$, and the shortest $APB'$ is a straight line. This solves many multiple-mirror and billiard-type problems without any calculus: unfold the path.

:::derivation Snell's law from Fermat
**Assumptions.** A flat boundary between two uniform, isotropic media with indices $n_1$ and $n_2$.

The boundary is the $x$ axis. Light goes from $A = (0, a)$ in medium 1 to $B = (d, -b)$ in medium 2 and crosses at $P = (x, 0)$. From (1),

$$
t(x) = \frac{n_1}{c}\sqrt{a^2+x^2} + \frac{n_2}{c}\sqrt{b^2+(d-x)^2} .
$$

Differentiate and set to zero:

$$
\frac{dt}{dx} = \frac{n_1}{c}\frac{x}{\sqrt{a^2+x^2}} - \frac{n_2}{c}\frac{d-x}{\sqrt{b^2+(d-x)^2}} = 0 .
$$

The fractions are the sines of the angles to the normal, so

$$
n_1\sin\theta_1 = n_2\sin\theta_2 . \tag{3}
$$

Both terms in $d^2t/dx^2$ are positive, so the time is a minimum.
:::

Think of a lifeguard who runs fast and swims slowly. The quickest route to a swimmer is not a straight line: it uses more sand and less water. Light entering a slower medium (larger $n$) bends **towards** the normal.

**Limiting cases.** If $n_1 = n_2$, the ray goes straight. At normal incidence ($\theta_1 = 0$) it does not bend, whatever the indices. Equation (3) is unchanged if we swap the labels 1 and 2, so a ray can always be traced backwards. This is **reversibility**.

**Olympiad technique.** In a stack of parallel layers, (3) applied at each boundary shows that $n\sin\theta$ is the same in every layer. This still holds when $n$ varies continuously with height, which is how mirages are solved.

### Total internal reflection

Let $n_1 > n_2$. Then $\sin\theta_2 = (n_1/n_2)\sin\theta_1$ reaches $1$ before $\theta_1$ reaches $90^\circ$. The **critical angle** $\theta_c$ is the angle of incidence for which the refracted ray grazes the boundary:

$$
\sin\theta_c = \frac{n_2}{n_1} . \tag{4}
$$

For $\theta_1 > \theta_c$, equation (3) has no solution and all the light is reflected. This is **total internal reflection**. It needs light going from the larger index towards the smaller. For water to air, $\theta_c = 48.8^\circ$; for glass of $n = 1.5$ to air, $\theta_c = 41.8^\circ$. Optical fibres and the prisms in binoculars use it.

:::derivation Apparent depth
**Assumptions.** Flat surface; we view from almost straight above, so all angles are small.

An object lies at depth $h$ in medium $n_1$. We look from medium $n_2$. A ray from the object meets the surface at angle $\theta_1$ to the normal, a horizontal distance $s$ from the point above the object, so $s = h\tan\theta_1$. It leaves at angle $\theta_2$. The eye traces this ray straight back. The backward line meets the vertical through the object at depth $h'$, with $s = h'\tan\theta_2$. Hence

$$
h' = h\,\frac{\tan\theta_1}{\tan\theta_2} .
$$

For small angles $\tan\theta \approx \sin\theta$, and (3) gives $\sin\theta_1/\sin\theta_2 = n_2/n_1$. Therefore

$$
h' = h\,\frac{n_2}{n_1} . \tag{5}
$$
:::

In (5), $h'$ no longer depends on the angle, so all near-vertical rays seem to come from one point: there is an image. A pool $2.0\ \text{m}$ deep looks $1.5\ \text{m}$ deep. At oblique viewing the image is no longer sharp and the apparent depth changes. For a ray leaving water at $60^\circ$, $\theta_1 = 40.5^\circ$ and the formula before (5) gives $h'/h = 0.49$.

:::check
Why does a straw look bent in water?
:::
:::answer
Rays from the submerged part bend away from the normal as they leave the water. Traced straight back, they meet at a point shallower than the real one, as in (5). Every submerged point of the straw is raised, while the part in air is not, so the straw appears to break at the surface. The straw itself and the light paths inside each medium are straight.
:::

:::example A fish looks up: Snell's window
**Problem.** A fish is $2.0\ \text{m}$ below a calm water surface ($n = 4/3$). Through what region of the surface can it see the sky?

**Idea.** Use reversibility. Light from the sky enters the water with angles of incidence from $0$ to $90^\circ$ in air. Inside the water its angle to the vertical is therefore at most $\theta_c$.

**Angle.** $\sin\theta_c = 3/4$, so $\theta_c = 48.6^\circ$.

**Radius.** By symmetry about the vertical, the region is a circle. Its edge is seen at angle $\theta_c$:

$$
r = h\tan\theta_c = \frac{h}{\sqrt{n^2-1}} .
$$

The last step uses $\sin\theta_c = 1/n$, so $\tan\theta_c = 1/\sqrt{n^2-1}$.

**Numbers.** $r = 2.27\ \text{m}$, so the window is about $4.5\ \text{m}$ across, with area $16\ \text{m}^2$.

**Meaning.** The whole sky, from horizon to horizon, is squeezed into a cone of full angle $97^\circ$. Outside the circle the surface acts as a mirror showing the bottom. The circle grows as the fish goes deeper, but its angular size stays the same. Ripples blur the edge.
:::

## Sign convention

This note uses the **real-is-positive** convention everywhere. Light first travels from the object to the optical element. We call that side the **incoming side**. The side where light travels after the element is the **outgoing side**: the same side for a mirror, the opposite side for a lens or refracting surface. All distances are measured along the optical axis from the element.

| Quantity | Positive when | Negative when |
| --- | --- | --- |
| object distance $u$ | real object: on the incoming side | virtual object: rays are converging towards a point beyond the element |
| image distance $v$ | real image: on the outgoing side | virtual image: on the other side |
| radius $R$ | centre of curvature on the outgoing side | centre of curvature on the other side |
| focal length $f$ | converging element | diverging element |
| heights $y$, $y'$ | above the axis | below the axis |

For a mirror, $R > 0$ means **concave**. For a lens with light coming from the left, a surface bulging to the left has $R > 0$ and a surface bulging to the right has $R < 0$. So a biconvex lens has $R_1 > 0$, $R_2 < 0$.

A **real** image is where rays actually cross; you can catch it on a screen. A **virtual** image is where rays only appear to come from.

:::pitfall
**Mixing sign conventions between textbooks.** Many books use the **Cartesian** convention: distances are coordinates, positive along the direction of the incident light. A real object on the left then has $u < 0$, and the thin-lens equation reads $1/v - 1/u = 1/f$, not $1/v + 1/u = 1/f$. Both are correct; a mixture is not. Take $f = +10\ \text{cm}$ and a real object $15\ \text{cm}$ away. Real-is-positive: $1/v = 1/10 - 1/15$, so $v = 30\ \text{cm}$. Cartesian with $u = -15$: $1/v = 1/10 - 1/15$, the same. But putting $u = +15$ into the Cartesian formula gives $1/v = 1/10 + 1/15$ and $v = 6\ \text{cm}$, which is wrong. **Before using a formula from any source, test it on this case**: an object beyond $f$ of a converging lens must give a real image.
:::

## Spherical mirrors

A spherical mirror is part of a sphere with centre $C$ and radius $R$. The point where the axis meets the mirror is the **vertex** $V$.

**Paraxial approximation.** We keep only rays that make small angles with the axis and strike close to $V$. Then $\sin\theta \approx \tan\theta \approx \theta$ (in radians), and the small depth of the curved surface can be ignored. This fails for wide mirrors: outer rays then focus at a different place, which is called **spherical aberration**.

:::derivation The mirror equation
Take a concave mirror and a point object $O$ on the axis beyond $C$. A ray from $O$ strikes the mirror at $P$, a height $h$ above the axis, and reflects to cross the axis at $I$. Let $\alpha$, $\beta$ and $\gamma$ be the angles that $PO$, $PC$ and $PI$ make with the axis.

The line $CP$ is a radius, so it is the normal at $P$. By (2), the incident and reflected rays make the same angle $i$ with it.

In triangle $OCP$, the exterior angle at $C$ equals the sum of the two opposite interior angles: $\beta = \alpha + i$. In triangle $CIP$, similarly $\gamma = \beta + i$. Eliminate $i$:

$$
\alpha + \gamma = 2\beta .
$$

In the paraxial approximation $\alpha \approx h/u$, $\beta \approx h/R$ and $\gamma \approx h/v$. The height $h$ cancels:

$$
\frac1u + \frac1v = \frac2R = \frac1f . \tag{6}
$$
:::

Because $h$ cancels, **every** paraxial ray from $O$ passes through the same $I$. That is what makes an image. For a very distant object ($u \to \infty$), $v = R/2$: parallel rays meet at the **focal point**, and $f = R/2$. The derivation holds for a convex mirror too, with $R < 0$, if the signs of the table are used. A plane mirror is $R \to \infty$: then $v = -u$, a virtual image as far behind the mirror as the object is in front.

:::derivation Magnification of a mirror
Let the object have height $y$. Aim a ray from its tip at the vertex $V$. The normal there is the axis, so by (2) the ray reflects symmetrically. It passes through the tip of the image, of height $y'$. The two right triangles are similar, and the image is on the opposite side of the axis:

$$
m = \frac{y'}{y} = -\frac{v}{u} . \tag{7}
$$
:::

$m > 0$ means upright and $m < 0$ inverted. $|m| > 1$ means enlarged.

### Ray diagrams

To find an image graphically, draw any two of these rays from the tip of the object. The image of the tip is where they, or their backward extensions, meet.

1. A ray parallel to the axis reflects through the focal point $F$ (for a convex mirror, as if coming from $F$).
2. A ray through $F$ (or aimed at it) reflects parallel to the axis.
3. A ray through $C$ (or aimed at it) hits the mirror along the normal and returns on itself.
4. A ray to the vertex reflects at an equal angle on the other side of the axis.

| Mirror and object position | Image |
| --- | --- |
| concave, $u > 2f$ | real, inverted, smaller |
| concave, $u = 2f$ | real, inverted, same size |
| concave, $f < u < 2f$ | real, inverted, larger |
| concave, $u = f$ | at infinity |
| concave, $u < f$ | virtual, upright, larger |
| convex, any real object | virtual, upright, smaller |

**Numbers.** A concave mirror with $R = 40\ \text{cm}$ has $f = 20\ \text{cm}$. For $u = 30\ \text{cm}$, (6) gives $v = 60\ \text{cm}$ and $m = -2$. A convex car mirror with $f = -1.0\ \text{m}$ viewing a car $9.0\ \text{m}$ away gives $v = -0.90\ \text{m}$ and $m = +0.10$: a small upright image and a wide field of view.

**Newton's form.** Measure distances from the focal point: $x = u - f$ and $x' = v - f$. Equation (6) says $uv = f(u+v)$, so

$$
xx' = (u-f)(v-f) = uv - f(u+v) + f^2 = f^2 . \tag{8}
$$

This is often the fastest route when a problem gives distances from the focus. It also holds for thin lenses, with $x$ and $x'$ measured from the two focal points. It shows that $x$ and $x'$ always have the same sign.

## Thin lenses

A lens has two refracting surfaces. We first find what one spherical surface does, then put two together.

:::derivation Refraction at one spherical surface
**Assumptions.** Paraxial rays; a spherical boundary of radius $R$ between media $n_1$ (incoming side) and $n_2$ (outgoing side).

Take $R > 0$: the surface bulges towards the incoming light and its centre $C$ is on the outgoing side. A ray from the axial object $O$ meets the surface at $P$, a height $h$ above the axis, and after refraction crosses the axis at $I$. Let $\alpha \approx h/u$, $\beta \approx h/R$ and $\gamma \approx h/v$ be the angles that $PO$, $PC$ and $PI$ make with the axis.

$CP$ is the normal at $P$. The exterior-angle rule in triangle $OPC$ gives the angle of incidence $\theta_1 = \alpha + \beta$. In triangle $PCI$ the angle of refraction is $\theta_2 = \beta - \gamma$. Paraxial Snell's law, $n_1\theta_1 = n_2\theta_2$, becomes $n_1(\alpha + \beta) = n_2(\beta - \gamma)$. Divide by $h$:

$$
\frac{n_1}{u} + \frac{n_2}{v} = \frac{n_2 - n_1}{R} . \tag{9}
$$
:::

**Check.** A flat surface has $R \to \infty$, so $v = -(n_2/n_1)u$: a virtual image at depth $(n_2/n_1)u$, which is the apparent depth (5).

:::derivation The lensmaker's equation
**Assumptions.** A thin lens of index $n$, surrounded by a medium of index $n_m$, with surface radii $R_1$ (first surface met by the light) and $R_2$. "Thin" means its thickness is negligible compared with $u$, $v$ and the radii.

**First surface.** By (9), with $n_m \to n$, the first surface alone would form an image at $v_1$:

$$
\frac{n_m}{u} + \frac{n}{v_1} = \frac{n - n_m}{R_1} .
$$

**Second surface.** That image is the object for the second surface. If $v_1 > 0$, the image lies beyond the second surface, on its outgoing side: the rays inside the glass converge towards a point they never reach. So it is a virtual object, $u_2 = -v_1$ (the lens has no thickness). By (9), with $n \to n_m$:

$$
-\frac{n}{v_1} + \frac{n_m}{v} = \frac{n_m - n}{R_2} .
$$

**Add.** The terms in $v_1$ cancel. Divide by $n_m$:

$$
\frac1u + \frac1v = \left(\frac{n}{n_m} - 1\right)\left(\frac1{R_1} - \frac1{R_2}\right) \equiv \frac1f . \tag{10}
$$
:::

So a thin lens obeys the same equation as a mirror,

$$
\frac1u + \frac1v = \frac1f , \qquad m = -\frac vu , \tag{11}
$$

with $f$ given by (10). For a biconvex lens in air with $n = 1.50$ and $R_1 = -R_2 = 20\ \text{cm}$, $1/f = 0.50 \times 2/(20\ \text{cm})$, so $f = 20\ \text{cm}$. The magnification is the same as for a mirror because a ray through the centre of a thin lens crosses what is locally a thin parallel plate: it goes straight on. The ray rules are: a ray parallel to the axis leaves through the outgoing focal point; a ray through the incoming focal point leaves parallel; a ray through the centre goes straight. A converging lens gives the same table of images as a concave mirror, and a diverging lens the same as a convex mirror.

:::check
Can a diverging lens form a real image?
:::
:::answer
Not of a real object: with $f < 0$ and $u > 0$, (11) gives $1/v = 1/f - 1/u < 0$. But it can for a **virtual** object, that is, light already converging towards a point beyond the lens. Then $u < 0$ and $1/v = 1/|u| - 1/|f|$, which is positive if $|u| < |f|$. For $f = -20\ \text{cm}$ and $u = -10\ \text{cm}$, $v = +20\ \text{cm}$: the lens makes the beam converge less, but it still converges to a real image. This happens in two-lens systems.
:::

:::check
What happens to a lens's focal length under water?
:::
:::answer
By (10), $1/f$ is proportional to $n/n_m - 1$. For glass of $n = 1.50$ this factor is $0.50$ in air but $1.50/1.33 - 1 = 0.13$ in water, so $f$ grows about 3.9 times: a $20\ \text{cm}$ lens becomes a $78\ \text{cm}$ lens. If the surrounding index exceeds the lens index, the sign flips and a convex lens diverges, as an air bubble in water does. This is also why we see blurrily under water: the cornea loses most of its power, and goggles restore the air in front of it.
:::

**Lenses in contact.** Put two thin lenses together. The image $v_1$ of the first is a virtual object $u_2 = -v_1$ for the second. Adding $1/u + 1/v_1 = 1/f_1$ and $-1/v_1 + 1/v = 1/f_2$ gives

$$
\frac1f = \frac1{f_1} + \frac1{f_2} . \tag{12}
$$

Powers $P = 1/f$, measured in dioptres ($\text{m}^{-1}$), add. Spectacles of $-2.0$ dioptres have $f = -50\ \text{cm}$.

## Combinations and instruments

### Two lenses step by step

For separated lenses, use (11) once per lens. The image of the first lens is the object of the second. If the lenses are a distance $s$ apart, $u_2 = s - v_1$. A negative $u_2$ means a virtual object: the light reaches lens 2 still converging. The total magnification is the product $m = m_1 m_2$.

:::example Two lenses 30 cm apart
**Problem.** An object stands $12\ \text{cm}$ in front of lens 1 ($f_1 = +10\ \text{cm}$). Lens 2 ($f_2 = +20\ \text{cm}$) is $30\ \text{cm}$ beyond lens 1. Find the final image.

**Lens 1.** $1/v_1 = 1/10 - 1/12 = 1/60$, so $v_1 = 60\ \text{cm}$ and $m_1 = -60/12 = -5$.

**Object for lens 2.** The first image would be $60\ \text{cm}$ beyond lens 1, so $30\ \text{cm}$ **beyond** lens 2. The light reaches lens 2 converging: $u_2 = 30 - 60 = -30\ \text{cm}$, a virtual object.

**Lens 2.** $1/v_2 = 1/20 + 1/30 = 1/12$, so $v_2 = 12\ \text{cm}$ and $m_2 = -12/(-30) = +0.4$.

**Result.** A real image $12\ \text{cm}$ beyond lens 2, with $m = m_1m_2 = -2.0$: inverted and twice the size.

**Check.** Lens 2 is converging, so it should bring converging light to a focus sooner: $12\ \text{cm}$ instead of $30\ \text{cm}$. With $f_2 = -20\ \text{cm}$ instead, $1/v_2 = -1/20 + 1/30 = -1/60$: a virtual image $60\ \text{cm}$ in front of lens 2.
:::

### The eye and the magnifying glass

The eye is a converging system with a fixed distance to the retina; the muscles change its focal length (**accommodation**). A normal eye sees sharply from infinity down to the **near point**, conventionally $N = 25\ \text{cm}$. How big something looks depends on the angle it subtends. An object of height $y$ looks largest to the naked eye at the near point, at angle $\theta_0 = y/N$.

:::derivation Angular magnification of a magnifying glass
**Assumptions.** Small angles; the eye is close to the lens.

Put the object at the focal point of a lens of focal length $f$. The image is at infinity, so the relaxed eye can view it, and it subtends $\theta = y/f$. The angular magnification is

$$
M = \frac{\theta}{\theta_0} = \frac{N}{f} . \tag{13}
$$

If instead the image is placed at the near point, $v = -N$ and (11) gives $1/u = 1/f + 1/N$. The image subtends $\theta = y/u$, so $M = 1 + N/f$, slightly more.
:::

A lens with $f = 5.0\ \text{cm}$ gives $M = 5$ (relaxed) or $6$. Making $f$ much shorter is limited by aberrations, so larger magnifications need two stages.

### The microscope

The objective, of short focal length $f_o$, forms a real, enlarged image, and the eyepiece views it as a magnifying glass. With Newton's form (8), let the image lie a distance $\ell$ (the **tube length**) beyond the objective's focal point, so $x' = \ell$ and $x = f_o^2/\ell$. The lateral magnification is

$$
m_o = -\frac vu = -\frac{f_o + x'}{f_o + f_o^2/x'} = -\frac{\ell}{f_o} .
$$

The eyepiece multiplies the angle by $N/f_e$, so

$$
M = -\frac{\ell}{f_o}\,\frac{N}{f_e} . \tag{14}
$$

With $f_o = 4.0\ \text{mm}$, $\ell = 160\ \text{mm}$ and $f_e = 25\ \text{mm}$, $M = -40\times10 = -400$. The minus sign means the image is inverted.

### The telescope

:::derivation Angular magnification of a telescope
**Assumptions.** Thin lenses, paraxial rays, a very distant object, normal adjustment (final image at infinity).

An astronomical telescope has an objective of focal length $f_o$ and an eyepiece of focal length $f_e$, both converging, a distance $f_o + f_e$ apart. Their focal points coincide.

Light from a distant point arrives as parallel rays at a small angle $\theta$ to the axis. The objective focuses them in its focal plane. The ray through its centre is undeviated, so the image point is at height

$$
y' = -f_o\tan\theta \approx -f_o\theta ,
$$

below the axis. This point also lies in the focal plane of the eyepiece. Rays from it leave the eyepiece parallel, in the direction of the undeviated ray through the eyepiece centre, at angle $\theta' \approx y'/f_e$. Hence

$$
M = \frac{\theta'}{\theta} = -\frac{f_o}{f_e} . \tag{15}
$$
:::

The image is inverted, which does not matter for stars. With $f_o = 1.0\ \text{m}$ and $f_e = 25\ \text{mm}$, $M = -40$. A **Galilean** telescope uses a diverging eyepiece ($f_e < 0$), a distance $f_o - |f_e|$ behind the objective. Equation (15) then gives $M > 0$: an upright image, as in opera glasses. The beam leaving the eyepiece is narrower than the objective by the factor $|f_e/f_o|$, so all the light from a large objective can enter a small pupil. A larger objective also sharpens the image, because diffraction limits the smallest resolvable angle; see [Interference and diffraction](#/notes/interference-and-diffraction).

## Prisms

A prism of apex angle $A$ and index $n$ stands in air. A ray enters the first face at angle of incidence $i_1$ and refraction angle $r_1$, meets the second face at $r_2$ and leaves at $i_2$. The normals to the two faces meet at the angle $180^\circ - A$, so the triangle they form with the ray inside gives

$$
r_1 + r_2 = A .
$$

The ray turns by $i_1 - r_1$ at the first face and by $i_2 - r_2$ at the second, in the same direction. The total **deviation** is

$$
\delta = i_1 + i_2 - A . \tag{16}
$$

If $r_2$ exceeds the critical angle, the ray does not leave through the second face at all.

:::derivation Minimum deviation
**Assumptions.** Monochromatic light; the ray stays in the principal plane of the prism.

Vary $i_1$ and look for the minimum of $\delta$. From (16), $d\delta/di_1 = 1 + di_2/di_1$, so we need $di_2/di_1 = -1$.

Differentiate Snell's law at both faces, $\sin i_1 = n\sin r_1$ and $\sin i_2 = n\sin r_2$, together with $dr_2 = -dr_1$:

$$
\cos i_1\,di_1 = n\cos r_1\,dr_1, \qquad \cos i_2\,di_2 = -n\cos r_2\,dr_1 .
$$

Dividing, $di_2/di_1 = -(\cos i_1\cos r_2)/(\cos r_1\cos i_2)$. Setting this to $-1$:

$$
\frac{\cos^2 i_1}{\cos^2 r_1} = \frac{\cos^2 i_2}{\cos^2 r_2} .
$$

Write $s = \sin^2 i$. Then $\cos^2 r = 1 - s/n^2$, and each side has the form $g(s) = (1-s)/(1-s/n^2)$. Its derivative has the sign of $1/n^2 - 1 < 0$, so $g$ is one-to-one and $i_1 = i_2$. The ray passes **symmetrically**, with $r_1 = r_2 = A/2$ and $\delta_{\min} = 2i_1 - A$. Snell's law at the first face then gives

$$
n = \frac{\sin\big((A + \delta_{\min})/2\big)}{\sin(A/2)} . \tag{17}
$$
:::

Equation (17) is the standard way to measure $n$: turn the prism until the spectral line stops moving and read off $\delta_{\min}$. For $A = 60^\circ$ and $n = 1.52$, $\sin i_1 = 0.76$, $i_1 = 49.5^\circ$ and $\delta_{\min} = 38.9^\circ$. For a thin prism, with all angles small, (17) becomes $\delta \approx (n-1)A$, independent of the angle of incidence.

**Dispersion.** The index of glass depends on wavelength, larger for violet than for red. In a $60^\circ$ crown-glass prism with $n \approx 1.51$ for red and $1.53$ for violet, (17) gives minimum deviations of $38.1^\circ$ and $39.8^\circ$: white light fans out over about $1.8^\circ$ into a spectrum. The same effect in a lens gives each colour a slightly different focal length, called **chromatic aberration**; achromatic lenses pair two glasses so that the effect cancels for two colours.

:::summary
- Fermat: light takes a path of stationary time. Reflection $\theta_r = \theta_i$; refraction $\boxed{n_1\sin\theta_1 = n_2\sin\theta_2}$; critical angle $\sin\theta_c = n_2/n_1$; apparent depth $h' = h\,n_2/n_1$.
- Real-is-positive convention, for every element: $\boxed{\dfrac1u + \dfrac1v = \dfrac1f}$, $m = -v/u$, Newton $xx' = f^2$.
- Mirror $f = R/2$. One surface $\dfrac{n_1}{u} + \dfrac{n_2}{v} = \dfrac{n_2 - n_1}{R}$. Lensmaker $\boxed{\dfrac1f = \left(\dfrac{n}{n_m} - 1\right)\left(\dfrac1{R_1} - \dfrac1{R_2}\right)}$; lenses in contact $1/f = 1/f_1 + 1/f_2$.
- Magnifier $M = N/f$; microscope $M = -(\ell/f_o)(N/f_e)$; telescope $\boxed{M = -f_o/f_e}$.
- Prism: $\delta = i_1 + i_2 - A$; minimum deviation when the path is symmetric, $\boxed{n = \dfrac{\sin\big((A + \delta_{\min})/2\big)}{\sin(A/2)}}$.
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Volume 2, 5th edition, chapter 39 (reflection and refraction, total internal reflection, Fermat's principle).
- Resnick, Halliday, Krane, *Physics*, Volume 2, 5th edition, chapter 40 (spherical mirrors, refracting surfaces, thin lenses, optical instruments).

<!-- mn -->
# Геометр оптик: толь, линз ба багажууд

Толь, линз, нүх нь гэрлийн долгионы уртаас хамаагүй том бол гэрлийг туяагаар дүрсэлж болно: нэгэн төрлийн орчинд шулуун, хил дээр хугарах буюу ойх шугамууд. Энэ тэмдэглэлд онолыг бүхэлд нь ганц санаа болох Ферма зарчмаас гаргаж, дараа нь толь, линз, багаж, призмд хэрэглэнэ. Тэмдгээ зөв барьж чадвал цөөн томьёо маш олон төрлийн төхөөрөмжийг хамардаг тул олимпиадад геометр оптик элбэг гардаг. Нүх эсвэл нарийн хэсгүүд долгионы урттай жишихүйц болоход туяаны загвар хүчингүй болж, [Интерференц ба дифракц](#/notes/interference-and-diffraction) хэрэгтэй.

## Ферма зарчим

**Хугарлын илтгэгч** $n$-тэй орчинд гэрэл $c/n$ хурдтай тархана, энд $c$ нь вакуум дахь хурд. Агаарын $n \approx 1.00$, усных ойролцоогоор $1.33$, энгийн шилнийх ойролцоогоор $1.5$.

**Ферма зарчим:** тогтсон хоёр цэгийн хооронд гэрэл хөрш замуудтай харьцуулахад явах хугацаа нь **стационар** байх замаар явна. Ихэвчлэн хугацаа хамгийн бага байдаг. $n_k$ орчинд $L_k$ урттай шулуун хэсгүүдийн хувьд

$$
t = \frac{1}{c}\sum_k n_k L_k . \tag{1}
$$

$\sum n_k L_k$ нийлбэрийг **оптик замын урт** гэнэ. Энд зарчмыг постулат болгон авна; тэр долгионы онолоос гардаг, учир нь зөвхөн стационар замын ойролцоо хөрш долгионууд нэг фазад ирж бие биеэ хүчжүүлдэг.

:::derivation Ойлтын хуулийг Ферма зарчмаас гаргах
**Таамаглал.** Нэгэн төрлийн орчинд байрлах хавтгай, гөлгөр толь. Барзгар байдал нь долгионы уртаас бага.

Толийг $x$ тэнхлэгийн дагуу тавья. Гэрэл $A = (0, a)$-аас $B = (d, b)$ хүртэл ($a, b > 0$) явж, толийг $P = (x, 0)$ цэгт шүргэнэ. Хоёр хэсэгт хурд ижил тул зөвхөн урт хэрэгтэй:

$$
L(x) = \sqrt{a^2 + x^2} + \sqrt{b^2 + (d-x)^2} .
$$

Уламжлалыг тэгтэй тэнцүүлнэ:

$$
\frac{dL}{dx} = \frac{x}{\sqrt{a^2+x^2}} - \frac{d-x}{\sqrt{b^2+(d-x)^2}} = 0 .
$$

Эхний бутархай $\sin\theta_i$, хоёр дахь нь $\sin\theta_r$; хоёр өнцгийг толины **нормалаас** хэмжинэ. Хоёулаа $0$-ээс $90^\circ$-ын хооронд тул

$$
\theta_r = \theta_i . \tag{2}
$$

Хоёрдугаар уламжлал $a^2/(a^2+x^2)^{3/2} + b^2/(b^2+(d-x)^2)^{3/2}$ эерэг: жинхэнэ минимум. $P$-г $A$, $B$ ба нормалийг агуулсан хавтгайгаас гаргавал хоёр хэсэг хоёулаа уртасна, иймд ойсон туяа тэр хавтгайд үлдэнэ.
:::

**Арга: дүрс цэг.** $B$-г толинд тусгаж $B'$-ийг ол. $APB$ зам бүр $APB'$-тэй ижил урттай бөгөөд хамгийн богино $APB'$ нь шулуун. Олон тольтой болон бильярдын төрлийн олон бодлогыг дифференциалгүйгээр ингэж боддог: замыг «дэлгэ».

:::derivation Снеллийн хуулийг Ферма зарчмаас гаргах
**Таамаглал.** $n_1$ ба $n_2$ илтгэгчтэй нэгэн төрлийн, изотроп хоёр орчны хавтгай хил.

Хил нь $x$ тэнхлэг. Гэрэл 1-р орчны $A = (0, a)$-аас 2-р орчны $B = (d, -b)$ хүртэл явж, хилийг $P = (x, 0)$-д огтолно. (1)-ээс

$$
t(x) = \frac{n_1}{c}\sqrt{a^2+x^2} + \frac{n_2}{c}\sqrt{b^2+(d-x)^2} .
$$

Уламжлаад тэгтэй тэнцүүлбэл:

$$
\frac{dt}{dx} = \frac{n_1}{c}\frac{x}{\sqrt{a^2+x^2}} - \frac{n_2}{c}\frac{d-x}{\sqrt{b^2+(d-x)^2}} = 0 .
$$

Бутархайнууд нь нормалаас хэмжсэн өнцгүүдийн синус тул

$$
n_1\sin\theta_1 = n_2\sin\theta_2 . \tag{3}
$$

$d^2t/dx^2$-ийн хоёр гишүүн хоёулаа эерэг тул хугацаа хамгийн бага.
:::

Хурдан гүйдэг ч удаан сэлдэг аврагчийг төсөөл. Живж буй хүн рүү хүрэх хамгийн хурдан зам шулуун биш: элсэнд илүү, усанд бага явна. Удаан орчинд (их $n$) орж буй гэрэл нормаль **руу** хугарна.

**Хязгаарын тохиолдол.** $n_1 = n_2$ бол туяа шулуун явна. Перпендикуляр тусахад ($\theta_1 = 0$) илтгэгчээс үл хамааран хугарахгүй. 1, 2 гэсэн тэмдэглэгээг сольход (3) өөрчлөгдөхгүй тул туяаг үргэлж эсрэг чиглэлд мөрдөж болно. Үүнийг **эргэх чанар** (reversibility) гэнэ.

**Олимпиадын арга.** Зэрэгцээ давхаргуудад хил бүр дээр (3)-ыг хэрэглэвэл $n\sin\theta$ давхарга бүрт ижил болохыг харуулна. $n$ өндрөөс тасралтгүй хамаарах үед ч энэ хүчинтэй; гайхамшигт үзэгдлийг (mirage) ингэж боддог.

### Бүрэн дотоод ойлт

$n_1 > n_2$ гэе. Тэгвэл $\sin\theta_2 = (n_1/n_2)\sin\theta_1$ нь $\theta_1$ $90^\circ$ хүрэхээс өмнө $1$ болно. Хугарсан туяа хилээр шүргэн гулсах тусах өнцгийг **хязгаар өнцөг** $\theta_c$ гэнэ:

$$
\sin\theta_c = \frac{n_2}{n_1} . \tag{4}
$$

$\theta_1 > \theta_c$ үед (3) шийдгүй бөгөөд гэрэл бүхэлдээ ойно. Үүнийг **бүрэн дотоод ойлт** (total internal reflection) гэнэ. Гэрэл их илтгэгчтэй орчноос бага руу явах ёстой. Уснаас агаарт $\theta_c = 48.8^\circ$; $n = 1.5$ шилнээс агаарт $\theta_c = 41.8^\circ$. Оптик шилэн кабель, дурангийн призмүүд үүнийг ашигладаг.

:::derivation Харагдах гүн
**Таамаглал.** Гадаргуу хавтгай; бараг шулуун дээрээс харах тул бүх өнцөг бага.

Биет $n_1$ орчинд $h$ гүнд байна. Бид $n_2$ орчноос харна. Биетээс гарсан туяа гадаргууг нормальтайгаа $\theta_1$ өнцөг үүсгэн, биетийн дээрх цэгээс $s$ хэвтээ зайд хүрнэ: $s = h\tan\theta_1$. Тэр $\theta_2$ өнцгөөр гарна. Нүд энэ туяаг шулуунаар буцааж мөрдөнө. Буцаасан шугам биетийг дайрсан босоо шугамтай $h'$ гүнд огтлолцоно: $s = h'\tan\theta_2$. Иймд

$$
h' = h\,\frac{\tan\theta_1}{\tan\theta_2} .
$$

Бага өнцөгт $\tan\theta \approx \sin\theta$ бөгөөд (3)-аас $\sin\theta_1/\sin\theta_2 = n_2/n_1$. Тиймээс

$$
h' = h\,\frac{n_2}{n_1} . \tag{5}
$$
:::

(5)-д $h'$ өнцгөөс хамаарахаа больсон тул бараг босоо бүх туяа нэг цэгээс гарч буй мэт харагдана: дүрс үүснэ. $2.0\ \text{m}$ гүн усан сан $1.5\ \text{m}$ гүн харагдана. Ташуу харахад дүрс тод биш болж, харагдах гүн өөрчлөгдөнө. Уснаас $60^\circ$-аар гарах туяанд $\theta_1 = 40.5^\circ$ бөгөөд (5)-ын өмнөх томьёо $h'/h = 0.49$ өгнө.

:::check
Усанд хийсэн сорууль яагаад хугарсан мэт харагддаг вэ?
:::
:::answer
Усанд орсон хэсгээс гарах туяанууд уснаас гарахдаа нормалаас холдож хугарна. Шулуунаар буцааж мөрдвөл (5)-ын адил жинхэнэ цэгээс гүехэн цэгт огтлолцоно. Соруулийн усанд орсон цэг бүр дээшилж харагдах боловч агаар дахь хэсэг нь хэвээр тул сорууль гадаргуу дээр хугарсан мэт харагдана. Сорууль өөрөө ч, орчин тус бүр дахь гэрлийн зам ч шулуун.
:::

:::example Загас дээш харна: Снеллийн цонх
**Бодлого.** Загас тайван усны гадаргуугаас ($n = 4/3$) $2.0\ \text{m}$ доор байна. Гадаргуугийн аль хэсгээр тэнгэрийг харж чадах вэ?

**Санаа.** Эргэх чанарыг ашигла. Тэнгэрийн гэрэл агаар дахь $0$-ээс $90^\circ$ хүртэлх тусах өнцгөөр усанд орно. Иймд усан доторх босоотой үүсгэх өнцөг нь хамгийн ихдээ $\theta_c$.

**Өнцөг.** $\sin\theta_c = 3/4$ тул $\theta_c = 48.6^\circ$.

**Радиус.** Босоо шугамын хувьд тэгш хэмтэй тул энэ хэсэг дугуй. Түүний ирмэг $\theta_c$ өнцгөөр харагдана:

$$
r = h\tan\theta_c = \frac{h}{\sqrt{n^2-1}} .
$$

Сүүлийн алхамд $\sin\theta_c = 1/n$ тул $\tan\theta_c = 1/\sqrt{n^2-1}$ гэдгийг ашиглав.

**Тоо.** $r = 2.27\ \text{m}$, иймд цонхны диаметр ойролцоогоор $4.5\ \text{m}$, талбай $16\ \text{m}^2$.

**Утга.** Тэнгэрийн хаяанаас хаяа хүртэлх бүх тэнгэр $97^\circ$ бүтэн өнцөгтэй конуст багтана. Дугуйн гадна гадаргуу нь толь шиг ёроолыг тусгана. Загас гүнзгийрэх тусам дугуй томрох боловч өнцгийн хэмжээ нь ижил хэвээр. Долгио ирмэгийг бүдгэрүүлнэ.
:::

## Тэмдгийн дүрэм

Энэ тэмдэглэл бүхэлдээ **«бодит нь эерэг»** (real-is-positive) дүрмийг хэрэглэнэ. Гэрэл эхлээд биетээс оптик элемент рүү явна. Тэр талыг **ирэх тал** гэнэ. Элементийн дараа гэрэл явах талыг **гарах тал** гэнэ: тольд ижил тал, линз буюу хугалах гадаргууд эсрэг тал. Бүх зайг элементээс оптик тэнхлэгийн дагуу хэмжинэ.

| Хэмжигдэхүүн | Эерэг үед | Сөрөг үед |
| --- | --- | --- |
| биетийн зай $u$ | бодит биет: ирэх талд | хуурмаг биет: туяанууд элементийн цаад цэг рүү нийлж байна |
| дүрсний зай $v$ | бодит дүрс: гарах талд | хуурмаг дүрс: нөгөө талд |
| радиус $R$ | муруйлтын төв гарах талд | муруйлтын төв нөгөө талд |
| фокусын зай $f$ | цуглуулагч элемент | сарниулагч элемент |
| өндөр $y$, $y'$ | тэнхлэгээс дээш | тэнхлэгээс доош |

Тольд $R > 0$ нь **хотгор** гэсэн үг. Гэрэл зүүнээс ирэх линзэд зүүн тийш товойсон гадаргуу $R > 0$, баруун тийш товойсон нь $R < 0$. Иймд хоёр талдаа гүдгэр линзэд $R_1 > 0$, $R_2 < 0$.

**Бодит** дүрс бол туяанууд үнэхээр огтлолцох газар; түүнийг дэлгэц дээр буулгаж болно. **Хуурмаг** дүрс бол туяанууд зөвхөн тэндээс гарч буй мэт харагдах газар.

:::pitfall
**Сурах бичгүүдийн тэмдгийн дүрмийг хольж хэрэглэх.** Олон ном **Декартын** дүрмийг хэрэглэдэг: зай бол координат бөгөөд туссан гэрлийн чиглэлд эерэг. Тэгвэл зүүн талын бодит биетэд $u < 0$ бөгөөд нимгэн линзийн тэгшитгэл $1/v + 1/u = 1/f$ биш, $1/v - 1/u = 1/f$ болно. Хоёулаа зөв; холимог нь буруу. $f = +10\ \text{cm}$, $15\ \text{cm}$ зайд бодит биет авъя. «Бодит нь эерэг»: $1/v = 1/10 - 1/15$, иймд $v = 30\ \text{cm}$. Декартын дүрмээр $u = -15$: $1/v = 1/10 - 1/15$, мөн адил. Харин Декартын томьёонд $u = +15$ орлуулбал $1/v = 1/10 + 1/15$, $v = 6\ \text{cm}$ гарах нь буруу. **Аливаа эх сурвалжийн томьёог хэрэглэхээсээ өмнө энэ тохиолдлоор шалга**: цуглуулагч линзийн $f$-ээс цааш орших биет бодит дүрс өгөх ёстой.
:::

## Бөмбөлөг толь

Бөмбөлөг толь бол $C$ төвтэй, $R$ радиустай бөмбөрцгийн хэсэг. Тэнхлэг толийг огтлох цэгийг **орой** $V$ гэнэ.

**Параксиал ойролцоолол.** Тэнхлэгтэй бага өнцөг үүсгэж, $V$-ийн ойролцоо тусах туяаг л авна. Тэгвэл $\sin\theta \approx \tan\theta \approx \theta$ (радианаар) бөгөөд муруй гадаргуугийн бага гүнийг тооцохгүй байж болно. Өргөн тольд энэ хүчингүй: захын туяанууд өөр газар фокуслагдана, үүнийг **бөмбөлгийн аберрац** гэнэ.

:::derivation Толины тэгшитгэл
Хотгор толь ба $C$-ээс цааш тэнхлэг дээр орших $O$ цэгэн биет авъя. $O$-оос гарсан туяа тэнхлэгээс $h$ өндөрт орших $P$ цэгт тусч, ойгоод тэнхлэгийг $I$-д огтолно. $PO$, $PC$, $PI$ шугамуудын тэнхлэгтэй үүсгэх өнцгийг $\alpha$, $\beta$, $\gamma$ гэе.

$CP$ шугам бол радиус тул $P$ цэгийн нормаль. (2)-оор туссан ба ойсон туяа түүнтэй ижил $i$ өнцөг үүсгэнэ.

$OCP$ гурвалжинд $C$ дээрх гадаад өнцөг нь түүнтэй хөршгүй хоёр дотоод өнцгийн нийлбэр: $\beta = \alpha + i$. $CIP$ гурвалжинд мөн адил $\gamma = \beta + i$. $i$-г зайлуулбал

$$
\alpha + \gamma = 2\beta .
$$

Параксиал ойролцоололд $\alpha \approx h/u$, $\beta \approx h/R$, $\gamma \approx h/v$. $h$ хураагдана:

$$
\frac1u + \frac1v = \frac2R = \frac1f . \tag{6}
$$
:::

$h$ хураагдсан тул $O$-оос гарсан параксиал **бүх** туяа нэг $I$ цэгийг дайрна. Дүрс үүсэх нь энэ. Маш алс биетэд ($u \to \infty$) $v = R/2$: зэрэгцээ туяанууд **фокус** цэгт нийлэх ба $f = R/2$. Хүснэгтийн тэмдгийг хэрэглэвэл гаргалгаа $R < 0$ гүдгэр тольд ч хүчинтэй. Хавтгай толь нь $R \to \infty$: тэгвэл $v = -u$, толины ард биет урдаа байгаа шигээ зайд хуурмаг дүрс үүснэ.

:::derivation Толины өсгөлт
Биетийн өндөр $y$ байг. Түүний оройгоос толины $V$ орой руу туяа чиглүүлье. Тэнд нормаль нь тэнхлэг тул (2)-оор туяа тэгш хэмтэй ойно. Тэр $y'$ өндөртэй дүрсний оройг дайрна. Хоёр тэгш өнцөгт гурвалжин төсөөтэй бөгөөд дүрс тэнхлэгийн нөгөө талд байна:

$$
m = \frac{y'}{y} = -\frac{v}{u} . \tag{7}
$$
:::

$m > 0$ бол шулуун, $m < 0$ бол урвуу дүрс. $|m| > 1$ бол томорсон.

### Туяаны байгуулалт

Дүрсийг зургаар олохын тулд биетийн оройгоос дараах туяануудын аль нэг хоёрыг зур. Тэдгээр эсвэл тэдний буцаасан үргэлжлэл огтлолцох цэг нь оройн дүрс.

1. Тэнхлэгт зэрэгцээ туяа $F$ фокусыг дайрч ойно (гүдгэр тольд $F$-ээс гарсан мэт).
2. $F$-ийг дайрсан (эсвэл түүн рүү чиглэсэн) туяа тэнхлэгт зэрэгцээ ойно.
3. $C$-г дайрсан (эсвэл түүн рүү чиглэсэн) туяа нормалийн дагуу тусч, өөрийн замаараа буцна.
4. Орой руу чиглэсэн туяа тэнхлэгийн нөгөө талд ижил өнцгөөр ойно.

| Толь ба биетийн байрлал | Дүрс |
| --- | --- |
| хотгор, $u > 2f$ | бодит, урвуу, жижиг |
| хотгор, $u = 2f$ | бодит, урвуу, ижил хэмжээтэй |
| хотгор, $f < u < 2f$ | бодит, урвуу, том |
| хотгор, $u = f$ | хязгааргүйд |
| хотгор, $u < f$ | хуурмаг, шулуун, том |
| гүдгэр, дурын бодит биет | хуурмаг, шулуун, жижиг |

**Тоо.** $R = 40\ \text{cm}$ хотгор толины $f = 20\ \text{cm}$. $u = 30\ \text{cm}$ үед (6)-аас $v = 60\ \text{cm}$, $m = -2$. $9.0\ \text{m}$ зайтай машиныг харж буй $f = -1.0\ \text{m}$ гүдгэр машины толь $v = -0.90\ \text{m}$, $m = +0.10$ өгнө: жижиг, шулуун дүрс ба өргөн харах талбай.

**Ньютоны хэлбэр.** Зайг фокусаас хэмжье: $x = u - f$, $x' = v - f$. (6)-аас $uv = f(u+v)$ тул

$$
xx' = (u-f)(v-f) = uv - f(u+v) + f^2 = f^2 . \tag{8}
$$

Бодлогод фокусаас хэмжсэн зай өгөгдсөн бол энэ нь ихэвчлэн хамгийн хурдан зам. Нимгэн линзэд ч $x$, $x'$-ийг хоёр фокусаас хэмжвэл хүчинтэй. Мөн $x$, $x'$ үргэлж ижил тэмдэгтэй болохыг харуулна.

## Нимгэн линз

Линз хоёр хугалах гадаргуутай. Эхлээд нэг бөмбөлөг гадаргуу юу хийдгийг олоод, дараа нь хоёрыг нийлүүлнэ.

:::derivation Нэг бөмбөлөг гадаргуу дээрх хугарал
**Таамаглал.** Параксиал туяа; $n_1$ (ирэх тал) ба $n_2$ (гарах тал) орчныг заагласан $R$ радиустай бөмбөлөг хил.

$R > 0$ гэе: гадаргуу ирэх гэрэл рүү товойсон, $C$ төв нь гарах талд. Тэнхлэг дээрх $O$ биетээс гарсан туяа гадаргууг тэнхлэгээс $h$ өндөрт орших $P$-д хүрч, хугараад тэнхлэгийг $I$-д огтолно. $PO$, $PC$, $PI$-ийн тэнхлэгтэй үүсгэх өнцгийг $\alpha \approx h/u$, $\beta \approx h/R$, $\gamma \approx h/v$ гэе.

$CP$ нь $P$ дахь нормаль. $OPC$ гурвалжны гадаад өнцгийн дүрмээр тусах өнцөг $\theta_1 = \alpha + \beta$. $PCI$ гурвалжинд хугарах өнцөг $\theta_2 = \beta - \gamma$. Параксиал Снеллийн хууль $n_1\theta_1 = n_2\theta_2$ нь $n_1(\alpha + \beta) = n_2(\beta - \gamma)$ болно. $h$-д хуваавал

$$
\frac{n_1}{u} + \frac{n_2}{v} = \frac{n_2 - n_1}{R} . \tag{9}
$$
:::

**Шалгалт.** Хавтгай гадаргуу $R \to \infty$ тул $v = -(n_2/n_1)u$: $(n_2/n_1)u$ гүнд хуурмаг дүрс, өөрөөр хэлбэл (5) харагдах гүн.

:::derivation Линз урлагчийн тэгшитгэл
**Таамаглал.** $n_m$ илтгэгчтэй орчинд орших $n$ илтгэгчтэй нимгэн линз; гадаргуунуудын радиус $R_1$ (гэрэл эхэлж хүрэх) ба $R_2$. «Нимгэн» гэдэг нь зузаан нь $u$, $v$ болон радиусуудаас үл тоомсорлохуйц бага гэсэн үг.

**Эхний гадаргуу.** $n_m \to n$ гэж (9)-ийг хэрэглэвэл эхний гадаргуу дангаараа $v_1$-д дүрс үүсгэнэ:

$$
\frac{n_m}{u} + \frac{n}{v_1} = \frac{n - n_m}{R_1} .
$$

**Хоёр дахь гадаргуу.** Тэр дүрс хоёр дахь гадаргуугийн биет болно. $v_1 > 0$ бол дүрс хоёр дахь гадаргуугаас цааш, түүний гарах талд оршино: шил доторх туяанууд хэзээ ч хүрэхгүй цэг рүү нийлж байна. Иймд энэ нь хуурмаг биет, $u_2 = -v_1$ (линз зузаангүй). $n \to n_m$ гэж (9)-ийг хэрэглэвэл:

$$
-\frac{n}{v_1} + \frac{n_m}{v} = \frac{n_m - n}{R_2} .
$$

**Нэмнэ.** $v_1$-тэй гишүүд хураагдана. $n_m$-д хуваавал

$$
\frac1u + \frac1v = \left(\frac{n}{n_m} - 1\right)\left(\frac1{R_1} - \frac1{R_2}\right) \equiv \frac1f . \tag{10}
$$
:::

Ийнхүү нимгэн линз тольтой ижил тэгшитгэлийг дагана:

$$
\frac1u + \frac1v = \frac1f , \qquad m = -\frac vu , \tag{11}
$$

энд $f$-ийг (10) өгнө. Агаар дахь $n = 1.50$, $R_1 = -R_2 = 20\ \text{cm}$ хоёр талдаа гүдгэр линзэд $1/f = 0.50 \times 2/(20\ \text{cm})$, иймд $f = 20\ \text{cm}$. Нимгэн линзийн төвийг дайрсан туяа тэнд орон нутгийн нимгэн зэрэгцээ ялтсаар дамжих тул шулуун явна; иймээс өсгөлт тольтой ижил. Туяаны дүрэм: тэнхлэгт зэрэгцээ туяа гарах талын фокусыг дайрна; ирэх талын фокусыг дайрсан туяа зэрэгцээ гарна; төвийг дайрсан туяа шулуун явна. Цуглуулагч линз хотгор тольтой, сарниулагч линз гүдгэр тольтой ижил дүрсний хүснэгт өгнө.

:::check
Сарниулагч линз бодит дүрс үүсгэж чадах уу?
:::
:::answer
Бодит биетийнх биш: $f < 0$, $u > 0$ үед (11)-ээс $1/v = 1/f - 1/u < 0$. Харин **хуурмаг** биет буюу линзээс цааш орших цэг рүү аль хэдийн нийлж байгаа гэрлийнхийг чадна. Тэгвэл $u < 0$ ба $1/v = 1/|u| - 1/|f|$ нь $|u| < |f|$ үед эерэг. $f = -20\ \text{cm}$, $u = -10\ \text{cm}$ бол $v = +20\ \text{cm}$: линз багцыг сулхан нийлүүлэх боловч тэр бодит дүрс рүү нийлсээр байна. Хоёр линзтэй системд ийм зүйл тохиолддог.
:::

:::check
Усан дор линзийн фокусын зай яах вэ?
:::
:::answer
(10)-аас $1/f$ нь $n/n_m - 1$-д пропорционал. $n = 1.50$ шилэнд энэ үржигдэхүүн агаарт $0.50$, усанд $1.50/1.33 - 1 = 0.13$ тул $f$ ойролцоогоор 3.9 дахин уртасна: $20\ \text{cm}$ линз $78\ \text{cm}$ болно. Орчны илтгэгч линзийнхээс их бол тэмдэг солигдож гүдгэр линз сарниулна, усан доторх агаарын бөмбөлөг шиг. Усан дор бүдэг харагддаг нь ч үүнээс: эвэрлэг бүрхүүл хүчнийхээ ихэнхийг алдаж, усны шил түүний өмнө агаарыг сэргээдэг.
:::

**Наалдсан линзүүд.** Хоёр нимгэн линзийг нийлүүлье. Эхнийх нь $v_1$ дүрс хоёр дахьд $u_2 = -v_1$ хуурмаг биет болно. $1/u + 1/v_1 = 1/f_1$ ба $-1/v_1 + 1/v = 1/f_2$-ыг нэмбэл

$$
\frac1f = \frac1{f_1} + \frac1{f_2} . \tag{12}
$$

Диоптриор ($\text{m}^{-1}$) хэмжих оптик хүч $P = 1/f$ нэмэгдэнэ. $-2.0$ диоптрийн нүдний шил $f = -50\ \text{cm}$.

## Хослол ба багажууд

### Хоёр линзийг алхам алхмаар

Зайтай линзүүдэд (11)-ийг линз тус бүрт нэг удаа хэрэглэ. Эхний линзийн дүрс хоёр дахийн биет болно. Линзүүдийн хоорондох зай $s$ бол $u_2 = s - v_1$. Сөрөг $u_2$ нь хуурмаг биет: гэрэл 2-р линзэд нийлсээр хүрнэ. Нийт өсгөлт нь үржвэр $m = m_1 m_2$.

:::example 30 см зайтай хоёр линз
**Бодлого.** Биет 1-р линзийн ($f_1 = +10\ \text{cm}$) өмнө $12\ \text{cm}$ зайд байна. 2-р линз ($f_2 = +20\ \text{cm}$) 1-р линзээс цааш $30\ \text{cm}$-т байна. Эцсийн дүрсийг ол.

**1-р линз.** $1/v_1 = 1/10 - 1/12 = 1/60$, иймд $v_1 = 60\ \text{cm}$, $m_1 = -60/12 = -5$.

**2-р линзийн биет.** Эхний дүрс 1-р линзээс $60\ \text{cm}$, өөрөөр хэлбэл 2-р линзээс $30\ \text{cm}$ **цааш** үүсэх байсан. Гэрэл 2-р линзэд нийлсээр хүрнэ: $u_2 = 30 - 60 = -30\ \text{cm}$, хуурмаг биет.

**2-р линз.** $1/v_2 = 1/20 + 1/30 = 1/12$, иймд $v_2 = 12\ \text{cm}$, $m_2 = -12/(-30) = +0.4$.

**Хариу.** 2-р линзээс $12\ \text{cm}$ цааш бодит дүрс, $m = m_1m_2 = -2.0$: урвуу, хоёр дахин том.

**Шалгалт.** 2-р линз цуглуулагч тул нийлж буй гэрлийг эрт фокуслах ёстой: $30\ \text{cm}$ биш $12\ \text{cm}$-т. Харин $f_2 = -20\ \text{cm}$ бол $1/v_2 = -1/20 + 1/30 = -1/60$: 2-р линзийн өмнө $60\ \text{cm}$-т хуурмаг дүрс.
:::

### Нүд ба томруулдаг шил

Нүд бол торлог бүрхэвч хүртэлх зай нь тогтмол цуглуулагч систем; булчингууд фокусын зайг нь өөрчилнө (**аккомодац**). Хэвийн нүд хязгааргүйгээс **ойрын цэг** хүртэл тод хардаг; ойрын цэгийг уламжлал ёсоор $N = 25\ \text{cm}$ гэж авдаг. Юм хэр том харагдах нь түүний тулах өнцгөөс хамаарна. $y$ өндөртэй биет энгийн нүдэнд ойрын цэг дээр хамгийн том буюу $\theta_0 = y/N$ өнцгөөр харагдана.

:::derivation Томруулдаг шилний өнцгийн өсгөлт
**Таамаглал.** Бага өнцөг; нүд линзэд ойрхон.

Биетийг $f$ фокусын зайтай линзийн фокус дээр тавья. Дүрс хязгааргүйд үүсэх тул сул нүдээр харж болох ба $\theta = y/f$ өнцөг тулна. Өнцгийн өсгөлт

$$
M = \frac{\theta}{\theta_0} = \frac{N}{f} . \tag{13}
$$

Харин дүрсийг ойрын цэгт байрлуулбал $v = -N$ бөгөөд (11)-ээс $1/u = 1/f + 1/N$. Дүрс $\theta = y/u$ өнцөг тулах тул $M = 1 + N/f$, бага зэрэг их.
:::

$f = 5.0\ \text{cm}$ линз $M = 5$ (сул нүдээр) эсвэл $6$ өгнө. $f$-ийг их богиносгоход аберрац саад болох тул их өсгөлтөд хоёр шат хэрэгтэй.

### Микроскоп

Богино $f_o$ фокусын зайтай объектив бодит, томорсон дүрс үүсгэж, окуляр түүнийг томруулдаг шил шиг харуулна. Ньютоны (8) хэлбэрээр дүрс объективын фокусаас $\ell$ зайд (**хоолойн урт**) байг: $x' = \ell$, $x = f_o^2/\ell$. Шугаман өсгөлт нь

$$
m_o = -\frac vu = -\frac{f_o + x'}{f_o + f_o^2/x'} = -\frac{\ell}{f_o} .
$$

Окуляр өнцгийг $N/f_e$ дахин томруулах тул

$$
M = -\frac{\ell}{f_o}\,\frac{N}{f_e} . \tag{14}
$$

$f_o = 4.0\ \text{mm}$, $\ell = 160\ \text{mm}$, $f_e = 25\ \text{mm}$ үед $M = -40\times10 = -400$. Хасах тэмдэг дүрс урвуу гэсэн үг.

### Дуран

:::derivation Дурангийн өнцгийн өсгөлт
**Таамаглал.** Нимгэн линз, параксиал туяа, маш алс биет, хэвийн тохиргоо (эцсийн дүрс хязгааргүйд).

Одон орны дуран $f_o$ фокусын зайтай объектив ба $f_e$ фокусын зайтай окуляраас тогтох ба хоёулаа цуглуулагч, хоорондоо $f_o + f_e$ зайтай. Тэдний фокусууд давхцана.

Алс цэгийн гэрэл тэнхлэгтэй бага $\theta$ өнцөг үүсгэсэн зэрэгцээ туяагаар ирнэ. Объектив тэднийг фокусын хавтгайдаа цуглуулна. Түүний төвийг дайрсан туяа хазайхгүй тул дүрс цэг тэнхлэгээс доош

$$
y' = -f_o\tan\theta \approx -f_o\theta
$$

өндөрт байна. Энэ цэг окулярын фокусын хавтгайд ч оршино. Түүнээс гарсан туяанууд окуляраас зэрэгцээ, окулярын төвийг дайрсан хазайгаагүй туяаны чиглэлээр, $\theta' \approx y'/f_e$ өнцгөөр гарна. Иймд

$$
M = \frac{\theta'}{\theta} = -\frac{f_o}{f_e} . \tag{15}
$$
:::

Дүрс урвуу боловч одод хамаагүй. $f_o = 1.0\ \text{m}$, $f_e = 25\ \text{mm}$ үед $M = -40$. **Галилейн** дуран объективоос $f_o - |f_e|$ зайд сарниулагч окуляртай ($f_e < 0$). Тэгвэл (15) $M > 0$ өгнө: театрын дуран шиг шулуун дүрс. Окуляраас гарах багц объективоос $|f_e/f_o|$ дахин нарийн тул том объективын бүх гэрэл жижиг хүүхэн харааг нэвтэрч чадна. Том объектив мөн дүрсийг тодруулна, учир нь ялгагдах хамгийн бага өнцгийг дифракц хязгаарладаг; [Интерференц ба дифракц](#/notes/interference-and-diffraction)-ыг үз.

## Призм

$A$ оройн өнцөгтэй, $n$ илтгэгчтэй призм агаарт байна. Туяа эхний талд $i_1$ өнцгөөр тусч $r_1$ өнцгөөр хугарна, хоёр дахь талд $r_2$ өнцгөөр хүрч, $i_2$ өнцгөөр гарна. Хоёр талын нормалууд $180^\circ - A$ өнцгөөр огтлолцох тул дотор туяатай үүсгэх гурвалжнаас

$$
r_1 + r_2 = A .
$$

Туяа эхний талд $i_1 - r_1$, хоёр дахьд $i_2 - r_2$ өнцгөөр нэг чиглэлд эргэнэ. Нийт **хазайлт**:

$$
\delta = i_1 + i_2 - A . \tag{16}
$$

$r_2$ хязгаар өнцгөөс их бол туяа хоёр дахь талаар огт гарахгүй.

:::derivation Хамгийн бага хазайлт
**Таамаглал.** Монохромат гэрэл; туяа призмийн гол хавтгайд үлдэнэ.

$i_1$-ийг өөрчилж $\delta$-ийн минимумыг хайна. (16)-аас $d\delta/di_1 = 1 + di_2/di_1$ тул $di_2/di_1 = -1$ байх ёстой.

Хоёр талын Снеллийн хууль $\sin i_1 = n\sin r_1$, $\sin i_2 = n\sin r_2$-ыг $dr_2 = -dr_1$-тэй хамт дифференциалчилна:

$$
\cos i_1\,di_1 = n\cos r_1\,dr_1, \qquad \cos i_2\,di_2 = -n\cos r_2\,dr_1 .
$$

Хуваавал $di_2/di_1 = -(\cos i_1\cos r_2)/(\cos r_1\cos i_2)$. Үүнийг $-1$-тэй тэнцүүлбэл

$$
\frac{\cos^2 i_1}{\cos^2 r_1} = \frac{\cos^2 i_2}{\cos^2 r_2} .
$$

$s = \sin^2 i$ гэе. Тэгвэл $\cos^2 r = 1 - s/n^2$ ба тал бүр $g(s) = (1-s)/(1-s/n^2)$ хэлбэртэй. Түүний уламжлалын тэмдэг $1/n^2 - 1 < 0$-тэй ижил тул $g$ нэг утгатай бөгөөд $i_1 = i_2$. Туяа **тэгш хэмтэй** дамжина: $r_1 = r_2 = A/2$, $\delta_{\min} = 2i_1 - A$. Эхний тал дээрх Снеллийн хуулиас

$$
n = \frac{\sin\big((A + \delta_{\min})/2\big)}{\sin(A/2)} . \tag{17}
$$
:::

(17) бол $n$-ийг хэмжих стандарт арга: спектрийн шугам хөдлөхөө болих хүртэл призмийг эргүүлж $\delta_{\min}$-ийг уншина. $A = 60^\circ$, $n = 1.52$ үед $\sin i_1 = 0.76$, $i_1 = 49.5^\circ$, $\delta_{\min} = 38.9^\circ$. Бүх өнцөг бага нимгэн призмд (17) нь тусах өнцгөөс үл хамаарах $\delta \approx (n-1)A$ болно.

**Дисперс.** Шилний илтгэгч долгионы уртаас хамаарах ба нил ягаанд улаанаас их. Улаанд $n \approx 1.51$, нил ягаанд $1.53$ илтгэгчтэй $60^\circ$ титэм шилэн призмд (17) $38.1^\circ$ ба $39.8^\circ$ хамгийн бага хазайлт өгнө: цагаан гэрэл ойролцоогоор $1.8^\circ$ өнцөгт спектр болж дэлгэгдэнэ. Линзэд ижил үзэгдэл өнгө бүрт арай өөр фокусын зай өгөх ба үүнийг **хроматик аберрац** гэнэ; ахроматик линз хоёр өнгөнд нөлөө нь устахаар хоёр төрлийн шилийг хослуулдаг.

:::summary
- Ферма: гэрэл хугацаа нь стационар замаар явна. Ойлт $\theta_r = \theta_i$; хугарал $\boxed{n_1\sin\theta_1 = n_2\sin\theta_2}$; хязгаар өнцөг $\sin\theta_c = n_2/n_1$; харагдах гүн $h' = h\,n_2/n_1$.
- «Бодит нь эерэг» дүрэм, бүх элементэд: $\boxed{\dfrac1u + \dfrac1v = \dfrac1f}$, $m = -v/u$, Ньютон $xx' = f^2$.
- Толь $f = R/2$. Нэг гадаргуу $\dfrac{n_1}{u} + \dfrac{n_2}{v} = \dfrac{n_2 - n_1}{R}$. Линз урлагч $\boxed{\dfrac1f = \left(\dfrac{n}{n_m} - 1\right)\left(\dfrac1{R_1} - \dfrac1{R_2}\right)}$; наалдсан линз $1/f = 1/f_1 + 1/f_2$.
- Томруулдаг шил $M = N/f$; микроскоп $M = -(\ell/f_o)(N/f_e)$; дуран $\boxed{M = -f_o/f_e}$.
- Призм: $\delta = i_1 + i_2 - A$; зам тэгш хэмтэй үед хамгийн бага хазайлт, $\boxed{n = \dfrac{\sin\big((A + \delta_{\min})/2\big)}{\sin(A/2)}}$.
:::

## Нэмж унших
- Resnick, Halliday, Krane, *Physics*, Volume 2, 5th edition, chapter 39 (ойлт ба хугарал, бүрэн дотоод ойлт, Ферма зарчим).
- Resnick, Halliday, Krane, *Physics*, Volume 2, 5th edition, chapter 40 (бөмбөлөг толь, хугалах гадаргуу, нимгэн линз, оптик багаж).

<!-- figures: 1) reflection path A-P-B with the image point B'; 2) lifeguard / Snell's law geometry; 3) apparent depth construction; 4) Snell's window seen from below with the 97 degree cone; 5) sign-convention sketch for a mirror and a lens; 6) concave mirror with angles alpha, beta, gamma; 7) ray diagrams for concave and convex mirrors; 8) one refracting surface with alpha, beta, gamma; 9) two-lens example with the virtual object for lens 2; 10) magnifier, microscope and Keplerian telescope ray diagrams; 11) prism with i1, r1, r2, i2, A and delta, and a dispersed spectrum -->
<!-- omitted: thick lenses and principal planes; aberrations beyond a mention; the eye's defects in detail; mirages worked out; cameras. Sections 4-6, the summary, the reading list and the whole Mongolian text were completed in Claude Code from the brief, without the project's books: check the chapter numbers in the reading list. -->
