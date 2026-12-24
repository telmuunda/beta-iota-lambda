---
topic: electromagnetism
order: 42
sim: crossed-fields
summary_en: Use the Lorentz force, Ampère's law and Faraday's law to solve problems on charged-particle motion, motional EMF, inductance and LC oscillations.
summary_mn: Лоренцын хүч, Амперын хууль, Фарадейн хуулийг ашиглан цэнэгт бөөмийн хөдөлгөөн, хөдөлгөөний ЦХХ, индукцлэл, LC хэлбэлзлийн бодлого бодож сурна.
---

<!-- en -->
# Magnetic forces and electromagnetic induction

A magnetic field pushes on moving charges, and moving charges create magnetic fields. A changing magnetic flux drives currents. From these three facts we get cyclotron motion, generators, magnetic brakes and electric oscillators. Olympiad problems love this topic because it joins electricity to mechanics: you often need Newton's second law, energy conservation and a differential equation in the same solution.

## The Lorentz force

A point charge $q$ moving with velocity $\vec v$ in an electric field $\vec E$ and a magnetic field $\vec B$ feels the Lorentz force

$$
\vec F = q\left(\vec E + \vec v \times \vec B\right) \tag{1}
$$

This is an experimental law, so we do not derive it. In fact it defines $\vec E$ and $\vec B$. The unit of $B$ is the tesla: $1\ \text{T} = 1\ \text{N}/(\text{A}\cdot\text{m})$.

The magnetic part has magnitude $|q|vB\sin\theta$, where $\theta$ is the angle between $\vec v$ and $\vec B$. Its direction follows the right-hand rule for $\vec v \times \vec B$, and is reversed for a negative charge. It is always perpendicular to $\vec v$.

:::check
Does the magnetic force do work?
:::

:::answer
No. The power is $\vec F\cdot\vec v = q(\vec v\times\vec B)\cdot\vec v = 0$, because a cross product is perpendicular to both of its factors. A magnetic force can turn a velocity but cannot change the speed or the kinetic energy of a point charge. When a magnet seems to do work (lifting a nail, driving a motor), the energy comes from another source, such as a battery or the energy stored in the field.
:::

### Circular motion in a uniform field

We assume that $\vec B$ is uniform, there is no electric field, and the speed is much smaller than the speed of light. We also neglect gravity and the energy lost by radiation. Both approximations about speed and radiation fail for electrons in large accelerators.

:::derivation Radius and period of circular motion in B
Let $\vec v$ be perpendicular to $\vec B$.

1. The force $q\vec v\times\vec B$ is perpendicular to $\vec B$, so the particle never leaves the plane perpendicular to $\vec B$.
2. The force is perpendicular to $\vec v$, so the speed $v$ is constant.
3. The force therefore has the constant magnitude $|q|vB$ and is always at right angles to the motion. This is uniform circular motion.
4. Newton's second law along the radius gives

$$
|q|vB = \frac{mv^2}{r}
$$

5. Solving for the radius,

$$
r = \frac{mv}{|q|B} \tag{2}
$$

6. The period is the circumference divided by the speed:

$$
T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}, \qquad \omega_c = \frac{|q|B}{m} \tag{3}
$$
:::

The period does not depend on the speed. A faster particle moves on a larger circle, and the two effects cancel exactly. The cyclotron accelerator relies on this. It fails when $v$ approaches the speed of light.

Equation (2) can be written $p = |q|Br$, where $p$ is the momentum. This form stays true for relativistic particles, and it is how momenta are measured in particle detectors.

For a proton ($m = 1.67\times10^{-27}\ \text{kg}$) with $v = 1.0\times10^{6}\ \text{m/s}$ in $B = 0.50\ \text{T}$ we get $r \approx 2.1\ \text{cm}$ and $T \approx 0.13\ \mu\text{s}$.

If $\vec v$ also has a component $v_\parallel$ along $\vec B$, that component feels no force. The particle moves on a helix with radius $mv_\perp/(|q|B)$ and pitch $v_\parallel T$. The olympiad technique is to split the motion into parts that do not affect each other.

### Velocity selector

Let $\vec E$ and $\vec B$ be uniform and perpendicular to each other, and send a particle in perpendicular to both. If the electric and magnetic forces are opposite and equal, the particle goes straight:

$$
qE = qvB \quad\Longrightarrow\quad v = \frac{E}{B} \tag{4}
$$

The charge and mass cancel. Only particles with this speed pass through a narrow exit slit. Faster ones are bent toward the magnetic force, slower ones toward the electric force. With $E = 1.0\times10^{5}\ \text{V/m}$ and $B = 0.10\ \text{T}$ the selected speed is $1.0\times10^{6}\ \text{m/s}$.

### Crossed fields and drift

Now let a particle move with any velocity in $\vec E = E\,\hat y$ and $\vec B = B\,\hat z$. The trick is to **choose the right frame**. We assume $E/B$ is much smaller than the speed of light.

Write $\vec v = \vec v_d + \vec u$ with the constant velocity $\vec v_d = (E/B)\,\hat x$. Since $\hat x\times\hat z = -\hat y$, we have $\vec v_d\times\vec B = -E\,\hat y$. Then (1) becomes

$$
m\frac{d\vec u}{dt} = q\left(E\,\hat y + \vec v_d\times\vec B + \vec u\times\vec B\right) = q\,\vec u\times\vec B \tag{5}
$$

The electric field has disappeared. In the plane perpendicular to $\vec B$ the motion is a circle at frequency $\omega_c$ whose centre drifts with velocity $\vec v_d = \vec E\times\vec B/B^2$. The drift is perpendicular to both fields and does not depend on $q$ or $m$.

A particle released from rest has $\vec u(0) = -\vec v_d$. Its path is a cycloid:

$$
x = \frac{E}{B\omega_c}\left(\omega_c t - \sin\omega_c t\right), \qquad y = \frac{E}{B\omega_c}\left(1-\cos\omega_c t\right) \tag{6}
$$

Here $q>0$. The greatest height is $2mE/(qB^2)$, and the greatest speed, reached at the top, is $2E/B$. As a check, the work done by the electric field up to the top is $qE\cdot 2mE/(qB^2) = \tfrac12 m(2E/B)^2$. Practise this with [problem №8](#/problems/p08-crossed-fields).

### Force on a current-carrying wire

We take a straight wire of length $L$ and cross-section $A$ in a uniform field. It carries a steady current $I$.

:::derivation Force on a wire from the Lorentz force
1. Let there be $n$ charge carriers per unit volume, each of charge $q$, with average drift velocity $\vec u_d$. Their random thermal velocities average to zero.
2. The wire segment holds $nAL$ carriers, so the total magnetic force on them is $nAL\,q\,\vec u_d\times\vec B$.
3. The current is $I = nqu_dA$.
4. Let the vector $\vec L$ have length $L$ and point along the current. Then $nAL\,q\,\vec u_d = I\vec L$, and

$$
\vec F = I\,\vec L\times\vec B \tag{7}
$$

Collisions and internal electric forces pass this force from the carriers to the metal lattice.
:::

For a curved wire, add the pieces: $\vec F = I\int d\vec l\times\vec B$. In a uniform field the integral of $d\vec l$ is just the vector from one end to the other. So a closed loop feels no net force in a uniform field, although it can feel a torque.

## Sources of magnetic field

### The Biot–Savart law

A short element $d\vec l$ of a wire carrying a steady current $I$ produces at displacement $\vec r$ the field

$$
d\vec B = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec l\times\hat r}{r^2} \tag{8}
$$

with $\mu_0 \approx 4\pi\times10^{-7}\ \text{T}\cdot\text{m/A}$. We take (8) from experiment (Resnick, Halliday, Krane, chapter 33). It falls as $1/r^2$, like Coulomb's law, but its direction is given by a cross product.

Ampère's law follows from (8) for steady currents. Its general proof needs vector calculus, so we take it from the same chapter:

$$
\oint \vec B\cdot d\vec l = \mu_0 I_{\text{enc}} \tag{9}
$$

