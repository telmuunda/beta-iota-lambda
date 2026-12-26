---
topic: thermo
order: 50
sim: gas
summary_en: Derive the pressure and temperature of a gas from molecular motion, use equipartition to find heat capacities, and work with the Maxwell distribution and the barometric formula.
summary_mn: Хийн даралт, температурыг молекулын хөдөлгөөнөөс гаргаж, энергийн тэнцүү хуваарилалтаар дулаан багтаамжийг олж, Максвеллийн тархалт ба барометрийн томьёог хэрэглэж сурна.
---

<!-- en -->
# Kinetic theory of gases

A litre of air holds about $10^{22}$ molecules, all flying and colliding. We cannot follow each one, but we do not need to: pressure, temperature and heat capacity are averages over this motion. In this note we derive them from Newton's laws plus a little averaging. Olympiad problems use these ideas constantly, in gas mixtures, leaking vessels, heat engines and planetary atmospheres.

## The ideal gas

### The model

An **ideal gas** is a model with these assumptions.

- The gas contains a very large number of molecules, so averages are steady.
- The molecules are tiny compared with the typical distance between them. We neglect their own volume.
- They exert no forces on each other or on the walls, except during very short collisions.
- Collisions are elastic on average. No kinetic energy is lost overall.
- The motion is random. No direction is preferred.
- Each molecule obeys classical, non-relativistic mechanics between and during collisions.

The model fails when the gas is dense or cold. At high pressure the volume of the molecules matters. Near condensation the attraction between them matters. For air at room conditions it is accurate to about one percent or better.

### The equation of state

Experiments on dilute gases give the **ideal-gas law**. We take it from experiment (Resnick, Halliday and Krane, Vol. 1, chapter 21).

$$
pV = nRT = NkT \tag{1}
$$

Here $p$ is the pressure in pascals, $V$ is the volume in cubic metres and $T$ is the absolute temperature in kelvin. In (1), $n$ is the number of moles and $N$ is the number of molecules. The constant $R = 8.31\ \text{J/(mol K)}$ is the gas constant. The constant $k$ is the **Boltzmann constant**.

One mole is a fixed number of particles, the **Avogadro constant** $N_A$. So

$$
N = nN_A,\qquad k = \frac{R}{N_A} \tag{2}
$$

with $N_A = 6.02\times10^{23}\ \text{mol}^{-1}$ and $k = 1.38\times10^{-23}\ \text{J/K}$. We can read $R$ as "the constant per mole" and $k$ as "the constant per molecule".

**A warning about notation.** Physicists use the letter $n$ for two things. From here on, we write the number of moles as $\nu$, and we keep $n = N/V$ for the **number density**, the number of molecules per cubic metre. The ideal-gas law then reads

$$
pV = \nu RT,\qquad p = nkT \tag{3}
$$

If $M$ is the molar mass (in kg/mol) and $m$ is the mass of one molecule, then $m = M/N_A$. The mass density of the gas is $\rho = nm = pM/RT$.

### How crowded is a gas?

At $p = 1.01\times10^5\ \text{Pa}$ and $T = 300\ \text{K}$, equation (3) gives

$$
n = \frac{p}{kT} = 2.4\times10^{25}\ \text{m}^{-3}
$$

Each molecule has a volume $1/n$ to itself. The typical spacing is therefore $n^{-1/3} \approx 3.4\times10^{-9}\ \text{m}$. A nitrogen molecule is about $3\times10^{-10}\ \text{m}$ across. The spacing is about ten diameters, so the molecules fill only a tiny fraction of the space. This is why the ideal-gas model works so well.

:::check
A closed rigid bottle of gas is heated from $27\ ^\circ\text{C}$ to $54\ ^\circ\text{C}$. Does the pressure double?
:::
:::answer
No. The law uses absolute temperature. The temperature goes from $300\ \text{K}$ to $327\ \text{K}$, so the pressure rises by the factor $327/300 = 1.09$.
:::

## Pressure from molecular collisions

A wall in a gas is hit by molecules all the time. Each hit gives the wall a tiny push. There are so many hits that we feel a steady force. Force per unit area is the pressure.

**Assumptions.** The container is a cube of side $L$. Collisions with the walls are elastic and the walls are smooth. We ignore gravity, which changes the pressure very little over a laboratory box. For the first pass we also ignore collisions between molecules, and then we explain why this does no harm.

:::derivation Kinetic pressure
**Step 1: one collision.** Take the wall perpendicular to the $x$ axis at $x = L$. A molecule with velocity $(v_x, v_y, v_z)$ hits it. A smooth elastic wall reverses $v_x$ and leaves $v_y$ and $v_z$ unchanged. The change in the molecule's momentum is $-mv_x - mv_x = -2mv_x$. By Newton's third law the wall receives momentum $+2mv_x$.

**Step 2: time between hits.** After the hit the molecule crosses to the opposite wall and returns. It travels a distance $2L$ along $x$ with speed $|v_x|$. So it hits our wall once every

$$
\Delta t = \frac{2L}{|v_x|}
$$

**Step 3: average force from one molecule.** Force is momentum delivered per unit time:

$$
F_1 = \frac{2m|v_x|}{\Delta t} = \frac{mv_x^2}{L}
$$

The speed appears twice. A faster molecule hits harder and also hits more often.

**Step 4: all molecules.** Add the contributions of all $N$ molecules:

$$
F = \frac{m}{L}\sum_{i=1}^{N} v_{ix}^2 = \frac{Nm\langle v_x^2\rangle}{L}
$$

Here $\langle v_x^2\rangle$ means the average of $v_x^2$ over all molecules. This line is just the definition of an average.

**Step 5: divide by the area.** The wall area is $L^2$ and $V = L^3$:

$$
p = \frac{F}{L^2} = \frac{Nm\langle v_x^2\rangle}{V} = nm\langle v_x^2\rangle
$$

**Step 6: average over directions.** For every molecule $v^2 = v_x^2 + v_y^2 + v_z^2$. Averaging both sides gives $\langle v^2\rangle = \langle v_x^2\rangle + \langle v_y^2\rangle + \langle v_z^2\rangle$. The motion is random, so no axis is special and the three terms are equal. Hence $\langle v_x^2\rangle = \tfrac13\langle v^2\rangle$, and

$$
p = \frac13\, nm\langle v^2\rangle \tag{4}
$$
:::

### Why collisions and box shape do not matter

When two identical molecules collide head-on elastically, they exchange velocities. The momentum that one was carrying towards the wall is now carried by the other. On average the wall receives the same momentum per second. Also, in a gas in equilibrium, collisions do not change how many molecules have each velocity.

We can avoid the box entirely. This is a very useful olympiad method, called **counting the flux**. Consider a small patch of wall of area $A$. Group the molecules by their value of $v_x$, and let $n(v_x)$ be the number density of one group. In a short time $dt$, the molecules of this group that reach the patch are those within a distance $v_x\,dt$ of it. They fill a slanted cylinder of volume $Av_x\,dt$. So the number of hits is $n(v_x)Av_x\,dt$, and each delivers momentum $2mv_x$. Only molecules with $v_x > 0$ hit, so

$$
p = \sum_{v_x>0} n(v_x)\,2mv_x^2 = nm\langle v_x^2\rangle
$$

In the last step, half of the molecules move each way, so the sum over $v_x > 0$ of $2n(v_x)v_x^2$ equals the average over all molecules times $n$. We get the same result as before, for a container of any shape.

### Reading the result

Since $nm = \rho$, we can write (4) as $p = \tfrac13\rho\langle v^2\rangle$. We can also write it in terms of the mean translational kinetic energy of one molecule, $\langle E_k\rangle = \tfrac12 m\langle v^2\rangle$:

$$
p = \frac23\, n\langle E_k\rangle \tag{5}
$$

**Dimensional check.** $n\langle E_k\rangle$ has units $\text{m}^{-3}\cdot\text{J} = \text{N/m}^2$, which is a pressure. So pressure is two thirds of the translational kinetic energy per unit volume.

**A number.** Air at $300\ \text{K}$ and $1.01\times10^5\ \text{Pa}$ has $\rho = 1.18\ \text{kg/m}^3$. Then

$$
\sqrt{\langle v^2\rangle} = \sqrt{\frac{3p}{\rho}} = 5.1\times10^{2}\ \text{m/s}
$$

We found molecular speeds from two quantities that anyone can measure with a gauge and a balance. The speed is larger than the speed of sound in air, about $350\ \text{m/s}$. This makes sense: sound is carried by the molecules, so it cannot travel much faster than they do.

:::pitfall
**Confusing $\langle v\rangle^2$ with $\langle v^2\rangle$.** Equation (4) contains the average of the square, not the square of the average. Take two molecules with speeds $100\ \text{m/s}$ and $500\ \text{m/s}$. The mean speed is $300\ \text{m/s}$, so $\langle v\rangle^2 = 9.0\times10^4\ \text{m}^2/\text{s}^2$. The mean square is $\langle v^2\rangle = (100^2 + 500^2)/2\ \text{m}^2/\text{s}^2 = 1.3\times10^5\ \text{m}^2/\text{s}^2$. They differ by more than 40 percent. In general $\langle v^2\rangle \ge \langle v\rangle^2$, with equality only if all speeds are equal. The same trap appears for components: $\langle v_x\rangle = 0$ in a gas at rest, but $\langle v_x^2\rangle$ is not zero.
:::

## Temperature and energy

### Joining the two results

We now have two expressions for the pressure. Equation (3) comes from experiment and contains temperature. Equation (5) comes from mechanics and contains molecular energy.

