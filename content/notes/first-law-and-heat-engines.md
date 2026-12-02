---
topic: thermo
order: 51
summary_en: Analyse any ideal-gas process or cycle, find where heat enters and leaves, compute efficiencies, and use entropy to test what is possible.
summary_mn: Идеал хийн дурын процесс, циклийг задлан шинжилж, дулаан хаана орж гарахыг олох, АҮК тооцоолох, энтропиор юу боломжтойг шалгаж сурна.
---

<!-- en -->
# The first law, processes and heat engines

Thermodynamics lets us predict what a gas does without following a single molecule. The first law is energy conservation with heat included. The second law says which energy-conserving processes can really happen. Olympiad problems combine them: a strange path on a $pV$ diagram, a cycle whose efficiency you must find, or two bodies exchanging heat. This note derives every tool needed for these.

## Work, heat and internal energy

We study a gas in a cylinder closed by a piston. Unless stated otherwise, we assume three things. The gas is ideal, so $pV = nRT$ with $R = 8.31\ \text{J/(mol K)}$. The process is **quasi-static**: slow enough that the gas has one well-defined pressure and temperature at every moment. The piston has no friction. The first assumption fails for dense or cold gases near condensation. The second fails for sudden expansions and explosions. The molecular picture behind the ideal gas is built in [Kinetic theory of gases](#/notes/kinetic-theory-of-gases).

### Work done by a gas

The gas pushes the piston of area $A$ with force $pA$. When the piston moves out by $dx$, the gas does work $dW = pA\,dx$. Since $A\,dx = dV$,

$$W = \int_{V_1}^{V_2} p\,dV \tag{1}$$

So $W$ is the **area under the path** on a $pV$ diagram. Expansion gives $W > 0$. Compression gives $W < 0$. Two paths joining the same two states enclose different areas, so work depends on the path. For a closed cycle, the net work is the area enclosed. It is positive if the cycle runs clockwise.

### The first law and the sign convention

Heat $Q$ is energy that crosses the boundary because of a temperature difference. How fast it crosses is the subject of [Heat transfer](#/notes/heat-transfer). Our convention in this whole note is:

- $Q > 0$ when heat **enters** the gas;
- $W > 0$ when work is done **by** the gas;
- $\Delta U = U_{\text{final}} - U_{\text{initial}}$.

Energy conservation then reads

$$\Delta U = Q - W, \qquad dQ = dU + p\,dV \tag{2}$$

The internal energy $U$ depends only on the present state. $Q$ and $W$ depend on how we got there, so $dQ$ and $dW$ are not differentials of any function. They only mean "a small amount".

:::pitfall Two sign conventions
Resnick, Halliday and Krane define $W$ as the work done **on** the gas and write $\Delta U = Q + W$. Chemistry books often do the same. Both conventions are correct. Choose one, write it at the top of your solution, and never mix them.
:::

### Internal energy of an ideal gas

Ideal-gas molecules do not attract each other. Their energy does not change when the average distance between them changes. Therefore $U$ depends only on $T$, not on $V$ or $p$. Experiment agrees: when a nearly ideal gas expands into vacuum inside an insulated box, its temperature stays almost unchanged, although its volume has changed a lot.

At constant volume no work is done, so $dQ = dU$. We define the molar heat capacity at constant volume $C_V$ by $dQ = nC_V\,dT$ at constant $V$. This gives

$$dU = nC_V\,dT \tag{3}$$

Because $U$ depends only on $T$, equation (3) holds for **every** process of an ideal gas, even when the volume changes. We take $C_V$ to be constant. This is good over moderate temperature ranges. Kinetic theory gives $C_V = \tfrac32 R$ for a monatomic gas and $C_V = \tfrac52 R$ for a diatomic gas near room temperature.

:::derivation Heat capacity at constant pressure (Mayer's relation)
Heat the gas at constant pressure. From (2) and (3),

$$dQ = nC_V\,dT + p\,dV$$

Differentiate $pV = nRT$ with $p$ constant: $p\,dV = nR\,dT$. Then $dQ = n(C_V + R)\,dT$. By definition $dQ = nC_p\,dT$ at constant pressure, so

$$C_p = C_V + R \tag{4}$$
:::

$C_p$ is larger than $C_V$ because at constant pressure part of the heat is spent on expansion work. The ratio $\gamma = C_p/C_V$ equals $5/3 \approx 1.67$ for monatomic and $7/5 = 1.40$ for diatomic gases. A useful rearrangement is $C_V = R/(\gamma - 1)$. With (3) it gives, for a fixed amount of gas,

$$\Delta U = \frac{\Delta(pV)}{\gamma - 1} \tag{5}$$

This is an olympiad shortcut: you can read $\Delta U$ directly from the $pV$ diagram, without finding $n$ or $T$.

:::check
Can heat be added to a gas without raising its temperature?
:::
:::answer
Yes. In an isothermal expansion $\Delta U = 0$, so all the heat leaves again as work: $Q = W > 0$. The temperature can even **fall** while heat enters, if the gas does more work than the heat it receives. We meet such a case in the last section. Outside ideal gases, boiling water absorbs heat at a constant temperature.
:::

## The four standard processes

### Isochoric and isobaric

**Isochoric** (constant volume): $W = 0$, so $Q = \Delta U = nC_V\Delta T$. On the $pV$ diagram it is a vertical line.

**Isobaric** (constant pressure): the path is a horizontal line, so $W = p\,\Delta V = nR\,\Delta T$. The heat is $Q = nC_p\Delta T$.

### Isothermal

The gas stays in contact with a large reservoir and changes volume slowly. The temperature $T$ is constant.

:::derivation Isothermal work
From the gas law, $p = nRT/V$. Because $T$ is constant, it comes out of the integral in (1):

$$W = \int_{V_1}^{V_2} \frac{nRT}{V}\,dV = nRT \ln\frac{V_2}{V_1} \tag{6}$$

Since $\Delta U = 0$, the heat absorbed is $Q = W$.
:::

Checks: $nRT$ is an energy and the logarithm has no dimension. If $V_2 = V_1$, then $W = 0$. For $V_2 < V_1$ the logarithm is negative, as it should be for compression. Because $p_1V_1 = p_2V_2$, we may also write $W = nRT\ln(p_1/p_2)$. For example, $1.0\ \text{mol}$ at $300\ \text{K}$ that doubles its volume does $8.31 \times 300 \times \ln 2 = 1.7\ \text{kJ}$ of work.

### Adiabatic

No heat crosses the boundary: $dQ = 0$. This happens when the gas is well insulated, or when the process is fast compared with heat leakage but still slow compared with the speed of sound. The second condition keeps the pressure uniform.

:::derivation Adiabatic law
With $dQ = 0$, equations (2) and (3) give

$$nC_V\,dT = -p\,dV$$

The gas law, differentiated with everything free to change, gives $p\,dV + V\,dp = nR\,dT$. Substitute $n\,dT$ from the first equation:

$$p\,dV + V\,dp = -\frac{R}{C_V}\,p\,dV$$

Collect the $p\,dV$ terms and use (4), which says $1 + R/C_V = C_p/C_V = \gamma$:

$$\gamma\,p\,dV + V\,dp = 0$$

Divide by $pV$ and integrate:

$$\gamma\frac{dV}{V} + \frac{dp}{p} = 0 \quad\Rightarrow\quad \gamma \ln V + \ln p = \text{const}$$

$$pV^\gamma = \text{const} \tag{7}$$
:::

Using $p = nRT/V$, the same law reads

$$TV^{\gamma - 1} = \text{const}, \qquad T^\gamma p^{1-\gamma} = \text{const} \tag{8}$$

Since $Q = 0$, the work comes entirely from internal energy. With (5),

$$W = -\Delta U = \frac{p_1V_1 - p_2V_2}{\gamma - 1} \tag{9}$$

At any point, an isotherm has slope $dp/dV = -p/V$, while an adiabat has slope $-\gamma p/V$. The adiabat is **steeper**: during expansion the gas also cools, so the pressure drops faster.

A real number: a diesel engine compresses air from $300\ \text{K}$ to $1/18$ of its volume. With $\gamma = 1.40$, equation (8) gives $T = 300 \times 18^{0.40} \approx 950\ \text{K}$. This is hot enough to ignite the injected fuel without a spark. Real compression loses some heat, so the true value is somewhat lower.

### Summary table

| Process | Constant | $W$ (by gas) | $Q$ (into gas) | $\Delta U$ |
| --- | --- | --- | --- | --- |
| Isochoric | $V$ | $0$ | $nC_V\Delta T$ | $nC_V\Delta T$ |
| Isobaric | $p$ | $p\Delta V$ | $nC_p\Delta T$ | $nC_V\Delta T$ |
| Isothermal | $T$ | $nRT\ln(V_2/V_1)$ | $nRT\ln(V_2/V_1)$ | $0$ |
| Adiabatic | $pV^\gamma$ | $-nC_V\Delta T$ | $0$ | $nC_V\Delta T$ |

:::pitfall Using $Q = nC_V\Delta T$ everywhere
$\Delta U = nC_V\Delta T$ is true for every ideal-gas process. $Q = nC_V\Delta T$ is true **only at constant volume**. Heating $1\ \text{mol}$ of monatomic gas by $100\ \text{K}$ at constant pressure needs $\tfrac52 R \times 100 = 2.08\ \text{kJ}$, not $\tfrac32 R \times 100 = 1.25\ \text{kJ}$. The missing $0.83\ \text{kJ}$ is the work of expansion. Safe method: find $\Delta U$ and $W$ separately, then use $Q = \Delta U + W$.
:::

:::pitfall Using $pV^\gamma$ for any insulated process
The law (7) needs a quasi-static process **and** $Q = 0$. A sudden expansion against a low outside pressure, or into vacuum, is adiabatic but does not obey (7). There we must use the first law with the actual work done.
:::
## Cycles and efficiency

A **heat engine** takes a working substance around a cycle again and again. In each cycle it absorbs heat $Q_h$, gives out heat $Q_c$ and does net work $W$. In this section $Q_h$ and $Q_c$ are positive magnitudes. After one cycle the state is the same, so $\Delta U = 0$ and the first law gives $W = Q_h - Q_c$. The **efficiency** is what we get divided by what we pay:

$$\eta = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h} \tag{10}$$

Here $Q_h$ is the total of **all** heat absorbed, over every part of the cycle where $dQ > 0$. It is not the net heat.

### The Carnot cycle

The Carnot engine uses only two reservoirs, at $T_h$ and $T_c$, and every step is reversible. Its four steps are: (a) isothermal expansion $1 \to 2$ at $T_h$; (b) adiabatic expansion $2 \to 3$, cooling to $T_c$; (c) isothermal compression $3 \to 4$ at $T_c$; (d) adiabatic compression $4 \to 1$, warming back to $T_h$. We assume an ideal gas with constant $\gamma$, no friction, and no temperature difference during heat exchange.

:::derivation Carnot efficiency
Heat is exchanged only on the isotherms. From (6),

$$Q_h = nRT_h \ln\frac{V_2}{V_1}, \qquad Q_c = nRT_c \ln\frac{V_3}{V_4}$$

We wrote $Q_c$ with $V_3/V_4$ so that it is positive. The adiabats obey (8):

$$T_h V_2^{\gamma-1} = T_c V_3^{\gamma-1}, \qquad T_h V_1^{\gamma-1} = T_c V_4^{\gamma-1}$$

Divide the first by the second. The temperatures cancel and we find $V_2/V_1 = V_3/V_4$. The two logarithms are equal, so

$$\frac{Q_c}{Q_h} = \frac{T_c}{T_h} \tag{11}$$

$$\eta_C = 1 - \frac{T_c}{T_h} \tag{12}$$
:::

The result contains no property of the gas. If $T_c = T_h$ the efficiency is zero: one temperature cannot run an engine. We get $\eta_C \to 1$ only if $T_c \to 0$ or $T_h \to \infty$. For $T_h = 800\ \text{K}$ and $T_c = 300\ \text{K}$, $\eta_C = 0.625$. Real engines are well below this, because of friction and fast, irreversible heat flow. Temperatures must be in **kelvin**.

### The Otto cycle

The Otto cycle is a model of a petrol engine. It has two adiabats and two isochores: $1 \to 2$ adiabatic compression from $V_1$ to $V_2$; $2 \to 3$ heating at constant $V_2$ (the spark and burning); $3 \to 4$ adiabatic expansion back to $V_1$; $4 \to 1$ cooling at constant $V_1$. The **compression ratio** is $r = V_1/V_2$. We replace the real fuel–air mixture, burning and exhaust by a fixed amount of ideal gas that is heated and cooled from outside.

:::derivation Otto efficiency
Heat flows only on the isochores:

$$Q_h = nC_V(T_3 - T_2), \qquad Q_c = nC_V(T_4 - T_1)$$

The adiabats give, from (8),

$$T_2 = T_1 r^{\gamma-1}, \qquad T_3 = T_4 r^{\gamma-1}$$

Subtracting, $T_3 - T_2 = (T_4 - T_1)\,r^{\gamma-1}$. Insert into (10):

$$\eta_O = 1 - \frac{T_4 - T_1}{T_3 - T_2} = 1 - \frac{1}{r^{\gamma-1}} \tag{13}$$
:::

For $r = 1$ there is no compression and no work. Efficiency grows with $r$. With $r = 9$ and $\gamma = 1.40$, $\eta_O = 0.58$. A real car engine achieves much less. In practice $r$ is limited, because a hot compressed fuel–air mixture can ignite too early ("knocking"). Note that $\eta_O = 1 - T_1/T_2$. This is smaller than the Carnot value $1 - T_1/T_3$ between the extreme temperatures, since $T_3 > T_2$.

### Refrigerators and heat pumps

Run an engine backwards. Work $W$ is now put **in**, heat $Q_c$ is taken from the cold side and $Q_h = Q_c + W$ is delivered to the hot side. A refrigerator is judged by its **coefficient of performance**:

$$K = \frac{Q_c}{W} = \frac{Q_c}{Q_h - Q_c} \tag{14}$$

For a reversed Carnot cycle, (11) still holds, so

$$K_C = \frac{T_c}{T_h - T_c} \tag{15}$$

A heat pump is the same machine used for heating. What we want is $Q_h$, so its coefficient is

$$K_{\text{pump}} = \frac{Q_h}{W} = 1 + K \tag{16}$$

A freezer at $263\ \text{K}$ in a $298\ \text{K}$ room has $K_C = 263/35 = 7.5$. A heat pump taking heat from winter air at $248\ \text{K}$ ($-25\ ^\circ\text{C}$) into a room at $295\ \text{K}$ has at best $K_{\text{pump}} = 295/47 = 6.3$. An electric heater has the value $1$. Real pumps are much worse than the ideal, especially in severe cold. These coefficients can exceed $1$ without breaking energy conservation, because the heat is moved, not created.

## The second law and entropy

The first law would allow a ship to drive itself by cooling the sea. This never happens. The second law says why.

- **Kelvin statement:** no cyclic process can have as its only result the absorption of heat from one reservoir and its complete conversion into work.
- **Clausius statement:** no cyclic process can have as its only result the transfer of heat from a colder body to a hotter body.

The words "cyclic" and "only result" matter. An isothermal expansion turns heat fully into work, but the gas does not return to its initial state.

### Why the two statements are equivalent (sketch)

We show that breaking either one breaks the other.

**Break Kelvin, then Clausius breaks.** Suppose a machine takes $Q$ from the cold reservoir at $T_c$ and turns all of it into work. Use that work to drive a friction brake or a heater inside the hot body at $T_h$. The only net result is that $Q$ moved from cold to hot.

**Break Clausius, then Kelvin breaks.** Run an ordinary engine that takes $Q_h$ from the hot reservoir, does work $W$ and dumps $Q_c$ into the cold one. Let the forbidden device carry $Q_c$ back to the hot reservoir for free. The cold reservoir is unchanged. The only net result is that $Q_h - Q_c = W$ was taken from the hot reservoir and fully turned into work.

### Why Carnot is the maximum

Suppose engine X, working between the same reservoirs, were more efficient than a Carnot engine. Run the Carnot engine backwards as a refrigerator and power it with all the work $W$ of X. Since $\eta_X > \eta_C$, X draws less heat from the hot side for the same work: $W/\eta_X < W/\eta_C$. The combination needs no outside work, yet delivers a net heat $W/\eta_C - W/\eta_X > 0$ to the hot reservoir. By the first law the same heat left the cold one. This breaks the Clausius statement. Hence $\eta_X \le \eta_C$. Applying the argument both ways shows that all reversible engines between two reservoirs have the same efficiency.

:::check
Why can no engine beat Carnot between the same temperatures?
:::
:::answer
A better engine could drive a reversed Carnot engine, and the pair would move heat from cold to hot with no work input. That is forbidden by the second law. The argument does not depend on the working substance. Only reversibility of the Carnot engine is used.
:::

### Entropy

Equation (11) says $Q_h/T_h = Q_c/T_c$ for a reversible cycle. With signs, $\sum Q/T = 0$. Any reversible cycle can be cut into many thin Carnot cycles, so $\oint dQ_{\text{rev}}/T = 0$ (we take this general step from Clausius's theorem and do not prove it carefully here). An integral that vanishes around every loop defines a **state function**, the entropy $S$:

$$dS = \frac{dQ_{\text{rev}}}{T} \tag{17}$$

The subscript matters: the heat must be that of a **reversible** path. Its unit is $\text{J/K}$.

:::derivation Entropy change of an ideal gas
Take any reversible path. From (2) and (3), $dQ_{\text{rev}} = nC_V\,dT + p\,dV$. Divide by $T$ and use $p/T = nR/V$:

$$dS = nC_V\frac{dT}{T} + nR\frac{dV}{V}$$

Each term depends on one variable only, so the integral does not depend on the path:

$$\Delta S = nC_V \ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1} \tag{18}$$

With $V = nRT/p$ and (4), this also reads

$$\Delta S = nC_p \ln\frac{T_2}{T_1} - nR\ln\frac{p_2}{p_1} \tag{19}$$
:::

Checks: a reversible adiabat has $\Delta S = 0$, and setting (18) to zero gives back $TV^{\gamma-1} = \text{const}$. An isotherm gives $\Delta S = Q/T$.

**Method for irreversible processes.** $S$ depends only on the state. So find the initial and final states, invent any reversible path between them, and integrate (17) along it. A body of constant heat capacity $mc$ then has $\Delta S = mc\ln(T_2/T_1)$. A reservoir receiving heat $Q$ has $\Delta S = Q/T$.

The second law in entropy form: for an **isolated** system, $\Delta S \ge 0$, with equality only for reversible processes. One part may lose entropy if another gains at least as much. For an engine, the working substance returns to its state, so

$$\Delta S_{\text{total}} = -\frac{Q_h}{T_h} + \frac{Q_c}{T_c} \ge 0 \quad\Rightarrow\quad \eta = 1 - \frac{Q_c}{Q_h} \le 1 - \frac{T_c}{T_h} \tag{20}$$

This is the fastest proof of the Carnot limit.

### Free expansion

An insulated box has gas in volume $V$ and vacuum in another volume $V$. We remove the wall. Nothing outside is pushed, so $W = 0$, and $Q = 0$. Hence $\Delta U = 0$ and, for an ideal gas, $T$ is unchanged. To find $\Delta S$ we use a reversible isothermal expansion between the same states. From (18),

$$\Delta S = nR\ln 2 \tag{21}$$

For $1\ \text{mol}$ this is $5.8\ \text{J/K}$. Here $dQ = 0$ but $\Delta S > 0$, because (17) may not be used along the real, irreversible path.

:::check
Is free expansion reversible? What is $\Delta S$?
:::
:::answer
It is not reversible: the gas never gathers itself back into one half. The entropy change is $\Delta S = nR\ln(V_2/V_1) > 0$. To restore the gas we must compress it, do work on it and release heat to the surroundings, so the surroundings are left changed.
:::

:::example Mixing hot and cold water
**Problem.** Mix $1.0\ \text{kg}$ of water at $80\ ^\circ\text{C}$ with $1.0\ \text{kg}$ at $20\ ^\circ\text{C}$ in an insulated vessel. Find the total entropy change. Take $c = 4190\ \text{J/(kg K)}$, constant.

**Solution.** The heat lost by one equals the heat gained by the other. Equal masses give $T_f = (353 + 293)/2 = 323\ \text{K}$. The mixing is irreversible, so we take each portion separately along a reversible heating or cooling path. Using $T_1 = 353.15$, $T_2 = 293.15$ and $T_f = 323.15\ \text{K}$:

$$\Delta S_{\text{hot}} = mc\ln\frac{T_f}{T_1} = -372\ \text{J/K}$$

$$\Delta S_{\text{cold}} = mc\ln\frac{T_f}{T_2} = +408\ \text{J/K}$$

$$\Delta S_{\text{total}} \approx +36\ \text{J/K} > 0$$

**Why it is always positive.** For equal masses,

$$\Delta S_{\text{total}} = mc\ln\frac{T_f^2}{T_1T_2} = mc\ln\frac{(T_1+T_2)^2}{4T_1T_2} \ge 0 \tag{22}$$

because $(T_1+T_2)^2 - 4T_1T_2 = (T_1-T_2)^2 \ge 0$. Equality holds only if $T_1 = T_2$.
:::

## Olympiad techniques

### Polytropic processes

Many processes obey $pV^n = \text{const}$. In this subsection $n$ is the **polytropic index**, and the number of moles is written $\nu$. We assume a quasi-static ideal gas with constant $C_V$.

:::derivation Heat capacity of a polytropic process
The molar heat capacity of a process is $C = dQ/(\nu\,dT)$. From (2) and (3),

$$C = C_V + \frac{p}{\nu}\frac{dV}{dT}$$

Putting $p = \nu RT/V$ into $pV^n = \text{const}$ gives $TV^{n-1} = \text{const}$. Take the logarithm and differentiate, for $n \ne 1$:

$$\frac{dT}{T} + (n-1)\frac{dV}{V} = 0 \quad\Rightarrow\quad \frac{dV}{dT} = -\frac{V}{(n-1)T}$$

Since $pV/(\nu T) = R$,

$$C = C_V - \frac{R}{n-1} = C_V + \frac{R}{1-n} \tag{23}$$
:::

| $n$ | Process | $C$ |
| --- | --- | --- |
| $0$ | isobaric | $C_V + R = C_p$ |
| $1$ | isothermal | infinite |
| $\gamma$ | adiabatic | $0$ |
| $\to \infty$ | isochoric | $C_V$ |

For $1 < n < \gamma$ the heat capacity is **negative**: the gas absorbs heat and cools. The work along a polytrope, for $n \ne 1$, follows from integrating (1), exactly as for (9):

$$W = \frac{p_1V_1 - p_2V_2}{n-1} \tag{24}$$

The trick: if a problem gives $C$ constant, solve (23) for $n$ and you have the path. A straight line through the origin, $p \propto V$, has $n = -1$ and $C = C_V + R/2$.

### A straight line on the pV diagram

Let $p = a - bV$ with $a, b > 0$. Along this line neither $Q$ nor $T$ need change in one direction only. Combine (2) with (5), $dU = d(pV)/(\gamma-1)$:

$$dQ = \frac{\gamma p\,dV + V\,dp}{\gamma - 1} \tag{25}$$

Inserting the line,

$$\frac{dQ}{dV} = \frac{\gamma a - (\gamma+1)bV}{\gamma - 1} \tag{26}$$

As $V$ increases, heat is absorbed while this is positive and released once it is negative. The **turning point** is

$$V^* = \frac{\gamma}{\gamma+1}\,\frac{a}{b} \tag{27}$$

Geometrically, at $V^*$ the line is tangent to an adiabat, because (25) vanishes where $dp/dV = -\gamma p/V$. The temperature is largest somewhere else: $pV = aV - bV^2$ peaks at $V = a/2b$. Since $\gamma > 1$, $V^* > a/2b$. Between these two volumes the gas **absorbs heat while cooling**.

The general method for any path: find where $dQ = 0$, split the path there, and add only the positive parts into $Q_h$.

### A checklist for any cycle

Use these steps in this order. They prevent most lost marks.

1. Draw the cycle on a $pV$ diagram and mark its direction. Clockwise means an engine; anticlockwise means a refrigerator or heat pump.
2. Write $p$, $V$ and $T$ at every corner in terms of one reference value, such as $p_0V_0$. Use the gas law to get the temperatures.
3. For each leg, find $\Delta U$ from (5) and $W$ from the area under the path. Then $Q = \Delta U + W$.
4. On a slanted or curved leg, test for a turning point with $dQ = 0$ before adding up the heat.
5. Check that $\Delta U$ sums to zero and that the net heat equals the net work.
6. Compare the efficiency with the Carnot value between the highest and lowest temperatures. A larger answer is certainly wrong.

Leave numbers until the end. Efficiency is a ratio, so $n$, $p_0$ and $V_0$ usually cancel.

:::example Efficiency of a cycle: straight line and isotherm
**Problem.** A monatomic ideal gas goes from $A = (V_0, 2p_0)$ to $B = (2V_0, p_0)$ along a straight line, then returns to $A$ along an isotherm. Find the efficiency. Take $p_0 = 100\ \text{kPa}$ and $V_0 = 1.0\ \text{L}$.

**Solution.** Both points have $pV = 2p_0V_0$, so one isotherm joins them. The chord lies above the curve, so the cycle runs clockwise and is an engine.

**Work.** It is the area under the line minus the area under the isotherm:

$$W = \tfrac32 p_0V_0 - 2p_0V_0\ln 2 = 0.1137\,p_0V_0$$

**Isotherm** $B \to A$: compression at constant $T$, so heat $2p_0V_0\ln 2 = 1.386\,p_0V_0$ is released.

**Line** $A \to B$: here $a = 3p_0$ and $b = p_0/V_0$. With $\gamma = 5/3$, (27) gives $V^* = \tfrac{15}{8}V_0 = 1.875\,V_0$. This lies inside the segment. Put $x = V/V_0$. Then (26) becomes

$$dQ = p_0V_0\,(7.5 - 4x)\,dx$$

Heat absorbed, from $x = 1$ to $1.875$:

$$Q_h = p_0V_0\int_1^{1.875}(7.5-4x)\,dx = 1.531\,p_0V_0$$

From $x = 1.875$ to $2$ the integral is $-0.031\,p_0V_0$: a little heat is released.

**Efficiency.**

$$\eta = \frac{W}{Q_h} = \frac{0.1137}{1.531} = 0.074 \tag{28}$$

With $p_0V_0 = 100\ \text{J}$: $W = 11.4\ \text{J}$ and $Q_h = 153\ \text{J}$.

**Checks.** Total heat released is $(1.386 + 0.031)p_0V_0 = 1.418\,p_0V_0$, and $1.531 - 1.418 = 0.113$, equal to $W$ within rounding. Using the net heat of the line, $1.5\,p_0V_0$, would give the wrong value $7.6\%$. The highest temperature is at $x = 1.5$, where $pV = 2.25\,p_0V_0$, and the lowest on the cycle has $pV = 2p_0V_0$. So the Carnot limit is $1 - 2/2.25 = 11\%$, and our answer is below it.
:::

:::summary
$$\Delta U = Q - W, \qquad W = \int p\,dV, \qquad \Delta U = nC_V\Delta T$$

$$C_p - C_V = R, \qquad pV^\gamma = \text{const}, \qquad W_{\text{iso}} = nRT\ln\frac{V_2}{V_1}$$

$$\eta = 1 - \frac{Q_c}{Q_h}, \qquad \eta_C = 1 - \frac{T_c}{T_h}, \qquad \eta_O = 1 - r^{1-\gamma}, \qquad K_C = \frac{T_c}{T_h - T_c}$$

$$dS = \frac{dQ_{\text{rev}}}{T}, \qquad \Delta S = nC_V\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1}$$

$$C_{\text{polytrope}} = C_V + \frac{R}{1-n}, \qquad V^* = \frac{\gamma a}{(\gamma+1)b}$$
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Vol. 1, chapter 23, sections 23-3 and 23-5 to 23-8 (first law, work, ideal-gas heat capacities, the basic processes). Note its opposite sign convention for $W$.
- Resnick, Halliday, Krane, *Physics*, Vol. 1, chapter 24, sections 24-1 to 24-8 (entropy, second law, Carnot engines, refrigerators, equivalence of statements).
<!-- mn -->
# Термодинамикийн нэгдүгээр хууль, процесс ба дулааны хөдөлгүүр

Термодинамик нь нэг ч молекулын хөдөлгөөнийг дагалгүйгээр хий хэрхэн аашлахыг урьдчилан хэлэх боломж олгодог. Нэгдүгээр хууль бол дулааныг оруулан бичсэн энерги хадгалагдах хууль юм. Хоёрдугаар хууль нь энерги хадгалдаг процессуудын аль нь бодитоор явагдаж болохыг заана. Олимпиадын бодлогод эдгээр нь хослон гардаг: $pV$ диаграм дээрх ер бусын зам, АҮК-ийг нь олох цикл, эсвэл дулаанаа солилцож буй хоёр бие. Энэ тэмдэглэлд эдгээрт хэрэгтэй бүх арга хэрэгслийг гаргана.

## Ажил, дулаан ба дотоод энерги

Бүлүүрээр таглагдсан цилиндр доторх хийг авч үзнэ. Өөрөөр заагаагүй бол гурван зүйлийг тооцно. Хий идеал, өөрөөр хэлбэл $pV = nRT$, $R = 8.31\ \text{J/(mol K)}$. Процесс **квазистатик (quasi-static)**: хий агшин бүрд нэг тодорхой даралт, температуртай байхуйц удаан явагдана. Бүлүүр үрэлтгүй. Эхний таамаглал нь конденсацлах нөхцөлд ойрхон нягт эсвэл хүйтэн хийд биелэхгүй. Хоёр дахь нь гэнэтийн тэлэлт, дэлбэрэлтэд биелэхгүй. Идеал хийн молекулын загварыг [Хийн кинетик онол](#/notes/kinetic-theory-of-gases) тэмдэглэлд байгуулсан.

### Хийн гүйцэтгэх ажил

Хий $A$ талбайтай бүлүүрийг $pA$ хүчээр түлхэнэ. Бүлүүр гадагш $dx$ шилжихэд хий $dW = pA\,dx$ ажил хийнэ. $A\,dx = dV$ тул

$$W = \int_{V_1}^{V_2} p\,dV \tag{1}$$

Иймд $W$ нь $pV$ диаграм дээрх **замын доорх талбай** юм. Тэлэхэд $W > 0$, шахахад $W < 0$. Ижил хоёр төлөвийг холбосон хоёр зам өөр өөр талбай үүсгэх тул ажил замаас хамаарна. Битүү циклд нийт ажил нь хүрээлэгдсэн талбайтай тэнцүү. Цикл цагийн зүүний дагуу явбал энэ ажил эерэг.

### Нэгдүгээр хууль ба тэмдгийн тохиролцоо

Дулаан (heat) $Q$ нь температурын ялгаанаас болж системийн хилээр дамжих энерги юм. Түүний дамжих хурдыг [Дулаан дамжуулалт](#/notes/heat-transfer) тэмдэглэлд үзнэ. Энэ тэмдэглэлийн турш дараах тохиролцоог хэрэглэнэ:

- хийд дулаан **орвол** $Q > 0$;
- хий **өөрөө** ажил хийвэл $W > 0$;
- $\Delta U = U_{\text{final}} - U_{\text{initial}}$.

Тэгвэл энерги хадгалагдах хууль:

$$\Delta U = Q - W, \qquad dQ = dU + p\,dV \tag{2}$$

Дотоод энерги (internal energy) $U$ зөвхөн тухайн төлөвөөс хамаарна. Харин $Q$, $W$ нь тэр төлөвт яаж хүрснээс хамаардаг тул $dQ$, $dW$ нь ямар нэг функцийн дифференциал биш. Тэдгээр нь зөвхөн "бага хэмжээ" гэсэн утгатай.

:::pitfall Тэмдгийн хоёр тохиролцоо
Resnick, Halliday, Krane нар $W$-г хий **дээр** хийсэн ажил гэж тодорхойлж, $\Delta U = Q + W$ гэж бичдэг. Химийн номууд ч ихэвчлэн тэгдэг. Хоёр тохиролцоо хоёулаа зөв. Аль нэгийг нь сонгож, бодолтынхоо эхэнд бичээд, хэзээ ч бүү холь.
:::

### Идеал хийн дотоод энерги

Идеал хийн молекулууд бие биеэ татдаггүй. Тэдгээрийн хоорондын дундаж зай өөрчлөгдөхөд энерги нь өөрчлөгдөхгүй. Иймд $U$ нь зөвхөн $T$-ээс хамаарч, $V$, $p$-ээс хамаарахгүй. Туршлага үүнийг батална: дулаан тусгаарлагдсан хайрцагт идеалд ойр хий вакуум руу тэлэхэд эзлэхүүн нь их өөрчлөгдсөн ч температур нь бараг өөрчлөгддөггүй.

Тогтмол эзлэхүүнд ажил хийгдэхгүй тул $dQ = dU$. Тогтмол эзлэхүүн дэх молийн дулаан багтаамж (molar heat capacity) $C_V$-г $dQ = nC_V\,dT$ гэж тодорхойлно. Эндээс

$$dU = nC_V\,dT \tag{3}$$

$U$ зөвхөн $T$-ээс хамаардаг учраас (3) тэгшитгэл нь эзлэхүүн өөрчлөгдсөн ч идеал хийн **бүх** процесст биелнэ. $C_V$-г тогтмол гэж үзнэ. Температурын дунд зэргийн мужид энэ нь сайн ойролцоолол. Кинетик онолоор нэг атомт хийд $C_V = \tfrac32 R$, тасалгааны температурын орчимд хоёр атомт хийд $C_V = \tfrac52 R$.

:::derivation Тогтмол даралт дахь дулаан багтаамж (Майерын харьцаа)
Хийг тогтмол даралтад халаая. (2), (3)-аас

$$dQ = nC_V\,dT + p\,dV$$

$pV = nRT$-г $p$ тогтмол үед дифференциалчилбал $p\,dV = nR\,dT$. Тэгвэл $dQ = n(C_V + R)\,dT$. Тодорхойлолт ёсоор тогтмол даралтад $dQ = nC_p\,dT$ тул

$$C_p = C_V + R \tag{4}$$
:::

Тогтмол даралтад дулааны нэг хэсэг тэлэлтийн ажилд зарцуулагддаг тул $C_p$ нь $C_V$-ээс их. Адиабатын илтгэгч $\gamma = C_p/C_V$ нь нэг атомт хийд $5/3 \approx 1.67$, хоёр атомт хийд $7/5 = 1.40$. Хэрэгтэй хувиргалт нь $C_V = R/(\gamma - 1)$. Үүнийг (3)-тай нэгтгэвэл тогтмол хэмжээний хийд

$$\Delta U = \frac{\Delta(pV)}{\gamma - 1} \tag{5}$$

Энэ бол олимпиадын товч арга: $n$, $T$-г олохгүйгээр $\Delta U$-г $pV$ диаграмаас шууд уншиж болно.

:::check
Хийн температурыг өсгөхгүйгээр түүнд дулаан өгч болох уу?
:::
:::answer
Болно. Изотерм тэлэлтэд $\Delta U = 0$ тул орсон бүх дулаан ажил болон гарна: $Q = W > 0$. Хий авсан дулаанаасаа их ажил хийвэл дулаан орж байхад температур нь бүр **буурч** болно. Ийм тохиолдол сүүлийн хэсэгт гарна. Идеал хийгээс гадна буцалж буй ус тогтмол температурт дулаан шингээдэг.
:::

## Дөрвөн үндсэн процесс

### Изохор ба изобар

**Изохор** (эзлэхүүн тогтмол): $W = 0$ тул $Q = \Delta U = nC_V\Delta T$. $pV$ диаграм дээр босоо шулуун болно.

**Изобар** (даралт тогтмол): зам нь хэвтээ шулуун тул $W = p\,\Delta V = nR\,\Delta T$. Дулаан нь $Q = nC_p\Delta T$.

### Изотерм

Хий их багтаамжтай дулааны сантай (reservoir) шүргэлцсэн хэвээр эзлэхүүнээ удаан өөрчилнө. Температур $T$ тогтмол.

:::derivation Изотерм процессын ажил
Хийн төлөвийн тэгшитгэлээс $p = nRT/V$. $T$ тогтмол тул (1) интегралын гадна гарна:

$$W = \int_{V_1}^{V_2} \frac{nRT}{V}\,dV = nRT \ln\frac{V_2}{V_1} \tag{6}$$

$\Delta U = 0$ учраас шингээсэн дулаан $Q = W$.
:::

Шалгая: $nRT$ нь энергийн нэгжтэй, логарифм нэгжгүй. $V_2 = V_1$ бол $W = 0$. $V_2 < V_1$ бол логарифм сөрөг болох нь шахалтад тохирно. $p_1V_1 = p_2V_2$ тул $W = nRT\ln(p_1/p_2)$ гэж бичиж болно. Жишээлбэл, $300\ \text{K}$ температурт $1.0\ \text{mol}$ хий эзлэхүүнээ хоёр дахин ихэсгэхэд $8.31 \times 300 \times \ln 2 = 1.7\ \text{kJ}$ ажил хийнэ.

### Адиабат

Хилээр дулаан дамжихгүй: $dQ = 0$. Хий сайн тусгаарлагдсан үед, эсвэл процесс дулаан алдагдахаас хурдан боловч дууны хурдтай харьцуулахад удаан явагдах үед ийм болно. Хоёр дахь нөхцөл нь даралтыг жигд байлгана.

:::derivation Адиабатын хууль
$dQ = 0$ үед (2), (3) тэгшитгэлээс

$$nC_V\,dT = -p\,dV$$

Бүх хэмжигдэхүүн өөрчлөгдөх үед төлөвийн тэгшитгэлийг дифференциалчилбал $p\,dV + V\,dp = nR\,dT$. Эхний тэгшитгэлээс $n\,dT$-г орлуулна:

$$p\,dV + V\,dp = -\frac{R}{C_V}\,p\,dV$$

$p\,dV$ бүхий гишүүдийг нэгтгэж, (4)-өөс гарах $1 + R/C_V = C_p/C_V = \gamma$ харьцааг хэрэглэнэ:

$$\gamma\,p\,dV + V\,dp = 0$$

$pV$-д хувааж интегралчилна:

$$\gamma\frac{dV}{V} + \frac{dp}{p} = 0 \quad\Rightarrow\quad \gamma \ln V + \ln p = \text{const}$$

$$pV^\gamma = \text{const} \tag{7}$$
:::

$p = nRT/V$-г орлуулбал мөн хууль дараах хэлбэртэй болно:

$$TV^{\gamma - 1} = \text{const}, \qquad T^\gamma p^{1-\gamma} = \text{const} \tag{8}$$

$Q = 0$ тул ажил бүхэлдээ дотоод энергиэс гарна. (5)-аар

$$W = -\Delta U = \frac{p_1V_1 - p_2V_2}{\gamma - 1} \tag{9}$$

Дурын цэгт изотермийн налалт $dp/dV = -p/V$, адиабатынх $-\gamma p/V$. Адиабат нь **илүү эгц**: тэлэх үед хий бас хөрдөг тул даралт хурдан буурна.

Бодит тоо: дизель хөдөлгүүр $300\ \text{K}$ температуртай агаарыг эзлэхүүнийх нь $1/18$ болтол шахна. $\gamma = 1.40$ үед (8)-аас $T = 300 \times 18^{0.40} \approx 950\ \text{K}$. Энэ нь шүршсэн түлшийг очгүйгээр асаахад хангалттай халуун. Бодит шахалтад бага зэрэг дулаан алдагддаг тул жинхэнэ утга арай бага.

### Нэгтгэсэн хүснэгт

| Процесс | Тогтмол нь | $W$ (хийн ажил) | $Q$ (хийд орох) | $\Delta U$ |
| --- | --- | --- | --- | --- |
| Изохор | $V$ | $0$ | $nC_V\Delta T$ | $nC_V\Delta T$ |
| Изобар | $p$ | $p\Delta V$ | $nC_p\Delta T$ | $nC_V\Delta T$ |
| Изотерм | $T$ | $nRT\ln(V_2/V_1)$ | $nRT\ln(V_2/V_1)$ | $0$ |
| Адиабат | $pV^\gamma$ | $-nC_V\Delta T$ | $0$ | $nC_V\Delta T$ |

:::pitfall $Q = nC_V\Delta T$-г хаа сайгүй хэрэглэх
$\Delta U = nC_V\Delta T$ нь идеал хийн бүх процесст үнэн. Харин $Q = nC_V\Delta T$ нь **зөвхөн тогтмол эзлэхүүнд** үнэн. $1\ \text{mol}$ нэг атомт хийг тогтмол даралтад $100\ \text{K}$-ээр халаахад $\tfrac32 R \times 100 = 1.25\ \text{kJ}$ биш, $\tfrac52 R \times 100 = 2.08\ \text{kJ}$ дулаан хэрэгтэй. Дутаад байгаа $0.83\ \text{kJ}$ нь тэлэлтийн ажил. Найдвартай арга: $\Delta U$, $W$ хоёрыг тус тусад нь олоод $Q = \Delta U + W$ гэж бодно.
:::

:::pitfall Дулаан тусгаарлагдсан бүх процесст $pV^\gamma$ хэрэглэх
(7) хуульд процесс квазистатик **бөгөөд** $Q = 0$ байх шаардлагатай. Гаднын бага даралтын эсрэг эсвэл вакуум руу гэнэт тэлэх нь адиабат боловч (7)-г дагахгүй. Тэр үед бодитоор хийсэн ажлыг авч нэгдүгээр хуулийг хэрэглэнэ.
:::
## Цикл ба ашигт үйлийн коэффициент

**Дулааны хөдөлгүүр (heat engine)** ажлын биеийг цикл дагуу дахин дахин эргүүлдэг. Цикл бүрд $Q_h$ дулаан авч, $Q_c$ дулаан өгч, нийт $W$ ажил хийнэ. Энэ хэсэгт $Q_h$, $Q_c$ нь эерэг хэмжээнүүд. Нэг циклийн дараа төлөв хэвэндээ тул $\Delta U = 0$, нэгдүгээр хуулиас $W = Q_h - Q_c$. **Ашигт үйлийн коэффициент (АҮК, efficiency)** гэдэг нь авсан ашгаа төлсөн зүйлдээ харьцуулсан харьцаа:

$$\eta = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h} \tag{10}$$

Энд $Q_h$ нь циклийн $dQ > 0$ байх бүх хэсэгт шингээсэн **бүх** дулааны нийлбэр. Энэ нь цэвэр дулаан биш.

### Карногийн цикл

Карногийн хөдөлгүүр $T_h$, $T_c$ температуртай хоёрхон дулааны сан ашиглах бөгөөд бүх алхам нь эргэх (reversible). Дөрвөн алхам: (а) $T_h$ дээр $1 \to 2$ изотерм тэлэлт; (б) $2 \to 3$ адиабат тэлэлт, $T_c$ хүртэл хөрөх; (в) $T_c$ дээр $3 \to 4$ изотерм шахалт; (г) $4 \to 1$ адиабат шахалт, $T_h$ хүртэл халах. Хий идеал, $\gamma$ тогтмол, үрэлтгүй, дулаан солилцоход температурын ялгаа байхгүй гэж үзнэ.

:::derivation Карногийн АҮК
Дулаан зөвхөн изотермүүд дээр солилцогдоно. (6)-аас

$$Q_h = nRT_h \ln\frac{V_2}{V_1}, \qquad Q_c = nRT_c \ln\frac{V_3}{V_4}$$

$Q_c$ эерэг байлгахын тулд $V_3/V_4$ гэж бичлээ. Адиабатууд (8)-ыг дагана:

$$T_h V_2^{\gamma-1} = T_c V_3^{\gamma-1}, \qquad T_h V_1^{\gamma-1} = T_c V_4^{\gamma-1}$$

Эхнийхийг хоёр дахид нь хуваавал температур хураагдаж $V_2/V_1 = V_3/V_4$. Хоёр логарифм тэнцүү тул

$$\frac{Q_c}{Q_h} = \frac{T_c}{T_h} \tag{11}$$

$$\eta_C = 1 - \frac{T_c}{T_h} \tag{12}$$
:::

Үр дүнд хийн ямар ч шинж чанар ороогүй. $T_c = T_h$ бол АҮК тэг: ганц температураар хөдөлгүүр ажиллахгүй. Зөвхөн $T_c \to 0$ эсвэл $T_h \to \infty$ үед $\eta_C \to 1$. $T_h = 800\ \text{K}$, $T_c = 300\ \text{K}$ бол $\eta_C = 0.625$. Үрэлт, хурдан үл эргэх дулаан дамжилтаас болж бодит хөдөлгүүр үүнээс хамаагүй доогуур. Температурыг заавал **кельвинээр** авна.

### Оттогийн цикл

Оттогийн цикл бол бензин хөдөлгүүрийн загвар. Хоёр адиабат, хоёр изохортой: $1 \to 2$ нь $V_1$-ээс $V_2$ хүртэл адиабат шахалт; $2 \to 3$ нь тогтмол $V_2$ дээр халаалт (оч, шаталт); $3 \to 4$ нь $V_1$ хүртэл адиабат тэлэлт; $4 \to 1$ нь тогтмол $V_1$ дээр хөргөлт. **Шахалтын зэрэг (compression ratio)** $r = V_1/V_2$. Бодит түлш–агаарын холимог, шаталт, утаа гаргалтыг гаднаас халааж хөргөдөг тогтмол хэмжээний идеал хийгээр орлуулна.

:::derivation Оттогийн АҮК
Дулаан зөвхөн изохорууд дээр урсана:

$$Q_h = nC_V(T_3 - T_2), \qquad Q_c = nC_V(T_4 - T_1)$$

Адиабатуудад (8)-аас

$$T_2 = T_1 r^{\gamma-1}, \qquad T_3 = T_4 r^{\gamma-1}$$

Хасвал $T_3 - T_2 = (T_4 - T_1)\,r^{\gamma-1}$. (10)-д орлуулбал:

$$\eta_O = 1 - \frac{T_4 - T_1}{T_3 - T_2} = 1 - \frac{1}{r^{\gamma-1}} \tag{13}$$
:::

$r = 1$ бол шахалт ч, ажил ч байхгүй. $r$ өсөхөд АҮК өснө. $r = 9$, $\gamma = 1.40$ бол $\eta_O = 0.58$. Бодит машины хөдөлгүүр үүнээс хамаагүй бага. Халуун шахагдсан холимог эрт асдаг ("дэлбэрэлт", knocking) тул $r$ практикт хязгаартай. $\eta_O = 1 - T_1/T_2$ болохыг анзаар. $T_3 > T_2$ тул энэ нь захын температуруудын хоорондох Карногийн $1 - T_1/T_3$ утгаас бага.

### Хөргөгч машин ба дулааны насос

Хөдөлгүүрийг урвуу ажиллуулъя. Одоо $W$ ажлыг **гаднаас** хийж, хүйтэн талаас $Q_c$ дулаан аваад халуун талд $Q_h = Q_c + W$ өгнө. Хөргөгч машиныг (refrigerator) **хөргөлтийн коэффициентээр (coefficient of performance)** үнэлнэ:

$$K = \frac{Q_c}{W} = \frac{Q_c}{Q_h - Q_c} \tag{14}$$

Урвуу Карногийн циклд (11) хүчинтэй тул

$$K_C = \frac{T_c}{T_h - T_c} \tag{15}$$

Дулааны насос (heat pump) бол халаахад хэрэглэдэг мөн л тийм машин. Бидэнд $Q_h$ хэрэгтэй тул коэффициент нь

$$K_{\text{pump}} = \frac{Q_h}{W} = 1 + K \tag{16}$$

$298\ \text{K}$ өрөөнд байгаа $263\ \text{K}$-ийн хөлдөөгчид $K_C = 263/35 = 7.5$. Өвлийн $248\ \text{K}$ ($-25\ ^\circ\text{C}$) агаараас $295\ \text{K}$ өрөөнд дулаан шахах насосын хамгийн их боломжит утга $K_{\text{pump}} = 295/47 = 6.3$. Цахилгаан халаагуурынх $1$. Бодит насос идеалаас хамаагүй муу, ялангуяа их хүйтэнд. Дулааныг шинээр үүсгэхгүй, зөөж байгаа тул эдгээр коэффициент $1$-ээс их байх нь энерги хадгалагдах хуулийг зөрчихгүй.

## Хоёрдугаар хууль ба энтропи

Нэгдүгээр хуулиар бол усан онгоц далайг хөргөөд өөрөө явж болох байлаа. Гэвч тийм зүйл хэзээ ч болдоггүй. Яагаад гэдгийг хоёрдугаар хууль хэлнэ.

- **Кельвиний томьёолол:** нэг дулааны сангаас дулаан авч, бүгдийг нь ажил болгохоос өөр үр дүнгүй цикл процесс байхгүй.
- **Клаузиусын томьёолол:** хүйтэн биеэс халуун биед дулаан шилжүүлэхээс өөр үр дүнгүй цикл процесс байхгүй.

"Цикл", "өөр үр дүнгүй" гэдэг үгс чухал. Изотерм тэлэлт дулааныг бүрэн ажил болгодог ч хий анхны төлөвтөө буцдаггүй.

### Хоёр томьёолол яагаад тэнцүү чанартай вэ (тойм)

Аль нэгийг нь зөрчвөл нөгөө нь зөрчигдөхийг харуулна.

**Кельвинийг зөрчвөл Клаузиус зөрчигдөнө.** Нэг машин $T_c$ температуртай хүйтэн сангаас $Q$ авч бүгдийг ажил болгодог гэе. Тэр ажлаар $T_h$ температуртай халуун бие доторх үрэлтийн тоормос юм уу халаагуурыг ажиллуулна. Цорын ганц эцсийн үр дүн нь $Q$ хүйтнээс халуун руу шилжсэн явдал.

**Клаузиусыг зөрчвөл Кельвин зөрчигдөнө.** Халуун сангаас $Q_h$ авч, $W$ ажил хийж, хүйтэн санд $Q_c$ өгдөг энгийн хөдөлгүүр ажиллуулна. Хориотой төхөөрөмж $Q_c$-г халуун сан руу үнэгүй буцаана. Хүйтэн сан өөрчлөгдөхгүй. Цорын ганц эцсийн үр дүн нь халуун сангаас $Q_h - Q_c = W$ дулаан авч бүрэн ажил болгосон явдал.

### Карно яагаад дээд хязгаар вэ

Ижил сангуудын хооронд ажилладаг X хөдөлгүүр Карногийн хөдөлгүүрээс өндөр АҮК-тэй гэе. Карногийн хөдөлгүүрийг урвуулан хөргөгч болгож, X-ийн бүх $W$ ажлаар тэжээнэ. $\eta_X > \eta_C$ тул ижил ажилд X халуун талаас бага дулаан авна: $W/\eta_X < W/\eta_C$. Хослол нь гаднаас ажил шаардахгүй атлаа халуун санд $W/\eta_C - W/\eta_X > 0$ цэвэр дулаан өгнө. Нэгдүгээр хуулиар мөн тийм дулаан хүйтэн сангаас гарсан. Энэ нь Клаузиусын томьёоллыг зөрчинө. Иймд $\eta_X \le \eta_C$. Энэ сэтгэлгээг хоёр чиглэлд хэрэглэвэл хоёр сангийн хоорондох бүх эргэх хөдөлгүүр ижил АҮК-тэй.

:::check
Ижил температуруудын хооронд ямар ч хөдөлгүүр яагаад Карногоос илүү байж чаддаггүй вэ?
:::
:::answer
Илүү сайн хөдөлгүүр урвуу Карногийн хөдөлгүүрийг ажиллуулж чадах бөгөөд тэр хос нь ажил зарцуулалгүй дулааныг хүйтнээс халуун руу зөөнө. Үүнийг хоёрдугаар хууль хориглоно. Энэ баталгаа ажлын биеэс хамаарахгүй. Зөвхөн Карногийн хөдөлгүүрийн эргэх чанарыг ашигласан.
:::

### Энтропи

(11) тэгшитгэл эргэх циклд $Q_h/T_h = Q_c/T_c$ гэж хэлнэ. Тэмдгийг нь тооцвол $\sum Q/T = 0$. Дурын эргэх циклийг олон нарийхан Карногийн цикл болгон хувааж болох тул $\oint dQ_{\text{rev}}/T = 0$ (энэ ерөнхий алхмыг Клаузиусын теоремоос авч, энд нарийн батлахгүй). Ямар ч битүү замаар тэг болдог интеграл **төлөвийн функц** тодорхойлно. Энэ нь энтропи (entropy) $S$:

$$dS = \frac{dQ_{\text{rev}}}{T} \tag{17}$$

Индекс чухал: дулааныг **эргэх** замаар авсан байх ёстой. Нэгж нь $\text{J/K}$.

:::derivation Идеал хийн энтропийн өөрчлөлт
Дурын эргэх зам авъя. (2), (3)-аас $dQ_{\text{rev}} = nC_V\,dT + p\,dV$. $T$-д хувааж $p/T = nR/V$-г хэрэглэнэ:

$$dS = nC_V\frac{dT}{T} + nR\frac{dV}{V}$$

Гишүүн бүр ганц хувьсагчаас хамаарах тул интеграл замаас хамаарахгүй:

$$\Delta S = nC_V \ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1} \tag{18}$$

$V = nRT/p$ ба (4)-ийг ашиглавал мөн

$$\Delta S = nC_p \ln\frac{T_2}{T_1} - nR\ln\frac{p_2}{p_1} \tag{19}$$
:::

Шалгая: эргэх адиабатад $\Delta S = 0$, (18)-ыг тэгтэй тэнцүүлбэл $TV^{\gamma-1} = \text{const}$ буцаж гарна. Изотермд $\Delta S = Q/T$.

**Үл эргэх (irreversible) процессын арга.** $S$ зөвхөн төлөвөөс хамаарна. Иймд эхний ба эцсийн төлөвийг олж, тэдгээрийг холбосон дурын эргэх зам зохиож, түүгээр (17)-г интегралчилна. Тогтмол $mc$ дулаан багтаамжтай биед $\Delta S = mc\ln(T_2/T_1)$. $Q$ дулаан авсан дулааны санд $\Delta S = Q/T$.

Хоёрдугаар хуулийн энтропийн хэлбэр: **тусгаарлагдсан** системд $\Delta S \ge 0$, тэнцэл нь зөвхөн эргэх процесст биелнэ. Нөгөө хэсэг нь дор хаяж тэр хэмжээгээр нэмж авбал нэг хэсгийн энтропи буурч болно. Хөдөлгүүрийн ажлын бие төлөвтөө буцдаг тул

$$\Delta S_{\text{total}} = -\frac{Q_h}{T_h} + \frac{Q_c}{T_c} \ge 0 \quad\Rightarrow\quad \eta = 1 - \frac{Q_c}{Q_h} \le 1 - \frac{T_c}{T_h} \tag{20}$$

Энэ бол Карногийн хязгаарын хамгийн хурдан баталгаа.

### Чөлөөт тэлэлт

Дулаан тусгаарлагдсан хайрцгийн $V$ эзлэхүүнд хий, нөгөө $V$ эзлэхүүнд вакуум байна. Хаалтыг авна. Гадны юуг ч түлхэхгүй тул $W = 0$, мөн $Q = 0$. Иймд $\Delta U = 0$, идеал хийд $T$ өөрчлөгдөхгүй. $\Delta S$-ийг олохдоо ижил төлөвүүдийн хоорондох эргэх изотерм тэлэлтийг ашиглана. (18)-аас

$$\Delta S = nR\ln 2 \tag{21}$$

$1\ \text{mol}$ хийд энэ нь $5.8\ \text{J/K}$. Энд $dQ = 0$ атал $\Delta S > 0$, учир нь бодит үл эргэх замд (17)-г хэрэглэж болохгүй.

:::check
Чөлөөт тэлэлт эргэх процесс уу? $\Delta S$ хэд вэ?
:::
:::answer
Эргэх биш: хий өөрөө хэзээ ч буцаж нэг талдаа цугларахгүй. Энтропийн өөрчлөлт $\Delta S = nR\ln(V_2/V_1) > 0$. Хийг анхных нь байдалд оруулахын тулд шахаж, ажил хийж, орчинд дулаан гаргах ёстой тул орчин өөрчлөгдөж үлдэнэ.
:::

:::example Халуун, хүйтэн ус холих
**Бодлого.** Дулаан тусгаарлагдсан саванд $80\ ^\circ\text{C}$-ийн $1.0\ \text{kg}$ усыг $20\ ^\circ\text{C}$-ийн $1.0\ \text{kg}$ устай холив. Энтропийн нийт өөрчлөлтийг ол. $c = 4190\ \text{J/(kg K)}$ тогтмол.

**Бодолт.** Нэгийн алдсан дулаан нөгөөгийн авсантай тэнцүү. Масс тэнцүү тул $T_f = (353 + 293)/2 = 323\ \text{K}$. Холилт үл эргэх тул хэсэг бүрийг эргэх халаалт, хөргөлтийн замаар тус тусад нь тооцно. $T_1 = 353.15$, $T_2 = 293.15$, $T_f = 323.15\ \text{K}$ гэвэл:

$$\Delta S_{\text{hot}} = mc\ln\frac{T_f}{T_1} = -372\ \text{J/K}$$

$$\Delta S_{\text{cold}} = mc\ln\frac{T_f}{T_2} = +408\ \text{J/K}$$

$$\Delta S_{\text{total}} \approx +36\ \text{J/K} > 0$$

**Яагаад үргэлж эерэг вэ.** Тэнцүү массын үед

$$\Delta S_{\text{total}} = mc\ln\frac{T_f^2}{T_1T_2} = mc\ln\frac{(T_1+T_2)^2}{4T_1T_2} \ge 0 \tag{22}$$

учир нь $(T_1+T_2)^2 - 4T_1T_2 = (T_1-T_2)^2 \ge 0$. Тэнцэл зөвхөн $T_1 = T_2$ үед биелнэ.
:::

## Олимпиадын арга техник

### Политроп процесс

Олон процесс $pV^n = \text{const}$ хуулийг дагадаг. Энэ дэд хэсэгт $n$ нь **политропын илтгэгч (polytropic index)**, молийн тоог $\nu$ гэж тэмдэглэнэ. Хий идеал, $C_V$ тогтмол, процесс квазистатик гэж үзнэ.

:::derivation Политроп процессын дулаан багтаамж
Процессын молийн дулаан багтаамж $C = dQ/(\nu\,dT)$. (2), (3)-аас

$$C = C_V + \frac{p}{\nu}\frac{dV}{dT}$$

$p = \nu RT/V$-г $pV^n = \text{const}$-д орлуулбал $TV^{n-1} = \text{const}$. $n \ne 1$ үед логарифмчилж дифференциалчилна:

$$\frac{dT}{T} + (n-1)\frac{dV}{V} = 0 \quad\Rightarrow\quad \frac{dV}{dT} = -\frac{V}{(n-1)T}$$

$pV/(\nu T) = R$ тул

$$C = C_V - \frac{R}{n-1} = C_V + \frac{R}{1-n} \tag{23}$$
:::

| $n$ | Процесс | $C$ |
| --- | --- | --- |
| $0$ | изобар | $C_V + R = C_p$ |
| $1$ | изотерм | төгсгөлгүй |
| $\gamma$ | адиабат | $0$ |
| $\to \infty$ | изохор | $C_V$ |

$1 < n < \gamma$ үед дулаан багтаамж **сөрөг**: хий дулаан шингээх мөртлөө хөрнө. $n \ne 1$ политропын дагуух ажлыг (1)-ийг интегралчлан (9)-тэй яг адилаар олно:

$$W = \frac{p_1V_1 - p_2V_2}{n-1} \tag{24}$$

Арга: бодлогод $C$ тогтмол гэж өгсөн бол (23)-аас $n$-ийг олоход зам тодорхой болно. Эхийг дайрсан шулуун $p \propto V$ бол $n = -1$, $C = C_V + R/2$.

### pV диаграм дээрх шулуун

$p = a - bV$, $a, b > 0$ байг. Энэ шулууны дагуу $Q$ ч, $T$ ч зөвхөн нэг чиглэлд өөрчлөгдөх албагүй. (2)-ыг (5)-ын $dU = d(pV)/(\gamma-1)$-тэй нэгтгэе:

$$dQ = \frac{\gamma p\,dV + V\,dp}{\gamma - 1} \tag{25}$$

Шулууны тэгшитгэлийг орлуулбал

$$\frac{dQ}{dV} = \frac{\gamma a - (\gamma+1)bV}{\gamma - 1} \tag{26}$$

$V$ өсөхөд энэ эерэг байх зуур дулаан шингэж, сөрөг болмогц ялгарна. **Эргэлтийн цэг (turning point)**:

$$V^* = \frac{\gamma}{\gamma+1}\,\frac{a}{b} \tag{27}$$

Геометрийн хувьд $V^*$ дээр шулуун адиабатыг шүргэнэ, учир нь $dp/dV = -\gamma p/V$ үед (25) тэг болно. Харин температурын максимум өөр газар: $pV = aV - bV^2$ нь $V = a/2b$ дээр хамгийн их. $\gamma > 1$ тул $V^* > a/2b$. Энэ хоёр эзлэхүүний хооронд хий **дулаан шингээх мөртлөө хөрнө**.

Дурын замын ерөнхий арга: $dQ = 0$ байх цэгийг олж, замыг тэнд хувааж, зөвхөн эерэг хэсгүүдийг $Q_h$-д нэмнэ.

### Ямар ч циклийг шалгах дараалал

Дараах алхмуудыг энэ дарааллаар нь хий. Ингэвэл ихэнх алдаанаас сэргийлнэ.

1. Циклийг $pV$ диаграм дээр зурж, явах чиглэлийг нь тэмдэглэ. Цагийн зүүний дагуу бол хөдөлгүүр, эсрэг бол хөргөгч машин буюу дулааны насос.
2. Орой бүрийн $p$, $V$, $T$-г $p_0V_0$ гэх мэт нэг жиших хэмжигдэхүүнээр илэрхийл. Температурыг хийн төлөвийн тэгшитгэлээс ол.
3. Хэсэг бүрд $\Delta U$-г (5)-аас, $W$-г замын доорх талбайгаас ол. Дараа нь $Q = \Delta U + W$.
4. Налуу эсвэл муруй хэсэгт дулааныг нэмэхээсээ өмнө $dQ = 0$ нөхцөлөөр эргэлтийн цэг байгаа эсэхийг шалга.
5. $\Delta U$-гийн нийлбэр тэг, цэвэр дулаан нь цэвэр ажилтай тэнцүү эсэхийг шалга.
6. АҮК-ийг хамгийн их ба хамгийн бага температурын хоорондох Карногийн утгатай жиш. Түүнээс их гарвал хариу гарцаагүй буруу.

Тоог хамгийн сүүлд орлуул. АҮК нь харьцаа тул $n$, $p_0$, $V_0$ ихэвчлэн хураагддаг.

:::example Шулуун ба изотермээс тогтсон циклийн АҮК
**Бодлого.** Нэг атомт идеал хий $A = (V_0, 2p_0)$ төлөвөөс $B = (2V_0, p_0)$ төлөвт шулуунаар очоод, изотермээр $A$-д буцна. АҮК-ийг ол. $p_0 = 100\ \text{kPa}$, $V_0 = 1.0\ \text{L}$.

**Бодолт.** Хоёр цэгт хоёуланд нь $pV = 2p_0V_0$ тул нэг изотерм холбоно. Хөвч муруйгаас дээш оршдог тул цикл цагийн зүүний дагуу явж, хөдөлгүүр болно.

**Ажил.** Шулууны доорх талбайгаас изотермийн доорх талбайг хасна:

$$W = \tfrac32 p_0V_0 - 2p_0V_0\ln 2 = 0.1137\,p_0V_0$$

**Изотерм** $B \to A$: тогтмол $T$-д шахах тул $2p_0V_0\ln 2 = 1.386\,p_0V_0$ дулаан ялгарна.

**Шулуун** $A \to B$: энд $a = 3p_0$, $b = p_0/V_0$. $\gamma = 5/3$ үед (27)-оос $V^* = \tfrac{15}{8}V_0 = 1.875\,V_0$. Энэ цэг хэрчим дотор байна. $x = V/V_0$ гэе. Тэгвэл (26) нь

$$dQ = p_0V_0\,(7.5 - 4x)\,dx$$

$x = 1$-ээс $1.875$ хүртэл шингэсэн дулаан:

$$Q_h = p_0V_0\int_1^{1.875}(7.5-4x)\,dx = 1.531\,p_0V_0$$

$x = 1.875$-аас $2$ хүртэл интеграл $-0.031\,p_0V_0$: бага зэрэг дулаан ялгарна.

**АҮК.**

$$\eta = \frac{W}{Q_h} = \frac{0.1137}{1.531} = 0.074 \tag{28}$$

$p_0V_0 = 100\ \text{J}$ тул $W = 11.4\ \text{J}$, $Q_h = 153\ \text{J}$.

**Шалгалт.** Нийт ялгарсан дулаан $(1.386 + 0.031)p_0V_0 = 1.418\,p_0V_0$, $1.531 - 1.418 = 0.113$ нь тоймлолтын нарийвчлалд $W$-тэй тэнцэнэ. Шулууны цэвэр дулаан $1.5\,p_0V_0$-г авбал $7.6\%$ гэсэн буруу хариу гарна. Хамгийн өндөр температур $x = 1.5$ дээр, тэнд $pV = 2.25\,p_0V_0$, харин цикл дэх хамгийн бага нь $pV = 2p_0V_0$. Иймд Карногийн хязгаар $1 - 2/2.25 = 11\%$ бөгөөд хариу маань үүнээс бага.
:::

:::summary
$$\Delta U = Q - W, \qquad W = \int p\,dV, \qquad \Delta U = nC_V\Delta T$$

$$C_p - C_V = R, \qquad pV^\gamma = \text{const}, \qquad W_{\text{iso}} = nRT\ln\frac{V_2}{V_1}$$

$$\eta = 1 - \frac{Q_c}{Q_h}, \qquad \eta_C = 1 - \frac{T_c}{T_h}, \qquad \eta_O = 1 - r^{1-\gamma}, \qquad K_C = \frac{T_c}{T_h - T_c}$$

$$dS = \frac{dQ_{\text{rev}}}{T}, \qquad \Delta S = nC_V\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1}$$