Here $I_{\text{enc}}$ is the net current through any surface bounded by the loop, counted positive by the right-hand rule. Ampère's law is always true for steady currents, but it is *useful* only when symmetry lets us take $B$ out of the integral. This is the same strategy as with Gauss's law in [Electrostatics and Gauss's law](#/notes/electrostatics-and-gauss). We also use Gauss's law for magnetism: the net magnetic flux out of any closed surface is zero.

### Long straight wire

:::derivation Field of a long straight wire
Assume an infinitely long, thin, straight wire. This is good when the distance $r$ is much smaller than the distance to the ends.

1. By symmetry, the magnitude of $B$ depends only on $r$.
2. By (8), each element gives a field perpendicular to both the wire and the radius. So the field lines are circles around the wire.
3. Take a circle of radius $r$ as the Ampère loop. $\vec B$ is parallel to $d\vec l$ and constant in size, so

$$
B\cdot 2\pi r = \mu_0 I \quad\Longrightarrow\quad B = \frac{\mu_0 I}{2\pi r} \tag{10}
$$
:::

A current of $10\ \text{A}$ gives $1.0\times10^{-4}\ \text{T}$ at $2.0\ \text{cm}$, a few times the Earth's field.

### Long solenoid

A solenoid is a long coil with $n$ turns per unit length. We assume it is tightly wound and much longer than its radius, and we look far from its ends.

:::derivation Field inside a solenoid
1. **Direction.** Nothing changes if we shift along the axis, so $\vec B$ cannot depend on the axial position. A radial component would give a net flux out of a coaxial closed cylinder, so it is zero. A circular Ampère loop inside the coil encloses no current, so there is no circling component inside. Hence $\vec B$ inside is parallel to the axis.
2. **Outside.** Take a rectangle lying wholly outside, with two sides of length $h$ parallel to the axis. It encloses no current, so the axial field is the same on both sides. Far away the field is zero, so the axial field is zero everywhere outside (in this ideal limit).
3. **Inside is uniform.** The same rectangle placed wholly inside shows that the field is the same at every radius.
4. **Value.** Now let one side of length $h$ lie inside and the other outside. Only the inside side contributes: the outer side has $B=0$, and the short sides are perpendicular to the axial field. The rectangle is pierced by $nh$ turns.
5. Ampère's law gives $Bh = \mu_0 n h I$, so

$$
B = \mu_0 n I \tag{11}
$$
:::

The field does not depend on the radius of the coil. With $n = 1000\ \text{m}^{-1}$ and $I = 2.0\ \text{A}$ we get $B = 2.5\ \text{mT}$. At the end of a long solenoid the axial field is half of (11): two such solenoids placed end to end must rebuild the full value. This superposition trick is worth remembering.

### On the axis of a ring

A ring has no loop on which Ampère's law helps, so we use Biot–Savart.

:::derivation Field on the axis of a circular ring
The ring has radius $a$ and current $I$. The point is on the axis at distance $x$ from the centre. The wire is thin compared with $a$.

1. Every element is at distance $\sqrt{a^2+x^2}$ and is perpendicular to the line joining it to the point. So

$$
dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl}{a^2+x^2}
$$

2. Components perpendicular to the axis cancel between opposite elements. The axial component is $dB$ multiplied by $a/\sqrt{a^2+x^2}$.
3. Integrating, $\int dl = 2\pi a$, so

$$
B(x) = \frac{\mu_0 I a^2}{2\left(a^2+x^2\right)^{3/2}} \tag{12}
$$
:::

At the centre $B = \mu_0 I/(2a)$. Far away, $x\gg a$, we get $B\approx\mu_0 I a^2/(2x^3)$. This is the $1/x^3$ fall-off of a magnetic dipole with moment $I\pi a^2$. A small bar magnet behaves in the same way far from itself.

## Faraday's and Lenz's laws

### Magnetic flux

The flux of $\vec B$ through a surface is

$$
\Phi = \int \vec B\cdot d\vec A \tag{13}
$$

For a flat loop in a uniform field, $\Phi = BA\cos\theta$, where $\theta$ is the angle between $\vec B$ and the normal. The unit is the weber, $1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2$.

### Faraday's law

Experiment shows that a changing flux through a circuit produces an electromotive force (EMF), the work per unit charge done around the circuit:

$$
\mathcal E = -N\frac{d\Phi}{dt} \tag{14}
$$

Here $N$ is the number of turns, each with flux $\Phi$. This is a basic law (chapter 34 of the same book). The flux can change because $B$ changes, because the area changes, or because the loop turns. If $B$ changes while the circuit is at rest, the charges are driven by an induced electric field with $\oint\vec E\cdot d\vec l = -d\Phi/dt$. That field is not conservative, so it has no potential.

### Lenz's law is energy conservation

The minus sign in (14) is Lenz's law: **the induced current acts to oppose the change that causes it.** Suppose it helped instead. Push a magnet gently toward a ring. The induced current would pull the magnet in, the magnet would speed up, the current would grow, and so on. We would get kinetic energy and heat from nothing. So the induced current must resist, and the work you do against that resistance becomes electrical energy.

To find the direction:

1. Find the direction of the external flux through the loop.
2. Decide whether this flux is increasing or decreasing.
3. The induced field inside the loop is opposite to the external field if the flux increases, and along it if the flux decreases.
4. Get the current direction from the right-hand rule.

:::check
What sets the direction of the induced current?
:::

:::answer
The direction of the *change* of flux, not the direction of the field alone. The induced current makes a field that opposes that change. The same field direction gives opposite currents when the flux is rising and when it is falling.
:::

### Motional EMF

A straight rod of length $l$ moves with velocity $\vec v$ in a uniform field $\vec B$. We assume that $\vec v$, $\vec B$ and the rod are mutually perpendicular, and that $v$ is much smaller than the speed of light. The rod slides on two parallel conducting rails joined by a resistor $R$.

:::derivation Motional EMF from the Lorentz force
1. A charge $q$ in the rod is carried along with velocity $\vec v$. It feels the force $q\,\vec v\times\vec B$, of size $|q|vB$, directed along the rod.
2. The EMF is the work per unit charge done by this force along the rod:

$$
\mathcal E = \int (\vec v\times\vec B)\cdot d\vec l = Blv \tag{15}
$$

3. Check with flux. If $x$ is the distance from the resistor to the rod, then $\Phi = Blx$ and $|d\Phi/dt| = Blv$. The two methods agree.
:::

How can there be work if magnetic forces do none? The charge (take $q>0$) also drifts along the rod with speed $u$. The force from $v$ points along $u$ and has power $+qvBu$. The force from $u$ points against $v$ and has power $-quBv$. The total is zero. The second force tries to stop the rod, so whoever keeps the rod moving supplies the energy. The magnetic field only converts mechanical work into electrical work.

:::pitfall Using Blv when the directions are not perpendicular
$\mathcal E = Blv$ holds when $\vec v$, $\vec B$ and the rod are mutually perpendicular. In general use $\mathcal E = \int(\vec v\times\vec B)\cdot d\vec l$. For a straight rod in a uniform field this is $(\vec v\times\vec B)\cdot\vec l$. First take the cross product, then keep only its component along the rod. A rod moving parallel to $\vec B$, or along its own length, has no EMF between its ends.
:::

:::pitfall Losing the sign of the induced EMF
Students often drop the minus sign in (14), or apply it twice. Choose a positive normal for the loop. The right-hand rule then fixes the positive direction around the loop. Compute $-d\Phi/dt$ with these signs. Or find the size from $|d\Phi/dt|$ and the direction from Lenz's law. Do not mix the two methods. Always check that the resulting force opposes the motion.
:::

### A rod on rails

Now a constant force $F$ pulls the rod along the rails. We neglect friction, the resistance of the rod and rails, and the self-inductance of the circuit. We also neglect the small field made by the induced current.

:::derivation Motional EMF and the rod on rails: terminal velocity
1. By (15) the EMF is $Blv$, so the current is $I = Blv/R$.
2. By (7) the field pushes on the rod with force $IlB$. By Lenz's law it points against the motion:

$$
F_B = \frac{B^2l^2}{R}\,v \tag{16}
$$

3. Newton's second law:

$$
m\frac{dv}{dt} = F - \frac{B^2l^2}{R}\,v \tag{17}
$$

4. The speed stops changing when the right side is zero:

$$
v_t = \frac{FR}{B^2l^2} \tag{18}
$$

5. Define $\tau = mR/(B^2l^2)$. Then (17) reads $dv/dt = (v_t - v)/\tau$. Separating variables with $v(0)=0$ gives $\ln\left[(v_t-v)/v_t\right] = -t/\tau$, so

$$
v(t) = v_t\left(1-e^{-t/\tau}\right) \tag{19}
$$
:::

Check the limits. For $t\ll\tau$ we get $v\approx Ft/m$: there is almost no current yet. For $t\gg\tau$ the speed is $v_t$. A larger $R$ means a weaker current and a higher terminal speed. If $R\to\infty$ (open circuit) there is no braking at all.

At terminal speed the mechanical power is $Fv_t$ and the heating power is $\mathcal E^2/R = B^2l^2v_t^2/R$. Using (18), they are equal. On tilted rails with $\vec B$ perpendicular to their plane, simply replace $F$ by $mg\sin\theta$.

:::example A rod sliding on rails: velocity against time
**Problem.** Take $l = 0.50\ \text{m}$, $B = 0.80\ \text{T}$, $R = 2.0\ \Omega$, $m = 0.10\ \text{kg}$ and $F = 0.40\ \text{N}$. The rod starts from rest. (a) Find $v(t)$ and the values at $1.0\ \text{s}$ and $2.5\ \text{s}$. (b) After terminal speed is reached, $F$ is removed. How far does the rod still travel?

**(a)** First, $B^2l^2 = 0.16\ \text{T}^2\text{m}^2$. From (18), $v_t = 5.0\ \text{m/s}$. The time constant is $\tau = 1.25\ \text{s}$. So

$$
v(t) = 5.0\left(1-e^{-t/1.25}\right)\ \text{m/s}
$$

with $t$ in seconds. This gives $v(1.0\ \text{s}) \approx 2.8\ \text{m/s}$ and $v(2.5\ \text{s}) \approx 4.3\ \text{m/s}$. At terminal speed $\mathcal E = 2.0\ \text{V}$, $I = 1.0\ \text{A}$, and $I^2R = Fv_t = 2.0\ \text{W}$.

**(b)** Now $m\,dv/dt = -(B^2l^2/R)\,v$, so $v = v_t e^{-t/\tau}$, with $t$ counted from the moment of removal. The distance is

$$
s = \int_0^\infty v_t e^{-t/\tau}\,dt = v_t\tau \approx 6.3\ \text{m}
$$