:::derivation Mean translational kinetic energy
**Assumptions.** The gas is ideal and in thermal equilibrium, so one temperature $T$ describes it. The motion is non-relativistic.

Multiply (5) by $V$, using $nV = N$:

$$
pV = \frac23\, N\langle E_k\rangle
$$

The ideal-gas law (1) says $pV = NkT$. Both describe the same gas, so

$$
\frac23\, N\langle E_k\rangle = NkT
$$

Cancel $N$ and solve:

$$
\langle E_k\rangle = \frac12 m\langle v^2\rangle = \frac32 kT \tag{6}
$$
:::

This is one of the central results of physics. **Temperature measures the mean translational kinetic energy per molecule.** The result does not contain the mass, the pressure or the kind of gas. A heavy molecule and a light molecule at the same temperature carry the same mean kinetic energy.

Why should two gases in contact share energy equally per molecule? Collisions move energy from the more energetic molecules to the less energetic ones, on average, until the means match. A full proof needs statistical mechanics. Here the ideal-gas law, which holds for all dilute gases, carries that information for us.

Since each direction has one third of the total, (6) also says

$$
\frac12 m\langle v_x^2\rangle = \frac12 kT \tag{7}
$$

### The root-mean-square speed

Define the **rms speed** as $v_{\text{rms}} = \sqrt{\langle v^2\rangle}$. From (6),

$$
v_{\text{rms}} = \sqrt{\frac{3kT}{m}} = \sqrt{\frac{3RT}{M}} \tag{8}
$$

The second form follows because $k/m = R/M$. Use $M$ in kilograms per mole.

**Limits and scaling.** As $T \to 0$ the classical speed goes to zero, though quantum effects take over long before. The speed grows as $\sqrt{T}$ and falls as $1/\sqrt{M}$. Quadrupling the temperature only doubles the speed.

| Gas | $M$ (g/mol) | $v_{\text{rms}}$ at 300 K (m/s) |
| --- | --- | --- |
| H₂ | 2.02 | 1920 |
| He | 4.00 | 1370 |
| N₂ | 28.0 | 517 |
| Air (average) | 29.0 | 508 |
| O₂ | 32.0 | 484 |
| Ar | 40.0 | 432 |

The mean translational energy at $300\ \text{K}$ is the same for every row:

$$
\langle E_k\rangle = \frac32 kT = 6.2\times10^{-21}\ \text{J} \approx 0.039\ \text{eV}
$$

The number $kT \approx 1/40\ \text{eV}$ at room temperature is worth memorising.

### Mixtures

In a mixture, every species is at the same $T$. Collisions of each species with the wall add independently, so the pressures add:

$$
p = (n_1 + n_2 + \dots)\,kT \tag{9}
$$

This is **Dalton's law** of partial pressures. Only the number of molecules matters, not their kind.

:::example Replacing half the molecules with a heavier gas
A rigid, thermally insulated container of volume $V = 10.0\ \text{L}$ holds $0.400\ \text{mol}$ of helium at $300\ \text{K}$. Half of the helium atoms are removed and the same number of argon atoms are put in. (a) Find the pressure if the final temperature is again $300\ \text{K}$. (b) Instead, suppose each argon atom enters with the same rms speed that the helium atoms had. No other energy is exchanged. Find the final temperature and pressure.

**Initial state.**

$$
p_0 = \frac{\nu RT}{V} = \frac{0.400\times8.31\times300}{0.0100}\ \text{Pa} = 9.97\times10^{4}\ \text{Pa}
$$

**(a)** The number of atoms, the volume and the temperature are unchanged. By (9), $p = p_0 = 9.97\times10^4\ \text{Pa}$. The mass of the gas does not matter.

Look at why. An argon atom is ten times heavier than a helium atom. At the same $T$ it moves slower by $\sqrt{10}$. Each hit delivers momentum $mv_x$, larger by the factor $10/\sqrt{10} = \sqrt{10}$. Hits happen less often by the factor $1/\sqrt{10}$. The two factors cancel exactly.

**(b)** Now the argon has the same speed but ten times the mass, so each argon atom brings $10E$, where $E = \tfrac32 kT_0$ is the mean energy of a helium atom at $T_0 = 300\ \text{K}$. The container is insulated and rigid, so the total energy is fixed. Both gases are monatomic, so all their thermal energy is translational. With $N$ atoms in total,

$$
N\cdot\frac32 kT_f = \frac{N}{2}E + \frac{N}{2}(10E) = \frac{11}{2}NE
$$

So $T_f = 5.5\,T_0 = 1650\ \text{K}$. The number density has not changed, so $p_f = 5.5\,p_0 = 5.48\times10^5\ \text{Pa}$.

**Lesson.** "Same speed" and "same temperature" are very different statements for gases of different mass.
:::

:::check
Two gases are at the same temperature. Gas A is hydrogen and gas B is oxygen. Which has the larger mean translational kinetic energy per molecule?
:::
:::answer
Neither. By (6) both have $\tfrac32 kT$. Hydrogen molecules are 16 times lighter, so their rms speed is 4 times larger.
:::

:::check
A gas in a rigid box is heated. Does each collision push the wall harder, are there more collisions per second, or both?
:::
:::answer
Both. Typical speeds grow as $\sqrt T$. The momentum per hit therefore grows as $\sqrt T$, and the number of hits per second also grows as $\sqrt T$. The product gives $p\propto T$. At constant pressure the answer changes: the gas expands, hits become less frequent as $1/\sqrt T$, and each hit is still harder by $\sqrt T$.
:::