$$C_{\text{polytrope}} = C_V + \frac{R}{1-n}, \qquad V^* = \frac{\gamma a}{(\gamma+1)b}$$
:::

## Further reading
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 23-р бүлэг, 23-3 ба 23-5–23-8 хэсэг (нэгдүгээр хууль, ажил, идеал хийн дулаан багтаамж, үндсэн процессууд). $W$-ийн тэмдгийн тохиролцоо нь эсрэг болохыг анхаар.
- Resnick, Halliday, Krane, *Physics*, Vol. 1, 24-р бүлэг, 24-1–24-8 хэсэг (энтропи, хоёрдугаар хууль, Карногийн хөдөлгүүр, хөргөгч машин, томьёоллуудын тэнцүү чанар).

<!-- figures: 1) piston and cylinder with work as area under a pV path; 2) isotherm and adiabat through the same point; 3) Carnot cycle on pV and T-S diagrams; 4) Otto cycle on a pV diagram; 5) engine and refrigerator coupling used to show Kelvin-Clausius equivalence and the Carnot limit; 6) free expansion box before and after; 7) straight line and isotherm cycle with the turning point V* marked -->
<!-- omitted: statistical (microscopic) entropy; Stirling and Diesel cycles; non-ideal gases and phase changes; rigorous proof of Clausius's theorem; variable heat capacities. The Otto cycle, polytropic heat capacity, turning-point method and both worked examples are derived or constructed in this note and are not attributed to the listed chapters. -->