**Shortcut.** Since $v = ds/dt$, we can integrate Newton's law directly: $mv_t = (B^2l^2/R)\,s$, which gives the same $s$. The charge that flows is $q = Bls/R = mv_t/(Bl) \approx 1.3\ \text{C}$. The total heat equals the initial kinetic energy, $\tfrac12 mv_t^2 \approx 1.3\ \text{J}$.
:::

### Eddy currents and magnetic braking

A solid piece of metal needs no wires to carry induced current. When the flux through some region of it changes, closed *eddy currents* appear inside. By Lenz's law the force on them opposes the relative motion. The braking force grows with speed, as in (16), and vanishes at rest. So it can slow a body but cannot hold it still.

:::check
Why does a copper plate swinging between magnet poles stop quickly?
:::

:::answer
As the plate enters or leaves the field, the flux through parts of it changes. Eddy currents appear, and the magnetic force on them opposes the motion. Their energy becomes heat in the copper, taken from the pendulum's mechanical energy. Cutting narrow slots in the plate breaks up the large current loops, raises their resistance and weakens the braking.
:::

:::example A ring falling past a magnet: why it slows
**Problem.** A vertical bar magnet stands on a table. A thin copper ring of radius $a$ falls coaxially around it. Explain why it falls with acceleration less than $g$. Estimate the terminal speed if the radial field at the ring is $B_r = 0.10\ \text{T}$. Copper has density $d = 8.9\times10^{3}\ \text{kg/m}^3$ and resistivity $\rho = 1.7\times10^{-8}\ \Omega\cdot\text{m}$.

**Why it slows.** The flux through the ring depends on its height. As the ring approaches the magnet from above, the flux grows; after it passes the middle of the magnet, the flux falls. In both stages a current flows, in opposite directions, and the force on it points upward, against the fall. At the middle the flux is at a maximum for an instant, so the current and force are zero there.

**Force.** Each element of the ring moves at speed $v$ across the radial field. The EMF has size $\mathcal E = |B_r|(2\pi a)v$. The axial field component gives no EMF here, because $\vec v$ is parallel to it. With ring resistance $R$, the current is $\mathcal E/R$ and the upward force is

$$
F = \frac{(2\pi a B_r)^2}{R}\,v
$$

**Terminal speed.** We idealise $B_r$ as constant over the part of the fall considered, and neglect self-inductance and air drag. Set $F = mg$. For wire cross-section $A$ we have $m = d\,(2\pi a A)$ and $R = \rho\,(2\pi a)/A$. Then

$$
v_t = \frac{mgR}{(2\pi a B_r)^2} = \frac{\rho\, d\, g}{B_r^2} \approx 0.15\ \text{m/s}
$$

The radius and thickness cancel. The time constant $v_t/g$ is only about $15\ \text{ms}$, so the ring settles almost at once. In a real magnet $B_r$ changes with height, so the speed changes too.

**Energy check.** At $v_t$ the lost gravitational power $mgv_t$ equals the heating power $I^2R$. A ring with a cut has an EMF across the gap but no current round the ring, so it falls freely.
:::

## Inductance

### Self-inductance

A current in a coil makes a flux through that same coil. With no magnetic materials the field, and so the flux, is proportional to $I$. We define the self-inductance $L$ by $N\Phi = LI$. Faraday's law then gives

$$
\mathcal E_L = -L\frac{dI}{dt} \tag{20}
$$

The unit is the henry, $1\ \text{H} = 1\ \text{V}\cdot\text{s/A}$. The EMF opposes changes of current, not the current itself.

:::derivation Self-inductance of a solenoid
Take a long solenoid of length $\ell$, cross-section $A$ and $N = n\ell$ turns. We neglect end effects.

1. From (11) the field is $B = \mu_0 nI$.
2. The flux through one turn is $\Phi = \mu_0 nIA$.
3. The total flux linkage is $N\Phi = \mu_0 n^2 A\ell\, I$.
4. Therefore

$$
L = \mu_0 n^2 A\ell = \frac{\mu_0 N^2 A}{\ell} \tag{21}
$$
:::

$L$ depends only on geometry and grows as $N^2$: more turns make more field, and each turn also adds to the linkage. For $N = 1000$, $\ell = 0.50\ \text{m}$ and $A = 1.0\times10^{-3}\ \text{m}^2$ we get $L \approx 2.5\ \text{mH}$.

### Energy in the magnetic field

:::derivation Energy of an inductor and energy density
1. To raise the current, the source must push charge against $\mathcal E_L$. The power stored (not counting resistive heating) is

$$
P = LI\frac{dI}{dt}
$$

2. Integrating from zero current,

$$
U = \int_0^I LI'\,dI' = \tfrac12 LI^2 \tag{22}
$$

3. For a solenoid, insert (21) and $I = B/(\mu_0 n)$:

$$
U = \frac{B^2}{2\mu_0}\,A\ell
$$

4. The field fills the volume $A\ell$, so the energy per unit volume is

$$
u_B = \frac{B^2}{2\mu_0} \tag{23}
$$
:::

We derived (23) for a solenoid, but it holds for any magnetic field in vacuum (chapter 36). It is the partner of $\tfrac12\varepsilon_0E^2$. A field of $1.0\ \text{T}$ stores about $4.0\times10^{5}\ \text{J/m}^3$. The energy method is powerful: forces often follow from how $U$ changes when something moves.

### The RL circuit

A battery of EMF $\mathcal E$ is connected at $t=0$ to a resistor $R$ and an inductor $L$ in series. The battery and wires are ideal.

:::derivation Current in an RL circuit
1. Going once around the loop,

$$
\mathcal E - L\frac{dI}{dt} = IR
$$

2. Let $I_0 = \mathcal E/R$ and $\tau_L = L/R$. Then $dI/dt = (I_0 - I)/\tau_L$.
3. This has the same form as the rod equation. With $I(0)=0$,

$$
I(t) = \frac{\mathcal E}{R}\left(1-e^{-t/\tau_L}\right), \qquad \tau_L = \frac{L}{R} \tag{24}
$$
:::

If the battery is then replaced by a wire, $L\,dI/dt = -IR$, so $I = I_i e^{-t/\tau_L}$, where $I_i$ is the current at that moment and $t$ restarts from zero. The heat produced is $\int_0^\infty I^2R\,dt = \tfrac12 LI_i^2$, exactly the stored energy.