Molecular motion also carries energy from hot regions to cold ones. This is one of the processes discussed in [Heat transfer](#/notes/heat-transfer).

## Equipartition and heat capacity

### Degrees of freedom

A molecule can store energy in several independent ways. Each independent squared term in the energy is called a **degree of freedom**. For example:

- translation: $\tfrac12 mv_x^2$, $\tfrac12 mv_y^2$, $\tfrac12 mv_z^2$;
- rotation about an axis: $\tfrac12 I\omega^2$;
- vibration along a bond: a kinetic term and a spring potential term.

The **equipartition theorem** says that in thermal equilibrium each active degree of freedom holds on average $\tfrac12 kT$. We take this theorem from Resnick, Halliday and Krane, Vol. 1, chapter 23. We do not derive it, because a general proof needs statistical mechanics. We have already checked it for translation in (7). It holds in classical physics only.

If a molecule has $f$ active degrees of freedom, the internal energy of $\nu$ moles of ideal gas is

$$
U = N\cdot\frac f2 kT = \frac f2\,\nu RT \tag{10}
$$

An ideal gas has no potential energy between molecules. So $U$ depends only on $T$, not on volume or pressure.

### Counting for real molecules

A **monatomic** molecule (He, Ne, Ar) is practically a point. It has only translation, so $f = 3$.

A **diatomic** molecule (H₂, N₂, O₂) is like a dumbbell. It has three translations. It can rotate about two axes perpendicular to the bond. Rotation about the bond itself is not counted, because the moment of inertia about that axis is tiny and quantum mechanics keeps that rotation frozen. So $f = 5$ at room temperature.

A **non-linear polyatomic** molecule (H₂O, CH₄) has three translations and three rotations, so $f = 6$ if we ignore vibration.

### Heat capacity at constant volume

The **molar heat capacity** is the heat needed to warm one mole by one kelvin. It depends on how we heat the gas. The first law of thermodynamics says $dQ = dU + p\,dV$, where $dQ$ is heat given to the gas and $p\,dV$ is work done by the gas. See [The first law and heat engines](#/notes/first-law-and-heat-engines).

At constant volume no work is done, so $dQ = dU$. Therefore

$$
C_V = \frac1\nu\frac{dU}{dT} = \frac f2 R \tag{11}
$$

### Heat capacity at constant pressure

:::derivation The difference between the two heat capacities
**Assumptions.** The gas is ideal. The process is slow (quasi-static), so the gas always has a well-defined pressure. Only pressure-volume work is done.

**Step 1.** Heat $\nu$ moles at constant pressure by $dT$. By definition $dQ = \nu C_p\,dT$.

**Step 2.** The internal energy of an ideal gas depends only on $T$. So its change is the same as in a constant-volume process with the same $dT$:

$$
dU = \nu C_V\,dT
$$

This holds even though the volume now changes.

**Step 3.** Differentiate $pV = \nu RT$ at constant $p$:

$$
p\,dV = \nu R\,dT
$$

**Step 4.** Insert these into the first law $dQ = dU + p\,dV$:

$$
\nu C_p\,dT = \nu C_V\,dT + \nu R\,dT
$$

**Step 5.** Cancel $\nu\,dT$:

$$
C_p - C_V = R \tag{12}
$$
:::

This is called **Mayer's relation**. It holds for every ideal gas, whatever the value of $f$. Combining it with (11) gives $C_p = \tfrac{f+2}{2}R$. The ratio of the two, which controls adiabatic processes and the speed of sound, is

$$
\gamma = \frac{C_p}{C_V} = 1 + \frac2f \tag{13}
$$

**Limit check.** As $f$ becomes very large, $\gamma \to 1$. The work $R$ becomes negligible compared with the energy stored inside the molecules.

| Type | $f$ | $C_V$ (J/(mol K)) | $C_p$ (J/(mol K)) | $\gamma$ | Measured $C_V$ near room temperature |
| --- | --- | --- | --- | --- | --- |
| Monatomic | 3 | 12.5 | 20.8 | 1.67 | He 12.5, Ar 12.5 |
| Diatomic | 5 | 20.8 | 29.1 | 1.40 | N₂ 20.8, O₂ 21.1 |
| Non-linear polyatomic | 6 | 24.9 | 33.3 | 1.33 | NH₃ 27.8 |

The first two rows agree very well. Larger molecules store somewhat more than $6$ terms predict, because some vibrations are partly active.

:::check
Why is $C_p > C_V$ for a gas?
:::
:::answer
At constant pressure the gas expands as it warms and does work on its surroundings. The heat must pay for that work, $R$ per mole per kelvin, in addition to the same rise in internal energy.
:::

### Why vibrations are "frozen"

A diatomic molecule can also vibrate. A vibration has two squared terms, so classical physics predicts $f = 7$ and $C_V = \tfrac72 R$. Experiments on N₂ at room temperature give $\tfrac52 R$.

The reason is quantum mechanical. A vibration of frequency $\nu_0$ can only gain energy in steps of size $h\nu_0$, where $h$ is Planck's constant. A typical collision can offer energy of order $kT$. If $kT \ll h\nu_0$, collisions can almost never supply one whole step. The vibration stays in its lowest state and takes no share of the heat. We say it is **frozen out**.

A useful measure is the temperature $\theta = h\nu_0/k$ at which the step equals $kT$. For the vibration of N₂ it is about $3400\ \text{K}$, and for its rotation only a few kelvin. (These values are from standard molecular data, not from the project books.) So at $300\ \text{K}$ nitrogen rotates freely but hardly vibrates. At a few thousand kelvin, $C_V$ climbs towards $\tfrac72 R$. Hydrogen, which is very light, even loses its rotation at low temperature, and its $C_V$ falls towards $\tfrac32 R$.

### Heat capacity of a mixture

Energies add, so for $\nu_1$ and $\nu_2$ moles,

$$
C_V = \frac{\nu_1 C_{V1} + \nu_2 C_{V2}}{\nu_1 + \nu_2} \tag{14}
$$

Mayer's relation still holds for the mixture. To find $\gamma$ of a mixture, first find $C_V$, then use $\gamma = 1 + R/C_V$. Do **not** average the two values of $\gamma$. For equal moles of He and N₂, $C_V = 2R$ and $\gamma = 1.50$.

The same counting works for a simple solid. Each atom vibrates in three directions, with six squared terms, so $C \approx 3R \approx 25\ \text{J/(mol K)}$ at high enough temperature.

## The Maxwell distribution

Not all molecules move at $v_{\text{rms}}$. Collisions keep changing their velocities. In equilibrium, however, the **fraction** of molecules in each speed range stays fixed.

### The distribution

**Assumptions.** The gas is in thermal equilibrium, classical and non-relativistic. Let $f(v)\,dv$ be the fraction of molecules with speeds between $v$ and $v + dv$. Maxwell's result is

$$
f(v) = 4\pi\left(\frac{m}{2\pi kT}\right)^{3/2} v^2\, e^{-mv^2/2kT} \tag{15}
$$

We take (15) from Resnick, Halliday and Krane, Vol. 1, chapter 22. Its derivation needs arguments from probability theory that we do not develop here. Its two main factors are easy to understand.

- The factor $e^{-mv^2/2kT}$ is the **Boltzmann factor** $e^{-E/kT}$. States with high energy are rare.
- The factor $4\pi v^2$ is the surface area of a sphere of radius $v$ in velocity space. There are more velocity vectors with a large length than with a small one.

The total fraction is one: $\int_0^\infty f(v)\,dv = 1$.

**Sketch.** The curve starts at zero as a parabola, $f \propto v^2$. It rises to a single peak and then falls off with a long Gaussian tail. The curve is not symmetric. When $T$ rises, the peak moves right and becomes lower, while the area under the curve stays equal to one. A heavier gas at the same temperature has a narrower, taller curve at lower speeds.

### Three typical speeds

:::derivation Most probable, mean and rms speeds
Let $a = m/2kT$. Then $f(v) = 4\pi (a/\pi)^{3/2} v^2 e^{-av^2}$.

**Most probable speed** $v_p$ is at the peak. Set the derivative to zero:

$$
\frac{d}{dv}\left(v^2 e^{-av^2}\right) = 2v\left(1 - av^2\right)e^{-av^2} = 0
$$

The peak is at $v_p = 1/\sqrt a$.

**Mean speed.** We need $\int_0^\infty v^3 e^{-av^2}dv$. Substitute $u = v^2$, so $du = 2v\,dv$:

$$
\int_0^\infty v^3 e^{-av^2}dv = \frac12\int_0^\infty u\,e^{-au}du = \frac{1}{2a^2}
$$

Multiply by $4\pi (a/\pi)^{3/2}$:

$$
\langle v\rangle = \int_0^\infty v f(v)\,dv = \frac{2}{\sqrt{\pi a}}
$$

**Mean square speed.** Start from the Gaussian integral $I_0 = \int_0^\infty e^{-av^2}dv = \tfrac12\sqrt{\pi/a}$, taken from calculus tables. Differentiating with respect to $a$ brings down a factor $-v^2$. Doing this twice gives

$$
\int_0^\infty v^4 e^{-av^2}dv = \frac{d^2 I_0}{da^2} = \frac{3\sqrt\pi}{8}\,a^{-5/2}
$$

Therefore $\langle v^2\rangle = 3/(2a)$.

Replacing $a$ by $m/2kT$:

$$
v_p = \sqrt{\frac{2kT}{m}},\quad \langle v\rangle = \sqrt{\frac{8kT}{\pi m}},\quad v_{\text{rms}} = \sqrt{\frac{3kT}{m}} \tag{16}
$$
:::

The rms value agrees with (8), which we found without knowing $f(v)$. This is a strong check. The ratios are the same for every gas at every temperature:

$$
v_p : \langle v\rangle : v_{\text{rms}} = 1 : 1.128 : 1.225
$$

The mean is larger than the most probable value because of the long tail. The rms value is larger still because squaring gives fast molecules more weight. For N₂ at $300\ \text{K}$ the three speeds are $422$, $476$ and $517\ \text{m/s}$.

**Olympiad technique.** Many answers follow from dimensional analysis. Any typical molecular speed must be a pure number times $\sqrt{kT/m}$. Only the pure number needs the integral.

:::example Which gases can the Earth keep?
Find the rms speeds of N₂ and H₂ at $300\ \text{K}$. Then explain why the Earth keeps nitrogen but loses hydrogen. The escape speed is $v_e = 11.2\ \text{km/s}$. The upper atmosphere, where molecules can leave without further collisions, is at about $1000\ \text{K}$.

**Rms speeds.** Use (8):

$$
v_{\text{rms}}(\text{N}_2) = \sqrt{\frac{3\times8.31\times300}{0.0280}}\ \text{m/s} = 517\ \text{m/s}
$$

$$
v_{\text{rms}}(\text{H}_2) = \sqrt{\frac{3\times8.31\times300}{0.00202}}\ \text{m/s} = 1.92\times10^3\ \text{m/s}
$$

Both are well below $v_e$. So we must look at the fast tail of the distribution.

**The tail.** Let $u = v/v_p$ and $x = v_e/v_p$. The fraction faster than $v_e$ is $(4/\sqrt\pi)\int_x^\infty u^2 e^{-u^2}du$. Integrate by parts, writing the integrand as $u\cdot u\,e^{-u^2}$:

$$
\int_x^\infty u^2 e^{-u^2}du = \frac{x}{2}e^{-x^2} + \frac12\int_x^\infty e^{-u^2}du
$$

For $x \gg 1$ the last integral is much smaller than the first term. So the fraction is

$$
F(v > v_e) \approx \frac{2x}{\sqrt\pi}\,e^{-x^2}
$$

**Numbers at 1000 K.** For H₂, $v_p = 2.87\ \text{km/s}$ and $x = 3.90$. This gives $F \approx 1\times10^{-6}$. For N₂, $v_p = 0.771\ \text{km/s}$ and $x = 14.5$. This gives $F \approx 10^{-90}$.

**Conclusion.** About one hydrogen molecule in a million in the upper atmosphere is fast enough to leave. Collisions keep refilling the tail, so the loss continues, and over billions of years the hydrogen drains away. For nitrogen the fraction is so small that essentially nothing escapes. The huge difference comes from the exponent: $x^2$ is proportional to the molecular mass.

**What we neglected.** Real hydrogen escapes mostly as single atoms, which are even lighter, and other escape processes also act. The estimate shows the main effect, not the exact loss rate.
:::

### The barometric formula

The same Boltzmann factor appears for height. Air is denser near the ground than on a mountain.

**Assumptions.** The atmosphere is at rest, has one temperature $T$ at all heights, consists of one kind of molecule of mass $m$, and $g$ is constant. The real temperature changes with height and the air is stirred by winds, so the formula is only an estimate.

:::derivation Barometric formula
**Step 1: balance a thin slab.** Take a horizontal slab of area $A$ between heights $h$ and $h + dh$. The forces are pressure from below, $p(h)A$ upward, pressure from above, $p(h+dh)A$ downward, and weight $nmg\,A\,dh$ downward. The slab is at rest:

$$
p(h)A - p(h+dh)A - nmgA\,dh = 0
$$

This gives the equation of **hydrostatic equilibrium**:

$$
\frac{dp}{dh} = -nmg
$$

**Step 2: use the gas law.** From (3), $p = nkT$. With $T$ constant, $dp = kT\,dn$. So

$$
\frac{dn}{n} = -\frac{mg}{kT}\,dh
$$

**Step 3: integrate** from $h = 0$, where the density is $n_0$:

$$
\ln\frac{n}{n_0} = -\frac{mgh}{kT}
$$

Therefore

$$
n(h) = n_0\, e^{-mgh/kT} \tag{17}
$$

Since $p\propto n$ at constant $T$, also $p(h) = p_0 e^{-mgh/kT}$.
:::

**Meaning.** The exponent is the ratio of the potential energy $mgh$ to the thermal energy $kT$. Gravity pulls molecules down and thermal motion spreads them out. The height at which the density falls by the factor $e$ is the **scale height**

$$
H = \frac{kT}{mg} = \frac{RT}{Mg} \tag{18}
$$

For air at $273\ \text{K}$, $H = 8.0\ \text{km}$. The density halves every $H\ln 2 = 5.5\ \text{km}$. Ulaanbaatar is about $1300\ \text{m}$ above sea level, so the formula predicts $p/p_0 = e^{-1.3/8.0} = 0.85$ there.

**Limits.** For $h \ll H$, $e^{-h/H} \approx 1 - h/H$, and $p \approx p_0 - \rho_0 gh$. This is the familiar law for a liquid of constant density. If $T \to \infty$, gravity hardly matters and the density becomes uniform.

**Olympiad technique.** The same reasoning works with any force that has a potential energy $U$: in equilibrium $n \propto e^{-U/kT}$. In a spinning centrifuge, in the rotating frame, $U = -\tfrac12 m\omega^2 r^2$, so heavy molecules collect at large radius.

:::summary
$$
pV = \nu RT = NkT,\qquad p = \frac13 nm\langle v^2\rangle
$$

$$
\frac12 m\langle v^2\rangle = \frac32 kT,\qquad v_{\text{rms}} = \sqrt{\frac{3RT}{M}}
$$

$$
C_V = \frac f2 R,\qquad C_p - C_V = R,\qquad \gamma = 1 + \frac2f
$$

$$
v_p = \sqrt{\frac{2kT}{m}},\qquad \langle v\rangle = \sqrt{\frac{8kT}{\pi m}}
$$

$$
n(h) = n_0 e^{-mgh/kT}
$$
:::

## Further reading
- Resnick, Halliday and Krane, *Physics*, Vol. 1, chapter 21 (temperature and the ideal-gas law).
- Resnick, Halliday and Krane, *Physics*, Vol. 1, chapter 22 (kinetic pressure, molecular speeds and the Maxwell distribution).
- Resnick, Halliday and Krane, *Physics*, Vol. 1, chapter 23 (equipartition and heat capacities of ideal gases).
- Resnick, Halliday and Krane, *Physics*, Vol. 1, chapter 15 (pressure in a fluid at rest and in the atmosphere).

<!-- mn -->
# Хийн молекул кинетик онол

Нэг литр агаарт ойролцоогоор $10^{22}$ молекул байдаг бөгөөд тэд бүгд нисэж, мөргөлдөж байдаг. Молекул бүрийг дагаж тооцох боломжгүй ч тэгэх шаардлагагүй: даралт, температур, дулаан багтаамж бол энэ хөдөлгөөний дундаж үзүүлэлтүүд юм. Энэ тэмдэглэлд тэдгээрийг Ньютоны хуулиуд ба энгийн дундажлалаас гаргана. Хийн хольц, гоожиж буй сав, дулааны хөдөлгүүр, гаригийн агаар мандлын тухай олимпиадын бодлогод эдгээр санаа байнга хэрэглэгддэг.

## Идеал хий

### Загвар

**Идеал хий (ideal gas)** бол дараах таамаглалтай загвар юм.

- Молекулын тоо маш их тул дундаж хэмжигдэхүүнүүд тогтвортой байна.
- Молекулын хэмжээ тэдгээрийн хоорондын дундаж зайтай харьцуулахад маш бага. Молекулын өөрийн эзлэхүүнийг тооцохгүй.
- Маш богино мөргөлдөөний үеэс бусад үед молекулууд бие биетэйгээ болон савны ханатай харилцан үйлчлэхгүй.
- Мөргөлдөөн дунджаар харимхай. Нийт кинетик энерги алдагдахгүй.
- Хөдөлгөөн эмх замбараагүй. Аль ч чиглэл давуу биш.
- Молекул бүр мөргөлдөөний хооронд ба мөргөлдөх үедээ сонгодог, релятив бус механикийн хуулийг дагана.

Хий нягт эсвэл хүйтэн үед загвар алдаатай болно. Өндөр даралтад молекулын эзлэхүүн мэдэгдэхүйц болно. Конденсацлагдах төлөвт ойртоход молекул хоорондын таталцал нөлөөлнө. Тасалгааны нөхцөлд агаарын хувьд энэ загварын алдаа нэг хувиас хэтрэхгүй орчим байдаг.

### Төлөвийн тэгшитгэл

Шингэрүүлсэн хий дээрх туршилтууд **идеал хийн хуулийг (ideal-gas law)** өгдөг. Бид үүнийг туршилтын баримт гэж авна (Resnick, Halliday, Krane, Vol. 1, 21-р бүлэг).

$$
pV = nRT = NkT \tag{1}
$$

Энд $p$ нь паскалиар илэрхийлсэн даралт, $V$ нь куб метрээр илэрхийлсэн эзлэхүүн, $T$ нь кельвинээр илэрхийлсэн абсолют температур. (1) томьёонд $n$ нь молийн тоо, $N$ нь молекулын тоо. $R = 8.31\ \text{J/(mol K)}$ нь хийн универсал тогтмол. $k$ нь **Больцманы тогтмол (Boltzmann constant)**.

Нэг моль нь тодорхой тооны бөөм агуулна. Энэ тоог **Авогадрогийн тогтмол (Avogadro constant)** $N_A$ гэнэ. Иймд

$$
N = nN_A,\qquad k = \frac{R}{N_A} \tag{2}
$$

энд $N_A = 6.02\times10^{23}\ \text{mol}^{-1}$, $k = 1.38\times10^{-23}\ \text{J/K}$. $R$-ийг "нэг мольд ногдох тогтмол", $k$-г "нэг молекулд ногдох тогтмол" гэж ойлгож болно.

**Тэмдэглэгээний талаарх анхааруулга.** Физикчид $n$ үсгийг хоёр өөр утгаар хэрэглэдэг. Эндээс эхлэн бид молийн тоог $\nu$ гэж бичиж, $n = N/V$-г нэгж эзлэхүүн дэх молекулын тоо буюу **молекулын концентрац (number density)** гэж үлдээнэ. Тэгвэл идеал хийн хууль

$$
pV = \nu RT,\qquad p = nkT \tag{3}
$$

хэлбэртэй болно. $M$ нь молийн масс (кг/моль), $m$ нь нэг молекулын масс бол $m = M/N_A$. Хийн нягт $\rho = nm = pM/RT$.

### Хий хэр "шигүү" вэ?

$p = 1.01\times10^5\ \text{Pa}$, $T = 300\ \text{K}$ үед (3) томьёоноос

$$
n = \frac{p}{kT} = 2.4\times10^{25}\ \text{m}^{-3}
$$

Молекул бүрд $1/n$ эзлэхүүн ногдоно. Тиймээс молекул хоорондын ердийн зай $n^{-1/3} \approx 3.4\times10^{-9}\ \text{m}$. Азотын молекулын хөндлөн хэмжээ $3\times10^{-10}\ \text{m}$ орчим. Зай нь диаметрээс арав дахин их тул молекулууд орон зайн өчүүхэн хэсгийг л эзэлнэ. Идеал хийн загвар сайн ажилладгийн учир энэ.

:::check
Битүү хатуу савтай хийг $27\ ^\circ\text{C}$-аас $54\ ^\circ\text{C}$ хүртэл халаав. Даралт хоёр дахин өсөх үү?
:::
:::answer
Үгүй. Хуульд абсолют температур ордог. Температур $300\ \text{K}$-ээс $327\ \text{K}$ болох тул даралт $327/300 = 1.09$ дахин өснө.
:::

## Молекулын мөргөлтөөс үүсэх даралт

Хийд байгаа ханыг молекулууд тасралтгүй мөргөж байдаг. Мөргөлт бүр ханыг өчүүхэн түлхэнэ. Мөргөлт маш олон тул бид тогтмол хүч мэт мэдэрдэг. Нэгж талбайд ногдох хүч бол даралт юм.

**Таамаглал.** Сав нь $L$ талтай куб. Ханатай хийх мөргөлдөөн харимхай, хана гөлгөр. Хүндийн хүчийг тооцохгүй, учир нь лабораторийн саванд түүнээс болж даралт маш бага өөрчлөгдөнө. Эхний ээлжинд молекулуудын хоорондын мөргөлдөөнийг мөн тооцохгүй, дараа нь яагаад ингэж болохыг тайлбарлана.

:::derivation Даралтын кинетик томьёо
**1-р алхам: нэг мөргөлт.** $x = L$ дээр $x$ тэнхлэгт перпендикуляр ханыг авъя. Түүнийг $(v_x, v_y, v_z)$ хурдтай молекул мөргөнө. Гөлгөр харимхай хана $v_x$-ийн чиглэлийг эсрэг болгож, $v_y$, $v_z$-г хэвээр үлдээнэ. Молекулын импульсийн өөрчлөлт $-mv_x - mv_x = -2mv_x$. Ньютоны гуравдугаар хуулиар хана $+2mv_x$ импульс авна.

**2-р алхам: мөргөлт хоорондын хугацаа.** Мөргөсний дараа молекул эсрэг хана хүрээд буцаж ирнэ. $x$ тэнхлэгийн дагуу $|v_x|$ хурдаар $2L$ зам явна. Иймд манай ханыг

$$
\Delta t = \frac{2L}{|v_x|}
$$

хугацаа тутамд нэг удаа мөргөнө.

**3-р алхам: нэг молекулын дундаж хүч.** Хүч гэдэг нь нэгж хугацаанд өгөх импульс:

$$
F_1 = \frac{2m|v_x|}{\Delta t} = \frac{mv_x^2}{L}
$$

Хурд хоёр удаа орж байна. Хурдан молекул илүү хүчтэй мөргөхөөс гадна илүү олон мөргөнө.

**4-р алхам: бүх молекул.** $N$ молекул бүрийн хувийг нэмнэ:

$$
F = \frac{m}{L}\sum_{i=1}^{N} v_{ix}^2 = \frac{Nm\langle v_x^2\rangle}{L}
$$

Энд $\langle v_x^2\rangle$ нь $v_x^2$-ийн бүх молекулаар авсан дундаж. Энэ мөр бол дундажийн тодорхойлолт л юм.

**5-р алхам: талбайд хуваах.** Ханын талбай $L^2$, $V = L^3$ тул

$$
p = \frac{F}{L^2} = \frac{Nm\langle v_x^2\rangle}{V} = nm\langle v_x^2\rangle
$$

**6-р алхам: чиглэлээр дундажлах.** Молекул бүрд $v^2 = v_x^2 + v_y^2 + v_z^2$. Хоёр талыг дундажлавал $\langle v^2\rangle = \langle v_x^2\rangle + \langle v_y^2\rangle + \langle v_z^2\rangle$. Хөдөлгөөн эмх замбараагүй тул аль ч тэнхлэг онцгой биш, гурван гишүүн тэнцүү. Иймд $\langle v_x^2\rangle = \tfrac13\langle v^2\rangle$ бөгөөд

$$
p = \frac13\, nm\langle v^2\rangle \tag{4}
$$
:::

### Мөргөлдөөн ба савны хэлбэр яагаад нөлөөлөхгүй вэ

Ижил хоёр молекул нүүр тулан харимхай мөргөлдөхдөө хурдаа солилцдог. Нэгнийх нь хана руу зөөж явсан импульсийг одоо нөгөө нь зөөнө. Дунджаар хана секунд тутамд адил импульс авна. Түүнчлэн тэнцвэрт байгаа хийд мөргөлдөөн нь тодорхой хурдтай молекулын тоог өөрчлөхгүй.

Кубгүйгээр ч гаргаж болно. Энэ бол **урсгалыг тоолох** хэмээх олимпиадад маш хэрэгтэй арга. Ханын $A$ талбайтай жижиг хэсгийг авъя. Молекулуудыг $v_x$-ийн утгаар нь бүлэглэж, нэг бүлгийн концентрацыг $n(v_x)$ гэе. Богино $dt$ хугацаанд энэ бүлгээс талбайд хүрэх молекулууд нь түүнээс $v_x\,dt$ зайн дотор байгаа молекулууд юм. Тэдгээр нь $Av_x\,dt$ эзлэхүүнтэй налуу цилиндрийг дүүргэнэ. Иймд мөргөлтийн тоо $n(v_x)Av_x\,dt$, тус бүр нь $2mv_x$ импульс өгнө. Зөвхөн $v_x > 0$ молекул мөргөх тул

$$
p = \sum_{v_x>0} n(v_x)\,2mv_x^2 = nm\langle v_x^2\rangle
$$

Сүүлийн алхамд молекулын тал нь нэг тийш, тал нь нөгөө тийш хөдөлдөг тул $v_x > 0$ утгуудаар авсан $2n(v_x)v_x^2$-ийн нийлбэр нь бүх молекулаар авсан дундажийг $n$-ээр үржүүлсэнтэй тэнцэнэ. Ямар ч хэлбэртэй савны хувьд өмнөх үр дүн гарна.

### Үр дүнг уншъя

$nm = \rho$ тул (4)-ийг $p = \tfrac13\rho\langle v^2\rangle$ гэж бичиж болно. Мөн нэг молекулын дэвших хөдөлгөөний дундаж кинетик энерги $\langle E_k\rangle = \tfrac12 m\langle v^2\rangle$-ээр илэрхийлбэл:

$$
p = \frac23\, n\langle E_k\rangle \tag{5}
$$

**Хэмжээсийн шалгалт.** $n\langle E_k\rangle$-ийн нэгж $\text{m}^{-3}\cdot\text{J} = \text{N/m}^2$, өөрөөр хэлбэл даралтын нэгж. Тэгэхээр даралт нь нэгж эзлэхүүн дэх дэвших хөдөлгөөний кинетик энергийн гуравны хоёр юм.

**Тоон жишээ.** $300\ \text{K}$, $1.01\times10^5\ \text{Pa}$ үед агаарын нягт $\rho = 1.18\ \text{kg/m}^3$. Тэгвэл

$$
\sqrt{\langle v^2\rangle} = \sqrt{\frac{3p}{\rho}} = 5.1\times10^{2}\ \text{m/s}
$$

Манометр ба жингээр хэн ч хэмжиж чадах хоёр хэмжигдэхүүнээс молекулын хурдыг оллоо. Энэ хурд агаар дахь дууны хурдаас (ойролцоогоор $350\ \text{m/s}$) их. Энэ нь утга учиртай: дууг молекулууд дамжуулдаг тул тэднээс нэг их хурдан тарах боломжгүй.

:::pitfall
**$\langle v\rangle^2$ ба $\langle v^2\rangle$-г хутгах.** (4) томьёонд дундажийн квадрат биш, квадратын дундаж орно. $100\ \text{m/s}$ ба $500\ \text{m/s}$ хурдтай хоёр молекулыг авъя. Дундаж хурд $300\ \text{m/s}$ тул $\langle v\rangle^2 = 9.0\times10^4\ \text{m}^2/\text{s}^2$. Харин квадратын дундаж $\langle v^2\rangle = (100^2 + 500^2)/2\ \text{m}^2/\text{s}^2 = 1.3\times10^5\ \text{m}^2/\text{s}^2$. Тэдгээр 40 гаруй хувиар зөрнө. Ерөнхийдөө $\langle v^2\rangle \ge \langle v\rangle^2$ бөгөөд бүх хурд тэнцүү үед л тэнцэнэ. Байгуулагчийн хувьд ч ийм занга бий: тайван хийд $\langle v_x\rangle = 0$, гэхдээ $\langle v_x^2\rangle$ тэг биш.
:::

## Температур ба энерги

### Хоёр үр дүнг нэгтгэх

Даралтын хоёр илэрхийлэл бидэнд байна. (3) нь туршилтаас гарсан бөгөөд температур агуулна. (5) нь механикаас гарсан бөгөөд молекулын энерги агуулна.

:::derivation Дэвших хөдөлгөөний дундаж кинетик энерги
**Таамаглал.** Хий идеал бөгөөд дулааны тэнцвэрт байгаа тул нэг $T$ температураар тодорхойлогдоно. Хөдөлгөөн релятив бус.

(5)-ыг $V$-ээр үржүүлж, $nV = N$ болохыг хэрэглэвэл

$$
pV = \frac23\, N\langle E_k\rangle
$$

Идеал хийн хууль (1) нь $pV = NkT$ гэж хэлнэ. Хоёулаа нэг хийг тодорхойлох тул

$$
\frac23\, N\langle E_k\rangle = NkT
$$

$N$-ийг хураагаад бодвол

$$
\langle E_k\rangle = \frac12 m\langle v^2\rangle = \frac32 kT \tag{6}
$$
:::

Энэ бол физикийн гол үр дүнгүүдийн нэг. **Температур бол нэг молекулд ногдох дэвших хөдөлгөөний дундаж кинетик энергийн хэмжүүр.** Үр дүнд масс, даралт, хийн төрөл ороогүй. Ижил температурт хүнд ба хөнгөн молекул дунджаар адил кинетик энергитэй.

Хүрэлцэж буй хоёр хий яагаад молекул тутамд энергийг тэнцүү хуваадаг вэ? Мөргөлдөөн нь дунджаар их энергитэй молекулаас бага энергитэй молекул руу, дундажууд тэнцтэл энерги шилжүүлдэг. Бүрэн баталгаанд статистик механик хэрэгтэй. Энд бүх шингэрүүлсэн хийд биелдэг идеал хийн хууль энэ мэдээллийг бидний өмнөөс агуулж байна.

Чиглэл бүрд нийт энергийн гуравны нэг ногдох тул (6)-аас мөн

$$
\frac12 m\langle v_x^2\rangle = \frac12 kT \tag{7}
$$

### Квадрат дундаж хурд

**Квадрат дундаж хурдыг (root-mean-square speed)** $v_{\text{rms}} = \sqrt{\langle v^2\rangle}$ гэж тодорхойлно. (6)-аас

$$
v_{\text{rms}} = \sqrt{\frac{3kT}{m}} = \sqrt{\frac{3RT}{M}} \tag{8}
$$

$k/m = R/M$ тул хоёр дахь хэлбэр гарна. $M$-ийг кг/моль нэгжээр орлуулна.

**Хязгаар ба хамаарал.** $T \to 0$ үед сонгодог хурд тэг рүү тэмүүлнэ, гэхдээ түүнээс хамаагүй өмнө квант эффект давамгайлна. Хурд $\sqrt{T}$-тэй пропорциональ өсөж, $1/\sqrt{M}$-тэй пропорциональ буурна. Температурыг дөрөв дахин өсгөхөд хурд хоёрхон дахин өснө.

| Хий | $M$ (g/mol) | $300\ \text{K}$ дэх $v_{\text{rms}}$ (m/s) |
| --- | --- | --- |
| H₂ | 2.02 | 1920 |
| He | 4.00 | 1370 |
| N₂ | 28.0 | 517 |
| Агаар (дундаж) | 29.0 | 508 |
| O₂ | 32.0 | 484 |
| Ar | 40.0 | 432 |

$300\ \text{K}$ үеийн дэвших хөдөлгөөний дундаж энерги мөр бүрд адил:

$$
\langle E_k\rangle = \frac32 kT = 6.2\times10^{-21}\ \text{J} \approx 0.039\ \text{eV}
$$

Тасалгааны температурт $kT \approx 1/40\ \text{eV}$ гэдгийг цээжлэх нь зүйтэй.

### Хийн хольц

Хольцын бүх хий ижил $T$ температуртай. Төрөл бүрийн молекулын ханыг мөргөх нөлөө бие даан нэмэгдэх тул даралтууд нэмэгдэнэ:

$$
p = (n_1 + n_2 + \dots)\,kT \tag{9}
$$

Энэ бол парциал даралтын **Дальтоны хууль**. Зөвхөн молекулын тоо чухал, төрөл нь хамаагүй.

:::example Молекулын талыг хүнд хийгээр солих
$V = 10.0\ \text{L}$ эзлэхүүнтэй, хатуу, дулаан тусгаарлагдсан саванд $300\ \text{K}$ температуртай $0.400\ \text{mol}$ гели байна. Гелийн атомын талыг гаргаж, ижил тооны аргоны атом оруулав. (а) Эцсийн температур дахин $300\ \text{K}$ бол даралтыг ол. (б) Харин аргоны атом бүр гелийн атомуудын байсантай ижил квадрат дундаж хурдтай орж ирсэн гэе. Өөр энерги солилцоогүй. Эцсийн температур ба даралтыг ол.

**Анхны төлөв.**

$$
p_0 = \frac{\nu RT}{V} = \frac{0.400\times8.31\times300}{0.0100}\ \text{Pa} = 9.97\times10^{4}\ \text{Pa}
$$

**(а)** Атомын тоо, эзлэхүүн, температур өөрчлөгдөөгүй. (9) ёсоор $p = p_0 = 9.97\times10^4\ \text{Pa}$. Хийн масс нөлөөлөхгүй.

Учрыг нь харъя. Аргоны атом гелийнхээс арав дахин хүнд. Ижил $T$ үед $\sqrt{10}$ дахин удаан хөдөлнө. Мөргөлт бүрийн импульс $mv_x$-тэй пропорциональ тул $10/\sqrt{10} = \sqrt{10}$ дахин их. Мөргөлтийн давтамж $1/\sqrt{10}$ дахин бага. Хоёр үржигдэхүүн яг хураагдана.

**(б)** Одоо аргон ижил хурдтай боловч арав дахин их масстай тул атом бүр $10E$ энерги авчирна, энд $E = \tfrac32 kT_0$ нь $T_0 = 300\ \text{K}$ дэх гелийн атомын дундаж энерги. Сав дулаан тусгаарлагдсан, хатуу тул нийт энерги тогтмол. Хоёр хий хоёулаа нэг атомт тул дулааны энерги нь бүхэлдээ дэвших хөдөлгөөнийх. Нийт $N$ атомын хувьд

$$
N\cdot\frac32 kT_f = \frac{N}{2}E + \frac{N}{2}(10E) = \frac{11}{2}NE
$$

Эндээс $T_f = 5.5\,T_0 = 1650\ \text{K}$. Концентрац өөрчлөгдөөгүй тул $p_f = 5.5\,p_0 = 5.48\times10^5\ \text{Pa}$.

**Сургамж.** Өөр масстай хийнүүдийн хувьд "ижил хурдтай" ба "ижил температуртай" гэдэг огт өөр зүйл.
:::

:::check
Хоёр хий ижил температуртай. А нь устөрөгч, Б нь хүчилтөрөгч. Алиных нь нэг молекулд ногдох дэвших хөдөлгөөний дундаж кинетик энерги их вэ?
:::
:::answer
Аль нь ч биш. (6) ёсоор хоёуланд нь $\tfrac32 kT$. Устөрөгчийн молекул 16 дахин хөнгөн тул квадрат дундаж хурд нь 4 дахин их.
:::

:::check
Хатуу савтай хийг халаахад мөргөлт бүр ханыг илүү хүчтэй түлхэх үү, секундэд мөргөх тоо олшрох уу, эсвэл хоёулаа юу?
:::
:::answer
Хоёулаа. Ердийн хурд $\sqrt T$-тэй пропорциональ өснө. Иймд нэг мөргөлтийн импульс $\sqrt T$-тэй, секунд дэх мөргөлтийн тоо ч $\sqrt T$-тэй пропорциональ өснө. Үржвэр нь $p\propto T$ өгнө. Тогтмол даралтад хариу өөр: хий тэлж, мөргөлтийн давтамж $1/\sqrt T$-тэй пропорциональ цөөрч, мөргөлт бүр харин $\sqrt T$-тэй пропорциональ хүчтэй болсон хэвээр байна.
:::

Молекулын хөдөлгөөн мөн халуун хэсгээс хүйтэн хэсэг рүү энерги зөөдөг. Энэ бол [Дулаан дамжуулалт](#/notes/heat-transfer) тэмдэглэлд авч үзэх үзэгдлүүдийн нэг.

## Энергийн тэнцүү хуваарилалт ба дулаан багтаамж

### Эрх чөлөөний зэрэг

Молекул энергийг хэд хэдэн бие даасан хэлбэрээр хадгалж чадна. Энергийн илэрхийлэл дэх бие даасан квадрат гишүүн бүрийг **эрх чөлөөний зэрэг (degree of freedom)** гэнэ. Жишээ нь:

- дэвших хөдөлгөөн: $\tfrac12 mv_x^2$, $\tfrac12 mv_y^2$, $\tfrac12 mv_z^2$;
- тэнхлэг тойрсон эргэлт: $\tfrac12 I\omega^2$;
- холбоосын дагуух хэлбэлзэл: кинетик гишүүн ба пүршний потенциал гишүүн.

**Энергийн тэнцүү хуваарилалтын теорем (equipartition theorem)** ёсоор дулааны тэнцвэрт идэвхтэй эрх чөлөөний зэрэг бүрд дунджаар $\tfrac12 kT$ энерги ногдоно. Бид энэ теоремыг Resnick, Halliday, Krane, Vol. 1, 23-р бүлгээс авна. Ерөнхий баталгаанд статистик механик хэрэгтэй тул энд гаргахгүй. Дэвших хөдөлгөөний хувьд бид (7)-д аль хэдийн шалгасан. Энэ теорем зөвхөн сонгодог физикт хүчинтэй.

Молекул $f$ идэвхтэй эрх чөлөөний зэрэгтэй бол $\nu$ моль идеал хийн дотоод энерги

$$
U = N\cdot\frac f2 kT = \frac f2\,\nu RT \tag{10}
$$

Идеал хийд молекул хоорондын потенциал энерги байхгүй. Иймд $U$ зөвхөн $T$-ээс хамаарах бөгөөд эзлэхүүн, даралтаас хамаарахгүй.

### Бодит молекулуудын хувьд тоолох

**Нэг атомт** молекул (He, Ne, Ar) бараг цэг юм. Зөвхөн дэвших хөдөлгөөнтэй тул $f = 3$.

**Хоёр атомт** молекул (H₂, N₂, O₂) гантель шиг. Гурван дэвших зэрэгтэй. Холбоост перпендикуляр хоёр тэнхлэгийг тойрон эргэж чадна. Холбоосыг тойрсон эргэлтийг тоолохгүй: тэр тэнхлэгийн инерцийн момент өчүүхэн тул квант механикийн улмаас энэ эргэлт хөлдсөн байдаг. Иймд тасалгааны температурт $f = 5$.

**Шугаман бус олон атомт** молекул (H₂O, CH₄) гурван дэвших, гурван эргэх зэрэгтэй тул хэлбэлзлийг тооцохгүй бол $f = 6$.

### Тогтмол эзлэхүүн дэх дулаан багтаамж

**Молийн дулаан багтаамж (molar heat capacity)** гэдэг нь нэг моль бодисыг нэг кельвинээр халаахад шаардагдах дулаан. Энэ нь хийг яаж халааснаас хамаарна. Термодинамикийн нэгдүгээр хууль $dQ = dU + p\,dV$ гэж хэлнэ, энд $dQ$ нь хийд өгсөн дулаан, $p\,dV$ нь хийн гүйцэтгэсэн ажил. [Термодинамикийн нэгдүгээр хууль ба дулааны хөдөлгүүр](#/notes/first-law-and-heat-engines) тэмдэглэлийг үзнэ үү.

Тогтмол эзлэхүүнд ажил гүйцэтгэхгүй тул $dQ = dU$. Иймд

$$
C_V = \frac1\nu\frac{dU}{dT} = \frac f2 R \tag{11}
$$

### Тогтмол даралт дахь дулаан багтаамж

:::derivation Хоёр дулаан багтаамжийн ялгавар
**Таамаглал.** Хий идеал. Процесс удаан (квазистатик) тул хий үргэлж тодорхой даралттай. Зөвхөн даралт-эзлэхүүний ажил гүйцэтгэнэ.

**1-р алхам.** $\nu$ моль хийг тогтмол даралтад $dT$-ээр халаана. Тодорхойлолт ёсоор $dQ = \nu C_p\,dT$.

**2-р алхам.** Идеал хийн дотоод энерги зөвхөн $T$-ээс хамаарна. Иймд түүний өөрчлөлт ижил $dT$-тэй тогтмол эзлэхүүний процессынхтой адил:

$$
dU = \nu C_V\,dT
$$

Одоо эзлэхүүн өөрчлөгдөж байгаа ч энэ биелнэ.

**3-р алхам.** $pV = \nu RT$-г тогтмол $p$ үед дифференциалчилна:

$$
p\,dV = \nu R\,dT
$$

**4-р алхам.** Эдгээрийг нэгдүгээр хууль $dQ = dU + p\,dV$-д орлуулна:

$$
\nu C_p\,dT = \nu C_V\,dT + \nu R\,dT
$$

**5-р алхам.** $\nu\,dT$-г хураана:

$$
C_p - C_V = R \tag{12}
$$
:::

Үүнийг **Майерын тэгшитгэл** гэнэ. $f$ ямар ч байсан бүх идеал хийд биелнэ. (11)-тэй нэгтгэвэл $C_p = \tfrac{f+2}{2}R$. Адиабат процесс ба дууны хурдыг тодорхойлдог харьцаа нь

$$
\gamma = \frac{C_p}{C_V} = 1 + \frac2f \tag{13}
$$

**Хязгаарын шалгалт.** $f$ маш их болоход $\gamma \to 1$. Ажлын $R$ гишүүн молекулын дотор хадгалагдах энергитэй харьцуулахад үл мэдэгдэх болно.

| Төрөл | $f$ | $C_V$ (J/(mol K)) | $C_p$ (J/(mol K)) | $\gamma$ | Тасалгааны температур орчимд хэмжсэн $C_V$ |
| --- | --- | --- | --- | --- | --- |
| Нэг атомт | 3 | 12.5 | 20.8 | 1.67 | He 12.5, Ar 12.5 |
| Хоёр атомт | 5 | 20.8 | 29.1 | 1.40 | N₂ 20.8, O₂ 21.1 |
| Шугаман бус олон атомт | 6 | 24.9 | 33.3 | 1.33 | NH₃ 27.8 |

Эхний хоёр мөр маш сайн тохирно. Том молекулууд зарим хэлбэлзэл нь хэсэгчлэн идэвхждэг тул $6$ гишүүний таамаглаж байснаас арай их энерги хадгална.

:::check
Хийн хувьд яагаад $C_p > C_V$ байдаг вэ?
:::
:::answer
Тогтмол даралтад хий халахдаа тэлж, орчиндоо ажил гүйцэтгэнэ. Дотоод энергийн ижил өсөлтөөс гадна тэр ажлыг (моль, кельвин тутамд $R$) дулаанаар "төлөх" ёстой.
:::

### Хэлбэлзэл яагаад "хөлдсөн" байдаг вэ

Хоёр атомт молекул мөн хэлбэлзэж чадна. Хэлбэлзэл хоёр квадрат гишүүнтэй тул сонгодог физик $f = 7$, $C_V = \tfrac72 R$ гэж таамаглана. Харин тасалгааны температурт N₂ дээрх туршилт $\tfrac52 R$ өгдөг.

Учир нь квант механикт бий. $\nu_0$ давтамжтай хэлбэлзэл зөвхөн $h\nu_0$ хэмжээтэй алхмаар энерги авч чадна, энд $h$ нь Планкийн тогтмол. Ердийн мөргөлдөөн $kT$ эрэмбийн энерги санал болгож чадна. $kT \ll h\nu_0$ бол мөргөлдөөн бүтэн нэг алхмын энерги бараг хэзээ ч өгч чадахгүй. Хэлбэлзэл хамгийн доод төлөвтөө үлдэж, дулаанаас хувь авахгүй. Үүнийг **хөлдсөн (frozen out)** гэнэ.

Алхам нь $kT$-тэй тэнцэх температур $\theta = h\nu_0/k$ бол хэрэгтэй хэмжүүр. N₂-ийн хэлбэлзлийн хувьд энэ нь ойролцоогоор $3400\ \text{K}$, эргэлтийн хувьд хэдхэн кельвин. (Эдгээр утга нь молекулын стандарт өгөгдлөөс авсан бөгөөд төслийн номуудаас биш.) Тиймээс $300\ \text{K}$ үед азот чөлөөтэй эргэх боловч бараг хэлбэлзэхгүй. Хэдэн мянган кельвинд $C_V$ нь $\tfrac72 R$ рүү өснө. Маш хөнгөн устөрөгч нам температурт эргэлтээ ч алдаж, $C_V$ нь $\tfrac32 R$ рүү буурна.

### Хольцын дулаан багтаамж

Энергиүд нэмэгддэг тул $\nu_1$ ба $\nu_2$ молийн хольцод

$$
C_V = \frac{\nu_1 C_{V1} + \nu_2 C_{V2}}{\nu_1 + \nu_2} \tag{14}
$$

Хольцод Майерын тэгшитгэл мөн биелнэ. Хольцын $\gamma$-г олохдоо эхлээд $C_V$-г олж, дараа нь $\gamma = 1 + R/C_V$-г хэрэглэнэ. Хоёр $\gamma$-г **дундажлаж болохгүй**. He ба N₂ тэнцүү молийн хольцод $C_V = 2R$, $\gamma = 1.50$.

Энэ тоолол энгийн хатуу биед ч ажиллана. Атом бүр гурван чиглэлд хэлбэлзэж, зургаан квадрат гишүүнтэй тул хангалттай өндөр температурт $C \approx 3R \approx 25\ \text{J/(mol K)}$.

## Максвеллийн тархалт

Бүх молекул $v_{\text{rms}}$ хурдтай явдаггүй. Мөргөлдөөн хурдыг нь байнга өөрчилнө. Гэхдээ тэнцвэрийн үед хурдны завсар бүрд ногдох молекулын **хувь** тогтмол хэвээр байна.

### Тархалт

**Таамаглал.** Хий дулааны тэнцвэрт, сонгодог, релятив бус. $v$-ээс $v + dv$ хүртэлх хурдтай молекулын эзлэх хувийг $f(v)\,dv$ гэе. Максвеллийн үр дүн:

$$
f(v) = 4\pi\left(\frac{m}{2\pi kT}\right)^{3/2} v^2\, e^{-mv^2/2kT} \tag{15}
$$

(15)-ыг Resnick, Halliday, Krane, Vol. 1, 22-р бүлгээс авав. Гаргалгаанд энд хөгжүүлэхгүй магадлалын онолын үндэслэл хэрэгтэй. Гэхдээ хоёр гол үржигдэхүүнийг нь ойлгоход амархан.

- $e^{-mv^2/2kT}$ бол **Больцманы үржигдэхүүн** $e^{-E/kT}$. Өндөр энергитэй төлөв ховор.
- $4\pi v^2$ бол хурдны огторгуй дахь $v$ радиустай бөмбөрцгийн гадаргуугийн талбай. Урт нь их хурдны вектор урт нь бага вектороос олон байдаг.

Нийт хувь нэгтэй тэнцэнэ: $\int_0^\infty f(v)\,dv = 1$.

**Графикийн хэлбэр.** Муруй тэгээс параболоор ($f \propto v^2$) эхэлнэ. Нэг оргилд хүрээд урт Гауссын "сүүл"-тэйгээр буурна. Муруй тэгш хэмтэй биш. $T$ өсөхөд оргил баруун тийш шилжиж намсах боловч муруйн доорх талбай нэг хэвээр. Ижил температурт хүнд хийн муруй бага хурдны орчимд илүү нарийн, өндөр байна.

### Гурван ердийн хурд

:::derivation Хамгийн их магадлалтай, дундаж ба квадрат дундаж хурд
$a = m/2kT$ гэж тэмдэглэе. Тэгвэл $f(v) = 4\pi (a/\pi)^{3/2} v^2 e^{-av^2}$.

**Хамгийн их магадлалтай хурд (most probable speed)** $v_p$ нь оргил дээр оршино. Уламжлалыг тэгтэй тэнцүүлнэ:

$$
\frac{d}{dv}\left(v^2 e^{-av^2}\right) = 2v\left(1 - av^2\right)e^{-av^2} = 0
$$

Оргил $v_p = 1/\sqrt a$ дээр байна.

**Дундаж хурд.** $\int_0^\infty v^3 e^{-av^2}dv$ хэрэгтэй. $u = v^2$ орлуулбал $du = 2v\,dv$:

$$
\int_0^\infty v^3 e^{-av^2}dv = \frac12\int_0^\infty u\,e^{-au}du = \frac{1}{2a^2}
$$

$4\pi (a/\pi)^{3/2}$-оор үржүүлбэл:

$$
\langle v\rangle = \int_0^\infty v f(v)\,dv = \frac{2}{\sqrt{\pi a}}
$$

**Хурдны квадратын дундаж.** Математикийн хүснэгтээс авсан Гауссын интеграл $I_0 = \int_0^\infty e^{-av^2}dv = \tfrac12\sqrt{\pi/a}$-аас эхэлнэ. $a$-гаар уламжлал авахад $-v^2$ үржигдэхүүн гарна. Хоёр удаа авбал

$$
\int_0^\infty v^4 e^{-av^2}dv = \frac{d^2 I_0}{da^2} = \frac{3\sqrt\pi}{8}\,a^{-5/2}
$$

Иймд $\langle v^2\rangle = 3/(2a)$.

$a$-г $m/2kT$-ээр солиход:

$$
v_p = \sqrt{\frac{2kT}{m}},\quad \langle v\rangle = \sqrt{\frac{8kT}{\pi m}},\quad v_{\text{rms}} = \sqrt{\frac{3kT}{m}} \tag{16}
$$
:::

Квадрат дундаж утга нь $f(v)$-г мэдэлгүйгээр олсон (8)-тай тохирч байна. Энэ бол хүчтэй шалгалт. Харьцаа нь бүх хий, бүх температурт адил:

$$
v_p : \langle v\rangle : v_{\text{rms}} = 1 : 1.128 : 1.225
$$

Урт сүүлээс болж дундаж нь хамгийн их магадлалтай утгаас их. Квадрат зэрэг дэвшүүлэхэд хурдан молекул илүү жинтэй болдог тул квадрат дундаж утга бүр их. $300\ \text{K}$ дэх N₂-ийн гурван хурд $422$, $476$, $517\ \text{m/s}$.

**Олимпиадын арга.** Олон хариу хэмжээсийн шинжилгээнээс гардаг. Молекулын аливаа ердийн хурд нь $\sqrt{kT/m}$-г цэвэр тоогоор үржүүлсэнтэй тэнцэх ёстой. Зөвхөн тэр цэвэр тоонд л интеграл хэрэгтэй.

:::example Дэлхий ямар хийг барьж үлдэж чадах вэ?
$300\ \text{K}$ дэх N₂ ба H₂-ийн квадрат дундаж хурдыг ол. Дараа нь Дэлхий азотоо хадгалж, харин устөрөгчөө алддагийг тайлбарла. Мултрах хурд (escape speed) $v_e = 11.2\ \text{km/s}$. Молекулууд дахин мөргөлдөлгүй гарч чадах агаар мандлын дээд давхарга $1000\ \text{K}$ орчим температуртай.

**Квадрат дундаж хурд.** (8)-ыг хэрэглэнэ:

$$
v_{\text{rms}}(\text{N}_2) = \sqrt{\frac{3\times8.31\times300}{0.0280}}\ \text{m/s} = 517\ \text{m/s}
$$

$$
v_{\text{rms}}(\text{H}_2) = \sqrt{\frac{3\times8.31\times300}{0.00202}}\ \text{m/s} = 1.92\times10^3\ \text{m/s}
$$

Хоёулаа $v_e$-ээс хамаагүй бага. Иймд тархалтын хурдан "сүүл"-ийг авч үзэх хэрэгтэй.

**Сүүл.** $u = v/v_p$, $x = v_e/v_p$ гэе. $v_e$-ээс хурдан молекулын хувь $(4/\sqrt\pi)\int_x^\infty u^2 e^{-u^2}du$. Интеграл доорх функцийг $u\cdot u\,e^{-u^2}$ гэж бичээд хэсэгчлэн интегралчилна:

$$
\int_x^\infty u^2 e^{-u^2}du = \frac{x}{2}e^{-x^2} + \frac12\int_x^\infty e^{-u^2}du
$$

$x \gg 1$ үед сүүлийн интеграл эхний гишүүнээс хамаагүй бага. Иймд эзлэх хувь

$$
F(v > v_e) \approx \frac{2x}{\sqrt\pi}\,e^{-x^2}
$$

**$1000\ \text{K}$ дэх тоон утга.** H₂-ийн хувьд $v_p = 2.87\ \text{km/s}$, $x = 3.90$. Эндээс $F \approx 1\times10^{-6}$. N₂-ийн хувьд $v_p = 0.771\ \text{km/s}$, $x = 14.5$. Эндээс $F \approx 10^{-90}$.

**Дүгнэлт.** Агаар мандлын дээд давхарга дахь сая устөрөгчийн молекул тутмын нэг нь орхин гарах хангалттай хурдтай. Мөргөлдөөн сүүлийг байнга нөхдөг тул алдагдал үргэлжилж, тэрбум жилийн туршид устөрөгч шавхагдана. Азотын хувьд энэ хувь маш бага тул бараг юу ч алдагдахгүй. Асар их ялгаа нь экспонентын зэргээс үүснэ: $x^2$ молекулын масстай пропорциональ.

**Юуг тооцоогүй вэ.** Бодит устөрөгч ихэвчлэн бүр хөнгөн дан атом хэлбэрээр алдагддаг бөгөөд алдагдлын бусад процесс ч явагддаг. Энэ үнэлгээ яг алдагдлын хурдыг биш, гол эффектийг харуулна.
:::

### Барометрийн томьёо

Өндрийн хувьд ч мөн Больцманы үржигдэхүүн гарч ирнэ. Агаар уулын орой дээрхээс газрын гадарга орчимд нягт байдаг.

**Таамаглал.** Агаар мандал тайван, бүх өндөрт нэг $T$ температуртай, $m$ масстай нэг төрлийн молекулаас тогтоно, $g$ тогтмол. Бодит температур өндрөөс хамааран өөрчлөгдөж, салхи агаарыг хутгадаг тул томьёо зөвхөн ойролцоо үнэлгээ юм.

:::derivation Барометрийн томьёо
**1-р алхам: нимгэн давхаргын тэнцвэр.** $h$ ба $h + dh$ өндрийн хооронд $A$ талбайтай хэвтээ давхарга авъя. Үйлчлэх хүчнүүд: доороос даралтын хүч $p(h)A$ дээшээ, дээрээс даралтын хүч $p(h+dh)A$ доошоо, хүндийн хүч $nmg\,A\,dh$ доошоо. Давхарга тайван тул

$$
p(h)A - p(h+dh)A - nmgA\,dh = 0
$$

Эндээс **гидростатик тэнцвэрийн** тэгшитгэл гарна:

$$
\frac{dp}{dh} = -nmg
$$

**2-р алхам: хийн хуулийг хэрэглэх.** (3)-аас $p = nkT$. $T$ тогтмол тул $dp = kT\,dn$. Иймд

$$
\frac{dn}{n} = -\frac{mg}{kT}\,dh
$$

**3-р алхам: интегралчлах.** Концентрац нь $n_0$ байх $h = 0$-оос эхлэн:

$$
\ln\frac{n}{n_0} = -\frac{mgh}{kT}
$$

Иймд

$$
n(h) = n_0\, e^{-mgh/kT} \tag{17}
$$

Тогтмол $T$ үед $p\propto n$ тул мөн $p(h) = p_0 e^{-mgh/kT}$.
:::

**Физик утга.** Экспонентын зэрэг нь потенциал энерги $mgh$-ийг дулааны энерги $kT$-д харьцуулсан харьцаа. Хүндийн хүч молекулуудыг доош татаж, дулааны хөдөлгөөн тарааж байдаг. Концентрац $e$ дахин буурах өндрийг **масштабын өндөр (scale height)** гэнэ:

$$
H = \frac{kT}{mg} = \frac{RT}{Mg} \tag{18}
$$

$273\ \text{K}$ дэх агаарын хувьд $H = 8.0\ \text{km}$. Нягт $H\ln 2 = 5.5\ \text{km}$ тутамд хоёр дахин буурна. Улаанбаатар далайн түвшнээс $1300\ \text{m}$ орчим өндөрт оршдог тул томьёогоор тэнд $p/p_0 = e^{-1.3/8.0} = 0.85$.

**Хязгаар.** $h \ll H$ үед $e^{-h/H} \approx 1 - h/H$ бөгөөд $p \approx p_0 - \rho_0 gh$. Энэ бол тогтмол нягттай шингэний танил хууль. $T \to \infty$ бол хүндийн хүч бараг нөлөөлөхгүй, нягт жигд болно.

**Олимпиадын арга.** Энэ сэтгэлгээ $U$ потенциал энергитэй аливаа хүчний хувьд ажиллана: тэнцвэрт $n \propto e^{-U/kT}$. Эргэж буй центрифугт, эргэх тооллын системд, $U = -\tfrac12 m\omega^2 r^2$ тул хүнд молекулууд их радиус дээр цуглана.

:::summary
$$
pV = \nu RT = NkT,\qquad p = \frac13 nm\langle v^2\rangle
$$

$$
\frac12 m\langle v^2\rangle = \frac32 kT,\qquad v_{\text{rms}} = \sqrt{\frac{3RT}{M}}
$$

$$
C_V = \frac f2 R,\qquad C_p - C_V = R,\qquad \gamma = 1 + \frac2f
$$

$$
v_p = \sqrt{\frac{2kT}{m}},\qquad \langle v\rangle = \sqrt{\frac{8kT}{\pi m}}
$$

$$
n(h) = n_0 e^{-mgh/kT}
$$
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 21-р бүлэг (температур ба идеал хийн хууль).
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 22-р бүлэг (даралтын кинетик онол, молекулын хурд, Максвеллийн тархалт).
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 23-р бүлэг (энергийн тэнцүү хуваарилалт, идеал хийн дулаан багтаамж).
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 15-р бүлэг (тайван шингэн ба агаар мандал дахь даралт).

<!-- figures: 1) molecule bouncing in a cube of side L with v_x reversing at the wall; 2) slanted cylinder of molecules reaching a wall patch in time dt; 3) diatomic molecule with its two rotation axes and the bond vibration; 4) sketch of C_V/R against temperature for a diatomic gas showing steps 3/2, 5/2, 7/2; 5) Maxwell distribution with v_p, mean and rms speeds marked, at two temperatures; 6) the same distribution with the escape-speed tail for H2 and N2; 7) force balance on a thin slab of atmosphere -->
<!-- omitted: mean free path, effusion through a small hole, real-gas (van der Waals) corrections, derivation of the Maxwell distribution and of the general equipartition theorem, adiabatic processes (belongs to the first-law note). The rotational and vibrational temperatures of N2 are standard molecular data, not from the project books. -->
