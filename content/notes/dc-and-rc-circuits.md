---
topic: electromagnetism
order: 41
summary_en: After reading, you can solve resistor networks, including symmetric and infinite ones, and predict how RC circuits charge, discharge and dissipate energy.
summary_mn: Уншсаны дараа та тэгш хэмтэй ба төгсгөлгүй сүлжээг оролцуулан эсэргүүцлийн хэлхээ бодож, RC хэлхээ хэрхэн цэнэглэгдэж, цэнэгээ алдаж, энерги сарниулахыг тооцож чадна.
---

<!-- en -->
# DC and RC circuits

This note covers steady currents in resistor networks and the simplest time-dependent circuit, a resistor with a capacitor. Olympiad problems rarely ask you to add two resistors; they ask for a cube, an endless ladder, an infinite grid, or the heat lost when a switch is closed. Each of these has a short solution if you know which idea to use: symmetry, self-similarity, superposition or energy conservation. We build the tools on charge and energy conservation. Potential and capacitance come from [Electrostatics and Gauss's law](#/notes/electrostatics-and-gauss).

## Current, resistance and Ohm's law

The **current** through a surface is the charge crossing it per unit time:

$$
I = \frac{dQ}{dt}
$$

Its unit is the ampere, $1\ \text{A} = 1\ \text{C/s}$. By convention the current points the way positive charge would move. In a metal the carriers are electrons, so they drift opposite to the current.

Let a wire of cross-section $A$ contain $n$ carriers per unit volume, each of charge $q$, with average (drift) velocity $v_d$. In time $dt$ the carriers within a length $v_d\,dt$ cross a given section. Their charge is $dQ = n q A v_d\,dt$, so

$$
I = n q v_d A, \qquad j = \frac{I}{A} = n q v_d \tag{1}
$$

Here $j$ is the **current density**.

### Where resistance comes from

We use a simple classical picture, the Drude model. Electrons move randomly and collide with the vibrating and imperfect lattice. After each collision the average velocity is zero again. Between collisions the field accelerates them. We neglect quantum effects, which are needed to calculate the collision time correctly but not to see why Ohm's law holds. We assume a homogeneous, isotropic material at fixed temperature, a drift speed much smaller than the random speed, and a steady current.

:::derivation Drift model and R = ρL/A
An electron of mass $m$ and charge magnitude $e$ in a field $E$ has acceleration $a = eE/m$. Let $\tau$ be the average time since the last collision. The average velocity gained is

$$
v_d = \frac{eE}{m}\tau
$$

Substituting into (1) with $q$ of magnitude $e$:

$$
j = \frac{n e^2 \tau}{m} E \equiv \frac{E}{\rho}, \qquad \rho = \frac{m}{n e^2 \tau} \tag{2}
$$

The **resistivity** $\rho$ does not depend on $E$, because the field barely changes the time between collisions.

Now take a uniform wire of length $L$ and area $A$ with potential difference $V$ between its ends. The field is uniform, $E = V/L$. The current is

$$
I = jA = \frac{EA}{\rho} = \frac{A}{\rho L}V
$$

Therefore

$$
V = IR, \qquad R = \rho \frac{L}{A} \tag{3}
$$
:::

**Checks.** Doubling the length is like putting two resistors in a row: $R$ doubles. Doubling the area gives two paths side by side: $R$ halves. The unit of $\rho$ is $\Omega\cdot\text{m}$.

The relation $V = IR$ can define $R$ for any element. **Ohm's law** is the stronger statement that $R$ does not depend on $V$. Metals at fixed temperature obey it well. Diodes do not. A lamp filament heats up, so its resistance changes.

**Numbers.** For copper, $\rho = 1.69\times10^{-8}\ \Omega\cdot\text{m}$ and $n = 8.49\times10^{28}\ \text{m}^{-3}$ (values taken from Halliday, Resnick and Krane, chapter 29; they are measured, not derived). A current of $1.0\ \text{A}$ in a wire of area $1.0\ \text{mm}^2$ gives $v_d \approx 7.4\times10^{-5}\ \text{m/s}$, only about $26\ \text{cm}$ per hour. From (2), $\tau \approx 2.5\times10^{-14}\ \text{s}$. Ten metres of this wire has $R = 0.17\ \Omega$. A lamp still lights at once, because the electric field is set up along the wire at nearly the speed of light, and electrons everywhere start drifting together.

### Power

When charge $dQ$ falls through a potential difference $V$, the field does work $V\,dQ$. The power delivered to the element is $P = V\,dQ/dt = VI$. For a resistor all of it becomes heat:

$$
P = VI = I^2 R = \frac{V^2}{R} \tag{4}
$$

Use $I^2R$ when resistors share the same current. Use $V^2/R$ when they share the same voltage.

### EMF and internal resistance

A battery does work on charges by non-electrostatic (chemical) forces. The work per unit charge is the **electromotive force** (EMF) $\mathcal E$, measured in volts. A real battery also has an **internal resistance** $r$. We model it as an ideal EMF in series with $r$, and take both as constant. This fails for a nearly flat battery or at very large currents.

When the battery delivers current $I$, the voltage at its terminals is

$$
V = \mathcal E - Ir \tag{5}
$$

With an external resistor $R$ we have $V = IR$, so

$$
I = \frac{\mathcal E}{R + r} \tag{6}
$$

If current is forced backwards through the battery (charging), $V = \mathcal E + Ir$.

### Maximum power transfer

Which load $R$ receives the most power from a given source? A very small $R$ gets almost no voltage. A very large $R$ gets almost no current. The maximum lies between.

:::derivation Maximum power transfer
From (4) and (6) the power in the load is

$$
P(R) = \frac{\mathcal E^2 R}{(R+r)^2}
$$

Differentiate with respect to $R$:

$$
\frac{dP}{dR} = \mathcal E^2 \frac{(R+r) - 2R}{(R+r)^3} = \mathcal E^2 \frac{r - R}{(R+r)^3}
$$

The derivative is positive for $R<r$ and negative for $R>r$. So $P$ is maximal at

$$
R = r, \qquad P_\text{max} = \frac{\mathcal E^2}{4r} \tag{7}
$$

There is also a proof without calculus. Since $(R+r)^2 = (R-r)^2 + 4Rr$,

$$
P = \frac{\mathcal E^2}{4r + (R-r)^2/R}
$$

The denominator is smallest when $R = r$.
:::

At maximum power the **efficiency** $R/(R+r)$ is only $50\%$. Maximum power and maximum efficiency are different goals. Power stations use $R \gg r$.

**Number.** A source with $\mathcal E = 12\ \text{V}$ and $r = 0.50\ \Omega$ gives at most $72\ \text{W}$, at $12\ \text{A}$. With $R = 4.5\ \Omega$ it gives only $26\ \text{W}$, but at $90\%$ efficiency.

## Kirchhoff's rules

We assume ideal connecting wires (no resistance), lumped elements, steady or slowly changing currents, and no changing magnetic flux through the circuit loops.

**Junction rule (charge conservation).** Charge does not pile up at a junction of ideal wires. So the current flowing in equals the current flowing out:

$$
\sum I_\text{in} = \sum I_\text{out} \tag{8}
$$

**Loop rule (energy conservation).** An electrostatic field is conservative, so each point has one potential. Go once around any closed loop and return to the starting point: the changes in potential must add to zero.

$$
\sum_\text{loop} \Delta V = 0 \tag{9}
$$

Otherwise a charge could go round and gain energy for free. A changing magnetic flux does supply energy in this way; then (9) must include an induced EMF (see [Electromagnetic induction](#/notes/electromagnetic-induction)).

| Crossing an element in your direction of travel | $\Delta V$ |
| --- | --- |
| Resistor, along the assumed current | $-IR$ |
| Resistor, against the assumed current | $+IR$ |
| EMF, from $-$ to $+$ terminal | $+\mathcal E$ |
| EMF, from $+$ to $-$ terminal | $-\mathcal E$ |
| Capacitor, from the plate $+Q$ to the plate $-Q$ | $-Q/C$ |

### A systematic method

**Node potentials** (usually fastest):

1. Join into one **node** all points connected by ideal wire.
2. Choose one node as zero potential.
3. Give each other unknown node a potential.
4. At each unknown node write (8), with each current expressed as a potential difference (plus any EMF) divided by a resistance.
5. Solve the linear equations, then find the currents.

**Loop currents**: assign one circulating current to each independent mesh. The current in a shared branch is the sum or difference of two loop currents. Write (9) for each mesh. This is convenient when there are few meshes but many nodes.

A negative answer is not an error. It means the real current flows opposite to your arrow.

:::example Two batteries and one load
Three branches join the same two nodes: a $12\ \text{V}$ battery in series with $2.0\ \Omega$, a $6.0\ \text{V}$ battery in series with $3.0\ \Omega$ (both positive terminals toward the top node), and a $6.0\ \Omega$ load. Find all currents.

**Solution.** Let the bottom node be zero and the top node $V$. Current into the top node from the batteries equals current out through the load:

$$
\frac{12 - V}{2} + \frac{6 - V}{3} = \frac{V}{6}
$$

Multiply by 6: $36 - 3V + 12 - 2V = V$, so $V = 8.0\ \text{V}$. The currents are $2.0\ \text{A}$ from the first battery, $-0.67\ \text{A}$ from the second, and $1.33\ \text{A}$ through the load. The weaker battery is being charged.
:::

### Series and parallel

:::derivation Resistors in series and in parallel
**Series.** The same current $I$ passes through $R_1$ and $R_2$, because no charge can leave between them. The voltages add:

$$
V = IR_1 + IR_2 \;\Rightarrow\; R_\text{eq} = R_1 + R_2 \tag{10}
$$

**Parallel.** Both resistors connect the same two nodes, so they have the same voltage $V$. The currents add:

$$
I = \frac{V}{R_1} + \frac{V}{R_2} \;\Rightarrow\; \frac{1}{R_\text{eq}} = \frac{1}{R_1} + \frac{1}{R_2} \tag{11}
$$

Both results extend to any number of resistors by repeating the step.
:::

Two useful consequences: in series the voltage divides in proportion to resistance, $V_1 = V R_1/(R_1+R_2)$. In parallel the current divides in inverse proportion, $I_1 = I R_2/(R_1+R_2)$. Check a limit: if $R_2 = 0$ in parallel, all current takes the wire and $I_1 = 0$.

:::pitfall "Parallel" resistors that do not share both ends
Two resistors are in parallel only if **both** ends of one are joined, by ideal wire, to both ends of the other. Looking parallel on the drawing means nothing. In a bridge, two resistors may share one end and still be neither in series nor in parallel. Likewise, series requires that nothing else is connected at the point between them. **Cure:** label every node with a letter, write each resistor as a pair of letters, and combine in parallel only resistors with identical pairs. Redraw after each step.
:::

## Tricks for networks

The **equivalent resistance** between terminals A and B is defined by an experiment: send current $I$ in at A, take it out at B, measure $V_{AB}$, and set $R_{AB} = V_{AB}/I$. All elements below are ohmic. Then the circuit equations are linear and have a unique solution. This gives two powerful tools.

- **Symmetry.** If a transformation leaves the network and the terminals unchanged, it must leave the solution unchanged. Matching branches carry equal currents.
- **Superposition.** The solution for two current sources together is the sum of the solutions for each alone.

A third tool follows. Points at the same potential (**equipotential points**) may be joined by a wire, and a resistor between them may be removed. Neither action changes any current elsewhere, because no current would flow through that link.

### The cube between opposite corners

Twelve equal resistors $R$ form the edges of a cube. We want the resistance between A and the opposite corner B (the ends of a body diagonal). The connections at the corners are ideal.

:::derivation Resistance of a cube between opposite corners
Send current $I$ into A. Rotating the cube by $120^\circ$ about the diagonal AB leaves it unchanged and permutes the three edges at A. So each carries $I/3$.

The three neighbours of A are therefore at the same potential. From each of them two edges lead onward, to the neighbours of B. Reflection in a plane containing AB swaps these two edges, so each carries $I/6$. There are six such middle edges, and $6 \times I/6 = I$.

The three neighbours of B are also equipotential. Each of the three edges into B carries $I/3$.

Now follow any path from A to B along three edges and add the voltage drops:

$$
V_{AB} = \frac{I}{3}R + \frac{I}{6}R + \frac{I}{3}R = \frac{5}{6}IR
$$

Hence

$$
R_{AB} = \frac{5}{6}R \tag{12}
$$

**Second view.** Join each group of equipotential corners into one node. The cube becomes 3 resistors in parallel, then 6 in parallel, then 3 in parallel, the three groups in series: $R/3 + R/6 + R/3 = 5R/6$.
:::

The answer is less than $R$, which is sensible: there are many parallel routes. For $R = 10\ \Omega$ it is $8.3\ \Omega$.

:::check
What happens to the cube answer if one resistor is removed?
:::
:::answer
It must increase, because a path is lost. How much depends on which resistor, and part of the symmetry is lost.

**An edge touching A (or B).** Call the two remaining neighbours of A P and Q, and the disconnected neighbour S. Take $R = 1$ and send in 30 units of current. Node potentials are: A at 33; P and Q at 18; the corner next to both P and Q at 12; S and the other two neighbours of B at 9; B at 0. You can verify the junction rule at every corner. So $R_{AB} = 33R/30 = 11R/10$.

**A middle edge** (one touching neither A nor B). Solving the node equations in the same way gives $R_{AB} = 9R/10$.

Removing an edge at a terminal hurts more, because that edge carried $I/3$ instead of $I/6$.
:::

### The infinite ladder

A ladder is built from identical cells. Starting at terminal A, a resistor $R_1$ leads to a point C. A resistor $R_2$ goes from C to terminal B. The same pattern then repeats from the pair C, B, without end.

:::derivation Infinite ladder resistance
Call the input resistance $X$. Remove the first cell. What remains, seen from C and B, is again an infinite ladder identical to the original (**self-similarity**). So it can be replaced by $X$. The full ladder is $R_1$ in series with the parallel pair $R_2$ and $X$:

$$
X = R_1 + \frac{R_2 X}{R_2 + X}
$$

Multiply by $R_2 + X$:

$$
X^2 - R_1 X - R_1 R_2 = 0
$$

The product of the roots is negative, so exactly one root is positive:

$$
X = \frac{R_1 + \sqrt{R_1^2 + 4R_1R_2}}{2} \tag{13}
$$
:::

**Limits.** If $R_2 \to 0$, then $X \to R_1$: the first rung is a short circuit. If $R_2 \gg R_1$, then $X \approx \sqrt{R_1R_2}$.

For $R_1 = R_2 = R$, $X = R(1+\sqrt5)/2 \approx 1.618R$, the golden ratio. The argument assumes that long finite ladders approach a limit. Here we can check: ladders of 1, 2, 3 and 4 cells give $2R$, $1.667R$, $1.625R$ and $1.619R$. Convergence is very fast.

If each cell is twice as large as the one before, the inner ladder is a scaled copy of the whole: replace it by $2X$ instead of $X$ and solve in the same way.

### The infinite square grid

Every edge of an endless square lattice is a resistor $R$. What is the resistance between two neighbouring nodes? There is no series–parallel reduction. Simple symmetry applies only when there is a single injection point, so we build the real problem out of two symmetric ones.

:::example Infinite square grid: resistance between neighbouring nodes
Each edge is $10\ \Omega$. A $1.0\ \text{V}$ ideal battery is connected between neighbouring nodes A and B. Find the current it supplies.

**Solution.** Let current $I$ flow in at A and out at B. Imagine the grid ending very far away on a boundary where current can be collected.

**Problem 1.** Put $I$ in at A and take it out at the distant boundary. The four directions from A are equivalent, so edge AB carries $I/4$ from A to B.

**Problem 2.** Put $I$ in at the distant boundary and take it out at B. The four edges at B are equivalent, so edge AB carries $I/4$, again from A to B.

**Add them.** At the boundary, $I$ leaves in one problem and enters in the other, so there is no net external current there. (Very far away the two distributions of boundary current cancel.) What remains is exactly the real problem. Edge AB carries

$$
I_{AB} = \frac{I}{4} + \frac{I}{4} = \frac{I}{2}
$$

The voltage across that edge is the voltage between the terminals:

$$
V_{AB} = \frac{I}{2}R \;\Rightarrow\; R_\text{eff} = \frac{R}{2} \tag{14}
$$

**Numbers.** $R_\text{eff} = 5.0\ \Omega$, so the battery supplies $0.20\ \text{A}$. Half of it, $0.10\ \text{A}$, goes directly through edge AB.
:::

Equation (14) says the edge AB ($R$) is in parallel with "everything else", and the combination is $R/2$. So everything else also equals $R$. If you cut out the edge AB, the resistance between A and B becomes $R$.

The same argument works for any infinite lattice in which all nodes and all neighbour directions are equivalent. With $z$ neighbours per node, $R_\text{eff} = 2R/z$: a triangular lattice gives $R/3$, a honeycomb $2R/3$, a simple cubic lattice $R/3$. It does **not** work directly for diagonal neighbours, because no single edge joins them.

### Star–delta transformation

Sometimes a network has no series or parallel pair and no useful symmetry. Three resistors in a triangle (**delta**: $R_{AB}$, $R_{BC}$, $R_{CA}$) can be replaced by three resistors meeting at a new central node (**star**: $r_A$, $r_B$, $r_C$), without changing anything outside.

:::derivation Star–delta relations
A linear three-terminal resistor network is fixed by three numbers. So it is enough to match the resistance between each pair of terminals, with the third left open. Let $S = R_{AB}+R_{BC}+R_{CA}$. For the pair A, B:

$$
r_A + r_B = \frac{R_{AB}(R_{BC}+R_{CA})}{S}
$$

Write the two similar equations for B, C and C, A. Add the A,B and C,A equations, subtract the B,C equation, and halve:

$$
r_A = \frac{R_{AB}R_{CA}}{S}, \quad r_B = \frac{R_{AB}R_{BC}}{S}, \quad r_C = \frac{R_{BC}R_{CA}}{S} \tag{15}
$$

For the reverse direction, (15) gives $r_Ar_B + r_Br_C + r_Cr_A = R_{AB}R_{BC}R_{CA}/S$. Dividing by $r_C$:

$$
R_{AB} = r_A + r_B + \frac{r_A r_B}{r_C} \tag{16}
$$
:::

A delta of three equal resistors $R$ equals a star of three resistors $R/3$. First try symmetry; use star–delta when symmetry fails.

## Charging and discharging a capacitor

A capacitor holds charges $+Q$ and $-Q$ on two conductors, with $V_C = Q/C$. To add charge $dQ$ we must do work $(Q/C)\,dQ$. Integrating from zero gives the stored energy

$$
U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C} = \frac{1}{2}CV_C^2 \tag{17}
$$

Now connect an ideal EMF $\mathcal E$, a resistor $R$, a switch and an uncharged capacitor $C$ in one loop, and close the switch at $t=0$. We assume constant $R$ and $C$, no leakage, and negligible inductance. Any internal resistance is included in $R$. The model fails for times as short as the time light needs to cross the circuit, or when $R$ is so small that inductance matters.

The loop rule (9) reads $\mathcal E - IR - Q/C = 0$. The current charges the capacitor, so $I = dQ/dt$. Multiplying by $C$:

$$
RC\frac{dQ}{dt} + Q = C\mathcal E \tag{18}
$$

:::derivation Capacitor charging Q(t)
Separate the variables in (18):

$$
\frac{dQ}{C\mathcal E - Q} = \frac{dt}{RC}
$$

Integrate from $Q=0$ at $t=0$:

$$
-\ln\frac{C\mathcal E - Q}{C\mathcal E} = \frac{t}{RC}
$$

Solve for $Q$:

$$
Q(t) = C\mathcal E\left(1 - e^{-t/RC}\right) \tag{19}
$$

Differentiate to get the current:

$$
I(t) = \frac{\mathcal E}{R}e^{-t/RC} \tag{20}
$$
:::

**Checks.** At $t=0$, $Q=0$ and $I = \mathcal E/R$: the empty capacitor behaves like a wire. As $t\to\infty$, $Q \to C\mathcal E$ and $I\to0$: the full capacitor behaves like a break.

### The time constant

The **time constant** is $\tau = RC$. It has units of time: $\Omega\cdot\text{F} = (\text{V/A})(\text{C/V}) = \text{s}$.

| $t$ | $\tau$ | $2\tau$ | $3\tau$ | $5\tau$ |
| --- | --- | --- | --- | --- |
| $Q/C\mathcal E$ | 0.632 | 0.865 | 0.950 | 0.993 |

Half of the final charge is reached at $t = \tau\ln2 \approx 0.693\tau$. If the initial rate of charging continued, the capacitor would be full at exactly $t = \tau$. This lets you read $\tau$ from the initial tangent of a graph.

**Discharge.** Remove the battery and let a capacitor with charge $Q_0$ drive current through $R$. Now $RC\,dQ/dt + Q = 0$, so

$$
Q(t) = Q_0 e^{-t/RC} \tag{21}
$$

The current is $-dQ/dt = (Q_0/RC)e^{-t/RC}$.

### One capacitor in any resistor network

Seen from the capacitor's terminals, any network of constant EMFs and resistors behaves like one EMF $V_\infty$ in series with one resistance $R_\text{th}$ (**Thévenin's idea**). The reason is linearity: the terminal voltage is the open-circuit value, due to the sources, minus a term proportional to the current drawn. Therefore

$$
V_C(t) = V_\infty + (V_0 - V_\infty)e^{-t/R_\text{th}C} \tag{22}
$$

Here $V_0$ is the initial voltage, $V_\infty$ is found with the capacitor removed (open), and $R_\text{th}$ is the resistance between the capacitor's terminals with every ideal EMF replaced by a wire. For example, let $\mathcal E$ feed $R_1$ and $R_2$ in series, with $C$ across $R_2$. Then $V_\infty = \mathcal E R_2/(R_1+R_2)$ and $\tau = CR_1R_2/(R_1+R_2)$.

The olympiad trick is **continuity**: capacitor charge cannot jump when a finite current flows. Just after switching, treat each capacitor as a source of its old voltage. Long after, treat it as open.

### Energy in charging

:::derivation The energy balance of charging
The total charge passed by the battery is $C\mathcal E$, all at EMF $\mathcal E$:

$$
W = \int_0^\infty \mathcal E I\,dt = \mathcal E \cdot C\mathcal E = C\mathcal E^2
$$

From (17) the capacitor ends with $U = C\mathcal E^2/2$. The heat in the resistor, using (20), is

$$
H = \int_0^\infty I^2R\,dt = \frac{\mathcal E^2}{R}\int_0^\infty e^{-2t/RC}\,dt = \frac{\mathcal E^2}{R}\cdot\frac{RC}{2} = \frac{1}{2}C\mathcal E^2
$$

So

$$
W = U + H, \qquad H = U = \frac{1}{2}C\mathcal E^2 \tag{23}
$$
:::

Half of the battery's energy is dissipated, **whatever the value of $R$**. A large $R$ gives a small current for a long time; a small $R$ gives a large current for a short time. In fact (23) needs only $H = W - U$, so it holds even if $R$ changes during charging. As $R\to0$ the simple model breaks down, and part of the missing energy may go into sparks or radiation.

You **can** reduce the loss by charging in steps. Raise the source voltage in $N$ equal steps of $\mathcal E/N$, waiting each time. Each step is a small charging problem with heat $C(\mathcal E/N)^2/2$. The total is

$$
H_N = \frac{C\mathcal E^2}{2N} \tag{24}
$$

For $N\to\infty$ the charging becomes reversible and the loss vanishes.

**Number.** With $R = 10\ \text{k}\Omega$, $C = 100\ \mu\text{F}$ and $\mathcal E = 9.0\ \text{V}$: $\tau = 1.0\ \text{s}$, the initial current is $0.90\ \text{mA}$, the final charge $0.90\ \text{mC}$. The battery gives $8.1\ \text{mJ}$; half is stored. Reaching $99\%$ takes $\tau\ln100 = 4.6\ \text{s}$.

:::example Two capacitors connected after charging: where does energy go?
A $100\ \mu\text{F}$ capacitor charged to $12\ \text{V}$ is connected, plus to plus, to an uncharged $200\ \mu\text{F}$ capacitor through a $100\ \Omega$ resistor. Find the final voltage and the energy lost.

**Solution.** The total charge on the two joined positive plates is isolated, so it is conserved. Current stops when the voltages are equal:

$$
C_1V_0 = (C_1+C_2)V_f \;\Rightarrow\; V_f = 4.0\ \text{V}
$$

The energy before is $C_1V_0^2/2 = 7.2\ \text{mJ}$. After it is $(C_1+C_2)V_f^2/2 = 2.4\ \text{mJ}$. So $4.8\ \text{mJ}$, two thirds, is missing.

**Where it went.** The loop contains the two capacitors in series. With $C_s = C_1C_2/(C_1+C_2)$, the loop rule gives a discharge with $\tau = RC_s$ and $I = (V_0/R)e^{-t/\tau}$. Hence

$$
H = \int_0^\infty I^2R\,dt = \frac{V_0^2}{R}\cdot\frac{\tau}{2} = \frac{1}{2}C_sV_0^2 \tag{25}
$$

Here $C_s = 66.7\ \mu\text{F}$ and $H = 4.8\ \text{mJ}$, exactly the missing energy. The initial current is $0.12\ \text{A}$ and $\tau = 6.7\ \text{ms}$.

The loss does not depend on $R$. It is like a perfectly inelastic collision: a conserved quantity (charge, like momentum) fixes the final state, and the energy difference must leave. With almost no resistance, the current would oscillate because of inductance, and energy would leave as spark, heat in the wires and radiation.
:::

:::check
Why does a capacitor block DC but not the initial current?
:::
:::answer
No charge crosses the gap between the plates. A current in the wires only adds charge to one plate and removes it from the other. At first the capacitor is empty, has no voltage and does not oppose the source, so $I = \mathcal E/R$. As charge builds up, $Q/C$ opposes the source. When $Q/C = \mathcal E$ no voltage is left across $R$, and the current stops.
:::

:::check
Does a bulb in series with a capacitor ever light up on DC?
:::
:::answer
Yes, briefly. It carries the charging current, which dies away in a few $RC$. Treat the bulb as a constant $30\ \Omega$ with a $6.0\ \text{V}$ source. For $C = 1000\ \mu\text{F}$, $\tau = 30\ \text{ms}$ and the bulb gets only $18\ \text{mJ}$: at most a faint blink. For $C = 1.0\ \text{F}$, $\tau = 30\ \text{s}$: it starts at $1.2\ \text{W}$ and fades visibly. A real filament has a lower resistance when cold, so these are estimates.
:::

## Measuring instruments

### Ammeters and voltmeters

An **ammeter** is placed in series, in the branch whose current you want. An ideal one has zero resistance. A **voltmeter** is placed in parallel, across the two points. An ideal one has infinite resistance. Real meters have resistance $R_A$ (small) and $R_V$ (large), and so change the circuit they measure.

**Number.** A $10\ \text{V}$ source feeds two $100\ \text{k}\Omega$ resistors in series. Each should have $5.00\ \text{V}$. A voltmeter with $R_V = 1.0\ \text{M}\Omega$ across one of them lowers that pair to $90.9\ \text{k}\Omega$, and reads $4.76\ \text{V}$. Similarly, a $1.0\ \Omega$ ammeter in a $1.5\ \text{V}$, $10\ \Omega$ loop reads $0.136\ \text{A}$ instead of $0.150\ \text{A}$.

:::derivation Extending the range of a meter
A galvanometer has resistance $r_g$ and gives full deflection at current $I_g$.

**Ammeter of range $nI_g$.** Put a **shunt** $R_s$ in parallel. The galvanometer takes $I_g$ and the shunt takes $(n-1)I_g$. Their voltages are equal, $I_gr_g = (n-1)I_gR_s$:

$$
R_s = \frac{r_g}{n-1} \tag{26}
$$

**Voltmeter of range $mI_gr_g$.** Put $R_m$ in series. At full deflection $mI_gr_g = I_g(r_g+R_m)$:

$$
R_m = (m-1)r_g \tag{27}
$$
:::

With $r_g = 50\ \Omega$ and $I_g = 1.0\ \text{mA}$, a $1.0\ \text{A}$ ammeter needs a $0.050\ \Omega$ shunt. A $10\ \text{V}$ voltmeter needs $9950\ \Omega$ in series.

### The potentiometer

A potentiometer compares voltages without drawing current from the unknown source. A driver battery keeps a steady current in a uniform wire. By (3), the potential drop along a length $l$ is $kl$, with $k$ the constant drop per unit length. The unknown cell, in series with a galvanometer, is connected between one end of the wire and a sliding contact, with like polarities facing each other. Move the contact until the galvanometer reads zero.

:::derivation Potentiometer balance
At balance no current flows in the unknown cell's branch. So there is no voltage across its internal resistance or the galvanometer. The loop rule gives $\mathcal E_x = kl_x$. Repeat with a standard cell $\mathcal E_s$, keeping the driver current fixed: $\mathcal E_s = kl_s$. Dividing,

$$
\frac{\mathcal E_x}{\mathcal E_s} = \frac{l_x}{l_s} \tag{28}
$$

**Internal resistance.** First balance the cell alone (length $l_1$). Then connect a known $R$ across the cell and balance again (length $l_2$). The second reading is the terminal voltage $\mathcal ER/(R+r)$, where $\mathcal E$ is the cell's EMF. So $l_1/l_2 = (R+r)/R$, and

$$
r = R\left(\frac{l_1}{l_2} - 1\right) \tag{29}
$$
:::

Balance is possible only if the unknown EMF is smaller than the total drop along the wire. This is a **null method**: the meter only has to detect zero, so its calibration does not matter. For example, if $\mathcal E_s = 1.018\ \text{V}$ balances at $40.72\ \text{cm}$ and the unknown at $60.00\ \text{cm}$, then $\mathcal E_x = 1.500\ \text{V}$.

### The Wheatstone bridge

Four resistors form a diamond. A battery is connected between A and C. One path is A–B ($R_1$) and B–C ($R_2$). The other is A–D ($R_3$) and D–C ($R_x$). A galvanometer joins B and D.

:::derivation Wheatstone bridge balance condition
Adjust a resistor until the galvanometer current is zero. Then $V_B = V_D$. With no current through the galvanometer, $R_1$ and $R_2$ carry the same current $I_1$, while $R_3$ and $R_x$ carry the same current $I_3$. Equal potentials at B and D mean equal drops from A, and equal drops to C:

$$
I_1R_1 = I_3R_3, \qquad I_1R_2 = I_3R_x
$$

Dividing the equations,

$$
\frac{R_x}{R_3} = \frac{R_2}{R_1} \;\Rightarrow\; R_x = \frac{R_2R_3}{R_1} \tag{30}
$$
:::

The result does not depend on the battery voltage or the galvanometer resistance. It is also a network trick: in a balanced bridge the middle resistor can be removed or replaced by a wire.

Off balance, use Thévenin's idea. With an ideal battery $\mathcal E$ and galvanometer resistance $r_g$, the current from D to B is

$$
I_g = \frac{\mathcal E\left(\dfrac{R_x}{R_3+R_x} - \dfrac{R_2}{R_1+R_2}\right)}{r_g + \dfrac{R_1R_2}{R_1+R_2} + \dfrac{R_3R_x}{R_3+R_x}} \tag{31}
$$

The numerator is the voltage between D and B with the galvanometer removed. The last two terms of the denominator are the resistance seen from D and B with the battery replaced by a wire. The current vanishes exactly when (30) holds.

:::summary
$$
I = nqv_dA, \qquad R = \rho\frac{L}{A}, \qquad P = VI
$$
$$
V = \mathcal E - Ir, \qquad P_\text{max} = \frac{\mathcal E^2}{4r}\ \ (R=r)
$$
$$
R_\text{cube} = \frac56R, \qquad X_\text{ladder} = \frac{R_1+\sqrt{R_1^2+4R_1R_2}}{2}, \qquad R_\text{grid} = \frac R2
$$
$$
V_C(t) = V_\infty + (V_0-V_\infty)e^{-t/R_\text{th}C}, \qquad H_\text{charging} = \frac12C\mathcal E^2
$$
$$
\frac{\mathcal E_x}{\mathcal E_s} = \frac{l_x}{l_s}, \qquad R_x = \frac{R_2R_3}{R_1}
$$

Method: label nodes; look for symmetry, self-similarity or superposition; otherwise use node potentials. For capacitors, find the initial state, the final state and $\tau$.
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Volume 2, chapter 29, sections 29-3 to 29-5 (current density, drift speed, Ohm's law and its microscopic view).
- Resnick, Halliday, Krane, *Physics*, Volume 2, chapter 30, sections 30-4 and 30-5 (capacitor combinations and stored energy).
- Resnick, Halliday, Krane, *Physics*, Volume 2, chapter 31, sections 31-1 to 31-7 and end-of-chapter problems (EMF, circuit rules, RC circuits, the resistor cube, the Wheatstone bridge).
