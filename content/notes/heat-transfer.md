---
topic: thermo
order: 52
summary_en: Compute heat flows through walls, rods, pipes and shells, predict cooling and freezing times, and find radiative equilibrium temperatures of bodies and planets.
summary_mn: Хана, саваа, хоолой, бөмбөрцөг бүрхүүлээр дамжих дулааны урсгалыг бодож, хөрөх ба хөлдөх хугацааг тооцож, бие болон гаригийн цацралын тэнцвэрийн температурыг олж сурна.
---

<!-- en -->
# Heat transfer: conduction, convection and radiation

Heat is energy that moves because of a temperature difference. It moves in three ways: **conduction** through matter, **convection** carried by a moving fluid, and **radiation** as electromagnetic waves. This note shows how to calculate the rate of each, how to combine them, and how long cooling or freezing takes. Olympiad problems use these ideas for walls, pipes, frozen lakes, thermos flasks, stars and planets.

## Conduction

### Fourier's law

Take a thin slab of area $A$ and thickness $dx$ whose two faces differ in temperature by $dT$. The **heat current** $H = dQ/dt$ is the heat crossing the slab per unit time, measured in watts. Experiment shows that

$$
H = -kA\frac{dT}{dx} . \tag{1}
$$

This is **Fourier's law**. It is an experimental law, so we do not derive it. The constant $k$ is the **thermal conductivity**, in W/(m·K). The minus sign says that heat flows towards lower temperature. The quantity $q = H/A$ is the **heat flux**, in W/m².

Fourier's law assumes that the material is the same in all directions, and that the temperature changes little over the distance a molecule or electron travels between collisions. It fails, for example, in a very rarefied gas.

| Material | $k$ in W/(m·K) |
| --- | --- |
| Silver | 428 |
| Copper | 401 |
| Aluminium | 235 |
| Stainless steel | 14 |
| Ice | 1.7 |
| Window glass | 1.0 |
| Concrete | 0.80 |
| Brick | 0.74 |
| Water | 0.60 |
| Fir wood | 0.14 |
| Rock wool | 0.043 |
| Still air | 0.026 |
| Polyurethane foam | 0.024 |

