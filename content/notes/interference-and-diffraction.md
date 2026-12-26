---
topic: optics
order: 61
sim: interference
summary_en: Predict interference and diffraction patterns from path differences and phasors, from Young's slits and thin films to gratings and the resolving limit of a telescope.
summary_mn: Замын ялгавар ба фазорын аргаар Юнгийн ангархай, нимгэн хальснаас эхлээд дифракцийн тор, дурангийн ялгах чадварын хязгаар хүртэлх интерференц, дифракцийн дүр зургийг урьдчилан тооцоолно.
---

<!-- en -->
# Interference and diffraction

[Geometric optics](#/notes/geometric-optics) treats light as rays. That fails when light meets slits, films or apertures where tiny path differences matter. Here we treat light as a wave and learn to add waves with their phases. Almost every olympiad problem on this topic reduces to two steps: find the path difference, then add the amplitudes.

## Light as a wave

Light is an electromagnetic wave. At a fixed point its electric field oscillates in time. We treat the field as a single number $E$. This assumes the waves we add have the same polarization (the same direction of $\vec E$), which is a good approximation when they travel in nearly the same direction.

The **superposition principle** says that the total field is the sum of the fields that each wave would produce alone:

$$
E = E_1 + E_2.
$$

It holds in vacuum and in ordinary transparent materials. It fails only at very high intensities, where the material responds nonlinearly.

### Phase and path difference

Take two sources that oscillate in phase with the same frequency. A wave that travels a distance $r$ arrives with the field $E_0\sin(\omega t - 2\pi r/\lambda)$. One extra wavelength of travel delays the phase by one full cycle, $2\pi$. So if the two paths differ by $\Delta = r_2 - r_1$, the phase difference is

$$
\Delta\varphi = \frac{2\pi\Delta}{\lambda}. \tag{1}
$$

Inside a material of refractive index $n$ light is slower, $v = c/n$. The frequency stays the same, so the wavelength shrinks to $\lambda_n = \lambda/n$, where $\lambda$ is the vacuum wavelength. A path of length $\ell$ in the material then contains the same number of waves as a path $n\ell$ in vacuum. We call $n\ell$ the **optical path length**. In (1) we always use optical path differences together with the vacuum wavelength.

### Adding two waves

The eye and every light detector are far too slow to follow the field, which oscillates about $5\times10^{14}$ times per second. They measure the **intensity** $I$, the average power per unit area. For a wave, intensity is proportional to the square of the amplitude.

A **phasor** is an arrow whose length is the amplitude and whose angle is the phase. The whole set of arrows rotates with angular frequency $\omega$, and each field is the vertical projection of its arrow. Projections add like vectors, so we can add waves by placing arrows head to tail.

:::derivation Intensity of two superposed waves
We assume two waves of the same frequency and polarization, with amplitudes $E_1$, $E_2$ and a constant phase difference $\Delta\varphi$.

Place the second phasor at the tip of the first, turned by $\Delta\varphi$ relative to it. The resultant $E_R$ closes the triangle. The interior angle of the triangle opposite to $E_R$ is $\pi - \Delta\varphi$. The cosine rule gives

$$
E_R^2 = E_1^2 + E_2^2 + 2E_1E_2\cos\Delta\varphi. \tag{2}
$$

Since $I \propto E^2$ with the same constant for all three waves,

$$
I = I_1 + I_2 + 2\sqrt{I_1I_2}\,\cos\Delta\varphi. \tag{3}
$$
:::

The last term is the **interference term**. Check the limits for $I_1 = I_2 = I_0$. In phase ($\Delta\varphi = 0, 2\pi, \dots$) we get $I = 4I_0$: **constructive** interference. In antiphase ($\Delta\varphi = \pi, 3\pi, \dots$) we get $I = 0$: **destructive** interference. Energy is not destroyed. It is moved from the dark places to the bright places, and the average over all phases is $2I_0$.

### Coherence

Equation (3) needs $\Delta\varphi$ to stay constant while we measure. Sources with this property are **coherent**. An ordinary lamp contains an enormous number of atoms that emit short, independent wave trains. The phase of the light jumps randomly, typically within a time of $10^{-8}$ s or much less. The average of $\cos\Delta\varphi$ over many jumps is zero, and (3) becomes $I = I_1 + I_2$.

The standard trick is to split light from **one** source into two parts, using two slits or two reflecting surfaces. Both parts then suffer the same random jumps, and the difference of their phases stays fixed. This works only if the path difference is shorter than the length of one wave train, the **coherence length**. A rough estimate (taken from wave-packet theory, which needs Fourier analysis) is $\ell_c \approx \lambda^2/\Delta\lambda$, where $\Delta\lambda$ is the spread of wavelengths. For white light, with $\lambda \approx 550$ nm and $\Delta\lambda \approx 300$ nm, $\ell_c \approx 1\ \mu\text{m}$. For a laser it can be many metres.

:::check
Why can't two light bulbs make a stable interference pattern?
:::
:::answer
The atoms in the two bulbs emit independently. The phase difference between the two beams changes randomly many millions of times per second. A pattern exists at each instant, but it moves around far faster than the eye can follow. The average of $\cos\Delta\varphi$ is zero, so we see only $I_1 + I_2$.
:::

## Young's double slit

Monochromatic light falls on a screen with two narrow parallel slits a distance $d$ apart. The slits act as two coherent sources, in phase if the light arrives head-on. We watch the pattern on a screen at distance $L$.

Assumptions: each slit is much narrower than $\lambda$, or at least narrow enough that it spreads light evenly over the region we study; $L \gg d$; both slits send the same amplitude.

:::derivation Path difference, fringe positions and spacing
Let the point P on the screen be seen at angle $\theta$ from the central axis. Because $L \gg d$, the two rays from the slits to P are almost parallel. Drop a perpendicular from one slit onto the other ray. The extra length of the longer ray is the side of a small right triangle with hypotenuse $d$:

$$
\Delta = d\sin\theta. \tag{4}
$$

The parallel-ray approximation neglects terms of order $d^2/L$. It is good when $d^2/L \ll \lambda$. A lens placed after the slits, with the screen in its focal plane, makes (4) exact for a given direction.

Bright fringes need $\Delta\varphi = 2\pi m$, and dark fringes need $\Delta\varphi = 2\pi(m + \tfrac12)$. With (1):

$$
d\sin\theta = m\lambda \ \text{(bright)}, \qquad d\sin\theta = \left(m+\tfrac12\right)\lambda \ \text{(dark)}, \tag{5}
$$

where $m = 0, \pm1, \pm2, \dots$ is the **order**. The height of P is $y = L\tan\theta$. For small angles $\sin\theta \approx \tan\theta \approx y/L$, so the bright fringes are at $y_m = m\lambda L/d$. The spacing between neighbours is

$$
\Delta y = \frac{\lambda L}{d}. \tag{6}
$$
:::

Dimensions check: $\lambda L/d$ is a length. Closer slits give wider fringes. Red light gives wider fringes than blue. With white light the central fringe is white, because $\Delta = 0$ suits every wavelength, and the others are coloured. For $\lambda = 633$ nm, $d = 0.25$ mm and $L = 2.0$ m, equation (6) gives $\Delta y = 5.1$ mm. A wavelength of less than a micrometre has become visible to the naked eye.

:::derivation Double-slit intensity with phasors
Each slit alone gives intensity $I_0$ and amplitude $E_0$ at P. We have two phasors of equal length $E_0$ with angle $\phi = 2\pi d\sin\theta/\lambda$ between them.

The two arrows and their sum form an isosceles triangle. Each base angle is $\phi/2$. Projecting both arrows onto the resultant gives

$$
E_R = 2E_0\cos\frac{\phi}{2}.
$$

Squaring and using $I \propto E^2$:

$$
I = 4I_0\cos^2\left(\frac{\pi d\sin\theta}{\lambda}\right). \tag{7}
$$
:::

Maxima occur where the argument is $m\pi$, which reproduces (5). The result also agrees with (3), since $2I_0(1+\cos\phi) = 4I_0\cos^2(\phi/2)$. All maxima are equally bright here only because we took very narrow slits. Finite slit width adds an envelope, which we find in the section on single-slit diffraction.

### A thin plate over one slit

Cover the upper slit with a transparent plate of thickness $t$ and index $n$.

:::derivation Fringe shift caused by a plate
We assume nearly normal passage through the plate and neglect reflections. Over the distance $t$ the covered ray now has optical length $nt$ instead of $t$. Its path has grown by $(n-1)t$.

The lower ray is longer geometrically by $d\sin\theta$ for points above the axis. The optical path difference, lower minus upper, is

$$
\Delta = d\sin\theta - (n-1)t.
$$

The central (zero-order) fringe is where $\Delta = 0$:

$$
d\sin\theta_0 = (n-1)t, \qquad y_0 \approx \frac{(n-1)tL}{d}. \tag{8}
$$

The number of fringe spacings by which the pattern moves is

$$
N = \frac{y_0}{\Delta y} = \frac{(n-1)t}{\lambda}. \tag{9}
$$
:::

The whole pattern moves **towards the covered slit**, without changing its spacing. A quick way to remember this: the central fringe needs equal optical paths, so it moves to where the geometric path from the covered slit is shorter.

:::example Measuring a plate with fringes
In the setup above ($\lambda = 633$ nm, $d = 0.25$ mm, $L = 2.0$ m) a plate with $n = 1.50$ and $t = 12\ \mu\text{m}$ covers one slit. Find the shift.

From (9), $N = 0.50 \times 12000/633 = 9.5$ fringes. From (8), $y_0 = 0.50 \times 12\times10^{-6} \times 2.0/(0.25\times10^{-3}) = 0.048$ m, or 4.8 cm. Reversed, this measures $t$ or $n$. In practice one uses white light to find which fringe is the zero-order one, because monochromatic fringes all look alike.
:::

:::check
What happens to the double-slit pattern if the whole apparatus is put under water ($n = 1.33$)?
:::
:::answer
The wavelength between slits and screen becomes $\lambda/n$. The angles of the maxima obey $d\sin\theta = m\lambda/n$, so the pattern shrinks. The spacing becomes $\lambda L/(nd)$. In our example it falls from 5.1 mm to 3.8 mm. The colour seen by an eye does not change, because the frequency is unchanged.
:::
## Thin films

Light hitting a thin transparent film reflects partly from the front surface and partly from the back surface. The two reflected waves come from the same incoming wave, so they are coherent if the film is thin compared with the coherence length.

### Phase change on reflection

Besides the path difference, reflection itself can shift the phase. The rule, for near-normal incidence on transparent materials, is:

- reflection from a medium of **higher** index: phase change of $\pi$ (the same as an extra half wavelength);
- reflection from a medium of **lower** index: no phase change;
- transmission: no phase change.

This rule is taken from Halliday, Resnick and Krane, chapter 41. It is not derived here because it follows from the boundary conditions of Maxwell's equations. A familiar analogy is a pulse on a light string reflecting from a junction with a heavy string: it comes back upside down.

Assumptions: the surfaces are smooth and almost parallel, the film does not absorb, and reflection is weak, so only the first two reflected waves matter.

:::derivation Conditions for bright and dark reflection
A ray in air strikes a film of index $n$ and thickness $t$ at incidence angle $\theta_i$. Inside the film it travels at angle $\theta_t$, with $\sin\theta_i = n\sin\theta_t$.

Ray 1 reflects at the top point A. Ray 2 enters at A, reflects at B on the bottom and leaves at C on the top. Draw a perpendicular from C to ray 1, meeting it at D. After CD both rays travel equal paths.

Ray 2 has optical length $n(AB + BC) = 2nt/\cos\theta_t$. Ray 1 has length $AD = AC\sin\theta_i$, with $AC = 2t\tan\theta_t$. So $AD = 2nt\sin^2\theta_t/\cos\theta_t$. Subtracting,

$$
\Delta = \frac{2nt}{\cos\theta_t}\left(1 - \sin^2\theta_t\right) = 2nt\cos\theta_t. \tag{10}
$$

At normal incidence $\Delta = 2nt$. Now add the reflection phases. If **exactly one** of the two reflections has a $\pi$ change, the half-wave swaps bright and dark:

$$
2nt\cos\theta_t = \left(m+\tfrac12\right)\lambda \ \text{(bright)}, \qquad 2nt\cos\theta_t = m\lambda \ \text{(dark)}. \tag{11}
$$

If **neither or both** reflections have a $\pi$ change, the changes cancel:

$$
2nt\cos\theta_t = m\lambda \ \text{(bright)}, \qquad 2nt\cos\theta_t = \left(m+\tfrac12\right)\lambda \ \text{(dark)}. \tag{12}
$$

Here $\lambda$ is the vacuum wavelength and $m = 0, 1, 2, \dots$
:::

| Situation | Flips | Very thin film looks |
| --- | --- | --- |
| Soap film in air | one (top) | dark |
| Air gap between two pieces of glass | one (bottom) | dark |
| Oil ($n = 1.20$) on water ($n = 1.33$) | two | bright |
| Coating with index between air and glass | two | bright |

:::pitfall Forgetting the half-wave
Do not memorise "bright means $2nt = m\lambda$". First check each surface separately: is the light reflecting from a denser medium? Count the flips. Then choose (11) or (12). Also remember to put $n$ of the **film** into $2nt$, not the index of the glass below it.
:::

### Soap films

A soap film ($n = 1.33$) in air has one flip. Take $t = 250$ nm, so $2nt = 665$ nm. Bright reflection needs $\lambda = 665/(m+\tfrac12)$ nm, which gives 1330, 443 and 266 nm. Only 443 nm is visible, so the film looks blue. Dark reflection needs $\lambda = 665/m$, so red light of 665 nm is missing. A different thickness or viewing angle selects a different colour.

:::check
Why are soap films coloured, and why do they turn black just before bursting?
:::
:::answer
White light contains many wavelengths. For a given $2nt\cos\theta_t$ some are enhanced and some cancelled, so the reflected light is coloured. Gravity drains the film, so the top gets thinnest. When $t \ll \lambda$ the path difference is negligible and only the single $\pi$ flip remains. The two reflections cancel for **all** wavelengths, so that region looks black. It is about to break.
:::

Why do we see no colours in a window pane? Its thickness is millimetres, far more than the coherence length of daylight. The orders also crowd together so closely that all colours mix back to white.

### Anti-reflection coating

A lens is coated with a film whose index $n_c$ lies between that of air and of glass. Both reflections then have a flip, and (12) applies. The thinnest film with a dark reflection has $2n_ct = \lambda/2$:

$$
t = \frac{\lambda}{4n_c}. \tag{13}
$$

The optical thickness $n_ct$ is a quarter wavelength. Complete cancellation also needs equal amplitudes. The amplitude reflection coefficient at normal incidence, $r = (n_1 - n_2)/(n_1 + n_2)$, is taken from electromagnetic theory. Setting its magnitude equal at the two surfaces gives $n_c = \sqrt{n_g}$ for glass of index $n_g$ in air. The reflected light is not lost: it goes into the transmitted beam.

:::example Anti-reflection coating for glass
Coat glass ($n_g = 1.52$) with magnesium fluoride ($n_c = 1.38$) for $\lambda = 550$ nm, in the middle of the visible range.

**Thickness.** From (13), $t = 550/(4\times1.38) = 99.6$ nm, about 100 nm.

**Bare glass.** The reflected fraction of intensity is $r^2 = (0.52/2.52)^2 = 0.043$, or 4.3%.

**Coated glass.** The two amplitudes have sizes $r_1 = 0.38/2.38 = 0.160$ and $r_2 = 0.14/2.90 = 0.048$. At 550 nm they are in antiphase, so $R \approx (r_1 - r_2)^2 = 0.012$, or 1.2%.

The cancellation is incomplete because $1.38$ is larger than the ideal $\sqrt{1.52} = 1.23$. Away from 550 nm it is weaker: at 450 nm a similar sum with (2) gives about 1.6%. This is why coated lenses often look purple: red and violet are reflected more than green. A camera with ten air–glass surfaces gains a great deal from such coatings.
:::

### Newton's rings

A convex lens of large radius $R$ rests on a flat glass plate. The air gap grows outward from the contact point. Viewed in reflected light we see circular rings, each marking one gap thickness.

:::derivation Radius of Newton's rings
At distance $r$ from the contact point, the sphere has risen by $t = R - \sqrt{R^2 - r^2}$. We use the small-parameter expansion $r \ll R$:

$$
t = R - R\left(1 - \frac{r^2}{R^2}\right)^{1/2} \approx \frac{r^2}{2R}.
$$

The gap is air, with one flip at the lower surface, so (11) applies with $n = 1$ and normal incidence. Dark rings have $2t = m\lambda$, which gives $r^2/R = m\lambda$:

$$
r_m = \sqrt{m\lambda R} \ \text{(dark)}. \tag{14}
$$

Bright rings have $2t = (m+\tfrac12)\lambda$:

$$
r_m = \sqrt{\left(m+\tfrac12\right)\lambda R} \ \text{(bright)}. \tag{15}
$$
:::

The centre is dark, a direct sign of the phase flip. The rings crowd together outward because $r \propto \sqrt m$: the gap gets steeper. For $R = 2.0$ m and $\lambda = 589$ nm the first dark ring has $r = 1.1$ mm and the tenth $r = 3.4$ mm. With water in the gap, replace $\lambda$ by $\lambda/1.33$, and the rings shrink. Opticians use such rings to test whether a surface is truly spherical.

## Single-slit diffraction

A wave passing through a slit of width $a$ spreads out. By the Huygens principle, every point of the opening acts as a source of secondary waves, and the field far away is their sum. We assume a plane wave at normal incidence and a distant screen (**Fraunhofer** diffraction). The treatment fails close to the slit, and for slits comparable to $\lambda$, where the full electromagnetic theory is needed.

:::derivation Minima by pairing zones
Look in the direction $\theta$. Split the slit into two halves. Pair each point in the upper half with the point $a/2$ below it. Their path difference is $(a/2)\sin\theta$. If this equals $\lambda/2$, every pair cancels, so the whole slit gives zero. This happens at $a\sin\theta = \lambda$.

Now split the slit into $2m$ equal zones and pair points in neighbouring zones, a distance $a/(2m)$ apart. They cancel when $(a/2m)\sin\theta = \lambda/2$. So the minima are at

$$
a\sin\theta = m\lambda, \qquad m = \pm1, \pm2, \dots \tag{16}
$$

The value $m = 0$ is excluded: straight ahead all waves are in phase, giving the central maximum.
:::

Notice the trap: $a\sin\theta = m\lambda$ gives **minima** for one slit, while $d\sin\theta = m\lambda$ gives **maxima** for two slits.

:::derivation Single-slit intensity with a phasor arc
Divide the slit into $N$ very thin strips. Each gives a phasor of the same length, and neighbours differ in phase by the same small angle. Head to tail they form part of a polygon. As $N \to \infty$ it becomes a circular arc.

The arc length $E_m$ is the sum of all the lengths. It is the amplitude at $\theta = 0$, where the arc is a straight line. The phase difference between the two edges of the slit is $\alpha = 2\pi a\sin\theta/\lambda$. The direction of the arc turns by this angle, so the arc subtends the angle $\alpha$ at its centre. Define

$$
\beta = \frac{\alpha}{2} = \frac{\pi a\sin\theta}{\lambda}.
$$

The radius of the arc is $\rho = E_m/(2\beta)$. The resultant amplitude is the chord:

$$
E_R = 2\rho\sin\beta = E_m\frac{\sin\beta}{\beta}.
$$

Hence

$$
I = I_m\left(\frac{\sin\beta}{\beta}\right)^2. \tag{17}
$$
:::

The function $\sin\beta/\beta$ is called $\text{sinc}\,\beta$. As $\beta \to 0$ it tends to 1. Zeros occur at $\beta = m\pi$, in agreement with (16): the arc closes into $m$ full circles. The side maxima are near, but not exactly at, $\beta = (m+\tfrac12)\pi$. Differentiating (17) gives the condition $\tan\beta = \beta$. The first two side maxima have only 4.7% and 1.6% of $I_m$.

### Width of the central maximum

The central maximum lies between the first minima, $\sin\theta = \pm\lambda/a$. For small angles its width on the screen is

$$
w = \frac{2\lambda L}{a}. \tag{18}
$$

The narrower the slit, the wider the pattern. This is the opposite of what rays predict. For $a = 0.10$ mm, $\lambda = 633$ nm and $L = 2.0$ m, $w = 2.5$ cm, which is 250 times the slit width. If $a \gg \lambda$ the spreading angle is tiny, and ray optics works again.

### Two slits of finite width

Real double slits have width $a$ and separation $d$. Each slit sends the amplitude described by (17), and the two then interfere as in (7):

$$
I = 4I_0\cos^2\left(\frac{\pi d\sin\theta}{\lambda}\right)\left(\frac{\sin\beta}{\beta}\right)^2. \tag{19}
$$

The fine fringes sit under a broad single-slit envelope. If $d/a$ is a whole number $k$, the orders $k, 2k, \dots$ fall on envelope zeros and are **missing**. Olympiad problems use this to find $a$ from a photograph.

## Gratings and resolution

A **diffraction grating** has $N$ equally spaced narrow slits with spacing $d$. All neighbouring paths differ by $d\sin\theta$. When this is a whole number of wavelengths, all $N$ waves are in phase:

$$
d\sin\theta = m\lambda. \tag{20}
$$

These are the **principal maxima**. The positions are the same as for two slits. What changes is their sharpness.

:::derivation Intensity of N slits with a phasor polygon
We have $N$ phasors of length $E_0$, each turned by $\delta = 2\pi d\sin\theta/\lambda$ from the previous one. They are equal chords of a circle of radius $\rho$. Each chord subtends the angle $\delta$, so $E_0 = 2\rho\sin(\delta/2)$. The resultant is the chord that subtends $N\delta$, so $E_R = 2\rho\sin(N\delta/2)$. Eliminating $\rho$ and squaring:

$$
I = I_0\frac{\sin^2(N\delta/2)}{\sin^2(\delta/2)}. \tag{21}
$$
:::

For $N = 2$ this reduces to (7). As $\delta \to 2\pi m$ the ratio tends to $N^2$, so the peaks have height $N^2I_0$. The first zero beside a peak occurs when the polygon closes, that is when $\delta$ has changed by $2\pi/N$. Differentiating $\delta$ gives $\Delta\delta = 2\pi d\cos\theta\,\Delta\theta/\lambda$. So the angular half-width of a peak is

$$
\Delta\theta = \frac{\lambda}{Nd\cos\theta}. \tag{22}
$$

Peaks grow as $N^2$ and narrow as $1/N$, so the energy in each grows as $N$, as it must with $N$ slits. Between two principal maxima there are $N-2$ very weak secondary maxima.

### Resolving power

A grating separates wavelengths. Can it separate $\lambda$ from $\lambda + \Delta\lambda$? **Rayleigh's criterion** says two lines are just resolved when the maximum of one falls on the first minimum of the other.

:::derivation Resolving power of a grating
We assume equal intensities, a plane incident wave and that all $N$ slits are illuminated.

The maximum of order $m$ for the wavelength $\lambda + \Delta\lambda$ is at

$$
d\sin\theta = m(\lambda + \Delta\lambda).
$$

The first minimum of $\lambda$ beyond its order-$m$ maximum is where the path difference between neighbours has grown by $\lambda/N$:

$$
d\sin\theta = m\lambda + \frac{\lambda}{N}.
$$

Setting the two equal gives $m\Delta\lambda = \lambda/N$, so

$$
R = \frac{\lambda}{\Delta\lambda} = mN. \tag{23}
$$
:::

Resolution depends on the order and on the **total number** of illuminated slits, not on $d$ alone. Another view: $mN\lambda$ is the path difference between the first and last slits. A larger path difference lets us tell closer wavelengths apart.

The sodium lines at 589.0 nm and 589.6 nm need $R \approx 980$. A grating with 600 lines per mm, illuminated over 25 mm, has $N = 15000$, so $R = 15000$ in first order and $\Delta\lambda = 0.039$ nm. Its first-order angle is $20.7^\circ$. Since $d/\lambda = 2.8$, only orders up to $m = 2$ exist.

### Circular apertures

A lens or mirror of diameter $D$ is a circular opening. A point source images not to a point but to a bright disk (the **Airy disk**) with faint rings. The first dark ring is at

$$
\sin\theta = 1.22\frac{\lambda}{D}.
$$

This result is taken from Halliday, Resnick and Krane, chapter 42. We do not derive it because summing waves over a circle needs Bessel functions. The factor 1.22 replaces the 1 of a slit. By Rayleigh's criterion, two point sources are just resolved when their angular separation is

$$
\theta_R \approx 1.22\frac{\lambda}{D}. \tag{24}
$$

The angle is in radians. Magnification cannot beat this limit: it only enlarges the blur. A larger aperture or a shorter wavelength is needed. The criterion is a convention. For two equal slit-like images it leaves a dip in the middle of about 81% of the peak height.

:::example Can a 10 cm telescope split a binary star?
Two stars are 1 arcsecond apart. Take $D = 0.10$ m and $\lambda = 550$ nm.

From (24), $\theta_R = 1.22\times550\times10^{-9}/0.10 = 6.7\times10^{-6}$ rad. One arcsecond is $\pi/(180\times3600) = 4.85\times10^{-6}$ rad. So $\theta_R = 1.38''$, which is larger than the separation. **No**: by Rayleigh's criterion the pair is not resolved. It may look slightly elongated.

The diameter needed is $D = 1.22\lambda/\theta = 0.14$ m. At 400 nm the 10 cm telescope would be right at the limit, $1.01''$. On the ground, air turbulence often blurs images by about an arcsecond or more, so even a larger telescope needs a calm night.

For comparison, an eye pupil of 5 mm has $\theta_R \approx 28''$.
:::

:::summary
- Phase from path: $\Delta\varphi = 2\pi\Delta/\lambda$, with $\Delta$ the optical path difference.
- Two waves: $I = I_1 + I_2 + 2\sqrt{I_1I_2}\cos\Delta\varphi$.
- Double slit: $I = 4I_0\cos^2(\pi d\sin\theta/\lambda)$, $\Delta y = \lambda L/d$.
- Plate over a slit: shift of $(n-1)t/\lambda$ fringes towards that slit.
- Thin film: $\Delta = 2nt\cos\theta_t$, then count the $\pi$ flips. Quarter-wave coating: $t = \lambda/(4n_c)$.
- Newton's dark rings: $r_m = \sqrt{m\lambda R}$.
- Single slit: minima $a\sin\theta = m\lambda$; $I = I_m(\sin\beta/\beta)^2$.
- Grating: $d\sin\theta = m\lambda$, $R = mN$.
- Circular aperture: $\theta_R \approx 1.22\lambda/D$.
:::

## Further reading

- Resnick, Halliday, Krane, *Physics*, Vol. 1, chapter 18 (waves, superposition, interference, intensity).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 41 (double slit, coherence, phasors, thin films, Newton's rings).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 42 (single-slit and circular-aperture diffraction).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, chapter 43 (multiple slits, gratings, resolving power).
<!-- mn -->
# Интерференц ба дифракц

[Геометр оптик](#/notes/geometric-optics) гэрлийг туяа гэж үздэг. Гэрэл ангархай, нимгэн хальс, нүхтэй тулгарч, замын өчүүхэн ялгавар чухал болоход энэ загвар хүчингүй болно. Энд бид гэрлийг долгион гэж үзэж, долгионуудыг фазтай нь нэмж сурна. Энэ сэдвийн олимпиадын бараг бүх бодлого хоёр алхамд хуваагддаг: замын ялгаврыг олох, дараа нь далайцуудыг нэмэх.

## Гэрэл долгион болох нь

Гэрэл бол цахилгаан соронзон долгион. Тогтсон цэг дээр түүний цахилгаан орон хугацаанаас хамаарч хэлбэлзэнэ. Бид оронг ганц тоо $E$-ээр илэрхийлнэ. Энэ нь нэмж буй долгионууд ижил туйлшралтай ($\vec E$ ижил чиглэлтэй) гэсэн таамаглал бөгөөд долгионууд бараг нэг чиглэлд тарж байвал сайн биелнэ.

**Суперпозицийн зарчим** (superposition principle): нийлбэр орон нь долгион тус бүрийн дангаараа үүсгэх орнуудын нийлбэртэй тэнцүү.

$$
E = E_1 + E_2.
$$

Энэ зарчим вакуум болон энгийн тунгалаг орчинд биелнэ. Зөвхөн маш их эрчимтэй үед, орчны хариу үйлдэл шугаман бус болоход зөрчигдөнө.

### Фаз ба замын ялгавар

Ижил давтамжтай, нэг фазад хэлбэлзэх хоёр үүсгүүр авъя. $r$ зайг туулсан долгион $E_0\sin(\omega t - 2\pi r/\lambda)$ оронтойгоор ирнэ. Нэг долгионы урт илүү явахад фаз бүтэн нэг үеэр, өөрөөр хэлбэл $2\pi$-ээр хоцорно. Тиймээс замын ялгавар (path difference) $\Delta = r_2 - r_1$ бол фазын зөрүү (phase difference) нь

$$
\Delta\varphi = \frac{2\pi\Delta}{\lambda}. \tag{1}
$$

$n$ хугарлын илтгэгчтэй орчинд гэрэл удааширна, $v = c/n$. Давтамж өөрчлөгдөхгүй тул долгионы урт $\lambda_n = \lambda/n$ болж богиносно; энд $\lambda$ нь вакуум дахь долгионы урт. Орчин дахь $\ell$ урттай замд вакуум дахь $n\ell$ урттай замтай ижил тооны долгион багтана. $n\ell$-ийг **оптик замын урт** (optical path length) гэнэ. (1)-д үргэлж оптик замын ялгаврыг вакуум дахь долгионы урттай хамт хэрэглэнэ.

### Хоёр долгионыг нэмэх

Гэрлийн орон секундэд ойролцоогоор $5\times10^{14}$ удаа хэлбэлздэг тул нүд болон ямар ч гэрэл мэдрэгч түүнийг дагаж чадахгүй. Тэд **эрчим** (intensity) $I$, өөрөөр хэлбэл нэгж талбайд ногдох дундаж чадлыг хэмжинэ. Долгионы эрчим далайцын квадратад пропорционал.

**Фазор** (phasor) гэдэг нь урт нь далайцтай, өнцөг нь фазтай тэнцүү сум юм. Бүх сум $\omega$ өнцөг хурдтай хамт эргэх бөгөөд орон бүр өөрийн сумны босоо проекц болно. Проекцууд вектор шиг нэмэгддэг тул сумнуудыг дараалуулан залгаж долгионуудыг нэмж болно.

:::derivation Давхцсан хоёр долгионы эрчим
Хоёр долгион ижил давтамж, туйлшралтай, далайц нь $E_1$, $E_2$, фазын зөрүү $\Delta\varphi$ нь тогтмол гэж үзнэ.

Хоёр дахь фазорыг эхнийхийн төгсгөлд, түүнтэй $\Delta\varphi$ өнцөг үүсгэн залгана. Нийлбэр $E_R$ гурвалжныг битүүлнэ. $E_R$-ийн эсрэг орших дотоод өнцөг $\pi - \Delta\varphi$. Косинусын теоремоор

$$
E_R^2 = E_1^2 + E_2^2 + 2E_1E_2\cos\Delta\varphi. \tag{2}
$$

Гурван долгионд $I \propto E^2$ хамаарлын коэффициент ижил тул

$$
I = I_1 + I_2 + 2\sqrt{I_1I_2}\,\cos\Delta\varphi. \tag{3}
$$
:::

Сүүлчийн гишүүн бол **интерференцийн гишүүн**. $I_1 = I_2 = I_0$ үеийн хязгаарын тохиолдлуудыг шалгая. Нэг фазад ($\Delta\varphi = 0, 2\pi, \dots$) $I = 4I_0$ буюу долгионууд бие биеэ **хүчжүүлнэ** (constructive interference). Эсрэг фазад ($\Delta\varphi = \pi, 3\pi, \dots$) $I = 0$ буюу бие биеэ **сулруулна** (destructive interference). Энерги устаагүй. Харанхуй хэсгээс гэгээтэй хэсэг рүү дахин хуваарилагдсан бөгөөд бүх фазаарх дундаж нь $2I_0$.

### Когерент чанар

(3) тэгшитгэл биелэхийн тулд хэмжилтийн туршид $\Delta\varphi$ тогтмол байх ёстой. Ийм чанартай үүсгүүрүүдийг **когерент** (coherent) гэнэ. Энгийн чийдэнд асар олон атом бие биеэсээ хамааралгүй, богино долгионы цуваа цацруулдаг. Гэрлийн фаз санамсаргүйгээр, ихэвчлэн $10^{-8}$ с буюу түүнээс хамаагүй богино хугацаанд үсэрч өөрчлөгдөнө. Олон үсрэлтээр дундажласан $\cos\Delta\varphi$ тэг болж, (3) нь $I = I_1 + I_2$ болно.

Үндсэн арга нь **нэг** үүсгүүрийн гэрлийг хоёр ангархай эсвэл хоёр ойлгогч гадаргуугаар хоёр хуваах явдал. Тэгвэл хоёр хэсэг ижил санамсаргүй үсрэлтэд орж, фазын зөрүү нь тогтмол үлдэнэ. Гэхдээ замын ялгавар нэг долгионы цувааны уртаас, өөрөөр хэлбэл **когерентийн уртаас** (coherence length) богино байх ёстой. Барагцаа үнэлгээ нь $\ell_c \approx \lambda^2/\Delta\lambda$ (долгионы багцын онолоос авав, учир нь Фурьегийн анализ шаарддаг); энд $\Delta\lambda$ нь долгионы уртын тархалтын өргөн. Цагаан гэрлийн хувьд $\lambda \approx 550$ нм, $\Delta\lambda \approx 300$ нм тул $\ell_c \approx 1\ \mu\text{m}$. Лазерынх олон метр хүрч болно.

:::check
Хоёр чийдэн яагаад тогтвортой интерференцийн дүр зураг үүсгэж чадахгүй вэ?
:::
:::answer
Хоёр чийдэнгийн атомууд бие биеэсээ хамааралгүй цацаргана. Хоёр багц гэрлийн фазын зөрүү секундэд олон сая удаа санамсаргүй өөрчлөгдөнө. Агшин бүрт дүр зураг байх боловч нүдний дагахаас хавьгүй хурдан шилжинэ. $\cos\Delta\varphi$-ийн дундаж тэг тул бид зөвхөн $I_1 + I_2$-ийг харна.
:::

## Юнгийн хоёр ангархайн туршилт

Нэг өнгийн (монохромат) гэрэл хоорондоо $d$ зайтай хоёр нарийн зэрэгцээ ангархайтай хаалт дээр тусна. Гэрэл шулуун тусвал ангархайнууд нэг фазтай хоёр когерент үүсгүүр болно. $L$ зайд байрлах дэлгэц дээрх дүр зургийг ажиглана.

Таамаглал: ангархай бүр $\lambda$-аас хамаагүй нарийн, ядаж судалж буй мужид гэрлийг жигд тарахуйц нарийн; $L \gg d$; хоёр ангархай ижил далайцтай гэрэл илгээнэ.

:::derivation Замын ялгавар, зурвасын байрлал ба хоорондын зай
Дэлгэц дээрх P цэг төв тэнхлэгээс $\theta$ өнцгөөр харагдана. $L \gg d$ тул ангархайнуудаас P хүрэх хоёр туяа бараг зэрэгцээ. Нэг ангархайгаас нөгөө туяанд перпендикуляр буулгана. Урт туяаны илүү хэсэг нь $d$ гипотенузтай жижиг тэгш өнцөгт гурвалжны катет болно:

$$
\Delta = d\sin\theta. \tag{4}
$$

Зэрэгцээ туяаны ойролцоолол $d^2/L$ эрэмбийн гишүүнийг орхидог. $d^2/L \ll \lambda$ үед сайн биелнэ. Ангархайн ард линз тавьж, дэлгэцийг фокусын хавтгайд нь байрлуулбал өгсөн чиглэлд (4) яг биелнэ.

Гэгээн зурваст $\Delta\varphi = 2\pi m$, харанхуй зурваст $\Delta\varphi = 2\pi(m + \tfrac12)$ байх ёстой. (1)-ийг ашиглавал

$$
d\sin\theta = m\lambda \ \text{(bright)}, \qquad d\sin\theta = \left(m+\tfrac12\right)\lambda \ \text{(dark)}, \tag{5}
$$

энд bright нь гэгээн, dark нь харанхуй зурвас, $m = 0, \pm1, \pm2, \dots$ нь **эрэмбэ** (order). P цэгийн өндөр $y = L\tan\theta$. Бага өнцөгт $\sin\theta \approx \tan\theta \approx y/L$ тул гэгээн зурвасууд $y_m = m\lambda L/d$ дээр байна. Хөрш зурвасуудын зай

$$
\Delta y = \frac{\lambda L}{d}. \tag{6}
$$
:::

Хэмжигдэхүүний шалгалт: $\lambda L/d$ бол урт. Ангархайнууд ойр байх тусам зурвас өргөснө. Улаан гэрлийн зурвас хөхийнхөөс өргөн. Цагаан гэрэлд $\Delta = 0$ бүх долгионы уртад тохирох тул төвийн зурвас цагаан, бусад нь өнгөтэй. $\lambda = 633$ нм, $d = 0.25$ мм, $L = 2.0$ м үед (6)-аас $\Delta y = 5.1$ мм. Микрометрээс богино долгионы урт энгийн нүдэнд харагдах хэмжээтэй болж байна.

:::derivation Фазорын аргаар хоёр ангархайн эрчим
Ангархай тус бүр дангаараа P цэгт $I_0$ эрчим, $E_0$ далайц өгнө. Хоорондоо $\phi = 2\pi d\sin\theta/\lambda$ өнцөгтэй, $E_0$ урттай хоёр фазор байна.

Хоёр сум ба тэдгээрийн нийлбэр адил хажуут гурвалжин үүсгэнэ. Суурийн өнцөг бүр $\phi/2$. Хоёр сумыг нийлбэр дээр проекцлоход

$$
E_R = 2E_0\cos\frac{\phi}{2}.
$$

Квадрат зэрэгт дэвшүүлж, $I \propto E^2$ хамаарлыг ашиглавал

$$
I = 4I_0\cos^2\left(\frac{\pi d\sin\theta}{\lambda}\right). \tag{7}
$$
:::

Аргумент $m\pi$ байх үед максимум үүсэх нь (5)-ыг дахин гаргана. $2I_0(1+\cos\phi) = 4I_0\cos^2(\phi/2)$ тул (3)-тай ч тохирно. Бид ангархайг маш нарийн гэж авсан учраас л бүх максимум ижил тод байна. Ангархайн төгсгөлөг өргөн нь бүрхүүл муруй нэмдэг; түүнийг нэг ангархайн дифракцийн хэсэгт олно.

### Нэг ангархайг нимгэн ялтсаар халхлах

Дээд ангархайг $t$ зузаантай, $n$ илтгэгчтэй тунгалаг ялтсаар халхалъя.

:::derivation Ялтсаас үүсэх зурвасын шилжилт
Гэрэл ялтсыг бараг перпендикуляр нэвтэрнэ гэж үзэж, ойлтыг тооцохгүй. $t$ зайд халхалсан туяаны оптик урт $t$ биш $nt$ болно. Зам нь $(n-1)t$-ээр уртасна.

Тэнхлэгээс дээших цэгүүдийн хувьд доод туяа геометрийн хувьд $d\sin\theta$-аар урт. Доодоос дээдийг хассан оптик замын ялгавар

$$
\Delta = d\sin\theta - (n-1)t.
$$

Төвийн (тэг эрэмбийн) зурвас $\Delta = 0$ дээр байна:

$$
d\sin\theta_0 = (n-1)t, \qquad y_0 \approx \frac{(n-1)tL}{d}. \tag{8}
$$

Дүр зураг хэдэн зурвасын зайгаар шилжсэн бэ:

$$
N = \frac{y_0}{\Delta y} = \frac{(n-1)t}{\lambda}. \tag{9}
$$
:::

Дүр зураг бүхэлдээ **халхалсан ангархайн тал руу** шилжих ба зурвасын зай өөрчлөгдөхгүй. Тогтоох арга: төвийн зурваст оптик замууд тэнцүү байх ёстой тул халхалсан ангархайгаас геометрийн зам богино байх тал руу шилжинэ.

:::example Зурвасаар ялтсын зузааныг хэмжих
Дээрх төхөөрөмжид ($\lambda = 633$ нм, $d = 0.25$ мм, $L = 2.0$ м) $n = 1.50$, $t = 12\ \mu\text{m}$ ялтас нэг ангархайг халхална. Шилжилтийг ол.

(9)-өөс $N = 0.50 \times 12000/633 = 9.5$ зурвас. (8)-аас $y_0 = 0.50 \times 12\times10^{-6} \times 2.0/(0.25\times10^{-3}) = 0.048$ м буюу 4.8 см. Урвуугаар нь $t$ эсвэл $n$-ийг хэмжиж болно. Монохромат зурвасууд бүгд адилхан тул практикт аль нь тэг эрэмбийнх болохыг цагаан гэрлээр тогтоодог.
:::

:::check
Төхөөрөмжийг бүхэлд нь усанд ($n = 1.33$) хийвэл хоёр ангархайн дүр зураг яах вэ?
:::
:::answer
Ангархай, дэлгэц хоёрын хооронд долгионы урт $\lambda/n$ болно. Максимумын өнцөг $d\sin\theta = m\lambda/n$ нөхцөлийг хангах тул дүр зураг агшина. Зурвасын зай $\lambda L/(nd)$ болно. Манай жишээнд 5.1 мм-ээс 3.8 мм болж багасна. Давтамж өөрчлөгдөхгүй тул нүдэнд харагдах өнгө хэвээр.
:::
## Нимгэн хальс

Нимгэн тунгалаг хальсанд туссан гэрлийн нэг хэсэг урд гадаргуугаас, нөгөө хэсэг ар гадаргуугаас ойно. Ойсон хоёр долгион нэг туссан долгионоос гаралтай тул хальс когерентийн урттай харьцуулахад нимгэн бол когерент байна.

### Ойлтын үеийн фазын өөрчлөлт

Замын ялгавраас гадна ойлт өөрөө фазыг шилжүүлж болно. Тунгалаг орчинд бараг перпендикуляр тусах үеийн дүрэм:

- илтгэгч **ихтэй** орчноос ойвол фаз $\pi$-ээр өөрчлөгдөнө (хагас долгионы урт нэмсэнтэй адил);
- илтгэгч **багатай** орчноос ойвол фаз өөрчлөгдөхгүй;
- нэвтрэхэд фаз өөрчлөгдөхгүй.

Энэ дүрмийг Halliday, Resnick, Krane номын 41-р бүлгээс авав. Максвеллийн тэгшитгэлүүдийн хилийн нөхцөлөөс гардаг тул энд гаргахгүй. Танил зүйрлэл: хөнгөн утсаар явсан импульс хүнд утастай залгаас дээр ойхдоо урвуу эргэж буцдаг.

Таамаглал: гадаргуунууд гөлгөр, бараг зэрэгцээ; хальс гэрэл шингээхгүй; ойлт сул тул зөвхөн эхний хоёр ойсон долгионыг тооцно.

:::derivation Ойлтод гэгээтэй ба харанхуй байх нөхцөл
Агаарт яваа туяа $n$ илтгэгчтэй, $t$ зузаантай хальсанд $\theta_i$ өнцгөөр тусна. Хальс дотор $\theta_t$ өнцгөөр явах ба $\sin\theta_i = n\sin\theta_t$.

1-р туяа дээд гадаргуугийн A цэгээс ойно. 2-р туяа A-гаар нэвтэрч, доод гадаргуугийн B-ээс ойгоод, дээд гадаргуугийн C-гээр гарна. C-ээс 1-р туяанд перпендикуляр буулгаж, огтлолцлыг D гэе. CD-ээс цааш хоёр туяа ижил зам туулна.

2-р туяаны оптик урт $n(AB + BC) = 2nt/\cos\theta_t$. 1-р туяаны урт $AD = AC\sin\theta_i$, энд $AC = 2t\tan\theta_t$. Иймд $AD = 2nt\sin^2\theta_t/\cos\theta_t$. Хасвал

$$
\Delta = \frac{2nt}{\cos\theta_t}\left(1 - \sin^2\theta_t\right) = 2nt\cos\theta_t. \tag{10}
$$

Перпендикуляр тусахад $\Delta = 2nt$. Одоо ойлтын фазыг нэмнэ. Хоёр ойлтын **яг нэг нь** $\pi$ өөрчлөлттэй бол хагас долгион гэгээтэй, харанхуйн байрыг солино:

$$
2nt\cos\theta_t = \left(m+\tfrac12\right)\lambda \ \text{(bright)}, \qquad 2nt\cos\theta_t = m\lambda \ \text{(dark)}. \tag{11}
$$

Хоёр ойлтын **аль нь ч биш эсвэл хоёулаа** $\pi$ өөрчлөлттэй бол өөрчлөлтүүд харилцан устана:

$$
2nt\cos\theta_t = m\lambda \ \text{(bright)}, \qquad 2nt\cos\theta_t = \left(m+\tfrac12\right)\lambda \ \text{(dark)}. \tag{12}
$$

Энд $\lambda$ нь вакуум дахь долгионы урт, $m = 0, 1, 2, \dots$
:::

| Тохиолдол | Фаз эргэлт | Маш нимгэн хальс |
| --- | --- | --- |
| Агаар дахь савангийн хальс | нэг (дээд) | харанхуй |
| Хоёр шилний хоорондох агаарын завсар | нэг (доод) | харанхуй |
| Усан ($n = 1.33$) дээрх тос ($n = 1.20$) | хоёр | гэгээтэй |
| Агаар, шилний хоорондох илтгэгчтэй бүрхүүл | хоёр | гэгээтэй |

:::pitfall Хагас долгионыг мартах
"Гэгээтэй бол $2nt = m\lambda$" гэж цээжлэх хэрэггүй. Эхлээд гадаргуу бүрийг тус тусад нь шалга: гэрэл оптикийн нягт орчноос ойж байна уу? Фазын эргэлтийг тоол. Дараа нь (11), (12)-ын аль нэгийг сонго. Мөн $2nt$-д доорх шилний биш, **хальсны** $n$-ийг орлуулахаа бүү март.
:::

### Савангийн хальс

Агаар дахь савангийн хальс ($n = 1.33$) нэг фазын эргэлттэй. $t = 250$ нм гэвэл $2nt = 665$ нм. Гэгээтэй ойлтод $\lambda = 665/(m+\tfrac12)$ нм байх тул 1330, 443, 266 нм гарна. Зөвхөн 443 нм үзэгдэх мужид орох тул хальс хөх харагдана. Харанхуй ойлтод $\lambda = 665/m$ тул 665 нм-ийн улаан гэрэл дутагдана. Зузаан эсвэл харах өнцөг өөр бол өөр өнгө ялгарна.

:::check
Савангийн хальс яагаад өнгөтэй байдаг вэ, хагарахын өмнөхөн яагаад хар болдог вэ?
:::
:::answer
Цагаан гэрэлд олон долгионы урт бий. Өгөгдсөн $2nt\cos\theta_t$-ийн хувьд зарим нь хүчжиж, зарим нь устах тул ойсон гэрэл өнгөтэй. Хүндийн хүчээр шингэн доош урсаж, дээд хэсэг хамгийн нимгэрнэ. $t \ll \lambda$ болоход замын ялгавар үл тоомсорлохуйц болж, зөвхөн ганц $\pi$ эргэлт үлдэнэ. Хоёр ойлт **бүх** долгионы уртад бие биеэ устгах тул тэр хэсэг хар харагдана. Тэнд хальс хагарахад ойрхон байна.
:::

Цонхны шилэнд яагаад өнгө харагддаггүй вэ? Түүний зузаан миллиметрийн хэмжээтэй нь өдрийн гэрлийн когерентийн уртаас хавьгүй их. Мөн эрэмбүүд хэт шахцалдаж, бүх өнгө холилдон буцаад цагаан болно.

### Ойлтыг багасгах бүрхүүл

Линзийг агаар ба шилний завсрын $n_c$ илтгэгчтэй хальсаар бүрнэ (anti-reflection coating). Тэгвэл хоёр ойлт хоёулаа фазаа эргүүлэх тул (12) хүчинтэй. Харанхуй ойлт өгөх хамгийн нимгэн хальсанд $2n_ct = \lambda/2$:

$$
t = \frac{\lambda}{4n_c}. \tag{13}
$$

Оптик зузаан $n_ct$ нь долгионы уртын дөрөвний нэг. Бүрэн устахын тулд далайцууд мөн тэнцүү байх ёстой. Перпендикуляр тусгалын далайцын ойлтын коэффициент $r = (n_1 - n_2)/(n_1 + n_2)$-ийг цахилгаан соронзон онолоос авав. Хоёр гадаргуу дээрх хэмжээг нь тэнцүүлбэл агаар дахь $n_g$ илтгэгчтэй шилний хувьд $n_c = \sqrt{n_g}$ гарна. Ойгоогүй гэрэл алга болохгүй, нэвтрэх багцад очно.

:::example Шилний ойлт багасгах бүрхүүл
Шилийг ($n_g = 1.52$) үзэгдэх мужийн дунд орших $\lambda = 550$ нм-д зориулж магнийн фторидоор ($n_c = 1.38$) бүр.

**Зузаан.** (13)-аас $t = 550/(4\times1.38) = 99.6$ нм, ойролцоогоор 100 нм.

**Бүрээгүй шил.** Эрчмийн ойх хэсэг $r^2 = (0.52/2.52)^2 = 0.043$ буюу 4.3%.

**Бүрсэн шил.** Хоёр далайцын хэмжээ $r_1 = 0.38/2.38 = 0.160$, $r_2 = 0.14/2.90 = 0.048$. 550 нм-д эсрэг фазтай тул $R \approx (r_1 - r_2)^2 = 0.012$ буюу 1.2%.

$1.38$ нь тохиромжтой утга $\sqrt{1.52} = 1.23$-аас их тул бүрэн устахгүй. 550 нм-ээс холдох тусам үр нөлөө суларна: 450 нм-д (2)-той төстэй нийлбэр ойролцоогоор 1.6% өгнө. Бүрхүүлтэй линз ихэвчлэн нил ягаан туяатай харагддаг нь улаан, нил гэрэл ногооноос илүү ойдгийнх. Агаар–шилний арван гадаргуутай камерт ийм бүрхүүл маш их ашигтай.
:::

### Ньютоны цагираг

Их $R$ радиустай гүдгэр линз хавтгай шилэн ялтас дээр байна. Агаарын завсар шүргэлтийн цэгээс гадагш өргөснө. Ойсон гэрэлд харахад дугуй цагирагууд (Newton's rings) харагдах ба тус бүр нь завсрын нэг зузааныг тэмдэглэнэ.

:::derivation Ньютоны цагирагийн радиус
Шүргэлтийн цэгээс $r$ зайд бөмбөлөг гадаргуу $t = R - \sqrt{R^2 - r^2}$ өндөрт гарсан байна. $r \ll R$ тул бага параметрийн задаргаа хэрэглэнэ:

$$
t = R - R\left(1 - \frac{r^2}{R^2}\right)^{1/2} \approx \frac{r^2}{2R}.
$$

Завсарт агаар байх ба доод гадаргуу дээр нэг фазын эргэлт гарах тул $n = 1$, перпендикуляр тусгалтай (11)-ийг хэрэглэнэ. Харанхуй цагирагт $2t = m\lambda$, эндээс $r^2/R = m\lambda$:

$$
r_m = \sqrt{m\lambda R} \ \text{(dark)}. \tag{14}
$$

Гэгээтэй цагирагт $2t = (m+\tfrac12)\lambda$:

$$
r_m = \sqrt{\left(m+\tfrac12\right)\lambda R} \ \text{(bright)}. \tag{15}
$$
:::

Төв нь харанхуй байгаа нь фазын эргэлтийн шууд нотолгоо. $r \propto \sqrt m$ учраас цагирагууд гадагшлах тусам шахцалдана: завсар улам эгц болно. $R = 2.0$ м, $\lambda = 589$ нм үед эхний харанхуй цагирагийн радиус $r = 1.1$ мм, аравдугаарынх $r = 3.4$ мм. Завсарт ус хийвэл $\lambda$-г $\lambda/1.33$-аар солих ба цагирагууд агшина. Оптикчид гадаргуу үнэхээр бөмбөлөг хэлбэртэй эсэхийг ийм цагирагаар шалгадаг.

## Нэг ангархайн дифракц

$a$ өргөнтэй ангархайгаар өнгөрсөн долгион тарна. Гюйгенсийн зарчмаар нүхний цэг бүр хоёрдогч долгионы үүсгүүр болох ба алсад орон нь тэдгээрийн нийлбэр. Хавтгай долгион перпендикуляр тусч, дэлгэц алс байна гэж үзнэ (**Фраунгоферийн** дифракц). Ангархайн ойролцоо болон өргөн нь $\lambda$-тай жишихүйц үед энэ тооцоо хүчингүй, цахилгаан соронзон бүрэн онол хэрэгтэй.

:::derivation Бүсүүдийг хослуулж минимум олох
$\theta$ чиглэлийг авч үзье. Ангархайг хоёр хагаст хуваана. Дээд хагасын цэг бүрийг түүнээс $a/2$ доор орших цэгтэй хослуулна. Тэдгээрийн замын ялгавар $(a/2)\sin\theta$. Энэ нь $\lambda/2$ бол хос бүр устах тул ангархай бүхэлдээ тэг өгнө. Энэ нь $a\sin\theta = \lambda$ үед болно.

Одоо ангархайг тэнцүү $2m$ бүсэд хувааж, хөрш бүсүүдийн хоорондоо $a/(2m)$ зайтай цэгүүдийг хослуулна. $(a/2m)\sin\theta = \lambda/2$ үед тэд устана. Иймд минимумууд

$$
a\sin\theta = m\lambda, \qquad m = \pm1, \pm2, \dots \tag{16}
$$

$m = 0$ орохгүй: шулуун урагш бүх долгион нэг фазтай тул төвийн максимум үүснэ.
:::

Анхаар: нэг ангархайд $a\sin\theta = m\lambda$ нь **минимум**, харин хоёр ангархайд $d\sin\theta = m\lambda$ нь **максимум** өгдөг.

:::derivation Фазорын нумаар нэг ангархайн эрчим олох
Ангархайг маш нарийн $N$ зурвас болгон хуваана. Зурвас бүр ижил урттай фазор өгөх ба хөршүүдийн фаз ижил бага өнцгөөр зөрнө. Дараалуулан залгавал олон өнцөгтийн хэсэг үүснэ. $N \to \infty$ үед тойргийн нум болно.

Нумын урт $E_m$ нь бүх уртын нийлбэр. Энэ нь $\theta = 0$ үеийн (нум шулуун байх) далайц. Ангархайн хоёр ирмэгийн фазын зөрүү $\alpha = 2\pi a\sin\theta/\lambda$. Нумын чиглэл ийм өнцгөөр эргэх тул нум төв дээрээ $\alpha$ өнцөг тулна. Дараах тэмдэглэгээ оруулъя:

$$
\beta = \frac{\alpha}{2} = \frac{\pi a\sin\theta}{\lambda}.
$$

Нумын радиус $\rho = E_m/(2\beta)$. Нийлбэр далайц нь хөвч:

$$
E_R = 2\rho\sin\beta = E_m\frac{\sin\beta}{\beta}.
$$

Эндээс

$$
I = I_m\left(\frac{\sin\beta}{\beta}\right)^2. \tag{17}
$$
:::

$\sin\beta/\beta$ функцийг $\text{sinc}\,\beta$ гэнэ. $\beta \to 0$ үед 1 рүү тэмүүлнэ. Тэгүүд нь $\beta = m\pi$ дээр байх нь (16)-тай тохирно: нум $m$ бүтэн тойрог болж битүүрнэ. Хажуугийн максимумууд $\beta = (m+\tfrac12)\pi$-ийн ойролцоо боловч яг тэнд биш. (17)-оос уламжлал авбал $\tan\beta = \beta$ нөхцөл гарна. Эхний хоёр хажуугийн максимум $I_m$-ийн ердөө 4.7%, 1.6%-тай тэнцүү.

### Төвийн максимумын өргөн

Төвийн максимум эхний минимумууд $\sin\theta = \pm\lambda/a$-ийн хооронд оршино. Бага өнцөгт дэлгэц дээрх өргөн нь

$$
w = \frac{2\lambda L}{a}. \tag{18}
$$

Ангархай нарийсах тусам дүр зураг өргөснө. Энэ нь туяаны оптикийн таамаглалын эсрэг. $a = 0.10$ мм, $\lambda = 633$ нм, $L = 2.0$ м үед $w = 2.5$ см буюу ангархайн өргөнөөс 250 дахин их. $a \gg \lambda$ бол тарах өнцөг өчүүхэн болж, туяаны оптик дахин хүчинтэй.

### Төгсгөлөг өргөнтэй хоёр ангархай

Бодит хоёр ангархай $a$ өргөнтэй, $d$ зайтай. Ангархай бүр (17)-оор тодорхойлогдох далайц илгээж, дараа нь хоёулаа (7)-гийн адил интерференцлэнэ:

$$
I = 4I_0\cos^2\left(\frac{\pi d\sin\theta}{\lambda}\right)\left(\frac{\sin\beta}{\beta}\right)^2. \tag{19}
$$

Нарийн зурвасууд нэг ангархайн өргөн бүрхүүл муруйн доор байрлана. $d/a$ бүхэл тоо $k$ бол $k, 2k, \dots$ эрэмбүүд бүрхүүлийн тэг дээр таарч **алга болно**. Олимпиадын бодлогод үүнийг ашиглан гэрэл зургаас $a$-г олдог.

## Дифракцийн тор ба ялгах чадвар

**Дифракцийн тор** (diffraction grating) нь $d$ алхамтай, тэнцүү зайтай $N$ нарийн ангархайтай. Хөрш замууд бүгд $d\sin\theta$-аар ялгаатай. Энэ нь долгионы уртын бүхэл тоотой тэнцүү бол $N$ долгион бүгд нэг фазтай:

$$
d\sin\theta = m\lambda. \tag{20}
$$

Эдгээр нь **гол максимумууд**. Байрлал нь хоёр ангархайнхтай ижил. Өөрчлөгдөх зүйл нь тэдний хурц байдал.

:::derivation Фазорын олон өнцөгтөөр N ангархайн эрчим олох
$E_0$ урттай $N$ фазор байх ба тус бүр өмнөхөөсөө $\delta = 2\pi d\sin\theta/\lambda$ өнцгөөр эргэсэн. Тэдгээр нь $\rho$ радиустай тойргийн тэнцүү хөвчүүд. Хөвч бүр $\delta$ өнцөг тулах тул $E_0 = 2\rho\sin(\delta/2)$. Нийлбэр нь $N\delta$ өнцөг тулах хөвч тул $E_R = 2\rho\sin(N\delta/2)$. $\rho$-г зайлуулж, квадрат зэрэгт дэвшүүлбэл

$$
I = I_0\frac{\sin^2(N\delta/2)}{\sin^2(\delta/2)}. \tag{21}
$$
:::

$N = 2$ үед энэ нь (7) болно. $\delta \to 2\pi m$ үед харьцаа $N^2$ руу тэмүүлэх тул оргилын өндөр $N^2I_0$. Оргилын хажуугийн эхний тэг нь олон өнцөгт битүүрэхэд, өөрөөр хэлбэл $\delta$ нь $2\pi/N$-ээр өөрчлөгдөхөд гарна. $\delta$-аас дифференциал авбал $\Delta\delta = 2\pi d\cos\theta\,\Delta\theta/\lambda$. Иймд оргилын өнцгийн хагас өргөн

$$
\Delta\theta = \frac{\lambda}{Nd\cos\theta}. \tag{22}
$$

Оргил $N^2$-аар өсөж, $1/N$-ээр нарийсах тул тус бүрийн энерги $N$-д пропорционал; $N$ ангархайтай үед яг ийм байх ёстой. Хоёр гол максимумын хооронд маш сул $N-2$ дайвар максимум бий.

### Ялгах чадвар

Тор долгионы уртуудыг ялгадаг. $\lambda$-г $\lambda + \Delta\lambda$-аас ялгаж чадах уу? **Рэлейн шалгуур** (Rayleigh's criterion): нэг шугамын максимум нөгөөгийн эхний минимум дээр таарвал хоёр шугам дөнгөж ялгагдана.

:::derivation Дифракцийн торын ялгах чадвар
Эрчмүүд тэнцүү, тусах долгион хавтгай, $N$ ангархай бүгд гэрэлтсэн гэж үзнэ.

$\lambda + \Delta\lambda$ долгионы уртын $m$ эрэмбийн максимум дараах байрлалд байна:

$$
d\sin\theta = m(\lambda + \Delta\lambda).
$$

$\lambda$-ийн $m$ эрэмбийн максимумын дараах эхний минимум нь хөрш замын ялгавар $\lambda/N$-ээр өссөн газар:

$$
d\sin\theta = m\lambda + \frac{\lambda}{N}.
$$

Хоёрыг тэнцүүлбэл $m\Delta\lambda = \lambda/N$, иймд

$$
R = \frac{\lambda}{\Delta\lambda} = mN. \tag{23}
$$
:::

Ялгах чадвар (resolving power) нь ганц $d$-ээс бус, эрэмбэ болон гэрэлтсэн ангархайн **нийт тооноос** хамаарна. Өөрөөр харвал $mN\lambda$ нь эхний ба сүүлчийн ангархайн замын ялгавар. Энэ ялгавар их байх тусам илүү ойрхон долгионы уртуудыг ялгана.

Натрийн 589.0 нм, 589.6 нм шугамуудыг ялгахад $R \approx 980$ хэрэгтэй. Миллиметрт 600 зураастай, 25 мм өргөнөөр гэрэлтсэн торд $N = 15000$ тул нэгдүгээр эрэмбэд $R = 15000$, $\Delta\lambda = 0.039$ нм. Нэгдүгээр эрэмбийн өнцөг нь $20.7^\circ$. $d/\lambda = 2.8$ тул зөвхөн $m = 2$ хүртэлх эрэмбэ оршино.

### Дугуй нүх

$D$ диаметртэй линз эсвэл толь бол дугуй нүх юм. Цэгэн үүсгүүрийн дүрс нь цэг биш, бүдэг цагирагуудаар хүрээлэгдсэн гэгээтэй дугуй (**Эйригийн диск**) болно. Эхний харанхуй цагираг:

$$
\sin\theta = 1.22\frac{\lambda}{D}.
$$

Энэ үр дүнг Halliday, Resnick, Krane номын 42-р бүлгээс авав. Дугуй дээрх долгионуудыг нэмэхэд Бесселийн функц хэрэгтэй тул гаргахгүй. Ангархайн 1-ийн оронд 1.22 орж байна. Рэлейн шалгуураар хоёр цэгэн үүсгүүр дараах өнцгийн зайтай үед дөнгөж ялгагдана:

$$
\theta_R \approx 1.22\frac{\lambda}{D}. \tag{24}
$$

Өнцгийг радианаар авна. Өсгөлт энэ хязгаарыг давж чадахгүй: бүдэг дүрсийг л томруулна. Илүү том нүх эсвэл богино долгионы урт хэрэгтэй. Шалгуур нь тохиролцоо юм. Ангархайн дүрс шиг хоёр тэнцүү дүрсний хувьд голд нь оргилын өндрийн 81 орчим хувьтай хонхор үлдэнэ.

:::example 10 см-ийн дуран хос одыг ялгах уу?
Хоёр од 1 нуман секундын зайтай. $D = 0.10$ м, $\lambda = 550$ нм гэе.

(24)-өөс $\theta_R = 1.22\times550\times10^{-9}/0.10 = 6.7\times10^{-6}$ рад. Нэг нуман секунд $\pi/(180\times3600) = 4.85\times10^{-6}$ рад. Иймд $\theta_R = 1.38''$ нь оддын зайнаас их. **Үгүй**: Рэлейн шалгуураар хос од ялгагдахгүй. Бага зэрэг сунасан харагдаж магадгүй.

Шаардлагатай диаметр $D = 1.22\lambda/\theta = 0.14$ м. 400 нм-д 10 см-ийн дуран яг хязгаар дээрээ, $1.01''$. Газраас ажиглахад агаарын үймээн дүрсийг ихэвчлэн нэг нуман секунд буюу түүнээс илүү бүдгэрүүлдэг тул том дуранд ч тогтуун шөнө хэрэгтэй.

Харьцуулбал 5 мм хүүхэн хараатай нүдэнд $\theta_R \approx 28''$.
:::

:::summary
- Замаас фаз: $\Delta\varphi = 2\pi\Delta/\lambda$, энд $\Delta$ нь оптик замын ялгавар.
- Хоёр долгион: $I = I_1 + I_2 + 2\sqrt{I_1I_2}\cos\Delta\varphi$.
- Хоёр ангархай: $I = 4I_0\cos^2(\pi d\sin\theta/\lambda)$, $\Delta y = \lambda L/d$.
- Ангархай дээрх ялтас: тэр ангархайн зүг $(n-1)t/\lambda$ зурвасаар шилжинэ.
- Нимгэн хальс: $\Delta = 2nt\cos\theta_t$, дараа нь $\pi$ эргэлтийг тоол. Дөрөвний долгионы бүрхүүл: $t = \lambda/(4n_c)$.
- Ньютоны харанхуй цагираг: $r_m = \sqrt{m\lambda R}$.
- Нэг ангархай: минимум $a\sin\theta = m\lambda$; $I = I_m(\sin\beta/\beta)^2$.
- Дифракцийн тор: $d\sin\theta = m\lambda$, $R = mN$.
- Дугуй нүх: $\theta_R \approx 1.22\lambda/D$.
:::

## Further reading

- Resnick, Halliday, Krane, *Physics*, Vol. 1, 18-р бүлэг (долгион, суперпозиц, интерференц, эрчим).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, 41-р бүлэг (хоёр ангархай, когерент чанар, фазор, нимгэн хальс, Ньютоны цагираг).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, 42-р бүлэг (нэг ангархай ба дугуй нүхний дифракц).
- Resnick, Halliday, Krane, *Physics*, Vol. 2, 43-р бүлэг (олон ангархай, дифракцийн тор, ялгах чадвар).

<!-- figures: 1) phasor triangle for two waves; 2) double-slit geometry with the path difference d sin(theta), and the cos^2 intensity curve; 3) thin plate over one slit and the shifted pattern; 4) thin film with rays 1 and 2, points A, B, C, D and angles; 5) quarter-wave coating on glass; 6) Newton's rings apparatus and ring pattern; 7) single slit divided into zones; 8) phasor arcs at beta = 0, pi/2, pi, 3pi/2; 9) sinc^2 curve and double slit with envelope; 10) phasor polygon and N = 2 versus N = 8 intensity curves; 11) two Airy patterns below, at and above the Rayleigh limit -->
<!-- omitted: nothing from the brief's list. Not covered: Michelson interferometer, X-ray (Bragg) diffraction, grating dispersion, multiple-beam (Fabry-Perot) interference, Fresnel diffraction and polarization (suggest separate notes) -->