**Technique.** The current through an inductor cannot jump, because that would need an infinite EMF. So just after switching, an inductor that carried no current acts as a break. Long afterwards, in a DC circuit, an ideal inductor acts as a plain wire. Compare the capacitor in [DC and RC circuits](#/notes/dc-and-rc-circuits), where the voltage cannot jump and $\tau = RC$. For $L = 2.5\ \text{mH}$ and $R = 5.0\ \Omega$, $\tau_L = 0.50\ \text{ms}$.

## LC oscillations

Connect a charged capacitor $C$ to an inductor $L$. We neglect resistance and radiation. In a real circuit resistance slowly damps the oscillation.

:::derivation LC frequency
1. Let $q$ be the charge on one plate and $I = dq/dt$ the current flowing onto that plate.
2. The total energy is shared between the two elements:

$$
U = \frac{q^2}{2C} + \tfrac12 LI^2 \tag{25}
$$

3. Nothing dissipates energy, so $dU/dt = 0$:

$$
\frac{q}{C}\,I + LI\frac{dI}{dt} = 0
$$

4. This holds at all times, including when $I$ is not zero, so we cancel $I$:

$$
\frac{d^2q}{dt^2} = -\frac{1}{LC}\,q \tag{26}
$$

The loop rule $L\,dI/dt + q/C = 0$ gives the same equation.

5. This is the equation of simple harmonic motion. Its solution is $q = Q\cos(\omega t+\varphi)$ with

$$
\omega = \frac{1}{\sqrt{LC}}, \qquad T = 2\pi\sqrt{LC} \tag{27}
$$
:::

The constants $Q$ and $\varphi$ come from the initial charge and current. The current is $I = -\omega Q\sin(\omega t+\varphi)$. The energy moves from the capacitor to the inductor and back twice in each period, while the sum stays $Q^2/(2C)$.

### The mass on a spring

| Mass on a spring | LC circuit |
| --- | --- |
| displacement $x$ | charge $q$ |
| velocity $v = dx/dt$ | current $I = dq/dt$ |
| mass $m$ | inductance $L$ |
| spring constant $k$ | $1/C$ |
| kinetic energy $\tfrac12 mv^2$ | magnetic energy $\tfrac12 LI^2$ |
| potential energy $\tfrac12 kx^2$ | electric energy $q^2/(2C)$ |
| momentum $mv$ | flux linkage $LI$ |
| damping coefficient $b$ | resistance $R$ |
| $\omega = \sqrt{k/m}$ | $\omega = 1/\sqrt{LC}$ |

Use the table to translate problems. Inductance is electrical inertia. A small capacitance is a stiff spring.

For $L = 2.5\ \text{mH}$ and $C = 1.0\ \mu\text{F}$ we get $\omega = 2.0\times10^{4}\ \text{rad/s}$ and $f = \omega/2\pi \approx 3.2\ \text{kHz}$. If the capacitor starts at $V_0 = 10\ \text{V}$, energy conservation $\tfrac12 CV_0^2 = \tfrac12 LI_{\max}^2$ gives $I_{\max} = V_0\sqrt{C/L} = 0.20\ \text{A}$.

:::check
In an LC circuit the capacitor is momentarily uncharged. Does the current stop?
:::

:::answer
No, the current is largest then. All the energy is magnetic. This is the mass passing through the equilibrium point at top speed.
:::

:::summary
Lorentz force and circular motion:

$$
\vec F = q(\vec E+\vec v\times\vec B), \qquad r = \frac{mv}{|q|B}, \qquad T = \frac{2\pi m}{|q|B}
$$

Drift and wire force:

$$
\vec v_d = \frac{\vec E\times\vec B}{B^2}, \qquad \vec F = I\,\vec L\times\vec B
$$

Fields of a wire, a solenoid and a ring:

$$
B = \frac{\mu_0 I}{2\pi r}, \qquad B = \mu_0 nI, \qquad B = \frac{\mu_0 Ia^2}{2(a^2+x^2)^{3/2}}
$$

Induction:

$$
\mathcal E = -N\frac{d\Phi}{dt}, \qquad \mathcal E = Blv, \qquad v_t = \frac{FR}{B^2l^2}
$$

Inductance and oscillations:

$$
L = \frac{\mu_0 N^2A}{\ell}, \quad U = \tfrac12 LI^2, \quad u_B = \frac{B^2}{2\mu_0}, \quad \tau_L = \frac{L}{R}, \quad \omega = \frac{1}{\sqrt{LC}}
$$
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Volume 2, chapter 32 (magnetic force, circulating charges, force on a wire).
- Resnick, Halliday, Krane, *Physics*, Volume 2, chapter 33 (Biot–Savart law, Ampère's law, wire and solenoid).
- Resnick, Halliday, Krane, *Physics*, Volume 2, chapter 34 (Faraday's and Lenz's laws, motional EMF, induced electric fields, eddy currents).
- Resnick, Halliday, Krane, *Physics*, Volume 2, chapter 36 (inductance, LR circuits, magnetic energy, electromagnetic oscillations).
- Resnick, Halliday, Krane, *Physics*, Volume 1, chapter 17 (simple harmonic motion, for the spring analogy).

<!-- mn -->
# Соронзон хүч ба цахилгаан соронзон индукц

Соронзон орон хөдөлж буй цэнэгт хүчээр үйлчилдэг бөгөөд хөдөлж буй цэнэг өөрөө соронзон орон үүсгэдэг. Харин хувьсах соронзон урсгал гүйдэл төрүүлдэг. Эдгээр гурван баримтаас циклотроны хөдөлгөөн, генератор, соронзон тормоз, цахилгаан хэлбэлзүүр гарч ирнэ. Энэ сэдэв цахилгааныг механиктай холбодог тул олимпиадын бодлогод их ордог: нэг бодолтод Ньютоны хоёрдугаар хууль, энергийн хадгалалт, дифференциал тэгшитгэл гурвыг зэрэг хэрэглэх нь олонтаа.

## Лоренцын хүч

Цахилгаан орон $\vec E$ ба соронзон орон $\vec B$ дотор $\vec v$ хурдтай хөдөлж буй $q$ цэгэн цэнэгт Лоренцын хүч (Lorentz force) үйлчилнэ:

$$
\vec F = q\left(\vec E + \vec v \times \vec B\right) \tag{1}
$$

Энэ бол туршлагаас гарсан хууль тул бид үүнийг гаргахгүй. Үнэн хэрэгтээ энэ нь $\vec E$, $\vec B$ хоёрын тодорхойлолт юм. $B$ буюу соронзон орны индукцийн (magnetic field) нэгж нь тесла: $1\ \text{T} = 1\ \text{N}/(\text{A}\cdot\text{m})$.

Соронзон хэсгийн модуль $|q|vB\sin\theta$ бөгөөд $\theta$ нь $\vec v$, $\vec B$ хоёрын хоорондох өнцөг. Чиглэлийг нь $\vec v \times \vec B$ вектор үржвэрийн баруун гарын дүрмээр олно, сөрөг цэнэгийн хувьд эсрэгээр эргүүлнэ. Энэ хүч үргэлж $\vec v$-д перпендикуляр.

:::check
Соронзон хүч ажил хийдэг үү?
:::

:::answer
Үгүй. Чадал нь $\vec F\cdot\vec v = q(\vec v\times\vec B)\cdot\vec v = 0$, учир нь вектор үржвэр үржигдэхүүн хоёуландаа перпендикуляр. Соронзон хүч хурдны чиглэлийг эргүүлж чадах боловч цэгэн цэнэгийн хурдны хэмжээ, кинетик энергийг өөрчилж чадахгүй. Соронз ажил хийж байгаа мэт харагдахад (хадаас өргөх, мотор эргүүлэх) энерги нь өөр эх үүсвэрээс, тухайлбал батарей эсвэл оронд хуримтлагдсан энергиэс гардаг.
:::

### Нэгэн төрлийн орон дахь тойргийн хөдөлгөөн

$\vec B$ нэгэн төрлийн, цахилгаан орон байхгүй, хурд нь гэрлийн хурдаас хамаагүй бага гэж үзнэ. Мөн хүндийн хүч болон цацаргалтаар алдах энергийг тооцохгүй. Том хурдасгуур дахь электроны хувьд хурд болон цацаргалтын тухай эдгээр ойролцоо хоёулан биелэхгүй.

:::derivation B орон дахь тойргийн хөдөлгөөний радиус ба үе
$\vec v$ нь $\vec B$-д перпендикуляр байг.

1. $q\vec v\times\vec B$ хүч $\vec B$-д перпендикуляр тул бөөм $\vec B$-д перпендикуляр хавтгайгаас хэзээ ч гарахгүй.
2. Хүч $\vec v$-д перпендикуляр тул хурдны хэмжээ $v$ тогтмол.
3. Иймд хүчний модуль $|q|vB$ тогтмол бөгөөд хөдөлгөөний чиглэлд үргэлж тэгш өнцөгтэй. Энэ нь жигд тойргийн хөдөлгөөн юм.
4. Радиусын дагуух Ньютоны хоёрдугаар хууль:

$$
|q|vB = \frac{mv^2}{r}
$$

5. Радиусыг олбол

$$
r = \frac{mv}{|q|B} \tag{2}
$$

6. Үе нь тойргийн уртыг хурдад хуваасантай тэнцүү:

$$
T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}, \qquad \omega_c = \frac{|q|B}{m} \tag{3}
$$
:::

Эргэлтийн үе хурдаас хамаарахгүй. Хурдан бөөм том тойргоор явдаг бөгөөд энэ хоёр нөлөө яг бие биеэ нөхнө. Циклотрон хурдасгуур үүн дээр тулгуурладаг. Хурд гэрлийн хурдад ойртоход энэ нь биелэхээ болино.

(2) тэгшитгэлийг $p = |q|Br$ гэж бичиж болно, энд $p$ нь импульс (momentum). Энэ хэлбэр релятивист бөөмд ч үнэн хэвээр бөгөөд бөөмийн детекторт импульсийг ингэж хэмждэг.

$B = 0.50\ \text{T}$ орон дахь $v = 1.0\times10^{6}\ \text{m/s}$ хурдтай протоны ($m = 1.67\times10^{-27}\ \text{kg}$) хувьд $r \approx 2.1\ \text{cm}$, $T \approx 0.13\ \mu\text{s}$.

Хэрэв $\vec v$ нь $\vec B$-ийн дагуу $v_\parallel$ байгуулагчтай бол тэр байгуулагчид хүч үйлчлэхгүй. Бөөм $mv_\perp/(|q|B)$ радиустай, $v_\parallel T$ алхамтай мушгиа шугамаар хөдөлнө. Олимпиадын арга бол хөдөлгөөнийг бие биедээ нөлөөлөхгүй хэсгүүдэд задлах явдал.

### Хурдны шүүлтүүр

$\vec E$, $\vec B$ нэгэн төрлийн, харилцан перпендикуляр байг. Бөөмийг хоёуланд нь перпендикуляр оруулъя. Цахилгаан ба соронзон хүч тэнцүү, эсрэг чиглэлтэй бол бөөм шулуунаар явна:

$$
qE = qvB \quad\Longrightarrow\quad v = \frac{E}{B} \tag{4}
$$

Цэнэг ба масс хураагдана. Зөвхөн ийм хурдтай бөөм нарийн гарах завсраар өнгөрнө. Хурдан бөөм соронзон хүчний тал руу, удаан бөөм цахилгаан хүчний тал руу хазайна. $E = 1.0\times10^{5}\ \text{V/m}$, $B = 0.10\ \text{T}$ үед шүүгдэх хурд $1.0\times10^{6}\ \text{m/s}$.

### Огтлолцсон орон ба дрейф

Одоо бөөм $\vec E = E\,\hat y$, $\vec B = B\,\hat z$ орон дотор дурын хурдтайгаар хөдөлж байг. Гол арга нь **тохиромжтой тооллын системийг сонгох**. $E/B$ нь гэрлийн хурдаас хамаагүй бага гэж үзнэ.

$\vec v = \vec v_d + \vec u$ гэж бичье, энд $\vec v_d = (E/B)\,\hat x$ тогтмол хурд. $\hat x\times\hat z = -\hat y$ тул $\vec v_d\times\vec B = -E\,\hat y$. Тэгвэл (1) тэгшитгэл дараах хэлбэртэй болно:

$$
m\frac{d\vec u}{dt} = q\left(E\,\hat y + \vec v_d\times\vec B + \vec u\times\vec B\right) = q\,\vec u\times\vec B \tag{5}
$$

Цахилгаан орон алга боллоо. $\vec B$-д перпендикуляр хавтгайд хөдөлгөөн нь $\omega_c$ давтамжтай тойрог бөгөөд түүний төв $\vec v_d = \vec E\times\vec B/B^2$ хурдаар шилжинэ (дрейфийн хурд, drift velocity). Дрейф хоёр оронд перпендикуляр бөгөөд $q$, $m$-ээс хамаарахгүй.

Тайван байдлаас тавьсан бөөмийн хувьд $\vec u(0) = -\vec v_d$. Түүний мөр циклоид байна:

$$
x = \frac{E}{B\omega_c}\left(\omega_c t - \sin\omega_c t\right), \qquad y = \frac{E}{B\omega_c}\left(1-\cos\omega_c t\right) \tag{6}
$$

Энд $q>0$. Хамгийн их өндөр $2mE/(qB^2)$, оройн цэг дээр хүрэх хамгийн их хурд $2E/B$. Шалгавал: орой хүртэл цахилгаан орны хийсэн ажил $qE\cdot 2mE/(qB^2) = \tfrac12 m(2E/B)^2$. Үүнийг [№8 бодлого](#/problems/p08-crossed-fields) дээр дадлагажуулаарай.

### Гүйдэлтэй дамжуулагчид үйлчлэх хүч

Нэгэн төрлийн орон дахь $L$ урттай, $A$ хөндлөн огтлолтой шулуун утсыг авъя. Түүгээр тогтмол $I$ гүйдэл гүйнэ.

:::derivation Лоренцын хүчнээс утсанд үйлчлэх хүчийг гаргах
1. Нэгж эзэлхүүнд $q$ цэнэгтэй $n$ зөөгч байх ба тэдгээрийн дрейфийн дундаж хурд $\vec u_d$ байг. Дулааны эмх замбараагүй хурдны дундаж тэг.
2. Утасны энэ хэсэгт $nAL$ зөөгч байгаа тул тэдгээрт үйлчлэх нийт соронзон хүч $nAL\,q\,\vec u_d\times\vec B$.
3. Гүйдлийн хүч $I = nqu_dA$.
4. $\vec L$ вектор $L$ урттай, гүйдлийн дагуу чиглэсэн байг. Тэгвэл $nAL\,q\,\vec u_d = I\vec L$ бөгөөд

$$
\vec F = I\,\vec L\times\vec B \tag{7}
$$

Мөргөлдөөн болон дотоод цахилгаан хүчээр дамжин энэ хүч зөөгчдөөс металлын торонд очно.
:::

Муруй утасны хувьд хэсгүүдийг нэмнэ: $\vec F = I\int d\vec l\times\vec B$. Нэгэн төрлийн орон дотор $d\vec l$-ийн интеграл нь зүгээр л нэг үзүүрээс нөгөөд татсан вектор. Тиймээс нэгэн төрлийн орон дахь битүү хүрээнд нийлбэр хүч үйлчлэхгүй, харин хүчний момент үйлчилж болно.

## Соронзон орны үүсгүүр

### Био–Саварын хууль

Тогтмол $I$ гүйдэлтэй утасны богино $d\vec l$ элемент $\vec r$ байршилд дараах орон үүсгэнэ (Biot–Savart law):

$$
d\vec B = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec l\times\hat r}{r^2} \tag{8}
$$

Энд $\mu_0 \approx 4\pi\times10^{-7}\ \text{T}\cdot\text{m/A}$. (8)-ыг бид туршлагын хууль болгон авна (Resnick, Halliday, Krane, 33-р бүлэг). Орон Кулоны хууль шиг $1/r^2$-аар буурдаг боловч чиглэл нь вектор үржвэрээр тодорхойлогдоно.

Тогтмол гүйдлийн хувьд Амперын хууль (Ampère's law) (8)-аас мөрддөг. Ерөнхий баталгаанд вектор анализ хэрэгтэй тул мөн тэр бүлгээс шууд авна:

$$
\oint \vec B\cdot d\vec l = \mu_0 I_{\text{enc}} \tag{9}
$$

Энд $I_{\text{enc}}$ нь хүрээгээр хязгаарлагдсан дурын гадаргуугаар нэвтрэх нийлбэр гүйдэл бөгөөд баруун гарын дүрмээр эерэг тэмдгийг нь тогтооно. Амперын хууль тогтмол гүйдэлд үргэлж үнэн, гэхдээ тэгш хэмийн ачаар $B$-г интегралаас гаргаж болох үед л *хэрэг болно*. Энэ нь [Электростатик ба Гауссын хууль](#/notes/electrostatics-and-gauss) тэмдэглэл дэх Гауссын хуультай ижил арга. Мөн соронзон орны Гауссын хуулийг хэрэглэнэ: дурын битүү гадаргуугаар гарах нийт соронзон урсгал тэг.

### Урт шулуун гүйдэл

:::derivation Урт шулуун утасны орон
Утсыг төгсгөлгүй урт, нарийн, шулуун гэж үзнэ. $r$ зай нь үзүүр хүртэлх зайнаас хамаагүй бага үед энэ сайн ойролцоо.

1. Тэгш хэмээс $B$-ийн модуль зөвхөн $r$-ээс хамаарна.
2. (8) ёсоор элемент бүрийн орон утас ба радиус хоёуланд нь перпендикуляр. Иймд хүчний шугамууд утсыг тойрсон тойргууд.
3. Амперын хүрээгээр $r$ радиустай тойрог авна. $\vec B$ нь $d\vec l$-тэй параллель, хэмжээ нь тогтмол тул

$$
B\cdot 2\pi r = \mu_0 I \quad\Longrightarrow\quad B = \frac{\mu_0 I}{2\pi r} \tag{10}
$$
:::

$10\ \text{A}$ гүйдэл $2.0\ \text{cm}$ зайд $1.0\times10^{-4}\ \text{T}$ орон үүсгэнэ. Энэ нь дэлхийн соронзон орноос хэд дахин их.

### Урт соленоид

Соленоид бол нэгж уртад $n$ ороодостой урт ороомог. Нягт ороосон, урт нь радиусаасаа хамаагүй их гэж үзээд үзүүрээс нь хол хэсгийг авч үзнэ.

:::derivation Соленоид доторх орон
1. **Чиглэл.** Тэнхлэгийн дагуу шилжихэд юу ч өөрчлөгдөхгүй тул $\vec B$ тэнхлэгийн дагуух байрлалаас хамаарахгүй. Радиал байгуулагч байвал ижил тэнхлэгтэй битүү цилиндрээс нийт урсгал гарах тул тэр нь тэг. Ороомог доторх дугуй Амперын хүрээ ямар ч гүйдэл агуулахгүй тул дотор нь тойрсон байгуулагч байхгүй. Иймд доторх $\vec B$ тэнхлэгтэй параллель.
2. **Гадна тал.** Хоёр тал нь тэнхлэгтэй параллель, $h$ урттай, бүхлээрээ гадна орших тэгш өнцөгт авъя. Энэ нь гүйдэл агуулахгүй тул хоёр тал дээрх тэнхлэгийн дагуух орон ижил. Маш хол зайд орон тэг тул гадна тэнхлэгийн дагуух орон хаа сайгүй тэг (энэ идеал тохиолдолд).
3. **Дотор нь нэгэн төрлийн.** Мөн тэр тэгш өнцөгтийг бүхлээр нь дотор байрлуулбал орон бүх радиус дээр ижил болох нь харагдана.
4. **Хэмжээ.** Одоо $h$ урттай нэг тал дотор, нөгөө нь гадна байг. Зөвхөн дотоод тал хувь нэмэр өгнө: гадна талд $B=0$, богино талууд тэнхлэгийн дагуух оронд перпендикуляр. Тэгш өнцөгтийг $nh$ ороодос нэвтэрнэ.
5. Амперын хуулиар $Bh = \mu_0 n h I$, эндээс

$$
B = \mu_0 n I \tag{11}
$$
:::

Орон ороомгийн радиусаас хамаарахгүй. $n = 1000\ \text{m}^{-1}$, $I = 2.0\ \text{A}$ үед $B = 2.5\ \text{mT}$. Урт соленоидын үзүүр дээрх тэнхлэгийн орон (11)-ийн хагастай тэнцэнэ: ийм хоёр соленоидыг залгахад бүтэн утга гарах ёстой. Энэ суперпозицийн аргыг тогтоож аваарай.

### Цагирагийн тэнхлэг дээрх орон

Цагирагийн хувьд Амперын хуульд тохирох хүрээ олдохгүй тул Био–Саварын хуулийг хэрэглэнэ.

:::derivation Дугуй цагирагийн тэнхлэг дээрх орон
Цагираг $a$ радиустай, $I$ гүйдэлтэй. Цэг нь тэнхлэг дээр төвөөс $x$ зайд байна. Утас нь $a$-тай харьцуулахад нарийн.

1. Элемент бүр цэгээс $\sqrt{a^2+x^2}$ зайтай бөгөөд цэгтэй холбосон шулуунд перпендикуляр. Иймд

$$
dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl}{a^2+x^2}
$$

2. Тэнхлэгт перпендикуляр байгуулагчид эсрэг талын элементүүдийн хооронд устана. Тэнхлэгийн байгуулагч нь $dB$-г $a/\sqrt{a^2+x^2}$-аар үржүүлсэнтэй тэнцэнэ.
3. $\int dl = 2\pi a$ тул интегралчилбал

$$
B(x) = \frac{\mu_0 I a^2}{2\left(a^2+x^2\right)^{3/2}} \tag{12}
$$
:::

Төв дээр $B = \mu_0 I/(2a)$. Алс зайд, $x\gg a$ үед $B\approx\mu_0 I a^2/(2x^3)$. Энэ бол $I\pi a^2$ моменттой соронзон диполийн $1/x^3$ бууралт. Жижиг шулуун соронз өөрөөсөө хол зайд мөн ингэж харагддаг.

## Фарадей ба Ленцийн хууль

### Соронзон урсгал

Гадаргуугаар нэвтрэх $\vec B$-ийн урсгал (magnetic flux):

$$
\Phi = \int \vec B\cdot d\vec A \tag{13}
$$

Нэгэн төрлийн орон дахь хавтгай хүрээний хувьд $\Phi = BA\cos\theta$, энд $\theta$ нь $\vec B$ ба нормалийн хоорондох өнцөг. Нэгж нь вебер, $1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2$.

### Фарадейн хууль

Хэлхээгээр нэвтрэх урсгал өөрчлөгдөхөд цахилгаан хөдөлгөгч хүч, товчоор ЦХХ (electromotive force) үүсдэгийг туршлага харуулдаг. ЦХХ гэдэг нь хэлхээг бүтэн тойроход нэгж цэнэг дээр хийх ажил:

$$
\mathcal E = -N\frac{d\Phi}{dt} \tag{14}
$$

Энд $N$ нь тус бүр $\Phi$ урсгалтай ороодсын тоо. Энэ бол суурь хууль (мөн номын 34-р бүлэг). Урсгал нь $B$ өөрчлөгдөх, талбай өөрчлөгдөх эсвэл хүрээ эргэх замаар өөрчлөгдөж болно. Хэлхээ тайван байхад $B$ өөрчлөгдвөл цэнэгүүдийг индукцийн цахилгаан орон хөдөлгөнө: $\oint\vec E\cdot d\vec l = -d\Phi/dt$. Энэ орон консерватив биш тул потенциалгүй.

### Ленцийн дүрэм бол энергийн хадгалалт

(14) дэх хасах тэмдэг бол Ленцийн дүрэм (Lenz's law): **индукцийн гүйдэл өөрийгөө үүсгэсэн өөрчлөлтийг эсэргүүцэх чиглэлтэй.** Харин ч тусалдаг гэж төсөөлье. Соронзыг цагираг руу зөөлөн түлхэхэд индукцийн гүйдэл соронзыг татаж, соронз хурдсаж, гүйдэл өсөх мэтээр үргэлжилнэ. Бид юу ч үгүйгээс кинетик энерги, дулаан гаргаж авах болно. Иймд индукцийн гүйдэл эсэргүүцэх ёстой бөгөөд тэр эсэргүүцлийн эсрэг таны хийсэн ажил цахилгаан энерги болдог.

Чиглэлийг олох дараалал:

1. Хүрээгээр нэвтрэх гадаад урсгалын чиглэлийг ол.
2. Энэ урсгал өсөж байна уу, буурч байна уу гэдгийг тогтоо.
3. Урсгал өсөж байвал хүрээн доторх индукцийн орон гадаад орны эсрэг, буурч байвал дагуу чиглэнэ.
4. Баруун гарын дүрмээр гүйдлийн чиглэлийг ол.

:::check
Индукцийн гүйдлийн чиглэлийг юу тодорхойлдог вэ?
:::

:::answer
Гадаад орны чиглэл дангаараа биш, харин урсгалын *өөрчлөлтийн* чиглэл. Индукцийн гүйдэл тэр өөрчлөлтийг эсэргүүцэх орон үүсгэнэ. Орны чиглэл ижил байсан ч урсгал өсөх үед болон буурах үед гүйдэл эсрэг чиглэлтэй байна.
:::

### Хөдөлгөөний ЦХХ

$l$ урттай шулуун саваа нэгэн төрлийн $\vec B$ орон дотор $\vec v$ хурдтай хөдөлнө. $\vec v$, $\vec B$, саваа гурав харилцан перпендикуляр, $v$ нь гэрлийн хурдаас хамаагүй бага гэж үзнэ. Саваа нь $R$ эсэргүүцлээр холбогдсон хоёр параллель дамжуулагч зам дээр гулсана.

:::derivation Лоренцын хүчнээс хөдөлгөөний ЦХХ-ийг гаргах
1. Саваан доторх $q$ цэнэг саваатай хамт $\vec v$ хурдаар зөөгдөнө. Түүнд савааны дагуу чиглэсэн, $|q|vB$ хэмжээтэй $q\,\vec v\times\vec B$ хүч үйлчилнэ.
2. ЦХХ нь энэ хүчний савааны дагуу нэгж цэнэг дээр хийх ажил:

$$
\mathcal E = \int (\vec v\times\vec B)\cdot d\vec l = Blv \tag{15}
$$

3. Урсгалаар шалгая. Эсэргүүцлээс саваа хүртэлх зай $x$ бол $\Phi = Blx$, $|d\Phi/dt| = Blv$. Хоёр арга тохирч байна.
:::

Соронзон хүч ажил хийдэггүй бол ажил хаанаас гарав? Цэнэг ($q>0$ гэж авъя) мөн савааны дагуу $u$ хурдаар дрейфлэнэ. $v$-ээс үүсэх хүч $u$-гийн дагуу чиглэх ба чадал нь $+qvBu$. $u$-гаас үүсэх хүч $v$-ийн эсрэг чиглэх ба чадал нь $-quBv$. Нийлбэр нь тэг. Хоёр дахь хүч савааг зогсоох гэж оролддог тул савааг хөдөлгөж байгаа этгээд энергийг нийлүүлнэ. Соронзон орон зөвхөн механик ажлыг цахилгаан ажил болгон хувиргадаг.

:::pitfall Чиглэлүүд перпендикуляр биш үед Blv хэрэглэх
$\mathcal E = Blv$ нь $\vec v$, $\vec B$, саваа гурав харилцан перпендикуляр үед биелнэ. Ерөнхий тохиолдолд $\mathcal E = \int(\vec v\times\vec B)\cdot d\vec l$ хэрэглэ. Нэгэн төрлийн орон дахь шулуун савааны хувьд энэ нь $(\vec v\times\vec B)\cdot\vec l$. Эхлээд вектор үржвэрийг олоод, дараа нь зөвхөн савааны дагуух байгуулагчийг нь ав. $\vec B$-тэй параллель эсвэл өөрийн уртын дагуу хөдөлж буй савааны үзүүрүүдийн хооронд ЦХХ үүсэхгүй.
:::

:::pitfall Индукцийн ЦХХ-ийн тэмдгийг алдах
Сурагчид (14) дэх хасах тэмдгийг орхих эсвэл хоёр удаа тооцох нь олонтаа. Хүрээний эерэг нормалийг сонго. Тэгвэл баруун гарын дүрмээр хүрээг тойрох эерэг чиглэл тогтоно. Эдгээр тэмдгээр $-d\Phi/dt$-г бод. Эсвэл хэмжээг $|d\Phi/dt|$-ээс, чиглэлийг Ленцийн дүрмээс ол. Хоёр аргыг бүү холь. Гарсан хүч хөдөлгөөнийг эсэргүүцэж байгаа эсэхийг үргэлж шалга.
:::

### Зам дээрх саваа

Одоо тогтмол $F$ хүч савааг замын дагуу татна. Үрэлт, саваа ба замын эсэргүүцэл, хэлхээний өөрийн индукцийг тооцохгүй. Индукцийн гүйдлийн үүсгэх сул орныг мөн тооцохгүй.

:::derivation Хөдөлгөөний ЦХХ ба зам дээрх саваа: хязгаарын хурд
1. (15) ёсоор ЦХХ нь $Blv$, иймд гүйдэл $I = Blv/R$.
2. (7) ёсоор орон саваанд $IlB$ хүчээр үйлчилнэ. Ленцийн дүрмээр энэ хүч хөдөлгөөний эсрэг:

$$
F_B = \frac{B^2l^2}{R}\,v \tag{16}
$$

3. Ньютоны хоёрдугаар хууль:

$$
m\frac{dv}{dt} = F - \frac{B^2l^2}{R}\,v \tag{17}
$$

4. Баруун тал тэг болоход хурд өөрчлөгдөхөө болино (хязгаарын хурд, terminal velocity):

$$
v_t = \frac{FR}{B^2l^2} \tag{18}
$$

5. $\tau = mR/(B^2l^2)$ гэж тэмдэглэе. Тэгвэл (17) нь $dv/dt = (v_t - v)/\tau$ болно. $v(0)=0$ нөхцөлтэйгээр хувьсагчдыг ялгавал $\ln\left[(v_t-v)/v_t\right] = -t/\tau$, эндээс

$$
v(t) = v_t\left(1-e^{-t/\tau}\right) \tag{19}
$$
:::

Хязгаарын тохиолдлуудыг шалгая. $t\ll\tau$ үед $v\approx Ft/m$: гүйдэл бараг үүсээгүй байна. $t\gg\tau$ үед хурд $v_t$ болно. $R$ их байх тусам гүйдэл сул, хязгаарын хурд их. $R\to\infty$ (задгай хэлхээ) бол огт тормозлохгүй.

Хязгаарын хурдтай үед механик чадал $Fv_t$, дулаан ялгарах чадал $\mathcal E^2/R = B^2l^2v_t^2/R$. (18)-ыг орлуулбал эдгээр тэнцүү. $\vec B$ нь замын хавтгайд перпендикуляр байх налуу замын хувьд $F$-ийг $mg\sin\theta$-аар солиход л хангалттай.

:::example Зам дээр гулсах саваа: хурд хугацаанаас хамаарах нь
**Бодлого.** $l = 0.50\ \text{m}$, $B = 0.80\ \text{T}$, $R = 2.0\ \Omega$, $m = 0.10\ \text{kg}$, $F = 0.40\ \text{N}$. Саваа тайван байдлаас хөдөлнө. (a) $v(t)$ ба $1.0\ \text{s}$, $2.5\ \text{s}$ дэх утгыг ол. (b) Хязгаарын хурдад хүрсний дараа $F$-ийг авав. Саваа цааш хэдий зай явах вэ?

**(a)** Эхлээд $B^2l^2 = 0.16\ \text{T}^2\text{m}^2$. (18)-аас $v_t = 5.0\ \text{m/s}$. Хугацааны тогтмол $\tau = 1.25\ \text{s}$. Иймд

$$
v(t) = 5.0\left(1-e^{-t/1.25}\right)\ \text{m/s}
$$

энд $t$-г секундээр авна. Эндээс $v(1.0\ \text{s}) \approx 2.8\ \text{m/s}$, $v(2.5\ \text{s}) \approx 4.3\ \text{m/s}$. Хязгаарын хурдтай үед $\mathcal E = 2.0\ \text{V}$, $I = 1.0\ \text{A}$ бөгөөд $I^2R = Fv_t = 2.0\ \text{W}$.

**(b)** Одоо $m\,dv/dt = -(B^2l^2/R)\,v$ тул $v = v_t e^{-t/\tau}$, энд $t$-г хүчийг авсан агшнаас тоолно. Явах зай:

$$
s = \int_0^\infty v_t e^{-t/\tau}\,dt = v_t\tau \approx 6.3\ \text{m}
$$

**Товч арга.** $v = ds/dt$ тул Ньютоны хуулийг шууд интегралчилж болно: $mv_t = (B^2l^2/R)\,s$, эндээс мөн тэр $s$ гарна. Гүйн өнгөрөх цэнэг $q = Bls/R = mv_t/(Bl) \approx 1.3\ \text{C}$. Нийт дулаан анхны кинетик энергитэй тэнцэнэ: $\tfrac12 mv_t^2 \approx 1.3\ \text{J}$.
:::

### Хуйлралын гүйдэл ба соронзон тормоз

Бөөн металлд индукцийн гүйдэл гүйхэд утас хэрэггүй. Түүний аль нэг мужаар нэвтрэх урсгал өөрчлөгдвөл дотор нь битүү *хуйлралын гүйдэл* буюу Фукогийн гүйдэл (eddy currents) үүснэ. Ленцийн дүрмээр тэдгээрт үйлчлэх хүч харьцангуй хөдөлгөөнийг эсэргүүцнэ. Тормозлох хүч (16) шиг хурдтайгаа өсөж, тайван үед тэг болно. Тиймээс энэ нь биеийг удаашруулж чадах ч хөдөлгөөнгүй барьж чадахгүй.

:::check
Соронзны туйлуудын хооронд савлаж буй зэс ялтас яагаад хурдан зогсдог вэ?
:::

:::answer
Ялтас орон руу орох, гарах үед түүний хэсгүүдээр нэвтрэх урсгал өөрчлөгдөнө. Хуйлралын гүйдэл үүсэж, түүнд үйлчлэх соронзон хүч хөдөлгөөнийг эсэргүүцнэ. Гүйдлийн энерги зэсэд дулаан болох бөгөөд энэ нь дүүжингийн механик энергиэс авагдана. Ялтсанд нарийн зүсэлтүүд хийвэл гүйдлийн том битүү замууд тасарч, эсэргүүцэл нь өсөж, тормозлолт суларна.
:::

:::example Соронзны дэргэдүүр унах цагираг: яагаад удаашрах вэ
**Бодлого.** Шулуун соронз ширээн дээр босоо зогсоно. $a$ радиустай нимгэн зэс цагираг түүнийг ижил тэнхлэгтэйгээр хүрээлэн унана. Яагаад $g$-ээс бага хурдатгалтай унахыг тайлбарла. Цагираг дээрх радиал орон $B_r = 0.10\ \text{T}$ бол хязгаарын хурдыг үнэл. Зэсийн нягт $d = 8.9\times10^{3}\ \text{kg/m}^3$, хувийн эсэргүүцэл $\rho = 1.7\times10^{-8}\ \Omega\cdot\text{m}$.

**Яагаад удаашрах вэ.** Цагирагаар нэвтрэх урсгал өндрөөс нь хамаарна. Цагираг дээрээс соронзонд ойртоход урсгал өсөж, соронзны дундыг өнгөрсний дараа буурна. Хоёр шатанд хоёуланд нь гүйдэл гүйх бөгөөд чиглэл нь эсрэг байна, харин түүнд үйлчлэх хүч дээш, уналтын эсрэг чиглэнэ. Дунд хэсэгт урсгал агшин зуур максимум болох тул тэнд гүйдэл ба хүч тэг.

**Хүч.** Цагирагийн элемент бүр радиал орныг $v$ хурдтай огтолно. ЦХХ-ийн хэмжээ $\mathcal E = |B_r|(2\pi a)v$. $\vec v$ нь орны тэнхлэгийн дагуух байгуулагчтай параллель тул тэр байгуулагч энд ЦХХ үүсгэхгүй. Цагирагийн эсэргүүцэл $R$ бол гүйдэл $\mathcal E/R$, дээш чиглэсэн хүч:

$$
F = \frac{(2\pi a B_r)^2}{R}\,v
$$

**Хязгаарын хурд.** Авч үзэж буй уналтын хэсэгт $B_r$-ийг тогтмол гэж идеалчилж, өөрийн индукц болон агаарын эсэргүүцлийг тооцохгүй. $F = mg$ гэж авна. Утасны хөндлөн огтлол $A$ бол $m = d\,(2\pi a A)$, $R = \rho\,(2\pi a)/A$. Тэгвэл

$$
v_t = \frac{mgR}{(2\pi a B_r)^2} = \frac{\rho\, d\, g}{B_r^2} \approx 0.15\ \text{m/s}
$$

Радиус ба зузаан хураагдана. Хугацааны тогтмол $v_t/g$ ердөө $15\ \text{ms}$ орчим тул цагираг бараг тэр даруй тогтсон хурдтай болно. Бодит соронзонд $B_r$ өндрөөс хамаардаг тул хурд ч мөн өөрчлөгдөнө.

**Энергийн шалгалт.** $v_t$ хурдтай үед хүндийн хүчний чадал $mgv_t$ нь дулааны чадал $I^2R$-тэй тэнцүү. Зүсэлттэй цагирагт завсар дээр нь ЦХХ үүсэх боловч цагирагаар гүйдэл гүйхгүй тул чөлөөтэй унана.
:::

## Индукцлэл

### Өөрийн индукц

Ороомгийн гүйдэл тэр ороомгоор нь нэвтрэх урсгал үүсгэдэг. Соронзон материал байхгүй бол орон, улмаар урсгал $I$-тэй шууд пропорциональ. Индукцлэл (inductance) $L$-ийг $N\Phi = LI$ гэж тодорхойлно. Тэгвэл Фарадейн хуулиас өөрийн индукцийн (self-induction) ЦХХ гарна:

$$
\mathcal E_L = -L\frac{dI}{dt} \tag{20}
$$

Нэгж нь генри, $1\ \text{H} = 1\ \text{V}\cdot\text{s/A}$. Энэ ЦХХ гүйдлийг өөрийг нь биш, гүйдлийн өөрчлөлтийг эсэргүүцдэг.

:::derivation Соленоидын индукцлэл
$\ell$ урттай, $A$ хөндлөн огтлолтой, $N = n\ell$ ороодостой урт соленоид авъя. Үзүүрийн нөлөөг тооцохгүй.

1. (11)-ээс орон $B = \mu_0 nI$.
2. Нэг ороодсоор нэвтрэх урсгал $\Phi = \mu_0 nIA$.
3. Нийт урсгалын холбоос $N\Phi = \mu_0 n^2 A\ell\, I$.
4. Иймд

$$
L = \mu_0 n^2 A\ell = \frac{\mu_0 N^2 A}{\ell} \tag{21}
$$
:::

$L$ зөвхөн геометрээс хамаарах бөгөөд $N^2$-тай пропорциональ өснө: ороодос олон бол орон их, мөн ороодос бүр урсгалын холбоост нэмэр болно. $N = 1000$, $\ell = 0.50\ \text{m}$, $A = 1.0\times10^{-3}\ \text{m}^2$ бол $L \approx 2.5\ \text{mH}$.

### Соронзон орны энерги

:::derivation Ороомгийн энерги ба энергийн нягт
1. Гүйдлийг өсгөхийн тулд үүсгүүр $\mathcal E_L$-ийн эсрэг цэнэг шахах ёстой. Хуримтлагдах чадал (эсэргүүцлийн дулааныг тооцохгүйгээр):

$$
P = LI\frac{dI}{dt}
$$

2. Тэг гүйдлээс эхлэн интегралчилбал

$$
U = \int_0^I LI'\,dI' = \tfrac12 LI^2 \tag{22}
$$

3. Соленоидын хувьд (21) ба $I = B/(\mu_0 n)$-ийг орлуулна:

$$
U = \frac{B^2}{2\mu_0}\,A\ell
$$

4. Орон $A\ell$ эзэлхүүнийг дүүргэх тул нэгж эзэлхүүний энерги:

$$
u_B = \frac{B^2}{2\mu_0} \tag{23}
$$
:::

Бид (23)-ыг соленоидын хувьд гаргасан боловч энэ нь вакуум дахь дурын соронзон оронд биелнэ (36-р бүлэг). Энэ нь $\tfrac12\varepsilon_0E^2$-ийн хос томьёо. $1.0\ \text{T}$ орон $4.0\times10^{5}\ \text{J/m}^3$ орчим энерги хадгална. Энергийн арга маш хүчтэй: ямар нэг зүйл шилжихэд $U$ хэрхэн өөрчлөгдөхөөс хүчийг ихэвчлэн олж болдог.

### RL хэлхээ

$\mathcal E$ ЦХХ-тэй батарейг $t=0$ агшинд цуваа холбосон $R$ эсэргүүцэл, $L$ ороомогт залгав. Батарей, утаснууд идеал.

:::derivation RL хэлхээний гүйдэл
1. Хэлхээг нэг тойрвол

$$
\mathcal E - L\frac{dI}{dt} = IR
$$

2. $I_0 = \mathcal E/R$, $\tau_L = L/R$ гэе. Тэгвэл $dI/dt = (I_0 - I)/\tau_L$.
3. Энэ нь савааны тэгшитгэлтэй ижил хэлбэртэй. $I(0)=0$ үед

$$
I(t) = \frac{\mathcal E}{R}\left(1-e^{-t/\tau_L}\right), \qquad \tau_L = \frac{L}{R} \tag{24}
$$
:::

Дараа нь батарейг утсаар солибол $L\,dI/dt = -IR$ тул $I = I_i e^{-t/\tau_L}$, энд $I_i$ нь тэр агшин дахь гүйдэл бөгөөд $t$-г дахин тэгээс тоолно. Ялгарах дулаан $\int_0^\infty I^2R\,dt = \tfrac12 LI_i^2$, яг хуримтлагдсан энергитэй тэнцүү.

**Арга.** Ороомгийн гүйдэл үсрэн өөрчлөгдөж чадахгүй, учир нь үүнд төгсгөлгүй их ЦХХ хэрэгтэй болно. Тиймээс гүйдэлгүй байсан ороомог залгах агшинд тасархай хэлхээ шиг ажиллана. Удаан хугацааны дараа тогтмол гүйдлийн хэлхээнд идеал ороомог энгийн утас шиг болно. [Тогтмол гүйдэл ба RC хэлхээ](#/notes/dc-and-rc-circuits) тэмдэглэл дэх конденсатортой харьцуул: тэнд хүчдэл үсрэн өөрчлөгдөж чадахгүй бөгөөд $\tau = RC$. $L = 2.5\ \text{mH}$, $R = 5.0\ \Omega$ үед $\tau_L = 0.50\ \text{ms}$.

## LC хэлбэлзэл

Цэнэглэсэн $C$ конденсаторыг $L$ ороомогт холбоё. Эсэргүүцэл ба цацаргалтыг тооцохгүй. Бодит хэлхээнд эсэргүүцэл хэлбэлзлийг аажим унтраана.

:::derivation LC хэлхээний давтамж
1. Нэг ялтсын цэнэг $q$, тэр ялтас руу орох гүйдэл $I = dq/dt$ байг.
2. Нийт энерги хоёр элементэд хуваагдана:

$$
U = \frac{q^2}{2C} + \tfrac12 LI^2 \tag{25}
$$

3. Энерги сарниулах зүйлгүй тул $dU/dt = 0$:

$$
\frac{q}{C}\,I + LI\frac{dI}{dt} = 0
$$

4. Энэ нь $I$ тэг биш үеийг оролцуулан бүх агшинд биелэх тул $I$-г хураана:

$$
\frac{d^2q}{dt^2} = -\frac{1}{LC}\,q \tag{26}
$$

Хэлхээний дүрэм $L\,dI/dt + q/C = 0$ мөн ижил тэгшитгэл өгнө.

5. Энэ бол гармоник хэлбэлзлийн тэгшитгэл. Шийд нь $q = Q\cos(\omega t+\varphi)$ бөгөөд

$$
\omega = \frac{1}{\sqrt{LC}}, \qquad T = 2\pi\sqrt{LC} \tag{27}
$$
:::

$Q$, $\varphi$ тогтмолуудыг анхны цэнэг ба гүйдлээс олно. Гүйдэл нь $I = -\omega Q\sin(\omega t+\varphi)$. Энерги нэг үеийн туршид конденсатораас ороомогт очиж буцах явдал хоёр удаа болох ба нийлбэр нь $Q^2/(2C)$ хэвээр үлдэнэ.

### Пүршин дээрх бие

| Пүршин дээрх бие | LC хэлхээ |
| --- | --- |
| шилжилт $x$ | цэнэг $q$ |
| хурд $v = dx/dt$ | гүйдэл $I = dq/dt$ |
| масс $m$ | индукцлэл $L$ |
| пүршний хат $k$ | $1/C$ |
| кинетик энерги $\tfrac12 mv^2$ | соронзон энерги $\tfrac12 LI^2$ |
| потенциал энерги $\tfrac12 kx^2$ | цахилгаан энерги $q^2/(2C)$ |
| импульс $mv$ | урсгалын холбоос $LI$ |
| унтралын коэффициент $b$ | эсэргүүцэл $R$ |
| $\omega = \sqrt{k/m}$ | $\omega = 1/\sqrt{LC}$ |

Бодлогыг хөрвүүлэхдээ энэ хүснэгтийг ашигла. Индукцлэл бол цахилгаан инерц. Бага багтаамж бол хатуу пүрш.

$L = 2.5\ \text{mH}$, $C = 1.0\ \mu\text{F}$ үед $\omega = 2.0\times10^{4}\ \text{rad/s}$, $f = \omega/2\pi \approx 3.2\ \text{kHz}$. Конденсатор эхэндээ $V_0 = 10\ \text{V}$ хүчдэлтэй бол энергийн хадгалалт $\tfrac12 CV_0^2 = \tfrac12 LI_{\max}^2$-ээс $I_{\max} = V_0\sqrt{C/L} = 0.20\ \text{A}$.

:::check
LC хэлхээний конденсатор агшин зуур цэнэггүй болов. Гүйдэл зогсох уу?
:::

:::answer
Үгүй, тэр үед гүйдэл хамгийн их. Бүх энерги соронзон хэлбэрт байна. Энэ нь пүршин дээрх бие тэнцвэрийн байрлалыг хамгийн их хурдтай өнгөрөхтэй адил.
:::

:::summary
Лоренцын хүч ба тойргийн хөдөлгөөн:

$$
\vec F = q(\vec E+\vec v\times\vec B), \qquad r = \frac{mv}{|q|B}, \qquad T = \frac{2\pi m}{|q|B}
$$

Дрейф ба утсанд үйлчлэх хүч:

$$
\vec v_d = \frac{\vec E\times\vec B}{B^2}, \qquad \vec F = I\,\vec L\times\vec B
$$

Утас, соленоид, цагирагийн орон:

$$
B = \frac{\mu_0 I}{2\pi r}, \qquad B = \mu_0 nI, \qquad B = \frac{\mu_0 Ia^2}{2(a^2+x^2)^{3/2}}
$$

Индукц:

$$
\mathcal E = -N\frac{d\Phi}{dt}, \qquad \mathcal E = Blv, \qquad v_t = \frac{FR}{B^2l^2}
$$

Индукцлэл ба хэлбэлзэл:

$$
L = \frac{\mu_0 N^2A}{\ell}, \quad U = \tfrac12 LI^2, \quad u_B = \frac{B^2}{2\mu_0}, \quad \tau_L = \frac{L}{R}, \quad \omega = \frac{1}{\sqrt{LC}}
$$
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 32-р бүлэг (соронзон хүч, цэнэгийн тойргийн хөдөлгөөн, утсанд үйлчлэх хүч).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 33-р бүлэг (Био–Саварын хууль, Амперын хууль, утас ба соленоид).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 34-р бүлэг (Фарадейн хууль, Ленцийн дүрэм, хөдөлгөөний ЦХХ, индукцийн цахилгаан орон, хуйлралын гүйдэл).
- Resnick, Halliday, Krane, *Physics*, 2-р боть, 36-р бүлэг (индукцлэл, LR хэлхээ, соронзон энерги, цахилгаан соронзон хэлбэлзэл).
- Resnick, Halliday, Krane, *Physics*, 1-р боть, 17-р бүлэг (гармоник хэлбэлзэл, пүрштэй төсөөтэй чанар).

<!-- figures: 1) circular and helical paths of a charge in uniform B; 2) velocity selector with both forces drawn; 3) cycloid in crossed E and B with drift velocity; 4) Ampère rectangles for the solenoid (outside, inside, straddling); 5) ring with dB components on its axis; 6) magnet approaching a loop with induced current direction; 7) rod on rails with B, v, current and magnetic force; 8) ring falling around a vertical magnet showing B_r and current direction above and below the middle; 9) graphs of v(t) for the rod and I(t) for the RL circuit; 10) LC energy exchange over one period beside a mass on a spring -->
<!-- omitted: Hall effect, torque on a current loop, force between parallel wires, mutual inductance and transformers, generators, damped and driven LC (RLC) circuits, AC circuits, displacement current (suggest separate notes) -->