Metals conduct well because their free electrons carry energy. In gases the molecules carry it; see [Kinetic theory of gases](#/notes/kinetic-theory-of-gases). Foams and wool insulate mainly because they trap air and stop it from moving.

### Steady flow through a slab

A slab of thickness $L$ has its faces held at $T_1$ and $T_2 < T_1$. We assume a **steady state** (no temperature changes with time), constant $k$, no heat sources inside, and flow only along $x$. The last assumption fails near the edges unless the slab is wide compared with its thickness, or its sides are insulated.

:::derivation Heat flow through a slab and thermal resistance
**Step 1: the current is the same everywhere.** Consider the layer between $x$ and $x + dx$. Its temperature does not change, so its internal energy does not change. It does no work. By the [first law](#/notes/first-law-and-heat-engines), the heat entering per second equals the heat leaving per second:

$$
H(x) = H(x + dx).
$$

So $H$ is a constant.

**Step 2: integrate.** In (1) the quantities $H$, $k$ and $A$ are constants. Separate the variables and integrate from one face to the other:

$$
H\int_0^L dx = -kA\int_{T_1}^{T_2} dT .
$$

This gives

$$
H = \frac{kA}{L}\,(T_1 - T_2). \tag{2}
$$

**Step 3: the profile.** Integrating only up to a position $x$ gives $Hx = kA\,[T_1 - T(x)]$. Using (2),

$$
T(x) = T_1 - (T_1 - T_2)\frac{x}{L} .
$$

The temperature falls linearly.

**Step 4: thermal resistance.** Write (2) as

$$
H = \frac{\Delta T}{R}, \qquad R = \frac{L}{kA}, \tag{3}
$$

where $\Delta T = T_1 - T_2$. The quantity $R$ is the **thermal resistance**, in K/W.
:::

**Checks.** A thicker slab passes less heat. A larger area or conductivity passes more. When $\Delta T = 0$ nothing flows.

**A number.** A brick wall of area $10\ \text{m}^2$ and thickness $0.25\ \text{m}$, with faces $30\ \text{K}$ apart, passes $H = 0.74 \times 10 \times 30/0.25 = 890\ \text{W}$.

### The circuit analogy

Equation (3) has the form of Ohm's law.

| Heat conduction | Electric circuit |
| --- | --- |
| temperature difference $\Delta T$ | voltage $V$ |
| heat current $H$ | current $I$ |
| thermal conductivity $k$ | electrical conductivity $\sigma$ |
| $R = L/(kA)$ | $R = L/(\sigma A)$ |
| heat is conserved in steady state | charge is conserved |

**Series.** Layers one after another carry the same $H$. Their temperature drops add: $\Delta T = HR_1 + HR_2 + \dots$ Therefore

$$
R = R_1 + R_2 + \dots \tag{4}
$$

**Parallel.** Paths side by side have the same $\Delta T$. Their currents add: $H = \Delta T/R_1 + \Delta T/R_2 + \dots$ Therefore

$$
\frac1R = \frac1{R_1} + \frac1{R_2} + \dots \tag{5}
$$

The parallel rule assumes that no heat crosses sideways between the paths, or that by symmetry none wants to.

**Olympiad technique.** Draw the resistor network first. Then you can use every circuit trick: symmetry, equipotential (here **isothermal**) surfaces, and self-similar ladders.

### Convection and surface resistance

A fluid next to a hot surface warms, expands, rises and is replaced by cooler fluid. This is **natural convection**. A fan or the wind produces **forced convection**. The exact flow is very hard to calculate. We use the empirical model

$$
H = hA\,(T_{s} - T_{f}), \tag{6}
$$

where $T_s$ is the surface temperature, $T_f$ the fluid temperature far away and $h$ the **heat transfer coefficient**. As rough orders of magnitude, in W/(m²·K): $h$ is about 2–25 for natural convection in air, 10–200 for forced air, and 100 or more for water. These are typical values, not material constants. The value of $h$ depends on shape, speed and even on $T_s - T_f$.

Equation (6) is again Ohm's law, with a surface resistance $R = 1/(hA)$. It simply goes in series with the wall.

### Temperature profile in a composite wall

In a composite wall the same flux $q$ passes through every layer. So the temperature drop across a layer is $q$ times its resistance for unit area, $L/k$ or $1/h$. The profile is a straight line in each layer, with slope $-q/k$. **The poorest conductor has the steepest slope.** At an interface the temperature is continuous and so is $k\,dT/dx$.

Take a winter wall in Ulaanbaatar: room air at $20\ ^\circ\text{C}$, outside air at $-30\ ^\circ\text{C}$, $0.25\ \text{m}$ of brick covered outside by $0.10\ \text{m}$ of rock wool. We assume $h = 8$ inside and $h = 25$ outside (in SI units).

| Layer | $R$ for $1\ \text{m}^2$, in K/W | Temperature at its outer side |
| --- | --- | --- |
| inside air film | 0.125 | $17.8\ ^\circ\text{C}$ |
| brick | 0.338 | $11.8\ ^\circ\text{C}$ |
| rock wool | 2.33 | $-29.3\ ^\circ\text{C}$ |
| outside air film | 0.040 | $-30\ ^\circ\text{C}$ |

The total is $2.83\ \text{K/W}$, so $q = 50/2.83 = 17.7\ \text{W/m}^2$. Without the wool, $q = 99\ \text{W/m}^2$ and the inner wall surface drops to $7.6\ ^\circ\text{C}$. Water vapour from the room would then condense on it. Note also that insulation on the **outside** keeps the brick warm, above freezing.

:::check
Why does metal feel colder than wood at the same temperature?
:::
:::answer
Your skin senses its own temperature, not the temperature of the object. Metal carries heat away from the contact point quickly and so stays cold there, while your skin cools. Wood cannot carry the heat away, so its surface warms up to nearly skin temperature. For two large bodies suddenly touching, the contact temperature is $(e_1T_1 + e_2T_2)/(e_1 + e_2)$, with $e = \sqrt{k\rho c}$. We take this from the theory of time-dependent conduction without proof, because it needs the heat equation. With approximate material data, skin at $33\ ^\circ\text{C}$ touching copper at $20\ ^\circ\text{C}$ gives about $20\ ^\circ\text{C}$ at the contact, but touching wood gives about $30\ ^\circ\text{C}$.
:::

## Conduction in other shapes

When the area crossed by the heat changes along the path, (2) no longer holds. The method stays the same: **$H$ is constant, the area depends on position, separate and integrate.**

### Cylindrical pipe

A pipe of length $\ell$ has an insulating layer with inner radius $r_1$ at temperature $T_1$ and outer radius $r_2$ at $T_2$. We assume a steady state, constant $k$ and purely radial flow. This needs $\ell \gg r_2$, so that the ends do not matter.

:::derivation Radial conduction in a pipe
The heat crosses a cylindrical surface of radius $r$ and area $A(r) = 2\pi r\ell$. Fourier's law (1) with $x$ replaced by $r$ is

$$
H = -k\,(2\pi r\ell)\frac{dT}{dr} .
$$

By energy conservation $H$ is the same for every $r$. Separate the variables:

$$
H\int_{r_1}^{r_2}\frac{dr}{r} = -2\pi k\ell\int_{T_1}^{T_2} dT .
$$

Therefore

$$
H = \frac{2\pi k\ell\,(T_1 - T_2)}{\ln(r_2/r_1)}, \qquad R = \frac{\ln(r_2/r_1)}{2\pi k\ell}. \tag{7}
$$

Integrating only up to radius $r$ gives the profile:

$$
T(r) = T_1 - (T_1 - T_2)\frac{\ln(r/r_1)}{\ln(r_2/r_1)} .
$$
:::

**Thin-layer limit.** Let $r_2 = r_1 + d$ with $d \ll r_1$. Then $\ln(1 + d/r_1) \approx d/r_1$, and $R \approx d/(k\,2\pi r_1\ell)$. This is the slab result, as it must be.

**A number.** A pipe of radius $5.0\ \text{cm}$ at $90\ ^\circ\text{C}$ is wrapped in rock wool out to $10\ \text{cm}$, with the outer surface at $-10\ ^\circ\text{C}$. The loss per metre is $2\pi \times 0.043 \times 100/\ln 2 = 39\ \text{W/m}$. Increasing the outer radius to $15\ \text{cm}$ doubles the thickness but lowers the loss only to $25\ \text{W/m}$. Outer layers have a large area, so each added centimetre helps less.

### Spherical shell

Now the shell lies between radii $r_1$ and $r_2$, with the same assumptions and spherical symmetry. The area is $A = 4\pi r^2$.

:::derivation Radial conduction in a spherical shell
From (1),

$$
H\int_{r_1}^{r_2}\frac{dr}{r^2} = -4\pi k\int_{T_1}^{T_2} dT .
$$

The left integral equals $1/r_1 - 1/r_2$. Hence

$$
H = \frac{4\pi k\,(T_1 - T_2)}{1/r_1 - 1/r_2}, \qquad R = \frac{1}{4\pi k}\left(\frac1{r_1} - \frac1{r_2}\right). \tag{8}
$$

The temperature varies linearly with $1/r$:

$$
T(r) = T_2 + (T_1 - T_2)\frac{1/r - 1/r_2}{1/r_1 - 1/r_2} .
$$
:::

As $r_2 \to \infty$ the resistance of the sphere stays finite, $1/(4\pi k r_1)$. A small hot ball in a large still medium therefore loses heat at the steady rate $4\pi kr_1\,\Delta T$. For a cylinder, $\ln r_2$ grows without limit, so a long wire has no such steady state in an infinite medium. The same $1/r$ form appears in the potential of a point charge.

:::check
Does a thicker layer of insulation on a thin pipe always reduce heat loss?
:::
:::answer
No. The insulation adds conduction resistance but also enlarges the outer surface, which lowers the surface resistance. For unit length, $R = \ln(r/r_1)/(2\pi k) + 1/(2\pi r h)$. Differentiate with respect to the outer radius $r$: $1/(2\pi k r) - 1/(2\pi h r^2) = 0$ gives the **critical radius** $r_c = k/h$. This is a minimum of $R$, so a maximum of heat loss. If $r_1 < r_c$, adding insulation first **increases** the loss. For $k = 0.20$ W/(m·K) and $h = 10$ W/(m²·K), $r_c = 2\ \text{cm}$, so the plastic on a thin electric wire helps it to cool. For a sphere the same method gives $r_c = 2k/h$.
:::

### Freezing a pond

Air at a temperature $\Delta T$ below $0\ ^\circ\text{C}$ sits above a lake. How fast does the ice thicken? We assume that:

- the water below is already at $0\ ^\circ\text{C}$, so no heat comes up from it;
- the top of the ice is at the air temperature (no snow and no surface resistance);
- the heat needed to cool the ice itself is negligible, so the profile in the ice is always linear (**quasi-steady** approximation).

The last point holds if $c\,\Delta T \ll L_f$, where $c$ is the specific heat of ice and $L_f$ the latent heat of fusion. For $\Delta T = 20\ \text{K}$ the ratio is about $0.13$.

:::derivation Growth of ice thickness
Let $x$ be the ice thickness and $A$ the area. In a time $dt$ a layer $dx$ of water freezes at the bottom. It releases the latent heat

$$
dQ = L_f\,\rho A\,dx ,
$$

where $\rho$ is the density of ice. This heat must leave upward through the ice already there. From (2),

$$
dQ = \frac{kA\,\Delta T}{x}\,dt .
$$

Equate the two and separate:

$$
x\,dx = \frac{k\,\Delta T}{\rho L_f}\,dt .
$$

Integrate from $x = 0$ at $t = 0$:

$$
x(t) = \sqrt{\frac{2k\,\Delta T}{\rho L_f}\,t} . \tag{9}
$$
:::

The thickness grows as $\sqrt t$. Thick ice insulates the water below it, so growth slows. Doubling the thickness takes four times as long.

**A number.** With $k = 1.7$ W/(m·K), $\rho = 920\ \text{kg/m}^3$, $L_f = 3.33\times10^5\ \text{J/kg}$ and $\Delta T = 20\ \text{K}$: after 1 day $x = 14\ \text{cm}$, after 30 days $76\ \text{cm}$, after 100 days $1.4\ \text{m}$. Real lake ice is often thinner, mainly because snow is an excellent insulator and the weather varies. If $\Delta T$ changes with time, replace $\Delta T\,t$ by $\int \Delta T\,dt$.

**With surface resistance.** At $t = 0$, (9) gives an infinite growth rate, which is not physical. Add the air film: the resistance for unit area is $x/k + 1/h$. Then $\rho L_f\,dx/dt = \Delta T/(x/k + 1/h)$, and integrating gives

$$
\frac{x^2}{2k} + \frac{x}{h} = \frac{\Delta T}{\rho L_f}\,t . \tag{10}
$$

Early on, $x$ grows linearly (the air film controls). Later, $x$ grows as $\sqrt t$ (the ice controls). With $h = 20$ W/(m²·K), the ice after one day is $7.7\ \text{cm}$ instead of $14\ \text{cm}$.
## Newton's law of cooling

A hot object cools in a room. Its rate of heat loss through a surface of area $A$ is modelled by (6): $H = hA(T - T_s)$, where $T_s$ is the temperature of the surroundings. Here $h$ may include convection, radiation and conduction together. The statement that the loss is proportional to the temperature difference is **Newton's law of cooling**.

We assume that:

- the object has one temperature $T$ throughout;
- $h$ and $T_s$ are constant;
- no heat is produced inside, and there is no change of phase.

:::derivation Exponential cooling
Let the heat capacity of the object be $C = mc$. It does negligible work, so by the [first law](#/notes/first-law-and-heat-engines) the loss of internal energy equals the heat given out:

$$
mc\frac{dT}{dt} = -hA\,(T - T_s).
$$

Define the excess temperature $\theta = T - T_s$. Since $T_s$ is constant, $d\theta/dt = dT/dt$. Then

$$
\frac{d\theta}{\theta} = -\frac{dt}{\tau}, \qquad \tau = \frac{mc}{hA} .
$$

Integrate from $\theta_0 = T_0 - T_s$ at $t = 0$:

$$
T(t) = T_s + (T_0 - T_s)\,e^{-t/\tau}. \tag{11}
$$
:::

The **time constant** $\tau$ is a thermal resistance $1/(hA)$ times a heat capacity $mc$. It is the exact analogue of $RC$ for a capacitor. After a time $\tau$ the excess temperature has fallen to $37\%$. It halves every $\tau\ln 2$. A large object cools slowly, because $m$ grows as size cubed and $A$ only as size squared. This is why small animals lose heat quickly.

### When is it valid?

- **Uniform temperature.** The resistance inside the body must be much smaller than at its surface. With a size $\ell$ and the body's conductivity $k$, this means $h\ell/k \ll 1$. The ratio $h\ell/k$ is called the **Biot number**. A stirred liquid satisfies the condition well.
- **Constant $h$.** Natural convection makes $h$ grow somewhat with $T - T_s$.
- **Radiation.** It is proportional to $\Delta T$ only for small differences; see the next section.
- **Evaporation.** Very hot water in an open cup loses much heat by evaporation, which is not proportional to $\Delta T$.

### A cup of tea

Take $m = 0.25\ \text{kg}$, $c = 4190$ J/(kg·K), $A = 0.030\ \text{m}^2$, and assume an effective $h = 15$ W/(m²·K). The room is at $20\ ^\circ\text{C}$ and the tea starts at $90\ ^\circ\text{C}$. We neglect the heat capacity of the cup.

- Time constant: $\tau = 1050/0.45 = 2.3\times10^3\ \text{s}$, about 39 minutes.
- Initial loss: $0.45 \times 70 = 32\ \text{W}$, so the tea cools at $1.8\ \text{K}$ per minute.
- Time to reach $60\ ^\circ\text{C}$: $t = \tau\ln(70/40) = 1.3\times10^3\ \text{s}$, about 22 minutes.

Real tea in an open cup usually cools faster at the start because of evaporation. A lid helps a lot.

**Olympiad technique: three readings.** Read the temperature at equal time intervals: $T_1$, $T_2$, $T_3$. By (11) the excess temperature is multiplied by the same factor in each interval, so $(T_2 - T_s)^2 = (T_1 - T_s)(T_3 - T_s)$. Solving,

$$
T_s = \frac{T_1T_3 - T_2^2}{T_1 + T_3 - 2T_2} .
$$

For readings of $80$, $65$ and $54\ ^\circ\text{C}$ this gives $T_s = 23.75\ ^\circ\text{C}$, without knowing $h$, $m$ or $c$. This is very sensitive to reading errors, because the denominator is a small difference.

## Radiation

Every body with $T > 0$ emits electromagnetic waves because its charges are in thermal motion. Radiation needs no medium. This is how the Sun heats the Earth.

### Black body, Stefan–Boltzmann and Wien

A **black body** absorbs all radiation that falls on it. A small hole in a hollow cavity is an excellent model: light entering it is reflected many times and almost never escapes. The power emitted per unit area of a black body is

$$
I = \sigma T^4, \qquad \sigma = 5.67\times10^{-8}\ \text{W}\,\text{m}^{-2}\,\text{K}^{-4}. \tag{12}
$$

This is the **Stefan–Boltzmann law**. The wavelength at which the spectrum per unit wavelength is largest obeys **Wien's displacement law**:

$$
\lambda_{\max}T = 2.898\times10^{-3}\ \text{m}\,\text{K}. \tag{13}
$$

We take (12) and (13) from Resnick, Halliday and Krane, Volume 2, section 45-2. Their full derivation needs Planck's radiation law, which is a quantum result. The temperature $T$ must be in **kelvin**.

For the Sun's surface, $T = 5772\ \text{K}$, so $\lambda_{\max} = 502\ \text{nm}$, in visible light. For your body at about $306\ \text{K}$, $\lambda_{\max} = 9.5\ \mu\text{m}$, in the infrared. Sunlight and the radiation from warm objects hardly overlap in wavelength. This fact is the key to the greenhouse effect.

### Emissivity and Kirchhoff's law

A real surface emits $\varepsilon\sigma T^4$, where the **emissivity** $\varepsilon$ lies between 0 and 1. It absorbs a fraction $\alpha$ of the incoming radiation, called the **absorptivity**. We assume an opaque surface, so the rest, $1 - \alpha$, is reflected.

:::derivation Why good absorbers are good emitters
Place a small body inside a closed cavity with walls at temperature $T$, and wait for equilibrium. The body is then also at $T$. The radiation falling on unit area of it is that of the cavity, $\sigma T^4$. It absorbs $\alpha\sigma T^4$ and emits $\varepsilon\sigma T^4$. Its temperature stays constant, so these are equal:

$$
\varepsilon = \alpha . \tag{14}
$$

If this failed, a body would warm or cool spontaneously in surroundings at its own temperature, against the second law. The same argument with filters that pass only a narrow band shows that (14) holds at each wavelength separately.
:::

Because (14) holds wavelength by wavelength, a surface may absorb sunlight with one value of $\alpha$ and emit infrared with a quite different $\varepsilon$. White paint reflects most sunlight, yet is nearly black in the infrared. Polished metals have small $\varepsilon$.

### Net radiation with the surroundings

A body of area $A$ and temperature $T$ is in large surroundings at $T_s$. We assume that the body has no hollows (it cannot see itself), that the surroundings are large enough to act as a black cavity, and that $\alpha = \varepsilon$ over the wavelengths involved. The last needs $T$ and $T_s$ to be not too different.

The body emits $\varepsilon\sigma AT^4$ and absorbs $\varepsilon\sigma AT_s^4$. The net loss is

$$
H = \varepsilon\sigma A\,(T^4 - T_s^4). \tag{15}
$$

**A number.** A person with $A = 1.8\ \text{m}^2$, surface at $306\ \text{K}$, $\varepsilon = 0.97$, in a room with walls at $293\ \text{K}$, loses about $140\ \text{W}$ net. This is an upper estimate, because parts of the body face each other.

### Two parallel plates

Two large plates face each other across a vacuum, at $T_1$ and $T_2$, with emissivities $\varepsilon_1$ and $\varepsilon_2$. We neglect edge effects and assume that the emissivities do not depend on wavelength.

:::derivation Exchange between parallel plates
Let $J_1$ be the total flux leaving plate 1 (emitted plus reflected), and $J_2$ the same for plate 2. Then

$$
J_1 = \varepsilon_1\sigma T_1^4 + (1 - \varepsilon_1)J_2, \qquad J_2 = \varepsilon_2\sigma T_2^4 + (1 - \varepsilon_2)J_1 .
$$

Solve these two linear equations and take the difference $q = J_1 - J_2$:

$$
q = \frac{\sigma\,(T_1^4 - T_2^4)}{1/\varepsilon_1 + 1/\varepsilon_2 - 1} . \tag{16}
$$
:::

For two black plates, $q = \sigma(T_1^4 - T_2^4)$. If either plate is a nearly perfect mirror, $q \to 0$. A thermos flask uses a vacuum to stop conduction and convection, and silvered walls to make (16) small. A thin sheet placed between two black plates (a **radiation shield**) settles at $T^4 = (T_1^4 + T_2^4)/2$ and halves the flux.

### Small temperature differences

:::derivation Linearised radiation
Put $T = T_s + \Delta T$ with $\Delta T \ll T_s$, and expand:

$$
T^4 = T_s^4\left(1 + \frac{\Delta T}{T_s}\right)^4 \approx T_s^4 + 4T_s^3\,\Delta T .
$$

Then (15) becomes

$$
H \approx h_r A\,\Delta T, \qquad h_r = 4\varepsilon\sigma T_s^3 . \tag{17}
$$
:::

So radiation also obeys Newton's law for small $\Delta T$. At $293\ \text{K}$ and $\varepsilon = 1$, $h_r = 5.7$ W/(m²·K). This is as large as natural convection in air, so never drop radiation without checking. For $\Delta T = 30\ \text{K}$ above $293\ \text{K}$, (17) is about $14\%$ too low. Using the mean temperature $(T + T_s)/2$ in place of $T_s$ is much more accurate.

:::example Double glazing against single glass
**Problem.** A window of area $1.5\ \text{m}^2$ separates air at $20\ ^\circ\text{C}$ from air at $-30\ ^\circ\text{C}$. Compare one $4\ \text{mm}$ pane with two such panes separated by $12\ \text{mm}$ of air. Take $k = 1.0$ W/(m·K) for glass, $0.026$ for air, and surface coefficients $h = 8$ inside and $25$ outside (SI units). Glass has $\varepsilon = 0.84$.

**Assumptions.** Steady state, one-dimensional flow, no convection in the narrow gap, no sunshine, edges and frame ignored.

**Single pane**, resistance for unit area:

$$
r_s = \frac18 + \frac{0.004}{1.0} + \frac1{25} = 0.169\ \text{m}^2\,\text{K/W}.
$$

The glass itself gives only $0.004$. The air films do almost all the insulating. The loss is $H = A\,\Delta T/r_s = 1.5\times50/0.169 = 444\ \text{W}$.

**Double pane, gap by conduction only:**

$$
r_d = 0.165 + 0.008 + \frac{0.012}{0.026} = 0.635\ \text{m}^2\,\text{K/W}.
$$

The ratio of losses single/double would be $3.8$.

**Include radiation across the gap.** It acts **in parallel** with conduction. From (16) and (17), with a mean gap temperature near $273\ \text{K}$, $h_{\text{gap}} = 4\sigma T^3/(2/\varepsilon - 1) = 3.3$ W/(m²·K). Conduction gives $0.026/0.012 = 2.2$. The total is $5.5$, a gap resistance of $0.182$. Then

$$
r_d = 0.165 + 0.008 + 0.182 = 0.355\ \text{m}^2\,\text{K/W}.
$$

**Result.** The loss falls from $444\ \text{W}$ to $212\ \text{W}$. The ratio single/double is $2.1$.

**Lesson.** Radiation carries more than half of the heat across the gap. A low-emissivity coating ($\varepsilon = 0.10$) on one inner face raises $r_d$ to about $0.56$, so the loss drops to about $135\ \text{W}$. Comparing glass resistances alone would give a ratio above 100, which is badly wrong.
:::

## Radiative equilibrium

A body is in **radiative equilibrium** when the power it absorbs equals the power it radiates. **Technique:** write an energy balance, and be careful to use the correct area on each side.

### Temperature of a planet

The Sun has radius $R_\odot$ and surface temperature $T_\odot$. A planet of radius $R$ is at distance $d$. We assume that the Sun and planet radiate as black bodies in the infrared, that the planet rotates fast and carries heat well enough to have one temperature $T$, that there is no atmosphere and no internal heat, and that $d \gg R_\odot$. The **albedo** $a$ is the fraction of sunlight that is reflected.

:::derivation Equilibrium temperature of a planet
**Solar luminosity** (total power), from (12):

$$
L_\odot = 4\pi R_\odot^2\,\sigma T_\odot^4 .
$$

**Flux at the planet.** The power spreads over a sphere of radius $d$:

$$
S = \frac{L_\odot}{4\pi d^2} = \sigma T_\odot^4\left(\frac{R_\odot}{d}\right)^2 .
$$

**Absorbed power.** The planet intercepts sunlight with its cross-section, the area of its shadow, $\pi R^2$:

$$
P_{\text{in}} = (1 - a)\,S\,\pi R^2 .
$$

**Emitted power.** It radiates from its whole surface $4\pi R^2$:

$$
P_{\text{out}} = 4\pi R^2\,\sigma T^4 .
$$

**Balance.** Set $P_{\text{in}} = P_{\text{out}}$. The planet's radius cancels, and

$$
T = T_\odot\sqrt{\frac{R_\odot}{2d}}\,(1 - a)^{1/4}. \tag{18}
$$
:::

For a black planet, $a = 0$, this is $T = T_\odot\sqrt{R_\odot/2d}$. The temperature falls as $1/\sqrt d$ and does not depend on the planet's size.

:::example Earth with and without albedo
**Data.** $T_\odot = 5772\ \text{K}$, $R_\odot = 6.96\times10^8\ \text{m}$, $d = 1.496\times10^{11}\ \text{m}$.

**Solar constant.** $S = \sigma T_\odot^4(R_\odot/d)^2 = 1.36\times10^3\ \text{W/m}^2$.

**Without albedo** ($a = 0$):

$$
T = 5772\ \text{K} \times \sqrt{\frac{6.96\times10^8}{2\times1.496\times10^{11}}} = 278\ \text{K}.
$$

This is about $5\ ^\circ\text{C}$.

**With albedo** $a = 0.30$:

$$
T = 278\ \text{K}\times(0.70)^{1/4} = 255\ \text{K}.
$$

This is about $-18\ ^\circ\text{C}$.

**Comparison.** The observed mean surface temperature is about $288\ \text{K}$. The difference of about $33\ \text{K}$ is due mainly to the greenhouse effect.
:::

For Mars ($d$ is 1.52 times Earth's, $a \approx 0.25$) the same formula gives about $210\ \text{K}$.

**A slowly rotating body.** A patch directly facing the Sun, with no heat flowing sideways or downward, balances $(1 - a)S = \sigma T^4$. This gives $T = T_\odot\sqrt{R_\odot/d}\,(1-a)^{1/4}$, larger than (18) by $\sqrt2$. For $a = 0$ at Earth's distance it is $394\ \text{K}$. State which model you use.

### Greenhouse layer model

Model the atmosphere as one thin layer that lets all sunlight through but absorbs a fraction $\varepsilon$ of the infrared from the ground. By (14) it emits with emissivity $\varepsilon$, both upward and downward. Let $T_e$ be the temperature from (18), $T_g$ that of the ground and $T_a$ that of the layer. We ignore convection, evaporation and the wavelength details of real gases.

:::derivation One greenhouse layer
Averaged over the whole surface, the absorbed sunlight per unit area is $\sigma T_e^4$.

**Layer balance.** It absorbs $\varepsilon\sigma T_g^4$ and emits from two faces:

$$
\varepsilon\sigma T_g^4 = 2\varepsilon\sigma T_a^4 .
$$

**Ground balance.** It receives sunlight and the layer's downward radiation. The layer does not reflect, so nothing else comes back:

$$
\sigma T_g^4 = \sigma T_e^4 + \varepsilon\sigma T_a^4 .
$$

From the first, $T_a^4 = T_g^4/2$. Substitute into the second:

$$
T_g = T_e\left(\frac{2}{2 - \varepsilon}\right)^{1/4}. \tag{19}
$$
:::

With $\varepsilon = 0$ we recover $T_g = T_e$. A fully absorbing layer gives $T_g = 2^{1/4}T_e = 303\ \text{K}$ for Earth. The value $T_g = 288\ \text{K}$ needs $\varepsilon \approx 0.78$. This agreement is a fit of one parameter, not a test of the model. The layer does not create energy: it makes the ground run hotter so that the same power can still escape.

:::check
Why does a black car get hotter in the sun?
:::
:::answer
Black paint absorbs more of the sunlight, which is mostly visible and near-infrared. In the far infrared, where the car emits, black and white paints are both strong emitters. So the black car gains more but does not lose correspondingly more. With sunlight of $800\ \text{W/m}^2$ falling directly on a panel and a total $h = 20$ W/(m²·K), the balance $\alpha S = h\,\Delta T$ gives $\Delta T = 38\ \text{K}$ for $\alpha = 0.95$ and $12\ \text{K}$ for $\alpha = 0.30$. We neglect heat flowing into the car.
:::

:::pitfall
**Mixing up Celsius and kelvin in radiation formulas.** In (15) every temperature must be in kelvin, converted **before** raising to the fourth power. For $33\ ^\circ\text{C}$ and $20\ ^\circ\text{C}$, the correct $T^4 - T_s^4 = 306^4 - 293^4 = 1.40\times10^9\ \text{K}^4$. Using $33^4 - 20^4 = 1.03\times10^6$ is wrong by a factor of more than 1000. Also, $(T - T_s)^4$ is not $T^4 - T_s^4$. In conduction and convection only differences appear, so either scale works there. Do not add $273$ to a temperature **difference**.
:::

:::summary
- Fourier: $\boxed{H = -kA\,dT/dx}$; slab $\boxed{R = L/(kA)}$; surface $R = 1/(hA)$.
- Series: resistances add. Parallel: inverse resistances add.
- Pipe: $\boxed{R = \ln(r_2/r_1)/(2\pi k\ell)}$; shell: $\boxed{R = (1/r_1 - 1/r_2)/(4\pi k)}$.
- Ice: $\boxed{x = \sqrt{2k\,\Delta T\,t/(\rho L_f)}}$.
- Cooling: $\boxed{T = T_s + (T_0 - T_s)e^{-t/\tau}}$, $\tau = mc/(hA)$.
- Radiation: $\boxed{H = \varepsilon\sigma A(T^4 - T_s^4)}$; small differences $h_r = 4\varepsilon\sigma T_s^3$; Wien $\lambda_{\max}T = 2.898\times10^{-3}\ \text{m K}$.
- Planet: $\boxed{T = T_\odot\sqrt{R_\odot/2d}\,(1-a)^{1/4}}$.
- One greenhouse layer: $T_g = T_e\,[2/(2-\varepsilon)]^{1/4}$.
:::

## Further reading

- Resnick, Halliday and Krane, *Physics*, Volume 1, chapter 23, sections 23-1 and 23-2 (heat, conduction, thermal resistance, convection, radiation; conduction exercises).
- Resnick, Halliday and Krane, *Physics*, Volume 2, chapter 45, section 45-2 (cavity radiation, Stefan–Boltzmann law, Wien's law, Planck's law).
<!-- mn -->
# Дулаан дамжуулалт: дулаан дамжуулал, конвекц ба цацрал

Дулаан гэдэг нь температурын ялгаанаас болж шилждэг энерги. Тэр гурван аргаар шилждэг: бодисоор дамжих **дулаан дамжуулал** (conduction), урсаж буй шингэн, хийгээр зөөгдөх **конвекц** (convection), цахилгаан соронзон долгион хэлбэрийн **цацрал** (radiation). Энэ тэмдэглэлд тус бүрийн хурдыг хэрхэн тооцох, тэдгээрийг хэрхэн нэгтгэх, хөрөх ба хөлдөх хугацааг хэрхэн олохыг үзнэ. Олимпиадын бодлогод эдгээр санаа хана, хоолой, хөлдсөн нуур, халуун сав, од, гаригийн тухай бодлогоор гардаг.

## Дулаан дамжуулал

### Фурьегийн хууль

$A$ талбайтай, $dx$ зузаантай, хоёр талын температурын ялгаа нь $dT$ байх нимгэн хавтанг авъя. **Дулааны урсгал** (heat current) $H = dQ/dt$ нь хавтанг нэгж хугацаанд нэвтрэх дулааны хэмжээ бөгөөд ваттаар хэмжигдэнэ. Туршлагаас

$$
H = -kA\frac{dT}{dx} . \tag{1}
$$

Энэ бол **Фурьегийн хууль** (Fourier's law). Туршлагын хууль тул гаргалгаа хийхгүй. $k$ тогтмол бол **дулаан дамжуулалтын илтгэлцүүр** (thermal conductivity), нэгж нь W/(m·K). Хасах тэмдэг дулаан бага температур руу урсахыг заана. $q = H/A$ хэмжигдэхүүнийг **дулааны урсгалын нягт** (heat flux) гэх ба нэгж нь W/m².

Фурьегийн хууль нь материалыг бүх чиглэлд ижил шинжтэй, мөн молекул эсвэл электрон хоёр мөргөлдөөний хооронд туулах зайд температур бага өөрчлөгддөг гэж үзнэ. Жишээ нь маш сийрэг хийд энэ хууль биелэхгүй.

| Материал | $k$, W/(m·K) |
| --- | --- |
| Мөнгө | 428 |
| Зэс | 401 |
| Хөнгөн цагаан | 235 |
| Зэвэрдэггүй ган | 14 |
| Мөс | 1.7 |
| Цонхны шил | 1.0 |
| Бетон | 0.80 |
| Тоосго | 0.74 |
| Ус | 0.60 |
| Гацуур мод | 0.14 |
| Чулуун хөвөн | 0.043 |
| Хөдөлгөөнгүй агаар | 0.026 |
| Полиуретан хөөс | 0.024 |

Металлын чөлөөт электронууд энерги зөөдөг тул металл дулааныг сайн дамжуулна. Хийд молекулууд энергийг зөөнө; [Хийн кинетик онол](#/notes/kinetic-theory-of-gases) тэмдэглэлийг үзээрэй. Хөөс, хөвөн материал гол төлөв агаарыг барьж, хөдөлгөөнгүй болгосноороо дулаан тусгаарладаг.

### Хавтгай ханаар дамжих тогтворжсон урсгал

$L$ зузаантай хавтангийн хоёр гадаргууг $T_1$ ба $T_2 < T_1$ температурт барина. **Тогтворжсон горим** (steady state, температур хугацаагаар өөрчлөгдөхгүй), $k$ тогтмол, дотроо дулааны үүсгүүргүй, урсгал зөвхөн $x$ чиглэлд гэж үзнэ. Хавтан зузаантайгаа харьцуулахад өргөн биш, эсвэл хажуу тал нь тусгаарлагдаагүй бол захын орчимд сүүлийн таамаглал биелэхгүй.

:::derivation Хавтгай ханаар дамжих дулаан ба дулааны эсэргүүцэл
**1-р алхам: урсгал хаа сайгүй ижил.** $x$ ба $x + dx$ хоорондох үеийг авч үзье. Түүний температур өөрчлөгдөхгүй тул дотоод энерги нь өөрчлөгдөхгүй. Тэр ажил ч хийхгүй. [Термодинамикийн нэгдүгээр хуулиар](#/notes/first-law-and-heat-engines) секунд тутамд орох дулаан гарах дулаантай тэнцэнэ:

$$
H(x) = H(x + dx).
$$

Иймд $H$ тогтмол.

**2-р алхам: интегралчлах.** (1)-д $H$, $k$, $A$ тогтмол. Хувьсагчийг ялгаж, нэг гадаргуугаас нөгөө хүртэл интегралчилна:

$$
H\int_0^L dx = -kA\int_{T_1}^{T_2} dT .
$$

Эндээс

$$
H = \frac{kA}{L}\,(T_1 - T_2). \tag{2}
$$

**3-р алхам: температурын тархалт.** Зөвхөн $x$ байрлал хүртэл интегралчилбал $Hx = kA\,[T_1 - T(x)]$. (2)-ыг ашиглавал

$$
T(x) = T_1 - (T_1 - T_2)\frac{x}{L} .
$$

Температур шугаман буурна.

**4-р алхам: дулааны эсэргүүцэл.** (2)-ыг

$$
H = \frac{\Delta T}{R}, \qquad R = \frac{L}{kA}, \tag{3}
$$

хэлбэрт бичье, үүнд $\Delta T = T_1 - T_2$. $R$ бол **дулааны эсэргүүцэл** (thermal resistance), нэгж нь K/W.
:::

**Шалгалт.** Хавтан зузаан бол дулаан бага нэвтэрнэ. Талбай эсвэл $k$ их бол их нэвтэрнэ. $\Delta T = 0$ үед урсгал байхгүй.

**Тоон жишээ.** $10\ \text{m}^2$ талбайтай, $0.25\ \text{m}$ зузаан тоосгон ханын хоёр гадаргуугийн ялгаа $30\ \text{K}$ бол $H = 0.74 \times 10 \times 30/0.25 = 890\ \text{W}$.

### Цахилгаан хэлхээтэй төсөөтэй байдал

(3) тэгшитгэл Омын хуулийн хэлбэртэй.

| Дулаан дамжуулал | Цахилгаан хэлхээ |
| --- | --- |
| температурын ялгаа $\Delta T$ | хүчдэл $V$ |
| дулааны урсгал $H$ | гүйдэл $I$ |
| дулаан дамжуулалтын илтгэлцүүр $k$ | цахилгаан дамжуулах чанар $\sigma$ |
| $R = L/(kA)$ | $R = L/(\sigma A)$ |
| тогтворжсон горимд дулаан хадгалагдана | цэнэг хадгалагдана |

**Цуваа.** Дараалсан үеүдээр ижил $H$ урсана. Температурын уналтууд нэмэгдэнэ: $\Delta T = HR_1 + HR_2 + \dots$ Иймд

$$
R = R_1 + R_2 + \dots \tag{4}
$$

**Зэрэгцээ.** Зэрэгцээ замуудад $\Delta T$ ижил. Урсгалууд нэмэгдэнэ: $H = \Delta T/R_1 + \Delta T/R_2 + \dots$ Иймд

$$
\frac1R = \frac1{R_1} + \frac1{R_2} + \dots \tag{5}
$$

Зэрэгцээ холболтын дүрэм замуудын хооронд хөндлөн чиглэлд дулаан шилжихгүй (эсвэл тэгш хэмийн улмаас шилжих шалтгаангүй) гэж үздэг.

**Олимпиадын арга барил.** Эхлээд эсэргүүцлийн схемээ зур. Тэгвэл хэлхээний бүх аргыг хэрэглэж болно: тэгш хэм, эквипотенциал (энд **изотерм**) гадаргуу, өөртөө төсөөтэй шатлаг хэлхээ.

### Конвекц ба гадаргуугийн эсэргүүцэл

Халуун гадаргуутай шүргэлцсэн шингэн, хий халж, тэлж, дээш хөөрөхөд оронд нь хүйтэн хэсэг ирнэ. Энэ бол **чөлөөт конвекц** (natural convection). Сэнс, салхи **албадмал конвекц** (forced convection) үүсгэнэ. Урсгалыг яг нарийн тооцох маш хэцүү. Тиймээс туршлагын загвар хэрэглэнэ:

$$
H = hA\,(T_{s} - T_{f}), \tag{6}
$$

үүнд $T_s$ гадаргуугийн температур, $T_f$ алс дахь орчны температур, $h$ **дулаан өгөлтийн илтгэлцүүр** (heat transfer coefficient). Баримжаа эрэмбээр, W/(m²·K) нэгжээр: агаарын чөлөөт конвекцид $h$ ойролцоогоор 2–25, албадмал агаарын урсгалд 10–200, усанд 100 ба түүнээс их. Эдгээр нь материалын тогтмол биш, түгээмэл утгууд. $h$ нь хэлбэр, урсгалын хурд, тэр ч байтугай $T_s - T_f$-ээс хамаарна.

(6) мөн л Омын хууль бөгөөд гадаргуугийн эсэргүүцэл $R = 1/(hA)$. Түүнийг ханатай цуваа холбоход л хангалттай.

### Олон үет ханын температурын тархалт

Олон үет ханын үе бүрээр ижил $q$ нэвтэрнэ. Иймд үе дээрх температурын уналт нь $q$-г нэгж талбайн эсэргүүцэл $L/k$ эсвэл $1/h$-ээр үржүүлсэнтэй тэнцэнэ. Үе бүрд тархалт нь $-q/k$ налалттай шулуун. **Хамгийн муу дамжуулагчид налалт хамгийн эгц.** Үеүдийн зааг дээр температур тасралтгүй, $k\,dT/dx$ мөн тасралтгүй.

Улаанбаатарын өвлийн ханыг авъя: өрөөний агаар $20\ ^\circ\text{C}$, гадна агаар $-30\ ^\circ\text{C}$, $0.25\ \text{m}$ тоосгыг гадна талаас нь $0.10\ \text{m}$ чулуун хөвөнгөөр бүрсэн. Дотор $h = 8$, гадна $h = 25$ (SI нэгжээр) гэж үзье.

| Үе | $1\ \text{m}^2$-ын $R$, K/W | Гадна талын зааг дахь температур |
| --- | --- | --- |
| дотор агаарын үе | 0.125 | $17.8\ ^\circ\text{C}$ |
| тоосго | 0.338 | $11.8\ ^\circ\text{C}$ |
| чулуун хөвөн | 2.33 | $-29.3\ ^\circ\text{C}$ |
| гадна агаарын үе | 0.040 | $-30\ ^\circ\text{C}$ |

Нийт $2.83\ \text{K/W}$ тул $q = 50/2.83 = 17.7\ \text{W/m}^2$. Хөвөнгүй бол $q = 99\ \text{W/m}^2$ болж, ханын дотор гадаргуу $7.6\ ^\circ\text{C}$ хүртэл хөрнө. Тэгвэл өрөөний усны уур түүн дээр конденсацлана. Дулаалгыг **гадна талд** хийхэд тоосго дулаан, хөлдөх цэгээс дээш байдгийг бас анзаараарай.

:::check
Ижил температуртай метал модноос яагаад хүйтэн санагддаг вэ?
:::
:::answer
Арьс объектын биш, өөрийнхөө температурыг мэдэрдэг. Метал шүргэлцсэн цэгээс дулааныг хурдан зөөдөг тул тэнд хүйтэн хэвээр үлдэж, арьс хөрнө. Мод дулааныг зөөж чаддаггүй тул гадаргуу нь бараг арьсны температур хүртэл халдаг. Гэнэт шүргэлцсэн хоёр том биеийн заагийн температур $(e_1T_1 + e_2T_2)/(e_1 + e_2)$, үүнд $e = \sqrt{k\rho c}$. Дулаан дамжуулалын тэгшитгэл шаарддаг тул үүнийг хугацаанаас хамаарах дамжууллын онолоос баталгаагүй авав. Материалын ойролцоо өгөгдлөөр $33\ ^\circ\text{C}$-ийн арьс $20\ ^\circ\text{C}$-ийн зэст хүрэхэд зааг ойролцоогоор $20\ ^\circ\text{C}$, харин модонд хүрэхэд ойролцоогоор $30\ ^\circ\text{C}$ болно.
:::

## Бусад хэлбэрийн биеийн дулаан дамжуулал

Дулаан нэвтрэх талбай замын дагуу өөрчлөгдвөл (2) хүчингүй. Арга нь хэвээр: **$H$ тогтмол, талбай байрлалаас хамаарна, хувьсагчийг ялгаж интегралчил.**

### Цилиндр хоолой

$\ell$ урттай хоолойн дулаалгын дотоод радиус $r_1$ (температур $T_1$), гадаад радиус $r_2$ (температур $T_2$). Тогтворжсон горим, $k$ тогтмол, урсгал зөвхөн радиусын дагуу гэж үзнэ. Үзүүрүүдийн нөлөөг тооцохгүйн тулд $\ell \gg r_2$ байх ёстой.

:::derivation Хоолойн радиаль дулаан дамжуулал
Дулаан $r$ радиустай, $A(r) = 2\pi r\ell$ талбайтай цилиндр гадаргууг нэвтэрнэ. (1) Фурьегийн хуульд $x$-ийг $r$-ээр солибол

$$
H = -k\,(2\pi r\ell)\frac{dT}{dr} .
$$

Энерги хадгалагдах тул $H$ бүх $r$-д ижил. Хувьсагчийг ялгая:

$$
H\int_{r_1}^{r_2}\frac{dr}{r} = -2\pi k\ell\int_{T_1}^{T_2} dT .
$$

Иймд

$$
H = \frac{2\pi k\ell\,(T_1 - T_2)}{\ln(r_2/r_1)}, \qquad R = \frac{\ln(r_2/r_1)}{2\pi k\ell}. \tag{7}
$$

Зөвхөн $r$ радиус хүртэл интегралчилбал температурын тархалт гарна:

$$
T(r) = T_1 - (T_1 - T_2)\frac{\ln(r/r_1)}{\ln(r_2/r_1)} .
$$
:::

**Нимгэн үеийн хязгаар.** $r_2 = r_1 + d$, $d \ll r_1$ гэе. $\ln(1 + d/r_1) \approx d/r_1$ тул $R \approx d/(k\,2\pi r_1\ell)$. Байх ёстойгоор хавтгай ханын үр дүн гарлаа.

**Тоон жишээ.** $5.0\ \text{cm}$ радиустай, $90\ ^\circ\text{C}$ хоолойг $10\ \text{cm}$ радиус хүртэл чулуун хөвөнгөөр ороосон, гадна гадаргуу $-10\ ^\circ\text{C}$. Нэг метр тутмын алдагдал $2\pi \times 0.043 \times 100/\ln 2 = 39\ \text{W/m}$. Гадаад радиусыг $15\ \text{cm}$ болговол зузаан хоёр дахин нэмэгдэх ч алдагдал ердөө $25\ \text{W/m}$ хүртэл буурна. Гадна үеүд их талбайтай тул нэмсэн сантиметр бүрийн ач тус багасна.

### Бөмбөрцөг бүрхүүл

Одоо $r_1$ ба $r_2$ радиусын хоорондох бүрхүүлийг ижил таамаглалтай, бөмбөрцөг тэгш хэмтэй гэж авъя. Талбай $A = 4\pi r^2$.

:::derivation Бөмбөрцөг бүрхүүлийн радиаль дулаан дамжуулал
(1)-ээс

$$
H\int_{r_1}^{r_2}\frac{dr}{r^2} = -4\pi k\int_{T_1}^{T_2} dT .
$$

Зүүн талын интеграл $1/r_1 - 1/r_2$. Эндээс

$$
H = \frac{4\pi k\,(T_1 - T_2)}{1/r_1 - 1/r_2}, \qquad R = \frac{1}{4\pi k}\left(\frac1{r_1} - \frac1{r_2}\right). \tag{8}
$$

Температур $1/r$-ээс шугаман хамаарна:

$$
T(r) = T_2 + (T_1 - T_2)\frac{1/r - 1/r_2}{1/r_1 - 1/r_2} .
$$
:::

$r_2 \to \infty$ үед бөмбөрцгийн эсэргүүцэл төгсгөлөг $1/(4\pi k r_1)$ хэвээр байна. Тиймээс их хэмжээний хөдөлгөөнгүй орчинд байгаа жижиг халуун бөмбөлөг $4\pi kr_1\,\Delta T$ тогтмол хурдаар дулаан алдана. Цилиндрийн хувьд $\ln r_2$ хязгааргүй өсдөг тул төгсгөлгүй орчин дахь урт утсанд ийм тогтворжсон горим байхгүй. Ийм $1/r$ хэлбэр цэгэн цэнэгийн потенциалд ч гардаг.

:::check
Нарийн хоолойн дулаалгыг зузаалах нь дулааны алдагдлыг үргэлж бууруулах уу?
:::
:::answer
Үгүй. Дулаалга дамжууллын эсэргүүцлийг нэмэх боловч гадна гадаргууг томруулж, гадаргуугийн эсэргүүцлийг багасгана. Нэгж уртад $R = \ln(r/r_1)/(2\pi k) + 1/(2\pi r h)$. Гадаад радиус $r$-ээр уламжлал авбал $1/(2\pi k r) - 1/(2\pi h r^2) = 0$, эндээс **критик радиус** (critical radius) $r_c = k/h$. Энэ нь $R$-ийн минимум, өөрөөр хэлбэл дулааны алдагдлын максимум. $r_1 < r_c$ бол дулаалга нэмэхэд алдагдал эхлээд **өснө**. $k = 0.20$ W/(m·K), $h = 10$ W/(m²·K) үед $r_c = 2\ \text{cm}$, тиймээс нарийн цахилгаан утасны хуванцар бүрээс түүнийг хөрөхөд тусалдаг. Бөмбөрцгийн хувьд энэ аргаар $r_c = 2k/h$ гарна.
:::

### Нуур хөлдөх нь

Нуурын дээр $0\ ^\circ\text{C}$-ээс $\Delta T$-ээр хүйтэн агаар байна. Мөс ямар хурдаар зузаарах вэ? Дараах таамаглалыг авна:

- доорх ус аль хэдийн $0\ ^\circ\text{C}$ тул доороос дулаан ирэхгүй;
- мөсний дээд гадаргуу агаарын температуртай (цасгүй, гадаргуугийн эсэргүүцэлгүй);
- мөсийг өөрийг нь хөргөхөд шаардагдах дулаан өчүүхэн тул мөсөн доторх тархалт үргэлж шугаман (**квази тогтворжсон** ойролцоолол).

Сүүлийн нөхцөл $c\,\Delta T \ll L_f$ үед биелнэ ($c$ нь мөсний хувийн дулаан багтаамж, $L_f$ нь хайлахын хувийн дулаан). $\Delta T = 20\ \text{K}$ үед энэ харьцаа ойролцоогоор $0.13$.

:::derivation Мөсний зузааны өсөлт
Мөсний зузаан $x$, талбай $A$ байг. $dt$ хугацаанд доод гадаргууд $dx$ зузаан ус хөлдөнө. Тэр

$$
dQ = L_f\,\rho A\,dx ,
$$

дулаан ялгаруулна, үүнд $\rho$ мөсний нягт. Энэ дулаан аль хэдийн тогтсон мөсөөр дээш гарах ёстой. (2)-оос

$$
dQ = \frac{kA\,\Delta T}{x}\,dt .
$$

Хоёрыг тэнцүүлж, хувьсагчийг ялгана:

$$
x\,dx = \frac{k\,\Delta T}{\rho L_f}\,dt .
$$

$t = 0$ үед $x = 0$ гэж интегралчилбал

$$
x(t) = \sqrt{\frac{2k\,\Delta T}{\rho L_f}\,t} . \tag{9}
$$
:::

Зузаан $\sqrt t$-тэй пропорционал өснө. Зузаан мөс доорх усаа дулаалдаг тул өсөлт удааширна. Зузааныг хоёр дахин болгоход дөрөв дахин их хугацаа хэрэгтэй.

**Тоон жишээ.** $k = 1.7$ W/(m·K), $\rho = 920\ \text{kg/m}^3$, $L_f = 3.33\times10^5\ \text{J/kg}$, $\Delta T = 20\ \text{K}$ гэвэл 1 хоногийн дараа $x = 14\ \text{cm}$, 30 хоногт $76\ \text{cm}$, 100 хоногт $1.4\ \text{m}$. Бодит нуурын мөс ихэвчлэн нимгэн байдаг нь гол төлөв цас маш сайн дулаалагч, цаг агаар хувьсамтгайтай холбоотой. $\Delta T$ хугацаагаар өөрчлөгдвөл $\Delta T\,t$-г $\int \Delta T\,dt$-ээр соль.

**Гадаргуугийн эсэргүүцлийг тооцвол.** $t = 0$ үед (9) төгсгөлгүй өсөх хурд өгдөг нь физикийн хувьд боломжгүй. Агаарын үеийг нэмбэл нэгж талбайн эсэргүүцэл $x/k + 1/h$. Тэгвэл $\rho L_f\,dx/dt = \Delta T/(x/k + 1/h)$ бөгөөд интегралчилбал

$$
\frac{x^2}{2k} + \frac{x}{h} = \frac{\Delta T}{\rho L_f}\,t . \tag{10}
$$

Эхэндээ $x$ шугаман өснө (агаарын үе шийднэ). Дараа нь $\sqrt t$-ээр өснө (мөс шийднэ). $h = 20$ W/(m²·K) үед нэг хоногийн дараах мөс $14\ \text{cm}$ биш $7.7\ \text{cm}$ байна.
## Ньютоны хөрөлтийн хууль

Халуун бие өрөөнд хөрнө. $A$ талбайтай гадаргуугаар нь алдах дулааны хурдыг (6)-гаар загварчилна: $H = hA(T - T_s)$, үүнд $T_s$ орчны температур. Энд $h$ нь конвекц, цацрал, дамжууллыг хамтад нь агуулж болно. Алдагдал температурын ялгаанд пропорционал гэсэн энэ өгүүлбэр бол **Ньютоны хөрөлтийн хууль** (Newton's law of cooling).

Дараах таамаглалыг авна:

- бие бүхэлдээ нэг $T$ температуртай;
- $h$ ба $T_s$ тогтмол;
- дотроо дулаан үүсэхгүй, фазын шилжилт явагдахгүй.

:::derivation Экспоненциал хөрөлт
Биеийн дулаан багтаамж $C = mc$. Тэр ажлыг үл тоох хэмжээгээр хийдэг тул [нэгдүгээр хуулиар](#/notes/first-law-and-heat-engines) дотоод энергийн бууралт гаргасан дулаантай тэнцэнэ:

$$
mc\frac{dT}{dt} = -hA\,(T - T_s).
$$

Илүүдэл температур $\theta = T - T_s$-ийг тодорхойлъё. $T_s$ тогтмол тул $d\theta/dt = dT/dt$. Тэгвэл

$$
\frac{d\theta}{\theta} = -\frac{dt}{\tau}, \qquad \tau = \frac{mc}{hA} .
$$

$t = 0$ үеийн $\theta_0 = T_0 - T_s$-ээс интегралчилбал

$$
T(t) = T_s + (T_0 - T_s)\,e^{-t/\tau}. \tag{11}
$$
:::

**Хугацааны тогтмол** (time constant) $\tau$ нь $1/(hA)$ дулааны эсэргүүцлийг $mc$ дулаан багтаамжаар үржүүлсэнтэй тэнцэнэ. Энэ нь конденсаторын $RC$-ийн яг аналог. $\tau$ хугацааны дараа илүүдэл температур $37\%$ хүртэл буурна. $\tau\ln 2$ тутамд хоёр дахин багасна. Том бие удаан хөрнө, учир нь $m$ хэмжээний кубээр, $A$ зөвхөн квадратаар өсдөг. Жижиг амьтад дулаанаа хурдан алддагийн шалтгаан энэ.

### Хэзээ хүчинтэй вэ?

- **Жигд температур.** Биеийн дотоод эсэргүүцэл гадаргуугийнхаас хамаагүй бага байх ёстой. $\ell$ хэмжээ, биеийн $k$-ийн хувьд $h\ell/k \ll 1$. $h\ell/k$ харьцааг **Биогийн тоо** (Biot number) гэнэ. Хутгаж буй шингэн энэ нөхцөлийг сайн хангана.
- **$h$ тогтмол.** Чөлөөт конвекцид $h$ нь $T - T_s$-тэй хамт бага зэрэг өснө.
- **Цацрал.** Зөвхөн бага ялгааны үед $\Delta T$-д пропорционал; дараагийн хэсгийг үзнэ үү.
- **Ууршилт.** Задгай аяган дахь маш халуун ус ууршилтаар их дулаан алддаг бөгөөд тэр нь $\Delta T$-д пропорционал биш.

### Аяга цай

$m = 0.25\ \text{kg}$, $c = 4190$ J/(kg·K), $A = 0.030\ \text{m}^2$ гээд үр дүнт $h = 15$ W/(m²·K) гэж үзье. Өрөө $20\ ^\circ\text{C}$, цай эхэндээ $90\ ^\circ\text{C}$. Аяганы дулаан багтаамжийг тооцохгүй.

- Хугацааны тогтмол: $\tau = 1050/0.45 = 2.3\times10^3\ \text{s}$, ойролцоогоор 39 минут.
- Эхний алдагдал: $0.45 \times 70 = 32\ \text{W}$, цай минутад $1.8\ \text{K}$-ээр хөрнө.
- $60\ ^\circ\text{C}$ хүрэх хугацаа: $t = \tau\ln(70/40) = 1.3\times10^3\ \text{s}$, ойролцоогоор 22 минут.

Задгай аяган дахь бодит цай ууршилтаас болж эхэндээ ихэвчлэн хурдан хөрдөг. Таг таглах нь их тусална.

**Олимпиадын арга: гурван хэмжилт.** Тэнцүү хугацааны зайтай $T_1$, $T_2$, $T_3$ температурыг уншина. (11) ёсоор илүүдэл температур завсар бүрд ижил тоогоор үржигдэх тул $(T_2 - T_s)^2 = (T_1 - T_s)(T_3 - T_s)$. Эндээс

$$
T_s = \frac{T_1T_3 - T_2^2}{T_1 + T_3 - 2T_2} .
$$

$80$, $65$, $54\ ^\circ\text{C}$ гэсэн заалтаас $h$, $m$, $c$-г мэдэхгүйгээр $T_s = 23.75\ ^\circ\text{C}$ гарна. Хуваарь нь бага ялгавар тул хэмжилтийн алдаанд маш мэдрэг.

## Цацрал

$T > 0$ бүх бие цэнэгүүдийн дулааны хөдөлгөөнөөс болж цахилгаан соронзон долгион цацаргана. Цацралд орчин хэрэггүй. Нар Дэлхийг ингэж халаадаг.

### Абсолют хар бие, Стефан–Больцман ба Вины хууль

**Абсолют хар бие** (black body) гэдэг нь тусах бүх цацрагийг шингээдэг бие. Хөндий биеийн жижиг нүх бол үүний маш сайн загвар: орсон гэрэл олон удаа ойж, бараг гарч чаддаггүй. Хар биеийн нэгж талбайгаас цацаргах чадал

$$
I = \sigma T^4, \qquad \sigma = 5.67\times10^{-8}\ \text{W}\,\text{m}^{-2}\,\text{K}^{-4}. \tag{12}
$$

Энэ бол **Стефан–Больцманы хууль**. Долгионы нэгж уртад ногдох спектр хамгийн их байх долгионы урт **Вины шилжилтийн хуулийг** (Wien's displacement law) дагана:

$$
\lambda_{\max}T = 2.898\times10^{-3}\ \text{m}\,\text{K}. \tag{13}
$$

(12) ба (13)-ыг Resnick, Halliday and Krane, 2-р боть, 45-2 хэсгээс авав. Бүрэн гаргалгаанд квант үр дүн болох Планкийн цацралын хууль шаардлагатай. $T$ температур заавал **кельвинээр** байна.

Нарны гадаргуугийн $T = 5772\ \text{K}$ тул $\lambda_{\max} = 502\ \text{nm}$, үзэгдэх гэрэл. Ойролцоогоор $306\ \text{K}$ температуртай таны биеийнх $\lambda_{\max} = 9.5\ \mu\text{m}$, нил улаан туяа. Нарны гэрэл ба дулаан биеийн цацрал долгионы уртаараа бараг давхцдаггүй. Энэ баримт хүлэмжийн үзэгдлийн түлхүүр юм.

### Цацаргах чадвар ба Кирхгофын хууль

Бодит гадаргуу $\varepsilon\sigma T^4$ цацаргана; $\varepsilon$ нь 0-ээс 1 хооронд орших **цацаргах чадварын коэффициент** (emissivity). Тусах цацралын $\alpha$ хэсгийг шингээх ба үүнийг **шингээх чадварын коэффициент** (absorptivity) гэнэ. Гадаргууг тунгалаг бус гэж үзэх тул үлдсэн $1 - \alpha$ нь ойно.

:::derivation Сайн шингээгч яагаад сайн цацаргагч вэ
Хана нь $T$ температуртай битүү хөндийд жижиг бие тавьж, тэнцвэр тогтохыг хүлээе. Тэгвэл бие мөн $T$ температуртай болно. Түүний нэгж талбайд хөндийн цацрал $\sigma T^4$ тусна. Бие $\alpha\sigma T^4$ шингээж, $\varepsilon\sigma T^4$ цацаргана. Температур нь тогтмол тул эдгээр тэнцүү:

$$
\varepsilon = \alpha . \tag{14}
$$

Хэрэв биелэхгүй бол бие өөртэйгөө ижил температуртай орчинд аяндаа халж эсвэл хөрөх болж, хоёрдугаар хуультай зөрчилдөнө. Зөвхөн нарийн зурвас нэвтрүүлдэг шүүлтүүртэй ижил бодомжлол (14) долгионы урт бүрд тусад нь биелэхийг харуулна.
:::

(14) долгионы урт бүрд биелдэг тул гадаргуу нарны гэрлийг нэг $\alpha$-аар шингээгээд, нил улаан туяаг огт өөр $\varepsilon$-оор цацаргаж болно. Цагаан будаг нарны гэрлийн ихэнхийг ойлгох боловч нил улаан мужид бараг хар. Өнгөлсөн металлын $\varepsilon$ бага.

### Орчинтой солилцох цэвэр цацрал

$A$ талбай, $T$ температуртай бие $T_s$ температуртай том орчинд байна. Бие хонхорхойгүй (өөрийгөө харахгүй), орчин хар хөндий мэт үйлчлэхүйц том, холбогдох долгионы мужид $\alpha = \varepsilon$ гэж үзнэ. Сүүлийнх нь $T$ ба $T_s$ хэт их ялгаагүй байхыг шаардана.

Бие $\varepsilon\sigma AT^4$ цацаргаж, $\varepsilon\sigma AT_s^4$ шингээнэ. Цэвэр алдагдал

$$
H = \varepsilon\sigma A\,(T^4 - T_s^4). \tag{15}
$$

**Тоон жишээ.** $A = 1.8\ \text{m}^2$, гадаргуу $306\ \text{K}$, $\varepsilon = 0.97$ хүн $293\ \text{K}$ ханатай өрөөнд цэвэр дүнгээрээ ойролцоогоор $140\ \text{W}$ алдана. Биеийн зарим хэсэг бие бие рүүгээ харсан байдаг тул энэ нь дээд үнэлгээ.

### Параллель хоёр хавтан

$T_1$, $T_2$ температуртай, $\varepsilon_1$, $\varepsilon_2$ коэффициенттой хоёр том хавтан вакуумаар тусгаарлагдан бие бие рүүгээ харна. Захын нөлөөг тооцохгүй, коэффициентүүд долгионы уртаас хамаарахгүй гэж үзнэ.

:::derivation Параллель хавтангуудын солилцоо
$J_1$ нь 1-р хавтангаас гарах нийт урсгалын нягт (цацаргасан ба ойсон), $J_2$ нь 2-р хавтангийнх байг. Тэгвэл

$$
J_1 = \varepsilon_1\sigma T_1^4 + (1 - \varepsilon_1)J_2, \qquad J_2 = \varepsilon_2\sigma T_2^4 + (1 - \varepsilon_2)J_1 .
$$

Энэ хоёр шугаман тэгшитгэлийг бодож, $q = J_1 - J_2$ ялгаврыг авна:

$$
q = \frac{\sigma\,(T_1^4 - T_2^4)}{1/\varepsilon_1 + 1/\varepsilon_2 - 1} . \tag{16}
$$
:::

Хоёр хар хавтангийн хувьд $q = \sigma(T_1^4 - T_2^4)$. Аль нэг нь бараг төгс толь бол $q \to 0$. Халуун сав вакуумаар дамжуулал ба конвекцийг зогсоож, мөнгөлсөн ханаар (16)-г багасгадаг. Хоёр хар хавтангийн дунд тавьсан нимгэн хуудас (**цацралын халхавч**, radiation shield) $T^4 = (T_1^4 + T_2^4)/2$ температурт тогтож, урсгалыг хоёр дахин бууруулна.

### Бага температурын ялгаа

:::derivation Цацралыг шугамчлах
$T = T_s + \Delta T$, $\Delta T \ll T_s$ гээд задална:

$$
T^4 = T_s^4\left(1 + \frac{\Delta T}{T_s}\right)^4 \approx T_s^4 + 4T_s^3\,\Delta T .
$$

Тэгвэл (15) нь

$$
H \approx h_r A\,\Delta T, \qquad h_r = 4\varepsilon\sigma T_s^3 . \tag{17}
$$
:::

Ийнхүү бага $\Delta T$-ийн үед цацрал ч Ньютоны хуулийг дагана. $293\ \text{K}$, $\varepsilon = 1$ үед $h_r = 5.7$ W/(m²·K). Энэ нь агаарын чөлөөт конвекцтэй ижил хэмжээний тул шалгалгүйгээр цацралыг хэзээ ч бүү хая. $293\ \text{K}$-ээс $\Delta T = 30\ \text{K}$ дээш үед (17) ойролцоогоор $14\%$ бага утга өгнө. $T_s$-ийн оронд дундаж температур $(T + T_s)/2$-ийг авбал хамаагүй нарийвчлалтай.

:::example Хос шиллэгээ ба дан шил
**Бодлого.** $1.5\ \text{m}^2$ талбайтай цонх $20\ ^\circ\text{C}$ ба $-30\ ^\circ\text{C}$ агаарыг тусгаарлана. $4\ \text{mm}$ дан шилийг $12\ \text{mm}$ агаарын завсартай ийм хоёр шилтэй харьцуул. Шилний $k = 1.0$ W/(m·K), агаарынх $0.026$, гадаргуугийн илтгэлцүүр дотор $h = 8$, гадна $25$ (SI нэгжээр). Шилний $\varepsilon = 0.84$.

**Таамаглал.** Тогтворжсон горим, нэг хэмжээст урсгал, нарийн завсарт конвекцгүй, нар тусахгүй, захын хэсэг ба хүрээг тооцохгүй.

**Дан шил**, нэгж талбайн эсэргүүцэл:

$$
r_s = \frac18 + \frac{0.004}{1.0} + \frac1{25} = 0.169\ \text{m}^2\,\text{K/W}.
$$

Шил өөрөө ердөө $0.004$ өгнө. Дулаалгыг бараг бүхэлд нь агаарын үеүд хийнэ. Алдагдал $H = A\,\Delta T/r_s = 1.5\times50/0.169 = 444\ \text{W}$.

**Хос шил, завсарт зөвхөн дамжуулал:**

$$
r_d = 0.165 + 0.008 + \frac{0.012}{0.026} = 0.635\ \text{m}^2\,\text{K/W}.
$$

Дан ба хос шилний алдагдлын харьцаа $3.8$ болох байв.

**Завсар дахь цацралыг тооцох.** Тэр дамжуулалтай **зэрэгцээ** үйлчилнэ. (16), (17)-оос, завсрын дундаж температурыг $273\ \text{K}$ орчим гэвэл $h_{\text{gap}} = 4\sigma T^3/(2/\varepsilon - 1) = 3.3$ W/(m²·K). Дамжуулал $0.026/0.012 = 2.2$ өгнө. Нийт $5.5$, завсрын эсэргүүцэл $0.182$. Тэгвэл

$$
r_d = 0.165 + 0.008 + 0.182 = 0.355\ \text{m}^2\,\text{K/W}.
$$

**Үр дүн.** Алдагдал $444\ \text{W}$-аас $212\ \text{W}$ болж буурна. Дан/хос харьцаа $2.1$.

**Сургамж.** Завсраар дамжих дулааны талаас илүүг цацрал зөөнө. Нэг дотор гадаргууд бага цацаргалттай бүрхүүл ($\varepsilon = 0.10$) түрхвэл $r_d$ ойролцоогоор $0.56$ болж, алдагдал ойролцоогоор $135\ \text{W}$ хүртэл буурна. Зөвхөн шилний эсэргүүцлийг харьцуулбал харьцаа 100-аас их гарах ба энэ нь ноцтой буруу.
:::

## Цацралын тэнцвэр

Биеийн шингээх чадал цацаргах чадалтай тэнцвэл тэр **цацралын тэнцвэрт** (radiative equilibrium) байна. **Арга:** энергийн баланс бичиж, тал бүрд зөв талбайг ав.

### Гаригийн температур

Нарны радиус $R_\odot$, гадаргуугийн температур $T_\odot$. $R$ радиустай гариг $d$ зайд байна. Нар ба гариг нил улаан мужид хар бие мэт цацаргадаг, гариг хурдан эргэж, дулааныг сайн түгээдэг тул нэг $T$ температуртай, агаар мандалгүй, дотоод дулаангүй, $d \gg R_\odot$ гэж үзнэ. **Альбедо** (albedo) $a$ нь ойсон нарны гэрлийн хувь хэсэг.

:::derivation Гаригийн тэнцвэрийн температур
**Нарны гэрэлтэлт** (нийт чадал), (12)-оос:

$$
L_\odot = 4\pi R_\odot^2\,\sigma T_\odot^4 .
$$

**Гариг дээрх урсгалын нягт.** Чадал $d$ радиустай бөмбөрцөгт тархана:

$$
S = \frac{L_\odot}{4\pi d^2} = \sigma T_\odot^4\left(\frac{R_\odot}{d}\right)^2 .
$$

**Шингээх чадал.** Гариг нарны гэрлийг хөндлөн огтлолоороо, өөрөөр хэлбэл сүүдрийнхээ $\pi R^2$ талбайгаар барина:

$$
P_{\text{in}} = (1 - a)\,S\,\pi R^2 .
$$

**Цацаргах чадал.** Тэр бүх $4\pi R^2$ гадаргуугаараа цацаргана:

$$
P_{\text{out}} = 4\pi R^2\,\sigma T^4 .
$$

**Баланс.** $P_{\text{in}} = P_{\text{out}}$ гэе. Гаригийн радиус хураагдаж,

$$
T = T_\odot\sqrt{\frac{R_\odot}{2d}}\,(1 - a)^{1/4}. \tag{18}
$$
:::

Хар гаригийн хувьд ($a = 0$) энэ нь $T = T_\odot\sqrt{R_\odot/2d}$. Температур $1/\sqrt d$-ээр буурах ба гаригийн хэмжээнээс хамаарахгүй.

:::example Альбедотой ба альбедогүй Дэлхий
**Өгөгдөл.** $T_\odot = 5772\ \text{K}$, $R_\odot = 6.96\times10^8\ \text{m}$, $d = 1.496\times10^{11}\ \text{m}$.

**Нарны тогтмол.** $S = \sigma T_\odot^4(R_\odot/d)^2 = 1.36\times10^3\ \text{W/m}^2$.

**Альбедогүй** ($a = 0$):

$$
T = 5772\ \text{K} \times \sqrt{\frac{6.96\times10^8}{2\times1.496\times10^{11}}} = 278\ \text{K}.
$$

Энэ нь ойролцоогоор $5\ ^\circ\text{C}$.

**Альбедотой** $a = 0.30$:

$$
T = 278\ \text{K}\times(0.70)^{1/4} = 255\ \text{K}.
$$

Энэ нь ойролцоогоор $-18\ ^\circ\text{C}$.

**Харьцуулалт.** Ажиглагдсан дундаж гадаргуугийн температур ойролцоогоор $288\ \text{K}$. Ойролцоогоор $33\ \text{K}$ ялгаа гол төлөв хүлэмжийн үзэгдлээс үүднэ.
:::

Ангараг гаригийн хувьд ($d$ нь Дэлхийнхээс 1.52 дахин их, $a \approx 0.25$) энэ томьёо ойролцоогоор $210\ \text{K}$ өгнө.

**Удаан эргэдэг бие.** Нар руу шууд харсан, хажуу тийш болон доошоо дулаан дамжуулдаггүй хэсэг $(1 - a)S = \sigma T^4$ балансыг хангана. Эндээс $T = T_\odot\sqrt{R_\odot/d}\,(1-a)^{1/4}$ нь (18)-аас $\sqrt2$ дахин их. Дэлхийн зайд $a = 0$ үед $394\ \text{K}$. Ямар загвар хэрэглэж байгаагаа заавал бич.

### Хүлэмжийн нэг үет загвар

Агаар мандлыг нарны гэрлийг бүрэн нэвтрүүлдэг, харин газраас гарах нил улаан цацралын $\varepsilon$ хэсгийг шингээдэг нэг нимгэн үеэр загварчилъя. (14) ёсоор тэр $\varepsilon$ коэффициенттойгоор дээш, доош цацаргана. $T_e$ нь (18)-аас гарах температур, $T_g$ газрын, $T_a$ үеийн температур байг. Конвекц, ууршилт, бодит хийн долгионы уртын нарийн хамаарлыг тооцохгүй.

:::derivation Хүлэмжийн нэг үе
Бүх гадаргуугаар дундажлахад нэгж талбайд шингэх нарны гэрэл $\sigma T_e^4$.

**Үеийн баланс.** Тэр $\varepsilon\sigma T_g^4$ шингээж, хоёр талаараа цацаргана:

$$
\varepsilon\sigma T_g^4 = 2\varepsilon\sigma T_a^4 .
$$

**Газрын баланс.** Газар нарны гэрэл ба үеийн доош чиглэсэн цацралыг авна. Үе ойлгодоггүй тул ойсон цацрал буцаж ирэхгүй:

$$
\sigma T_g^4 = \sigma T_e^4 + \varepsilon\sigma T_a^4 .
$$

Эхнийхээс $T_a^4 = T_g^4/2$. Хоёрдугаарт орлуулбал

$$
T_g = T_e\left(\frac{2}{2 - \varepsilon}\right)^{1/4}. \tag{19}
$$
:::

$\varepsilon = 0$ үед $T_g = T_e$ болно. Бүрэн шингээгч үе Дэлхийд $T_g = 2^{1/4}T_e = 303\ \text{K}$ өгнө. $T_g = 288\ \text{K}$ гарахад $\varepsilon \approx 0.78$ хэрэгтэй. Энэ тохирол нэг параметрийг тааруулснаас гарсан болохоос загварын шалгалт биш. Үе энерги үүсгэдэггүй: ижил чадал гарч чадахын тулд газрыг илүү халуун байхад хүргэдэг.

:::check
Хар өнгийн машин наранд яагаад илүү халдаг вэ?
:::
:::answer
Хар будаг гол төлөв үзэгдэх ба ойрын нил улаан мужид байдаг нарны гэрлийг илүү шингээнэ. Машин цацаргадаг холын нил улаан мужид хар, цагаан будаг хоёулаа хүчтэй цацаргагч. Тиймээс хар машин илүү их авах боловч төдий чинээ илүү алддаггүй. $800\ \text{W/m}^2$ нарны гэрэл хавтгайд шууд тусаж, нийт $h = 20$ W/(m²·K) бол $\alpha S = h\,\Delta T$ балансаас $\alpha = 0.95$ үед $\Delta T = 38\ \text{K}$, $\alpha = 0.30$ үед $12\ \text{K}$. Машин дотогш орох дулааныг тооцсонгүй.
:::

:::pitfall
**Цацралын томьёонд Цельс, Кельвинийг хольж хэрэглэх.** (15)-д бүх температурыг дөрөв зэрэгт дэвшүүлэхээс **өмнө** кельвинд шилжүүлэх ёстой. $33\ ^\circ\text{C}$, $20\ ^\circ\text{C}$-ийн хувьд зөв нь $T^4 - T_s^4 = 306^4 - 293^4 = 1.40\times10^9\ \text{K}^4$. $33^4 - 20^4 = 1.03\times10^6$ гэвэл 1000-аас олон дахин буруу. Мөн $(T - T_s)^4$ нь $T^4 - T_s^4$ биш. Дамжуулал ба конвекцид зөвхөн ялгавар ордог тул аль ч хуваарь болно. Температурын **ялгаварт** $273$ бүү нэм.
:::

:::summary
- Фурье: $\boxed{H = -kA\,dT/dx}$; хавтгай хана $\boxed{R = L/(kA)}$; гадаргуу $R = 1/(hA)$.
- Цуваа: эсэргүүцлүүд нэмэгдэнэ. Зэрэгцээ: урвуу эсэргүүцлүүд нэмэгдэнэ.
- Хоолой: $\boxed{R = \ln(r_2/r_1)/(2\pi k\ell)}$; бүрхүүл: $\boxed{R = (1/r_1 - 1/r_2)/(4\pi k)}$.
- Мөс: $\boxed{x = \sqrt{2k\,\Delta T\,t/(\rho L_f)}}$.
- Хөрөлт: $\boxed{T = T_s + (T_0 - T_s)e^{-t/\tau}}$, $\tau = mc/(hA)$.
- Цацрал: $\boxed{H = \varepsilon\sigma A(T^4 - T_s^4)}$; бага ялгаанд $h_r = 4\varepsilon\sigma T_s^3$; Вин $\lambda_{\max}T = 2.898\times10^{-3}\ \text{m K}$.
- Гариг: $\boxed{T = T_\odot\sqrt{R_\odot/2d}\,(1-a)^{1/4}}$.
- Хүлэмжийн нэг үе: $T_g = T_e\,[2/(2-\varepsilon)]^{1/4}$.
:::

## Further reading

- Resnick, Halliday and Krane, *Physics*, Volume 1, 23-р бүлэг, 23-1, 23-2-р хэсэг (дулаан, дулаан дамжуулал, дулааны эсэргүүцэл, конвекц, цацрал; дамжууллын дасгалууд).
- Resnick, Halliday and Krane, *Physics*, Volume 2, 45-р бүлэг, 45-2-р хэсэг (хөндийн цацрал, Стефан–Больцманы хууль, Вины хууль, Планкийн хууль).

<!-- figures: 1) slab with linear temperature profile; 2) series and parallel thermal resistors; 3) composite winter wall with temperature profile; 4) pipe and spherical shell cross-sections with T(r); 5) heat loss versus outer radius showing the critical radius; 6) ice layer growing on a lake, and x(t); 7) exponential cooling curve with three equally spaced readings; 8) black-body spectra of the Sun and a warm body; 9) radiation between two plates; 10) planet intercepting sunlight over a disc and emitting over a sphere; 11) one-layer greenhouse energy arrows -->
<!-- omitted: nothing from the brief. Not covered: the time-dependent heat equation and a derivation of the contact temperature, quantitative convection correlations, derivation of the Stefan-Boltzmann and Wien laws from Planck's law, view factors between general surfaces, multi-layer greenhouse models. Newton's law of cooling, critical radius, ice growth, Kirchhoff's law, plate exchange and the greenhouse model are derived or discussed directly in the note and are not attributed to the listed chapters. -->
